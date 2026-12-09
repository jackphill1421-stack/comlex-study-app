// Source: ANATOMY/01EMB_Inroduction to Human Development..pptx — Dr. Ehab Ishteiwy, MD (31 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const periodsSvg = `
<svg viewBox="0 0 680 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Timeline of prenatal development: weeks 1 and 2 of cell division, the embryonic period in weeks 3 to 8, and the fetal period from week 9 to birth, with gestational age two weeks ahead">
<style>
.pd-t{fill:var(--ink);font-size:13px;font-weight:700}
.pd-s{fill:var(--muted);font-size:11px}
.pd-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<text class="pd-t" x="340" y="18" text-anchor="middle">Prenatal periods (weeks after fertilization)</text>
<rect x="20" y="40" width="90" height="48" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="pd-b" x="65" y="60" text-anchor="middle">Weeks 1–2</text>
<text class="pd-s" x="65" y="76" text-anchor="middle">cell division</text>
<rect x="112" y="40" width="200" height="48" rx="8" fill="var(--fill4)" stroke="var(--c6)" stroke-width="1.5"/>
<text class="pd-b" x="212" y="60" text-anchor="middle" fill="var(--c6)">EMBRYONIC: weeks 3–8</text>
<text class="pd-s" x="212" y="76" text-anchor="middle">organogenesis = most sensitive</text>
<rect x="314" y="40" width="346" height="48" rx="8" fill="var(--fill2)" stroke="var(--c1)" stroke-width="1.5"/>
<text class="pd-b" x="487" y="60" text-anchor="middle" fill="var(--c1)">FETAL: week 9 to birth (~38 wk)</text>
<text class="pd-s" x="487" y="76" text-anchor="middle">growth and maturation of organs</text>
<line x1="20" y1="104" x2="660" y2="104" stroke="var(--ink)" stroke-width="1.5"/>
<text class="pd-s" x="20" y="120">0 (fertilization)</text>
<text class="pd-s" x="112" y="120" text-anchor="middle">2</text>
<text class="pd-s" x="314" y="120" text-anchor="middle">8</text>
<text class="pd-s" x="660" y="120" text-anchor="end">38</text>
<rect x="20" y="134" width="640" height="30" rx="8" fill="var(--fill3)" stroke="var(--c3)"/>
<text class="pd-s" x="340" y="153" text-anchor="middle">Obstetric (gestational) age counts from the last menstrual period: about 2 weeks AHEAD (birth ≈ 40 weeks LMP)</text>
<text class="pd-b" x="20" y="190">Postnatal:</text>
<text class="pd-s" x="92" y="190">neonate birth–1 month · infant 1–12 months · childhood to puberty · puberty</text>
<text class="pd-s" x="20" y="210">Conceptus = embryo/fetus + placenta and membranes; zygote = the single totipotent fertilized cell</text>
</svg>`

const gametoSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Spermatogenesis and oogenesis side by side, showing the cell stages, timing and meiotic arrest points">
<style>
.gm-t{fill:var(--ink);font-size:13px;font-weight:700}
.gm-s{fill:var(--muted);font-size:11px}
.gm-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.gm-h{font-size:12px;font-weight:700}
.gm-ln{stroke:var(--line);stroke-width:1.5}
</style>
<defs><marker id="gm-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="var(--line)"/></marker></defs>
<text class="gm-t" x="340" y="18" text-anchor="middle">Gametogenesis: same meiosis, very different timing</text>
<text class="gm-h" x="170" y="42" text-anchor="middle" fill="var(--c1)">MALE (begins at puberty)</text>
<text class="gm-h" x="510" y="42" text-anchor="middle" fill="var(--c6)">FEMALE (begins before birth)</text>
<g>
<rect x="60" y="54" width="220" height="30" rx="8" fill="var(--fill2)" stroke="var(--c1)"/>
<text class="gm-b" x="170" y="74" text-anchor="middle">Spermatogonia (2n) · mitosis</text>
<line class="gm-ln" x1="170" y1="84" x2="170" y2="100" marker-end="url(#gm-ar)"/>
<rect x="60" y="102" width="220" height="30" rx="8" fill="var(--fill2)" stroke="var(--c1)"/>
<text class="gm-b" x="170" y="122" text-anchor="middle">Primary spermatocyte (2n, 4C)</text>
<text class="gm-s" x="170" y="146" text-anchor="middle">prophase I ~22 days → meiosis I</text>
<line class="gm-ln" x1="170" y1="150" x2="170" y2="166" marker-end="url(#gm-ar)"/>
<rect x="60" y="168" width="220" height="30" rx="8" fill="var(--fill2)" stroke="var(--c1)"/>
<text class="gm-b" x="170" y="188" text-anchor="middle">2 secondary spermatocytes (n)</text>
<line class="gm-ln" x1="170" y1="198" x2="170" y2="214" marker-end="url(#gm-ar)"/>
<rect x="60" y="216" width="220" height="30" rx="8" fill="var(--fill2)" stroke="var(--c1)"/>
<text class="gm-b" x="170" y="236" text-anchor="middle">4 spermatids (n) · meiosis II</text>
<line class="gm-ln" x1="170" y1="246" x2="170" y2="262" marker-end="url(#gm-ar)"/>
<rect x="60" y="264" width="220" height="30" rx="8" fill="var(--fill3)" stroke="var(--c3)"/>
<text class="gm-b" x="170" y="284" text-anchor="middle">4 spermatozoa (spermiogenesis)</text>
<text class="gm-s" x="170" y="314" text-anchor="middle">Continuous; 4 functional gametes each</text>
</g>
<g>
<rect x="400" y="54" width="220" height="30" rx="8" fill="var(--fill4)" stroke="var(--c6)"/>
<text class="gm-b" x="510" y="74" text-anchor="middle">Oogonia (2n) · mitosis, fetal life</text>
<line class="gm-ln" x1="510" y1="84" x2="510" y2="100" marker-end="url(#gm-ar)"/>
<rect x="400" y="102" width="220" height="30" rx="8" fill="var(--fill4)" stroke="var(--c6)"/>
<text class="gm-b" x="510" y="122" text-anchor="middle">Primary oocyte (2n, 4C)</text>
<text class="gm-s" x="510" y="146" text-anchor="middle">ARREST 1: diplotene of prophase I, birth → puberty</text>
<line class="gm-ln" x1="510" y1="150" x2="510" y2="166" marker-end="url(#gm-ar)"/>
<rect x="400" y="168" width="220" height="30" rx="8" fill="var(--fill4)" stroke="var(--c6)"/>
<text class="gm-b" x="510" y="188" text-anchor="middle">Secondary oocyte (n) + 1st polar body</text>
<text class="gm-s" x="510" y="212" text-anchor="middle">ARREST 2: metaphase II until fertilization</text>
<line class="gm-ln" x1="510" y1="216" x2="510" y2="262" marker-end="url(#gm-ar)"/>
<text class="gm-s" x="518" y="244">sperm entry → meiosis II</text>
<rect x="400" y="264" width="220" height="30" rx="8" fill="var(--fill3)" stroke="var(--c3)"/>
<text class="gm-b" x="510" y="284" text-anchor="middle">Mature oocyte + 2nd polar body</text>
<text class="gm-s" x="510" y="314" text-anchor="middle">1 functional gamete; polar bodies degenerate</text>
</g>
</svg>`

const imprintSvg = `
<svg viewBox="0 0 680 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Genomic imprinting at chromosome 15q11-13: Prader-Willi from loss of the paternal copy and Angelman from loss of the maternal copy">
<style>
.ip-t{fill:var(--ink);font-size:13px;font-weight:700}
.ip-s{fill:var(--muted);font-size:11px}
.ip-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<text class="ip-t" x="340" y="18" text-anchor="middle">Chromosome 15q11–q13: which parent's copy is missing?</text>
<rect x="20" y="36" width="310" height="174" rx="12" fill="var(--fill2)" stroke="var(--c1)" stroke-width="1.5"/>
<text class="ip-b" x="175" y="58" text-anchor="middle" fill="var(--c1)">PRADER-WILLI: PATERNAL loss</text>
<rect x="44" y="72" width="120" height="20" rx="10" fill="var(--fill5)" stroke="var(--line)" stroke-dasharray="4 3"/>
<text class="ip-s" x="104" y="86" text-anchor="middle">Dad's 15: deleted</text>
<rect x="186" y="72" width="120" height="20" rx="10" fill="var(--fill4)" stroke="var(--c6)"/>
<text class="ip-s" x="246" y="86" text-anchor="middle">Mom's 15: silenced</text>
<text class="ip-s" x="34" y="114">Normally only the paternal genes here are active.</text>
<text class="ip-s" x="34" y="130">Loss of Dad's copy → no working copy.</text>
<text class="ip-b" x="34" y="156">Hypotonia (floppy infant, poor feeding)</text>
<text class="ip-b" x="34" y="174">→ hyperphagia, obesity</text>
<text class="ip-b" x="34" y="192">Hypogonadism, undescended testes, ID</text>
<rect x="350" y="36" width="310" height="174" rx="12" fill="var(--fill4)" stroke="var(--c6)" stroke-width="1.5"/>
<text class="ip-b" x="505" y="58" text-anchor="middle" fill="var(--c6)">ANGELMAN: MATERNAL loss</text>
<rect x="374" y="72" width="120" height="20" rx="10" fill="var(--fill2)" stroke="var(--c1)"/>
<text class="ip-s" x="434" y="86" text-anchor="middle">Dad's UBE3A: silenced</text>
<rect x="516" y="72" width="120" height="20" rx="10" fill="var(--fill5)" stroke="var(--line)" stroke-dasharray="4 3"/>
<text class="ip-s" x="576" y="86" text-anchor="middle">Mom's 15: deleted</text>
<text class="ip-s" x="364" y="114">In neurons only the maternal UBE3A is active.</text>
<text class="ip-s" x="364" y="130">Loss of Mom's copy → no working copy.</text>
<text class="ip-b" x="364" y="156">Severe ID, no speech, ataxic gait</text>
<text class="ip-b" x="364" y="174">Inappropriate, prolonged laughter</text>
<text class="ip-b" x="364" y="192">Seizures ("happy puppet")</text>
</svg>`

export default {
  summary: [
    'Prenatal periods (counted from fertilization): **weeks 1–2** cell division and implantation, **embryonic period weeks 3–8** (organogenesis: the most teratogen-sensitive window), **fetal period week 9 to birth** (growth and maturation). Clinical **gestational age** runs ~2 weeks ahead (from the LMP).',
    '**Meiosis I** pairs and separates **homologous chromosomes** (synapsis, **crossing over** at chiasmata); **meiosis II** separates sister chromatids without new DNA replication → 4 haploid cells. **Nondisjunction** → trisomy (47) or monosomy (45); mitotic nondisjunction → **mosaicism**.',
    '**Trisomy 21** is ~95% meiotic nondisjunction, mostly **maternal**; risk rises with maternal age (1/2000 under 25 → 1/300 at 35 → 1/100 at 40). **Cri-du-chat** = deletion of **5p**. **Prader-Willi** (paternal 15q deletion) and **Angelman** (maternal 15q deletion) show **genomic imprinting**.',
    '**Primordial germ cells** form in the **epiblast** (week 2), pass through the **primitive streak**, sit in the **yolk sac wall**, and migrate to the **gonadal ridges** by the **end of week 5**. Strays may form **teratomas** (all three germ layers), the classic neonatal one being **sacrococcygeal**.',
    '**Oocytes** start meiosis before birth and **arrest in prophase I (diplotene)** until puberty, then (after ovulation) in **metaphase II** until fertilization; 1 oocyte + polar bodies. **Spermatogenesis** begins at puberty, is continuous, and yields 4 sperm; **spermiogenesis** remodels spermatids (acrosome, condensed nucleus, mitochondria-filled midpiece, tail). **LH → Leydig → testosterone; FSH → Sertoli**.',
  ],
  sections: [
    {
      id: 'periods',
      title: 'Why embryology matters and developmental periods',
      nodes: [
        {
          type: 'p',
          text: 'Embryology follows development from fertilization to birth. It explains **normal anatomy** (why a nerve or vessel takes an odd route), **variants** and **birth defects**. **Teratology** studies birth defects and their causes (genetic or environmental). Clinically it underpins obstetrics, pediatrics, fetal and pediatric surgery, and stem-cell therapy.',
        },
        { type: 'svg', title: 'Prenatal and postnatal periods', svg: periodsSvg },
        {
          type: 'table',
          title: 'Key terms',
          head: ['Term', 'Meaning'],
          rows: [
            ['**Zygote**', 'Single **totipotent** cell formed at fertilization; can form a whole human and the placenta'],
            ['**Conceptus**', 'Everything derived from the zygote: **embryo/fetus + placenta and fetal membranes**'],
            ['**Embryo**', 'Weeks **3–8**: all major organ systems form'],
            ['**Fetus**', 'Week **9 to birth**'],
            ['**Neonate / infant**', 'Birth–1 month / 1–12 months'],
            ['**Puberty**', 'Reproductive organs mature; procreation becomes possible'],
          ],
          caption: 'Embryos are described with dorsal/ventral and cranial/caudal (not anterior/superior), because the embryo is curved. The median, sagittal, transverse and frontal planes are used as in adults.',
        },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The lecture writes "weeks 3 to 8 **gestation**." Embryology texts count weeks **after fertilization** (developmental age). Obstetricians count **gestational age from the first day of the last menstrual period**, which is about **2 weeks more**. So the embryonic period is roughly **weeks 5–10 of gestation** on a pregnancy calendar. Board questions usually signal which clock they mean ("weeks after conception" vs "weeks of gestation/LMP").',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Weeks 1–2: "all-or-none" period.** A toxic exposure either kills the conceptus or it recovers fully (cells are still interchangeable).',
            '**Weeks 3–8**: **highest risk for major malformations** (organogenesis).',
            '**Fetal period**: exposures mainly cause **growth restriction and functional defects** (brain, ears, genitalia still maturing).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'division',
      title: 'Mitosis and meiosis',
      nodes: [
        {
          type: 'table',
          title: 'Phases of mitosis (DNA already replicated)',
          head: ['Phase', 'Events'],
          rows: [
            ['**Prophase**', 'Chromosomes coil and condense (sister chromatids joined at the **centromere**); nuclear envelope breaks down; centrosomes move to opposite poles'],
            ['**Prometaphase**', 'Chromatids distinguishable; chromosomes oscillate as spindle microtubules attach (kinetochores)'],
            ['**Metaphase**', 'Chromosomes line up at the **equator**'],
            ['**Anaphase**', 'Sister chromatids pulled to opposite poles'],
            ['**Telophase**', 'Chromosomes uncoil; nuclear envelopes re-form; cytokinesis'],
          ],
        },
        {
          type: 'table',
          title: 'Mitosis vs meiosis',
          head: ['', 'Mitosis', 'Meiosis'],
          rows: [
            ['**Divisions**', '1', '**2** (meiosis I and II)'],
            ['**Pairing of homologs**', 'No', '**Synapsis** in prophase I'],
            ['**Crossing over**', 'No', 'Yes: **chiasmata** between homologs'],
            ['**Separates**', 'Sister chromatids', 'Meiosis I: **homologs** (reductional); meiosis II: sister chromatids'],
            ['**Products**', '2 identical **diploid** cells', '**4 haploid** cells, genetically different'],
            ['**Function**', 'Growth and repair', 'Gametes; genetic variability'],
          ],
        },
        { type: 'slide', n: 11, caption: 'Crossing over between homologous chromosomes in meiosis I.', identify: ['Homologous pair (synapsis)', 'Chiasma (X-shaped point of exchange)', 'Recombinant chromatids'] },
        {
          type: 'list',
          title: 'Where genetic variability comes from',
          items: [
            '**Crossing over** redistributes segments between maternal and paternal homologs.',
            '**Random (independent) assortment** of homologs into daughter cells.',
            'Each gamete is **haploid (23)**; the diploid number (46) is restored at fertilization.',
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The lecture places crossing over "between prophase I and metaphase I." Crossing over happens **during prophase I** (at the **pachytene** stage, while homologs are synapsed). The **chiasmata** that mark it are seen later in prophase I (diplotene) and hold homologs together until anaphase I.',
          ],
        },
      ],
    },
    {
      id: 'chromosomes',
      title: 'Chromosomal abnormalities',
      nodes: [
        {
          type: 'p',
          text: 'Chromosomal errors are a major cause of **birth defects and miscarriage**. They are either **numerical** (wrong number of chromosomes) or **structural** (breakage and rearrangement).',
        },
        { type: 'slide', n: 14, caption: 'Nondisjunction in meiosis I vs meiosis II.', identify: ['Normal meiosis', 'Nondisjunction in meiosis I', 'Nondisjunction in meiosis II', 'Trisomic and monosomic gametes'] },
        {
          type: 'list',
          title: 'Numerical abnormalities',
          items: [
            '**Nondisjunction**: a homologous pair (meiosis I) or sister chromatids (meiosis II) fail to separate, so one daughter cell gets both and the other none.',
            'Fertilization of that gamete gives **47 chromosomes (trisomy)** or **45 (monosomy)**.',
            '**Mitotic** nondisjunction after fertilization gives **mosaicism**: a mix of normal and abnormal cell lines (usually milder).',
          ],
        },
        {
          type: 'table',
          title: 'Trisomy 21 (Down syndrome)',
          head: ['Feature', 'Details'],
          rows: [
            ['**Cause**', '~**95% meiotic nondisjunction**; most of these occur during **oocyte** formation (lecture: 75%)'],
            ['**Features**', 'Growth retardation; intellectual disability (variable); **epicanthal folds, flat broad face**; **cardiac defects**; **single transverse palmar crease**'],
            ['**Maternal age risk**', '**1 in 2000** under 25 → **1 in 300 at 35** → **1 in 100 at 40**'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Other causes of Down syndrome: **Robertsonian translocation** (~4%, e.g., t(14;21); can be **inherited**, so test parents) and **mosaicism** (~1%, milder).',
            'High-yield associations: **endocardial cushion (AV septal) defect**, **duodenal atresia** ("double bubble"), Hirschsprung disease, **ALL/AML**, early **Alzheimer** disease (APP gene on 21), **atlantoaxial instability**, hypothyroidism.',
            'First-trimester screen: **↑ nuchal translucency, ↑ β-hCG, ↓ PAPP-A**. Quad screen: **↓ AFP, ↑ β-hCG, ↓ estriol, ↑ inhibin A**.',
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Structural abnormalities (chromosome breakage)',
          head: ['Condition', 'Defect', 'Features'],
          rows: [
            ['**Cri-du-chat**', 'Partial deletion of the **short arm of chromosome 5 (5p−)**', 'High-pitched **cat-like cry**, **microcephaly**, intellectual disability, **congenital heart disease**'],
            ['**Prader-Willi**', '**Microdeletion** of **paternal** 15q11–13', 'Hypotonia, obesity (hyperphagia), intellectual disability, **hypogonadism**, undescended testes'],
            ['**Angelman**', '**Microdeletion** of **maternal** 15q11–13', 'Intellectual disability, **cannot speak**, poor motor development, **unprovoked, prolonged laughter**'],
          ],
          caption: 'Breaks may be linked to environmental factors (viruses, radiation, drugs), but the evidence is inconclusive. A microdeletion is < 5 million base pairs spanning several contiguous genes.',
        },
        { type: 'svg', title: 'Imprinting at 15q11–q13', svg: imprintSvg },
        {
          type: 'callout',
          variant: 'mechanism',
          items: [
            '**Genomic imprinting** explains why the **same deletion** causes **two different syndromes**. At 15q11–13, some genes are expressed **only from the father\'s copy** (Prader-Willi genes) and **UBE3A only from the mother\'s copy** (in neurons). The other parent\'s copy is methylated and silent, so losing the one active copy leaves no working gene.',
            'The same result follows from **uniparental disomy**: two maternal 15s (no paternal copy) → **Prader-Willi**; two paternal 15s → **Angelman**.',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          items: [
            '**P**rader-Willi = **P**aternal deletion. **A**ngel**M**an = **M**aternal deletion ("**M**om\'s **A**ngel").',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'pgc',
      title: 'Primordial germ cells and teratomas',
      nodes: [
        {
          type: 'p',
          text: 'Gametes do not arise in the gonad; they arrive there. **Primordial germ cells (PGCs)** are set aside early, migrate a long way, and only then begin gametogenesis to halve their chromosome number and mature.',
        },
        {
          type: 'list',
          title: 'Migratory pathway of PGCs',
          items: [
            '**Week 2**: formed in the **epiblast**.',
            '**Week 3**: move through the **primitive streak** during gastrulation and settle in the **wall of the yolk sac**.',
            '**Week 4**: migrate toward the developing gonads (along the dorsal mesentery of the hindgut).',
            '**End of week 5**: arrive at the **gonadal (genital) ridges**.',
          ],
        },
        { type: 'slide', n: 18, caption: 'PGCs in the yolk sac wall and their migration to the gonadal ridges.', identify: ['Yolk sac wall', 'Allantois', 'Hindgut', 'Genital ridge'] },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Teratomas** contain tissue from **all three germ layers** (hair, teeth, cartilage, neural tissue, gut). Proposed origins: **PGCs that strayed** from their path, or **epiblast cells** (which give rise to all 3 germ layers during gastrulation).',
            '**Sacrococcygeal teratoma** is the most common tumor of the newborn: a mass at the **base of the coccyx** (remnant of the **primitive streak**), more common in **girls**.',
            'In adults: ovarian **mature cystic teratoma ("dermoid cyst")**, the most common ovarian germ cell tumor, with hair and teeth.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          items: [
            'The details that sacrococcygeal teratomas come from primitive-streak remnants, are more common in girls, and that ovarian dermoids are the most common ovarian germ cell tumor are board facts not on the slides.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'gametogenesis',
      title: 'Gametogenesis',
      nodes: [
        { type: 'svg', title: 'Spermatogenesis vs oogenesis', svg: gametoSvg },
        {
          type: 'list',
          title: 'Spermatogenesis (begins at puberty)',
          items: [
            'At birth, PGCs sit in the **sex cords** surrounded by supporting cells that become **Sertoli (sustentacular) cells**. Shortly before puberty, the cords gain a lumen (**seminiferous tubules**) and PGCs give rise to **spermatogonial stem cells**.',
            '**Type A spermatogonia** stay on the basement membrane and **maintain the germ line**; **type B** move toward the lumen and become **primary spermatocytes**.',
            'Primary spermatocytes spend a **prolonged prophase (~22 days)**, then finish meiosis I quickly → **secondary spermatocytes** → meiosis II → **haploid spermatids**.',
            '**Sertoli cells** support, protect and nourish germ cells and help release mature sperm.',
          ],
        },
        { type: 'slide', n: 22, caption: 'Spermatogenesis in the seminiferous tubule.', identify: ['Type A and B spermatogonia', 'Primary spermatocyte', 'Secondary spermatocytes', 'Spermatids', 'Sertoli cell'] },
        {
          type: 'table',
          title: 'Spermiogenesis: spermatid → spermatozoon',
          head: ['Change', 'Purpose'],
          rows: [
            ['**Acrosome** forms (covers half the nucleus)', 'Enzymes to penetrate the corona and zona pellucida'],
            ['**Nucleus condenses**', 'Compact, streamlined head'],
            ['**Neck, middle piece and tail** form', 'Middle piece holds the **mitochondria**; tail (flagellum) for motility'],
            ['**Most cytoplasm shed**', 'Residual bodies phagocytosed by Sertoli cells'],
          ],
          caption: 'Sperm then pass into the tubule lumen and on to the **epididymis**, where they gain full motility.',
        },
        { type: 'slide', n: 23, caption: 'Stages of spermiogenesis.', identify: ['Acrosome', 'Condensed nucleus', 'Middle piece with mitochondria', 'Tail'] },
        {
          type: 'table',
          title: 'Hormonal control in the male',
          head: ['Hormone', 'Target', 'Effect'],
          rows: [
            ['**LH**', '**Leydig (interstitial) cells**', 'Secrete **testosterone**'],
            ['**FSH**', '**Sertoli cells**', 'Testicular fluid production; synthesis of androgen receptor proteins (androgen-binding protein), keeping testosterone high in the tubules'],
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          items: [
            '"**L**H → **L**eydig; **S**ertoli **S**upports **S**perm (FSH)." Sertoli cells also make **inhibin** (feedback on FSH) and, in the fetus, **anti-Müllerian hormone**.',
          ],
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'Oogenesis (begins before birth)',
          items: [
            'PGCs reaching a female gonad become **oogonia**, which divide by mitosis.',
            '**By month 3**: some oogonia become **primary oocytes**, enter **prophase I** and stop.',
            '**By month 5**: germ cells peak at about **7 million**; then **atresia** (degeneration) begins.',
            '**By month 7**: most oogonia are gone; all survivors are primary oocytes in prophase I, each wrapped by **flat follicular cells** (primary oocyte + flat cells = **primordial follicle**).',
            '**Near birth**: all primary oocytes rest in the **diplotene** stage of prophase I and stay there until **puberty**.',
            'Meiosis yields **one mature oocyte**; the other products are **polar bodies** that degenerate.',
          ],
        },
        { type: 'slide', n: 27, caption: 'Oogenesis: meiotic stages and follicle development.', identify: ['Primary oocyte in prophase I', 'Secondary oocyte + first polar body', 'Second polar body after fertilization'] },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'The two arrests are classic test items. **Primary oocyte: prophase I (diplotene) from fetal life until just before ovulation**, decades for some oocytes, which is why **maternal-age nondisjunction** rises.',
            '**Secondary oocyte: metaphase II until fertilization**. If no sperm arrives, it degenerates without finishing meiosis II.',
            'Numbers: ~**7 million** (month 5) → ~**600,000–800,000 at birth** → ~**40,000 at puberty** → fewer than **500** ovulated in a lifetime.',
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Oocyte vs sperm',
          head: ['Feature', 'Oocyte', 'Sperm'],
          rows: [
            ['**Chromosomes**', '23,X', '23,X or **23,Y**'],
            ['**Size / motility**', 'Large, immotile', 'Very small, highly motile'],
            ['**Coverings**', '**Zona pellucida** and **corona radiata**', 'None'],
            ['**Sex determination**', 'Does not determine sex', '**Determines genetic sex**'],
          ],
        },
        {
          type: 'list',
          title: 'Abnormal gametes',
          items: [
            'Ideal maternal age is about **20–35**; chromosomal risk rises after that. **Older fathers** pass on more new point mutations.',
            'Up to **10% of sperm** look abnormal (e.g., two heads), but most cannot fertilize because of poor motility.',
            'Abnormal oocytes (e.g., multinucleated) usually fail to mature.',
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'The embryonic period, when the major organ systems form, spans which weeks after fertilization?',
      choices: [
        { text: 'Weeks 1–2', why: 'Cleavage and implantation.' },
        { text: 'Weeks 3–8', why: 'Correct.' },
        { text: 'Weeks 9–12', why: 'Early fetal period.' },
        { text: 'Weeks 9–38', why: 'Fetal period.' },
        { text: 'Weeks 1–8', why: 'Includes the pre-embryonic weeks.' },
      ],
      answer: 1,
      explanation: '**Embryonic = weeks 3–8**; fetal = week 9 to birth.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which term includes the embryo or fetus together with the placenta and fetal membranes?',
      choices: [
        { text: 'Zygote', why: 'The single fertilized cell.' },
        { text: 'Blastomere', why: 'A cleavage cell.' },
        { text: 'Conceptus', why: 'Correct.' },
        { text: 'Morula', why: 'A 16-cell stage.' },
        { text: 'Neonate', why: 'After birth.' },
      ],
      answer: 2,
      explanation: '**Conceptus** = everything derived from the zygote.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which event occurs in meiosis I but not in mitosis?',
      choices: [
        { text: 'DNA replication', why: 'Precedes both.' },
        { text: 'Spindle formation', why: 'Both.' },
        { text: 'Synapsis and crossing over of homologous chromosomes', why: 'Correct.' },
        { text: 'Cytokinesis', why: 'Both.' },
        { text: 'Separation of sister chromatids', why: 'Mitosis and meiosis II.' },
      ],
      answer: 2,
      explanation: 'Homologs pair (**synapsis**) and exchange segments (**chiasmata**) in prophase I.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'In mitosis, chromosomes line up at the equator of the cell during:',
      choices: [
        { text: 'Prophase', why: 'Condensation.' },
        { text: 'Prometaphase', why: 'Attachment.' },
        { text: 'Metaphase', why: 'Correct.' },
        { text: 'Anaphase', why: 'Separation.' },
        { text: 'Telophase', why: 'Reformation.' },
      ],
      answer: 2,
      explanation: '**Metaphase** = middle.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Nondisjunction during mitosis after fertilization most often produces:',
      choices: [
        { text: 'Complete trisomy in every cell', why: 'That is meiotic.' },
        { text: 'Mosaicism', why: 'Correct.' },
        { text: 'Uniparental disomy only', why: 'Not the main result.' },
        { text: 'Triploidy', why: 'Extra full set (e.g., two sperm).' },
        { text: 'Balanced translocation', why: 'Structural.' },
      ],
      answer: 1,
      explanation: 'Mitotic nondisjunction → mixed normal and abnormal cell lines (**mosaicism**).',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Cri-du-chat syndrome results from:',
      choices: [
        { text: 'Trisomy 13', why: 'Patau.' },
        { text: 'Deletion of the short arm of chromosome 5', why: 'Correct.' },
        { text: 'Maternal deletion of 15q', why: 'Angelman.' },
        { text: 'Microdeletion of 22q11', why: 'DiGeorge.' },
        { text: 'Deletion of 7q11', why: 'Williams.' },
      ],
      answer: 1,
      explanation: '**5p−**: cat-like cry, microcephaly, ID, congenital heart disease.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'A microdeletion of chromosome 15q11–13 inherited on the paternal chromosome causes:',
      choices: [
        { text: 'Angelman syndrome', why: 'Maternal deletion.' },
        { text: 'Prader-Willi syndrome', why: 'Correct.' },
        { text: 'Cri-du-chat', why: '5p.' },
        { text: 'Down syndrome', why: 'Trisomy 21.' },
        { text: 'Turner syndrome', why: '45,X.' },
      ],
      answer: 1,
      explanation: '**P**rader-Willi = **P**aternal.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Primordial germ cells first appear in which tissue?',
      choices: [
        { text: 'Hypoblast', why: 'Forms extraembryonic endoderm.' },
        { text: 'Epiblast', why: 'Correct: week 2.' },
        { text: 'Yolk sac wall', why: 'Where they wait, not where they form.' },
        { text: 'Gonadal ridge', why: 'Destination.' },
        { text: 'Notochord', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Epiblast (week 2) → primitive streak → yolk sac wall → gonadal ridge by the end of week 5.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'By the end of which week do primordial germ cells reach the gonadal ridges?',
      choices: [
        { text: 'Week 2', why: 'They form then.' },
        { text: 'Week 3', why: 'Gastrulation.' },
        { text: 'Week 5', why: 'Correct.' },
        { text: 'Week 8', why: 'Too late.' },
        { text: 'Week 12', why: 'Too late.' },
      ],
      answer: 2,
      explanation: 'Migration in week 4, arrival by the **end of week 5**.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which cells maintain the male germ line by staying on the basement membrane of the seminiferous tubule?',
      choices: [
        { text: 'Type A spermatogonia', why: 'Correct.' },
        { text: 'Type B spermatogonia', why: 'Become primary spermatocytes.' },
        { text: 'Sertoli cells', why: 'Support cells, not germ line.' },
        { text: 'Leydig cells', why: 'Interstitial; testosterone.' },
        { text: 'Spermatids', why: 'Haploid; differentiating.' },
      ],
      answer: 0,
      explanation: '**Type A** = stem cells; **type B** = committed to meiosis.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'During spermiogenesis, the mitochondria of the sperm become concentrated in the:',
      choices: [
        { text: 'Acrosome', why: 'Enzymes.' },
        { text: 'Head', why: 'Condensed nucleus.' },
        { text: 'Middle piece', why: 'Correct.' },
        { text: 'End piece of the tail', why: 'No.' },
        { text: 'Residual body', why: 'Shed cytoplasm.' },
      ],
      answer: 2,
      explanation: 'The **middle piece** powers the flagellum.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'At birth, primary oocytes in the ovary are arrested in:',
      choices: [
        { text: 'Metaphase II', why: 'Secondary oocyte at ovulation.' },
        { text: 'Diplotene of prophase I', why: 'Correct.' },
        { text: 'Anaphase I', why: 'No.' },
        { text: 'G1 of interphase', why: 'They have entered meiosis.' },
        { text: 'Telophase II', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Primary oocytes rest in **diplotene (prophase I)** until puberty.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A newborn girl has a large, lobulated, partly cystic mass protruding from the region of the coccyx. Biopsy shows hair, cartilage, neural tissue and gut-type epithelium. Which explanation best accounts for the mixture of tissues?',
      choices: [
        { text: 'Herniation of meninges through a vertebral defect', why: 'Meningocele: no cartilage or gut tissue.' },
        { text: 'Origin from pluripotent cells (stray PGCs or primitive streak/epiblast remnants)', why: 'Correct: sacrococcygeal teratoma.' },
        { text: 'Malignant transformation of skeletal muscle', why: 'Rhabdomyosarcoma: one lineage.' },
        { text: 'Extraembryonic trophoblast proliferation', why: 'Choriocarcinoma: trophoblast only.' },
        { text: 'An autoimmune reaction', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Sacrococcygeal teratoma**: all 3 germ layers because it arises from pluripotent cells (stray PGCs or primitive streak remnants).',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 41-year-old G1 asks about her chance of having a child with Down syndrome. Which mechanism and parent account for most cases?',
      choices: [
        { text: 'Robertsonian translocation inherited from the father', why: '~4% of cases.' },
        { text: 'Meiotic nondisjunction, mostly during oocyte formation', why: 'Correct.' },
        { text: 'Mitotic nondisjunction after fertilization', why: 'Mosaicism, ~1%.' },
        { text: 'Paternal 15q microdeletion', why: 'Prader-Willi.' },
        { text: 'Uniparental disomy of chromosome 21', why: 'Not the cause.' },
      ],
      answer: 1,
      explanation: '~95% **meiotic nondisjunction**, mostly **maternal** (oocytes arrested for decades). Risk ~**1 in 100 at 40**.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 3-year-old boy was a floppy newborn who fed poorly. Now he eats constantly, takes food from the trash, and is obese. He has small genitalia and an undescended testis. Methylation testing shows only maternally imprinted 15q11–13. Which mechanism best explains the disease?',
      choices: [
        { text: 'Loss of the active maternal UBE3A', why: 'Angelman.' },
        { text: 'Absence of active paternal genes at 15q11–13 (deletion or maternal UPD)', why: 'Correct: Prader-Willi.' },
        { text: 'Trisomy 15', why: 'Not compatible with this picture.' },
        { text: 'Deletion of 5p', why: 'Cri-du-chat.' },
        { text: 'Fragile X CGG repeat', why: 'Different.' },
      ],
      answer: 1,
      explanation: '**Prader-Willi**: the paternal copy is the active one here; maternal copies are silent. Paternal deletion (~70%) or **maternal uniparental disomy**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A 4-year-old girl has severe intellectual disability, no words, a stiff wide-based gait, seizures, and frequent unprovoked laughter with hand-flapping. FISH shows a 15q11–13 deletion. On which parental chromosome is the deletion most likely?',
      choices: [
        { text: 'Paternal', why: 'Prader-Willi.' },
        { text: 'Maternal', why: 'Correct: Angelman.' },
        { text: 'Either; imprinting does not apply', why: 'Imprinting is the key.' },
        { text: 'Both', why: 'No.' },
        { text: 'Chromosome 21', why: 'Wrong chromosome.' },
      ],
      answer: 1,
      explanation: '**Angelman** = loss of the **maternal** (active) **UBE3A**: absent speech, ataxia, seizures, happy demeanor.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A newborn has a high-pitched, mewing cry, a small head, wide-set eyes and a holosystolic murmur. Karyotype analysis most likely shows:',
      choices: [
        { text: '47,XX,+21', why: 'Down: flat face, palmar crease.' },
        { text: '46,XX,del(5p)', why: 'Correct: cri-du-chat.' },
        { text: '47,XX,+18', why: 'Edwards: clenched fists, rocker-bottom feet.' },
        { text: '45,X', why: 'Turner: lymphedema, webbed neck.' },
        { text: '46,XX,del(22q11)', why: 'DiGeorge: hypocalcemia, thymic aplasia.' },
      ],
      answer: 1,
      explanation: '**Cri-du-chat**: 5p deletion with cat-like cry, microcephaly, heart defect (often VSD).',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 28-year-old man has low sperm counts. Labs show low serum testosterone and high LH. Which cell type is primarily failing?',
      choices: [
        { text: 'Sertoli cells', why: 'Would raise FSH (low inhibin) with normal testosterone.' },
        { text: 'Leydig cells', why: 'Correct: LH stimulates them to make testosterone.' },
        { text: 'Anterior pituitary gonadotrophs', why: 'LH would be low.' },
        { text: 'Hypothalamic GnRH neurons', why: 'LH would be low.' },
        { text: 'Type A spermatogonia only', why: 'Testosterone would be normal.' },
      ],
      answer: 1,
      explanation: 'Primary testicular (Leydig) failure: low testosterone with **high LH** (loss of negative feedback).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A medical student asks why the risk of trisomy rises with maternal age but not as steeply with paternal age. Which feature of gametogenesis best explains this?',
      choices: [
        { text: 'Oocytes complete meiosis I before birth', why: 'They arrest in prophase I.' },
        { text: 'Primary oocytes stay arrested in prophase I for decades before finishing meiosis I', why: 'Correct.' },
        { text: 'Sperm do not undergo meiosis', why: 'They do.' },
        { text: 'Spermatogonia are formed only once, before birth', why: 'They renew continuously.' },
        { text: 'Polar bodies donate extra chromosomes', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Oocytes formed before birth finish meiosis I only at ovulation, up to ~45 years later. Age-related loss of homolog cohesion → **nondisjunction**.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A woman whose pregnancy is dated by her last menstrual period is "8 weeks pregnant." She asks whether her baby is still in the embryonic period. Which answer is correct?',
      choices: [
        { text: 'No; the embryonic period ended at 8 weeks of gestation', why: 'Confuses gestational and developmental age.' },
        { text: 'Yes; 8 weeks by LMP is about 6 weeks after fertilization, inside weeks 3–8', why: 'Correct.' },
        { text: 'No; she is already in the fetal period at week 9 LMP', why: 'Not yet.' },
        { text: 'Yes, but only because embryonic and gestational ages are the same', why: 'They differ by ~2 weeks.' },
        { text: 'It cannot be determined', why: 'It can.' },
      ],
      answer: 1,
      explanation: 'Gestational age (LMP) runs **~2 weeks ahead** of developmental age; 8 weeks LMP ≈ week 6 of development: still embryonic and sensitive to teratogens.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
