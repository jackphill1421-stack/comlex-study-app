// Source: FMM1/Genetics.zip › Sex-Linkage and Non-traditional Inheritance.pptx — Everett Roark, PhD (40 slides)
// Content marked beyondLecture is board-standard material not on the slides.
// Patient photos (slides 25, 26, 35) intentionally not reproduced. Pedigrees drawn here.

// ---- pedigree drawing helpers (standard symbols) ----
function sym(id, kind, x, y, o = {}) {
  const fill = o.aff ? 'var(--ink)' : 'var(--paper)'
  let s = kind === 'm'
    ? `<rect x="${x - 14}" y="${y - 14}" width="28" height="28" fill="${fill}" stroke="var(--ink)" stroke-width="1.5"/>`
    : `<circle cx="${x}" cy="${y}" r="14" fill="${fill}" stroke="var(--ink)" stroke-width="1.5"/>`
  if (o.car) s += `<circle cx="${x}" cy="${y}" r="4.5" fill="var(--ink)"/>`
  if (o.label) s += `<text x="${x}" y="${y + 30}" text-anchor="middle" style="fill:var(--muted);font-size:10.5px">${o.label}</text>`
  return s
}
const mate = (x1, x2, y) => `<line x1="${x1 + 14}" y1="${y}" x2="${x2 - 14}" y2="${y}" stroke="var(--ink)" stroke-width="1.3"/>`
function kids(px, py, sy, xs, cy) {
  let s = `<line x1="${px}" y1="${py}" x2="${px}" y2="${sy}" stroke="var(--ink)" stroke-width="1.3"/>`
  s += `<line x1="${Math.min(px, ...xs)}" y1="${sy}" x2="${Math.max(px, ...xs)}" y2="${sy}" stroke="var(--ink)" stroke-width="1.3"/>`
  for (const x of xs) s += `<line x1="${x}" y1="${sy}" x2="${x}" y2="${cy - 14}" stroke="var(--ink)" stroke-width="1.3"/>`
  return s
}
const gen = (y, n) => `<text x="22" y="${y + 4}" style="fill:var(--muted);font-size:12px;font-weight:700">${n}</text>`
const head = (title, aria, h = 260) => `
<svg viewBox="0 0 680 ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}">
<text x="300" y="18" text-anchor="middle" style="fill:var(--ink);font-size:13px;font-weight:700">${title}</text>`
const note = (x, y, lines) => lines.map((l, i) => `<text x="${x}" y="${y + i * 14}" style="fill:var(--muted);font-size:10.5px">${l}</text>`).join('')

const xlrPed = head('X-linked recessive: affected males linked through carrier females', 'X-linked recessive pedigree: carrier grandmother and unaffected grandfather have an affected son and a carrier daughter; the affected son\'s daughters are all carriers and his son is unaffected; the carrier daughter has one affected son, one unaffected son and a carrier daughter') +
  gen(50, 'I') + gen(130, 'II') + gen(210, 'III') +
  sym('m', 'm', 230, 50) + sym('f', 'f', 300, 50, { car: true }) + mate(230, 300, 50) +
  kids(265, 50, 92, [120, 400], 130) +
  sym('m', 'm', 120, 130, { aff: true }) + sym('f', 'f', 190, 130) + mate(120, 190, 130) +
  sym('f', 'f', 400, 130, { car: true }) + sym('m', 'm', 470, 130) + mate(400, 470, 130) +
  kids(155, 130, 172, [100, 150, 210], 210) +
  sym('f', 'f', 100, 210, { car: true }) + sym('f', 'f', 150, 210, { car: true }) + sym('m', 'm', 210, 210, { label: 'never father→son' }) +
  kids(435, 130, 172, [380, 435, 490], 210) +
  sym('m', 'm', 380, 210, { aff: true }) + sym('m', 'm', 435, 210) + sym('f', 'f', 490, 210, { car: true }) +
  note(540, 60, ['• mostly males affected', '• NO father → son', '• affected father: ALL', '  daughters carriers', '• carrier mother: ½ sons', '  affected, ½ daughters', '  carriers', '• "knight\'s move"']) + `</svg>`

const xldPed = head('X-linked dominant: affected father → all daughters, no sons', 'X-linked dominant pedigree: affected father and unaffected mother have two affected daughters and two unaffected sons; one affected daughter and an unaffected husband have an affected son, an unaffected son, an affected daughter and an unaffected daughter') +
  gen(50, 'I') + gen(130, 'II') + gen(210, 'III') +
  sym('m', 'm', 230, 50, { aff: true }) + sym('f', 'f', 300, 50) + mate(230, 300, 50) +
  kids(265, 50, 92, [140, 210, 330, 400], 130) +
  sym('f', 'f', 140, 130, { aff: true }) + sym('m', 'm', 210, 130) + sym('m', 'm', 330, 130) + sym('f', 'f', 400, 130, { aff: true }) + sym('m', 'm', 470, 130) + mate(400, 470, 130) +
  kids(435, 130, 172, [360, 410, 460, 510], 210) +
  sym('m', 'm', 360, 210, { aff: true }) + sym('m', 'm', 410, 210) + sym('f', 'f', 460, 210, { aff: true }) + sym('f', 'f', 510, 210) +
  note(545, 60, ['• affected father: ALL', '  daughters, NO sons', '• affected mother: 50%', '  of sons AND daughters', '• females ~2× as often', '• e.g., hypophosphatemic', '  rickets, Rett, fragile X*']) + `</svg>`

const mitoPed = head('Mitochondrial: only mothers transmit, to all children (variably)', 'Mitochondrial pedigree: affected grandmother and unaffected grandfather have three affected children (two daughters and a son); the affected son\'s children are all unaffected; an affected daughter\'s children are all affected with variable severity') +
  gen(50, 'I') + gen(130, 'II') + gen(210, 'III') +
  sym('m', 'm', 230, 50) + sym('f', 'f', 300, 50, { aff: true }) + mate(230, 300, 50) +
  kids(265, 50, 92, [120, 280, 400], 130) +
  sym('m', 'm', 120, 130, { aff: true }) + sym('f', 'f', 190, 130) + mate(120, 190, 130) +
  sym('f', 'f', 280, 130, { aff: true }) +
  sym('f', 'f', 400, 130, { aff: true }) + sym('m', 'm', 470, 130) + mate(400, 470, 130) +
  kids(155, 130, 172, [120, 190], 210) +
  sym('m', 'm', 120, 210, { label: 'father can\'t pass' }) + sym('f', 'f', 190, 210) +
  kids(435, 130, 172, [400, 470], 210) +
  sym('f', 'f', 400, 210, { aff: true, label: 'severe' }) + sym('m', 'm', 470, 210, { aff: true, label: 'mild' }) +
  note(540, 60, ['• both sexes affected', '• affected mother →', '  all children', '• affected father →', '  none', '• heteroplasmy →', '  variable severity']) + `</svg>`

const pwsSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Imprinting on chromosome 15q11-q13. Normally the paternal copy expresses the Prader-Willi genes (SNRPN cluster) and the maternal copy expresses UBE3A, the Angelman gene, in brain. Prader-Willi: paternal deletion or maternal uniparental disomy leaves no active paternal genes. Angelman: maternal deletion, paternal uniparental disomy or UBE3A mutation leaves no active UBE3A">
<style>
.pw-t{fill:var(--ink);font-size:13px;font-weight:700}
.pw-s{fill:var(--muted);font-size:11px}
.pw-b{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<text class="pw-t" x="340" y="18" text-anchor="middle">Chromosome 15q11–q13: one region, two parent-specific diseases</text>
<g>
<text class="pw-b" x="105" y="44" text-anchor="middle">Normal</text>
<rect x="40" y="56" width="50" height="160" rx="22" fill="var(--fill2)" stroke="var(--c3)" stroke-width="2"/>
<rect x="120" y="56" width="50" height="160" rx="22" fill="var(--fill1)" stroke="var(--c1)" stroke-width="2"/>
<rect x="40" y="120" width="50" height="16" fill="var(--c6)"/><rect x="40" y="140" width="50" height="10" fill="var(--line)"/>
<rect x="120" y="120" width="50" height="16" fill="var(--line)"/><rect x="120" y="140" width="50" height="10" fill="var(--c4)"/>
<text class="pw-s" x="65" y="232" text-anchor="middle">paternal</text><text class="pw-s" x="145" y="232" text-anchor="middle">maternal</text>
<text class="pw-s" x="105" y="252" text-anchor="middle">PWS genes ON (pat)</text>
<text class="pw-s" x="105" y="266" text-anchor="middle">UBE3A ON (mat)</text>
</g>
<g>
<text class="pw-b" x="340" y="44" text-anchor="middle">Prader-Willi: no paternal copy active</text>
<rect x="230" y="56" width="40" height="160" rx="18" fill="var(--fill2)" stroke="var(--c3)" stroke-width="2"/>
<rect x="230" y="118" width="40" height="34" fill="var(--paper)" stroke="var(--c1)" stroke-dasharray="4 3"/>
<text class="pw-s" x="250" y="139" text-anchor="middle">del</text>
<rect x="282" y="56" width="40" height="160" rx="18" fill="var(--fill1)" stroke="var(--c1)" stroke-width="2"/>
<rect x="282" y="120" width="40" height="16" fill="var(--line)"/><rect x="282" y="140" width="40" height="10" fill="var(--c4)"/>
<text class="pw-s" x="276" y="232" text-anchor="middle">paternal deletion</text>
<text class="pw-s" x="276" y="246" text-anchor="middle">(~70%)</text>
<rect x="358" y="56" width="40" height="160" rx="18" fill="var(--fill1)" stroke="var(--c1)" stroke-width="2"/>
<rect x="410" y="56" width="40" height="160" rx="18" fill="var(--fill1)" stroke="var(--c1)" stroke-width="2"/>
<rect x="358" y="120" width="40" height="16" fill="var(--line)"/><rect x="358" y="140" width="40" height="10" fill="var(--c4)"/>
<rect x="410" y="120" width="40" height="16" fill="var(--line)"/><rect x="410" y="140" width="40" height="10" fill="var(--c4)"/>
<text class="pw-s" x="404" y="232" text-anchor="middle">maternal UPD</text>
<text class="pw-s" x="404" y="246" text-anchor="middle">(~25%)</text>
</g>
<g>
<text class="pw-b" x="580" y="44" text-anchor="middle">Angelman: no maternal UBE3A</text>
<rect x="510" y="56" width="40" height="160" rx="18" fill="var(--fill2)" stroke="var(--c3)" stroke-width="2"/>
<rect x="510" y="120" width="40" height="16" fill="var(--c6)"/><rect x="510" y="140" width="40" height="10" fill="var(--line)"/>
<rect x="562" y="56" width="40" height="160" rx="18" fill="var(--fill1)" stroke="var(--c1)" stroke-width="2"/>
<rect x="562" y="118" width="40" height="34" fill="var(--paper)" stroke="var(--c1)" stroke-dasharray="4 3"/>
<text class="pw-s" x="582" y="139" text-anchor="middle">del</text>
<text class="pw-s" x="556" y="232" text-anchor="middle">maternal deletion (~70%)</text>
<text class="pw-s" x="580" y="250" text-anchor="middle">or paternal UPD (~5%),</text>
<text class="pw-s" x="580" y="264" text-anchor="middle">UBE3A mutation (~10%)</text>
</g>
<rect x="40" y="276" width="14" height="10" fill="var(--c6)"/><text class="pw-s" x="60" y="285">active PWS genes (SNRPN…)</text>
<rect x="230" y="276" width="14" height="10" fill="var(--c4)"/><text class="pw-s" x="250" y="285">active UBE3A</text>
<rect x="340" y="276" width="14" height="10" fill="var(--line)"/><text class="pw-s" x="360" y="285">imprinted (silenced, methylated)</text>
</svg>`

export default {
  summary: [
    '**X inactivation (Lyon hypothesis):** in each female somatic cell, one X (chosen **randomly**, early in embryogenesis) is silenced by **XIST RNA**, DNA **methylation** and histone **deacetylation**; all descendants keep that choice → females are **mosaics**; the inactive X is the **Barr body**. Genes in the **pseudoautosomal regions** (e.g., SHOX) escape, which is why Turner (45,X) and Klinefelter (47,XXY) have phenotypes.',
    '**X-linked recessive:** mostly males; **never father → son**; affected father → **all daughters carriers**; carrier mother → **½ sons affected**. Females can be affected by **skewed (lopsided) X inactivation** ("manifesting heterozygotes") or **Turner syndrome**. **X-linked dominant:** females ~2× as often; affected father → **all daughters, no sons**; affected mother → 50% of all children (e.g., **hypophosphatemic rickets**; some are lethal in males).',
    '**Y-linked (holandric):** father → all sons only (Y deletions → male infertility). **Mitochondrial:** both sexes affected; **only mothers transmit**, to **all** children; **heteroplasmy** (mix of mutant and normal mtDNA) → highly **variable** severity in high-ATP tissues.',
    '**Genomic imprinting:** parent-of-origin silencing by methylation. **15q11–q13**: **Prader-Willi** = no active **paternal** genes (paternal deletion ~70%, **maternal UPD** ~25%) → hypotonia, hyperphagia/obesity, hypogonadism; **Angelman** = no active **maternal UBE3A** (maternal deletion, **paternal UPD**, UBE3A mutation) → severe ID, seizures, ataxia, happy demeanor. "**P**rader-Willi is **p**aternal; mother is an **angel**." **Beckwith-Wiedemann** (11p15, ↑**IGF2**): overgrowth, omphalocele, macroglossia, hypoglycemia, Wilms tumor.',
    '**Anticipation:** earlier onset/more severe disease in successive generations, from **repeat expansion**. **Myotonic dystrophy** (AD, **DMPK CTG** 3′ UTR, chr 19): toxic RNA traps splicing factors (pleiotropy: myotonia, cataracts, arrhythmias, testicular atrophy, insulin resistance); huge expansions → **congenital** form, almost always through the **mother**. Huntington (CAG) expands through the **father**.',
  ],
  sections: [
    {
      id: 'xinact',
      title: 'X inactivation and dosage compensation',
      nodes: [
        {
          type: 'p',
          text: 'The X chromosome carries ~1,100 genes; the Y only a few dozen. Females have two X chromosomes but make essentially the same amount of X-gene product as males. The answer is **dosage compensation by X inactivation** (Mary Lyon, 1961): one X is silenced in each somatic cell.',
        },
        { type: 'slide', n: 8, caption: 'X-inactivation mechanism: random choice early in development, clonal inheritance, Barr bodies.', identify: ['X inactivation center', 'Random choice in early embryo', 'Clonal patches (mosaicism)', 'Barr body'] },
        {
          type: 'table',
          head: ['Feature', 'Detail'],
          rows: [
            ['Which X?', '**Random** in each cell (paternal or maternal)'],
            ['When?', 'Early embryogenesis; the lecture says 7–10 days after fertilization (see note)'],
            ['Heritability', '**All descendants** of a cell keep the same inactive X → females are **mosaics**; males are **hemizygous**'],
            ['Mechanism', 'Starts at the **X inactivation center** (~1 Mb) and spreads; **XIST** long noncoding RNA coats the chromosome (beyond); intense **DNA methylation** and **histone deacetylation**'],
            ['Permanence', '**Permanent in somatic cells**; **reversed in the germline** (both Xs active in oocytes)'],
            ['Cytology', '**Barr body**: condensed inactive X at the nuclear membrane; number of Barr bodies = number of X − 1'],
            ['Escape', '**Pseudoautosomal region** genes (and ~15% of other X genes; beyond) stay active on both Xs'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'A timing inconsistency on slide 8',
          text: 'Slide 8 puts X inactivation at "7–10 days after fertilization (8–16 cell stage)." Those don\'t match: the 8–16-cell stage is about **day 3**. In humans, random X inactivation is established around the **late blastocyst/implantation** period (roughly days 5–12). For boards: it happens **early in embryonic development**, is random, and is clonally maintained.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why sex chromosome aneuploidies still cause disease',
          text: 'If every extra X were fully silenced, 47,XXY and 45,X would be phenotypically normal. They aren\'t, because **pseudoautosomal genes escape inactivation** and normal development needs **exactly two** active copies (X+X in females, X+Y in males). **SHOX** is the classic: one copy in **Turner** → short stature; three copies in **Klinefelter** → tall stature (beyond). Extra active escapee genes and early dosage effects before inactivation also contribute.',
        },
        { type: 'slide', n: 15, caption: 'Manifesting heterozygotes: lopsided (skewed) X inactivation.', identify: ['Random 50:50 inactivation (unaffected carrier)', 'Skewed inactivation (manifesting carrier)'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'When females get X-linked recessive diseases',
          items: [
            '**Skewed X inactivation**: by chance most cells inactivate the normal X → **manifesting heterozygote** (usually milder): DMD carriers with cardiomyopathy, hemophilia carriers with bleeding.',
            '**Turner syndrome (45,X)**: only one X, so effectively hemizygous like a male.',
            'Affected father × carrier mother → **½ of daughters affected**.',
            'X-autosome translocations that force the normal X to be inactivated (beyond).',
          ],
        },
      ],
    },
    {
      id: 'xlinked',
      title: 'X-linked, Y-linked and mitochondrial inheritance',
      nodes: [
        { type: 'svg', title: 'X-linked recessive pedigree', svg: xlrPed },
        {
          type: 'table',
          title: 'X-linked recessive crosses (lecture cases)',
          head: ['Parents', 'Sons', 'Daughters'],
          rows: [
            ['**Unaffected father × carrier mother**', '**50% affected**, 50% normal', '50% carriers, 50% normal'],
            ['**Affected father × unaffected mother**', '**All normal** (receive his Y)', '**All carriers** (receive his X)'],
            ['**Affected father × carrier mother**', '50% affected', '**50% affected**, 50% carriers'],
          ],
        },
        { type: 'slide', n: 12, caption: 'Case 1: unaffected father, carrier mother.', identify: ['Daughters: 50% carriers', 'Sons: 50% affected'] },
        { type: 'slide', n: 13, caption: 'Case 2: affected father, unaffected mother.', identify: ['Daughters: 100% carriers', 'Sons: 100% normal'] },
        { type: 'slide', n: 14, caption: 'Case 3: affected father, carrier mother.', identify: ['Daughters: 50% affected, 50% carriers', 'Sons: 50% affected'] },
        {
          type: 'table',
          title: 'X-linked recessive diseases (beyond lecture: "Be Wise, Fool\'s GOLD Heeds Silly HOPe")',
          head: ['Disease', 'Note'],
          rows: [
            ['**B**ruton agammaglobulinemia', 'BTK; no B cells'],
            ['**W**iskott-Aldrich', 'Eczema, thrombocytopenia, infections'],
            ['**F**abry', 'α-galactosidase A'],
            ['**G**6PD deficiency', 'Oxidant hemolysis'],
            ['**O**cular albinism', ''],
            ['**L**esch-Nyhan', 'HGPRT; self-mutilation, gout'],
            ['**D**uchenne (and Becker)', 'Dystrophin (lecture example)'],
            ['**H**unter', 'Iduronate-2-sulfatase'],
            ['**S**CID (IL-2Rγ)', 'Common γ chain'],
            ['**H**emophilia **A** and **B**', 'Factor VIII, IX (lecture example: A)'],
            ['**O**TC deficiency', 'Urea cycle; ↑ orotic acid'],
            ['Red-green color blindness', 'Lecture example'],
          ],
        },
        { type: 'svg', title: 'X-linked dominant pedigree', svg: xldPed },
        {
          type: 'list',
          title: 'X-linked dominant clues (lecture)',
          items: [
            'Females affected about **twice as often** as males (two chances to inherit the allele), unless the disease is lethal in males.',
            'Affected fathers **cannot** pass it to sons and pass it to **ALL daughters**.',
            'Affected mothers pass it to **50%** of sons and daughters.',
            'Example: **hypophosphatemic (vitamin D-resistant) rickets**: kidneys waste phosphate (PHEX → ↑ FGF23; beyond) → poor mineralization.',
            'Some XLD diseases are seen only in heterozygous females because hemizygous males die (**Rett syndrome**, **incontinentia pigmenti**; beyond).',
          ],
        },
        { type: 'slide', n: 16, caption: 'X-linked dominant pedigree patterns.', identify: ['Affected father: all daughters affected', 'No father-to-son transmission', 'Affected mother: 50% of each sex'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Fragile X: not cleanly dominant or recessive',
          text: 'The asterisk in the XLD pedigree note: **fragile X** (FMR1 CGG repeat) is often listed as X-linked dominant with reduced penetrance in females, and it shows **anticipation** through female transmission. It is the most common **inherited** cause of intellectual disability (macroorchidism, long face, large ears). Down syndrome is the most common genetic cause overall.',
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Y-linked and mitochondrial inheritance',
          head: ['Pattern', 'Clues', 'Examples'],
          rows: [
            ['**Y-linked (holandric)**', 'Passed **father → all sons**, never daughters; few genes, so rare', '**Y microdeletions (AZF region) → male infertility** (azoospermia); SRY'],
            ['**Mitochondrial**', 'Both sexes affected; **affected mothers → all children**; **affected fathers → none**; **large phenotypic variability**', '**MELAS**, **MERRF**, **LHON**, mitochondrial myopathy (beyond)'],
          ],
        },
        { type: 'svg', title: 'Mitochondrial pedigree', svg: mitoPed },
        { type: 'slide', n: 20, caption: 'mtDNA: ~16.5 kb circular genome, many copies; heteroplasmy drives variable severity.', identify: ['Circular double-stranded mtDNA', 'Heteroplasmy', 'High-ATP tissues affected'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Heteroplasmy and the threshold effect',
          items: [
            'Each cell has hundreds to thousands of mtDNA copies; mutant and normal copies can coexist (**heteroplasmy**).',
            'At cell division and in the egg (the **mitochondrial bottleneck**; beyond), copies segregate **randomly**, so siblings and tissues receive different mutant fractions.',
            'Disease appears when the mutant fraction exceeds a tissue\'s **threshold**; high-ATP tissues (brain, muscle, heart, retina, ear) cross it first → **variable expressivity**.',
            'mtDNA mutates faster than nuclear DNA because of nearby ROS and **limited** repair (not zero, as the slide implies).',
            'Muscle biopsy: **ragged red fibers** (beyond).',
          ],
        },
      ],
    },
    {
      id: 'imprinting',
      title: 'Genomic imprinting and uniparental disomy',
      nodes: [
        {
          type: 'p',
          text: 'Mendel predicts that, outside the sex chromosomes, it doesn\'t matter which parent an allele came from. For **imprinted** genes it does: one parent\'s copy is **transcriptionally silenced** (heavy **methylation**, especially at the 5′ end; histone **hypoacetylation**; blocked transcription factors), so normal people have **only one active copy**. Imprinting affects perhaps ~200 human genes. Like X inactivation it uses methylation; like sex-linked traits it can be traced to one parent.',
        },
        { type: 'svg', title: 'Prader-Willi and Angelman on 15q11–q13', svg: pwsSvg },
        { type: 'slide', n: 27, caption: 'Prader-Willi: the father\'s active copy is deleted; the mother\'s copy is silenced.', identify: ['Paternal 15: active PWS region deleted', 'Maternal 15: PWS region imprinted (inactive)', 'Result: no active PWS genes'] },
        { type: 'slide', n: 28, caption: 'Angelman: the mother\'s active copy is deleted; the father\'s copy is silenced.', identify: ['Maternal 15: active AS gene deleted', 'Paternal 15: AS gene imprinted', 'Result: no active AS gene'] },
        {
          type: 'table',
          head: ['Feature', 'Prader-Willi syndrome', 'Angelman syndrome'],
          rows: [
            ['Missing active copy', '**Paternal** (genes active only on paternal 15: SNRPN and others; RNA processing, neuronal development)', '**Maternal UBE3A** (active only on maternal 15 in **brain**; ubiquitin-mediated protein degradation)'],
            ['Deletion (~70%)', '**Paternal** 15q11–q13 deletion', '**Maternal** 15q11–q13 deletion'],
            ['Uniparental disomy', '**Maternal UPD** (~25%)', '**Paternal UPD** (~5%)'],
            ['Other causes', 'Imprinting center defects', '**UBE3A mutation** (~10%), imprinting defects'],
            ['Features', 'Neonatal **hypotonia**/poor feeding → **hyperphagia and obesity**, short stature, small hands and feet, **hypogonadism**, mild–moderate ID, compulsive behaviors (skin picking, hoarding)', '**Severe ID**, absent speech, **seizures**, **ataxic** gait, inappropriate **laughter**/happy demeanor ("happy puppet")'],
            ['Mnemonic', '**P**rader-Willi = **P**aternal missing', 'Mother is an **Angel** = **A**ngelman maternal missing'],
          ],
        },
        { type: 'slide', n: 33, caption: 'Potential causes of PWS (AS has the same categories, reversed).', identify: ['Paternal deletion', 'Maternal uniparental disomy', 'Imprinting defect'] },
        { type: 'slide', n: 34, caption: 'Uniparental disomy: one parent contributes both copies, the other none.', identify: ['Trisomy rescue', 'Both homologs from one parent'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'How uniparental disomy causes imprinting disease',
          items: [
            '**UPD**: both copies of a chromosome come from **one parent** (and none from the other). Usually from **trisomy rescue**: a trisomic embryo loses one copy; if the lost copy was the only one from the other parent, UPD results (beyond).',
            'The chromosome count and the DNA sequence are normal, but the **imprint pattern** isn\'t: **maternal UPD 15** = two silenced paternal-gene regions = **Prader-Willi**; **paternal UPD 15** = two silenced UBE3A copies = **Angelman**.',
            'Isodisomy (two identical copies) can also unmask a **recessive** disease from a carrier parent (beyond).',
            'Testing: **DNA methylation analysis** at 15q11–q13 detects deletion, UPD and imprinting defects in one test (beyond).',
          ],
        },
        {
          type: 'table',
          title: 'Beckwith-Wiedemann syndrome (11p15)',
          head: ['Feature', 'Detail'],
          rows: [
            ['Imprinted genes', '**IGF2** (paternally expressed growth factor) and **CDKN1C/H19** (maternally expressed growth restrainers)'],
            ['Overgrowth phenotype', '**Large for gestational age**, **neonatal hypoglycemia**, **hemihyperplasia** (asymmetric limb growth)'],
            ['EMG triad', '**E**xomphalos (omphalocele), **M**acroglossia, **G**igantism'],
            ['Tumors', '**Wilms tumor**, **hepatoblastoma** → abdominal ultrasound and AFP surveillance in early childhood (beyond)'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Beckwith-Wiedemann is usually too much paternal expression, not a deletion',
          text: 'Slide 35 says BWS "can be a deletion or uniparental disomy" and that the "deleted region includes IGF2." A deletion of IGF2 would cause **undergrowth**, the opposite phenotype. BWS comes from **excess paternal / too little maternal 11p15 expression**: most often **loss of methylation at the maternal imprinting center (KvDMR1/IC2)**, **paternal UPD of 11p15** (two active IGF2 copies), gain of methylation at H19/IC1, or maternal **CDKN1C** mutations. The result is **too much IGF2** and too little growth restraint → overgrowth and embryonal tumors. (The mirror-image condition, **Silver-Russell**, causes growth restriction.)',
        },
      ],
    },
    {
      id: 'anticipation',
      title: 'Anticipation and repeat expansion',
      nodes: [
        {
          type: 'p',
          text: '**Anticipation**: a genetic disorder appears **earlier and/or more severely** in each generation. Once dismissed as better diagnosis, it is now explained by **unstable repeat expansions** that grow when passed on. Larger repeats → earlier onset, more severe disease. Size, **location** (coding vs untranslated) and **which parent** transmits all matter. Repeat expansions now underlie at least 20 diseases.',
        },
        { type: 'slide', n: 37, caption: 'Myotonic dystrophy pedigree: earlier onset in each generation.', identify: ['Grandparent: late onset (cataracts only)', 'Parent: adult onset', 'Child: congenital/early onset'] },
        {
          type: 'table',
          title: 'Myotonic dystrophy type 1',
          head: ['Feature', 'Detail'],
          rows: [
            ['Inheritance', '**Autosomal dominant**; most common adult muscular dystrophy (~1 in 8,000)'],
            ['Gene', '**DMPK** (protein kinase) on **chromosome 19**'],
            ['Repeat', '**CTG** in the **3′ untranslated region**: normal 5–37; mild 50–100; full disease > 100 (up to thousands)'],
            ['Mechanism', 'Expanded RNA is **trapped in the nucleus** and sequesters splicing regulators (MBNL; beyond) → **mis-splicing of many other mRNAs** (chloride channel → myotonia; insulin receptor → insulin resistance): a **pleiotropic toxic-RNA** effect'],
            ['Features', 'Progressive weakness, **myotonia** (can\'t release a handshake), **cardiac arrhythmias/conduction block**, **testicular atrophy**, **insulin resistance**, **cataracts**, frontal balding, "hatchet" face (beyond)'],
            ['Parent of origin', 'Large, rapid (one-generation) expansions occur mainly through the **mother** → **congenital myotonic dystrophy** (neonatal hypotonia, respiratory failure)'],
          ],
        },
        { type: 'slide', n: 39, caption: 'DMPK CTG repeat ranges and the nuclear-RNA mechanism.', identify: ['Unaffected 5–37', 'Mild 50–100', 'Full > 100', 'CTG in 3′ UTR'] },
        { type: 'slide', n: 40, caption: 'Southern blot: normal (4–5 repeats) vs 175 and ~900 repeats in affected individuals.', identify: ['No expansion', '175 repeats', '~900 repeats'] },
        {
          type: 'table',
          title: 'Trinucleotide repeat diseases (beyond lecture)',
          head: ['Disease', 'Repeat', 'Inheritance', 'Expansion bias', 'Mnemonic'],
          rows: [
            ['**Huntington**', 'CAG (coding; polyglutamine)', 'AD', '**Paternal**', '**C**audate has less **A**Ch and **G**ABA'],
            ['**Myotonic dystrophy**', 'CTG (3′ UTR)', 'AD', '**Maternal**', '**C**ataracts, **T**oupee (balding), **G**onadal atrophy'],
            ['**Fragile X**', 'CGG (5′ UTR; hypermethylation silences FMR1)', 'X-linked', '**Maternal**', '**C**hin (long jaw), **G**iant **G**onads'],
            ['**Friedreich ataxia**', 'GAA (intron; ↓ frataxin)', '**AR**', '–', 'Ataxic **GAA**it'],
            ['**Spinocerebellar ataxias**', 'CAG', 'AD', 'Paternal', ''],
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'The Barr body is:',
      choices: [
        { text: 'The active X chromosome', why: 'The inactive one is condensed.' },
        { text: 'The condensed, inactivated X chromosome', why: 'Correct.' },
        { text: 'The Y chromosome', why: 'No.' },
        { text: 'A nucleolus', why: 'No.' },
        { text: 'A mitochondrial cluster', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Number of Barr bodies = number of X chromosomes − 1 (XXY has one).',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which statement about X inactivation is correct?',
      choices: [
        { text: 'The paternal X is always inactivated', why: 'Random in somatic cells (paternal-only in some placental tissues of other mammals).' },
        { text: 'The choice is random in each cell and then inherited by all its descendants', why: 'Correct.' },
        { text: 'It occurs in adult life', why: 'Early embryogenesis.' },
        { text: 'It is maintained in germ cells', why: 'Reversed in the germline.' },
        { text: 'All genes on the inactive X are silenced', why: 'Pseudoautosomal and some other genes escape.' },
      ],
      answer: 1,
      explanation: 'Females are mosaics of cells with maternal or paternal X active.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'A man with hemophilia A has children with a woman who is not a carrier. What are the risks for their children?',
      choices: [
        { text: '50% of sons affected', why: 'Sons receive his Y.' },
        { text: 'All daughters are carriers; no sons affected', why: 'Correct.' },
        { text: 'All children affected', why: 'No.' },
        { text: '25% of all children affected', why: 'AR thinking.' },
        { text: 'All sons are carriers', why: 'Males can\'t be carriers of XLR.' },
      ],
      answer: 1,
      explanation: 'His X goes to every daughter; his Y goes to every son.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which pedigree feature is characteristic of X-linked dominant inheritance?',
      choices: [
        { text: 'Affected fathers pass the trait to all sons', why: 'Y-linked.' },
        { text: 'Affected fathers pass the trait to all daughters and no sons', why: 'Correct.' },
        { text: 'Only males are affected', why: 'Females more commonly.' },
        { text: 'Affected mothers pass it to all children', why: 'Mitochondrial.' },
        { text: 'It skips generations', why: 'More typical of recessive traits.' },
      ],
      answer: 1,
      explanation: 'E.g., hypophosphatemic rickets.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Mitochondrial disorders are transmitted:',
      choices: [
        { text: 'From fathers to all sons', why: 'Y-linked.' },
        { text: 'From affected mothers to all children; never from fathers', why: 'Correct.' },
        { text: 'From either parent with 50% risk', why: 'Autosomal dominant.' },
        { text: 'Only to daughters', why: 'Both sexes.' },
        { text: 'Only when both parents carry it', why: 'AR.' },
      ],
      answer: 1,
      explanation: 'Mitochondria come from the egg; severity varies with heteroplasmy.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The coexistence of normal and mutant mtDNA within a cell is called:',
      choices: [
        { text: 'Homoplasmy', why: 'All copies identical.' },
        { text: 'Heteroplasmy', why: 'Correct.' },
        { text: 'Heterodisomy', why: 'UPD of two different homologs.' },
        { text: 'Mosaicism', why: 'Different cell lines; related but not the term.' },
        { text: 'Hemizygosity', why: 'One copy of an X gene in males.' },
      ],
      answer: 1,
      explanation: 'The mutant fraction determines whether a tissue crosses its threshold.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Prader-Willi syndrome results from loss of expression of genes on which chromosome copy?',
      choices: [
        { text: 'Maternal 15', why: 'Angelman.' },
        { text: 'Paternal 15', why: 'Correct.' },
        { text: 'Paternal 11', why: 'Beckwith-Wiedemann region.' },
        { text: 'Maternal 7', why: 'Silver-Russell (maternal UPD 7).' },
        { text: 'X chromosome', why: 'No.' },
      ],
      answer: 1,
      explanation: 'PWS genes are active only on the paternal 15q11–q13.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Maternal uniparental disomy of chromosome 15 causes:',
      choices: [
        { text: 'Angelman syndrome', why: 'Paternal UPD 15.' },
        { text: 'Prader-Willi syndrome', why: 'Correct.' },
        { text: 'Beckwith-Wiedemann syndrome', why: 'Paternal UPD 11.' },
        { text: 'Turner syndrome', why: 'Monosomy X.' },
        { text: 'No disease, because the chromosome number is normal', why: 'Imprint pattern is abnormal.' },
      ],
      answer: 1,
      explanation: 'Two maternal copies = no active paternal genes.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The gene responsible for Angelman syndrome encodes:',
      choices: [
        { text: 'A ubiquitin ligase (UBE3A)', why: 'Correct.' },
        { text: 'IGF2', why: 'Beckwith-Wiedemann.' },
        { text: 'DMPK', why: 'Myotonic dystrophy.' },
        { text: 'FMR1', why: 'Fragile X.' },
        { text: 'Dystrophin', why: 'DMD.' },
      ],
      answer: 0,
      explanation: 'UBE3A is expressed only from the maternal allele in neurons.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The myotonic dystrophy mutation is a:',
      choices: [
        { text: 'CAG repeat in the coding region of HTT', why: 'Huntington.' },
        { text: 'CTG repeat in the 3′ UTR of DMPK on chromosome 19', why: 'Correct.' },
        { text: 'CGG repeat in the 5′ UTR of FMR1', why: 'Fragile X.' },
        { text: 'GAA repeat in frataxin', why: 'Friedreich ataxia.' },
        { text: 'Deletion in dystrophin', why: 'DMD.' },
      ],
      answer: 1,
      explanation: 'Toxic RNA traps splicing factors in the nucleus.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Anticipation is best explained by:',
      choices: [
        { text: 'Better diagnosis in recent generations', why: 'The old (rejected) explanation.' },
        { text: 'Expansion of unstable repeat sequences between generations', why: 'Correct.' },
        { text: 'X inactivation', why: 'Not the mechanism.' },
        { text: 'Heteroplasmy', why: 'Mitochondrial variability.' },
        { text: 'Locus heterogeneity', why: 'Different genes.' },
      ],
      answer: 1,
      explanation: 'Larger repeats → earlier, more severe disease.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Y-chromosome microdeletions are most often associated with:',
      choices: [
        { text: 'Hemophilia', why: 'X-linked.' },
        { text: 'Male infertility (azoospermia/oligospermia)', why: 'Correct.' },
        { text: 'Color blindness', why: 'X-linked.' },
        { text: 'Mitochondrial myopathy', why: 'mtDNA.' },
        { text: 'Turner syndrome', why: 'No Y involved.' },
      ],
      answer: 1,
      explanation: 'AZF region genes are needed for spermatogenesis; transmitted father → son (often via ART).',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 6-year-old boy has Duchenne muscular dystrophy. His mother has mild calf hypertrophy, CK 3× normal and an early dilated cardiomyopathy. Her other X chromosome is normal. What best explains her findings?',
      choices: [
        { text: 'She has Turner syndrome', why: 'She has two X chromosomes.' },
        { text: 'Skewed X inactivation, with the normal X silenced in most muscle cells', why: 'Correct.' },
        { text: 'Autosomal dominant inheritance', why: 'DMD is X-linked recessive.' },
        { text: 'Uniparental disomy', why: 'Not relevant.' },
        { text: 'Mitochondrial heteroplasmy', why: 'Not relevant.' },
      ],
      answer: 1,
      explanation: '**Manifesting heterozygote**: carriers need cardiac surveillance.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 14-year-old girl has short stature, primary amenorrhea, a webbed neck and a bicuspid aortic valve. She also has hemophilia A, which is unusual in a girl. What best explains the hemophilia?',
      choices: [
        { text: 'She is a manifesting heterozygote with skewed inactivation', why: 'Possible, but her karyotype explains it more simply.' },
        { text: '45,X: with one X she is hemizygous for the factor VIII mutation, like a male', why: 'Correct.' },
        { text: 'Autosomal recessive hemophilia', why: 'Hemophilia A is X-linked.' },
        { text: 'Paternal UPD 15', why: 'Angelman.' },
        { text: 'Mitochondrial inheritance', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lecture: females with Turner syndrome can be affected by XLR diseases automatically. Short stature from SHOX haploinsufficiency.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 3-year-old boy was floppy and fed poorly as a newborn; now he eats constantly, steals food and is obese. He has small hands and feet, almond-shaped eyes and undescended testes. Methylation studies show only a maternal pattern at 15q11–q13, and FISH shows no deletion. What is the mechanism?',
      choices: [
        { text: 'Paternal deletion of 15q11–q13', why: 'FISH would show it.' },
        { text: 'Maternal uniparental disomy 15', why: 'Correct.' },
        { text: 'Paternal UPD 15', why: 'Angelman.' },
        { text: 'UBE3A mutation', why: 'Angelman.' },
        { text: 'CGG repeat expansion', why: 'Fragile X.' },
      ],
      answer: 1,
      explanation: '**Prader-Willi**: maternal-only methylation pattern without deletion = maternal UPD (~25%); associated with advanced maternal age (trisomy rescue).',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 4-year-old girl has severe developmental delay, no words, seizures with a characteristic EEG, an ataxic gait with jerky movements, and frequent, easily provoked laughter. Which is the most likely genetic finding?',
      choices: [
        { text: 'Paternal 15q11–q13 deletion', why: 'Prader-Willi.' },
        { text: 'Maternal 15q11–q13 deletion', why: 'Correct.' },
        { text: 'Maternal UPD 15', why: 'Prader-Willi.' },
        { text: 'Trisomy 21', why: 'Different features.' },
        { text: 'DMPK expansion', why: 'Myotonic dystrophy.' },
      ],
      answer: 1,
      explanation: '**Angelman**: loss of maternal UBE3A (~70% maternal deletion).',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A newborn weighs 5.1 kg, has an omphalocele, a large protruding tongue and one leg longer than the other. On day 1 his glucose is 28 mg/dL. Which surveillance is most important in early childhood?',
      choices: [
        { text: 'Annual echocardiography', why: 'Not the main risk.' },
        { text: 'Abdominal ultrasound (and AFP) for Wilms tumor and hepatoblastoma', why: 'Correct.' },
        { text: 'Hearing tests only', why: 'Not the key risk.' },
        { text: 'Ophthalmology for lens dislocation', why: 'Marfan.' },
        { text: 'Serum CK', why: 'Muscular dystrophy.' },
      ],
      answer: 1,
      explanation: '**Beckwith-Wiedemann** (11p15 imprinting, ↑ IGF2): overgrowth, EMG triad, hypoglycemia, embryonal tumors.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 35-year-old woman has bilateral cataracts, frontal balding, distal weakness, and can\'t let go after a handshake. ECG shows first-degree AV block. Her newborn son is profoundly hypotonic and needs ventilation. Which statement explains the son\'s severity?',
      choices: [
        { text: 'Paternal imprinting of DMPK', why: 'Not an imprinting disorder.' },
        { text: 'Large CTG repeat expansion during maternal transmission (anticipation)', why: 'Correct.' },
        { text: 'Autosomal recessive inheritance from both parents', why: 'AD.' },
        { text: 'Mitochondrial heteroplasmy', why: 'Not mtDNA.' },
        { text: 'X-linked inheritance', why: 'Chromosome 19.' },
      ],
      answer: 1,
      explanation: '**Congenital myotonic dystrophy** arises almost exclusively through maternal transmission of a massively expanded CTG repeat.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 19-year-old man has sudden painless vision loss in one eye, then the other eye 2 months later. His mother\'s brother had the same problem; his mother and sister have normal vision. Genetic testing finds a mitochondrial ND4 mutation. What is the risk to his future children?',
      choices: [
        { text: '50%', why: 'Autosomal dominant reasoning.' },
        { text: 'Essentially zero from him, because fathers don\'t transmit mtDNA', why: 'Correct.' },
        { text: '100%', why: 'Only from an affected/carrier mother.' },
        { text: '25%', why: 'AR reasoning.' },
        { text: 'All sons affected', why: 'Not Y-linked.' },
      ],
      answer: 1,
      explanation: '**LHON**: maternal inheritance with incomplete penetrance (male predominance). His mother and sister likely carry the mutation (unaffected carriers).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 2-year-old boy has bowed legs, short stature and dental abscesses. Serum phosphate is low, calcium is normal, PTH is normal and alkaline phosphatase is high. His father and his sister have the same condition; his mother does not. Which statement is FALSE about this pedigree?',
      choices: [
        { text: 'It could be X-linked dominant if the father passed it to the daughter', why: 'True statement: father → daughter is expected.' },
        { text: 'An X-linked dominant gene from the father explains the son\'s disease', why: 'Correct (this is the false statement): a father can\'t pass an X-linked allele to his son; the son\'s disease points to autosomal dominant inheritance or a new mutation.' },
        { text: 'The renal phosphate wasting can be due to elevated FGF23', why: 'True (PHEX → FGF23).' },
        { text: 'Calcitriol and phosphate are used in treatment', why: 'True (burosumab also).' },
        { text: 'Male-to-male transmission argues against X-linkage', why: 'True.' },
      ],
      answer: 1,
      explanation: 'Classic hypophosphatemic rickets is X-linked dominant (PHEX), but **father → son** transmission rules out X-linkage; autosomal dominant forms (FGF23 gain of function) exist.',
      omm: false,
    },
  ],
}
