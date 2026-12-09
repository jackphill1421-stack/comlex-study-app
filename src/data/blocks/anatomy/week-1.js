// Source: ANATOMY/02EMB_Week  1..pptx — Dr. Ehab Ishteiwy, MD (29 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const cycleSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A 28-day cycle showing pituitary hormones, ovarian follicular and luteal phases, ovarian hormones and endometrial phases aligned by day">
<style>
.cy-t{fill:var(--ink);font-size:13px;font-weight:700}
.cy-s{fill:var(--muted);font-size:11px}
.cy-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.cy-l{fill:none;stroke-width:2.5}
</style>
<text class="cy-t" x="340" y="18" text-anchor="middle">One 28-day cycle: pituitary → ovary → endometrium</text>
<text class="cy-b" x="10" y="52">Pituitary</text>
<path class="cy-l" stroke="var(--c1)" d="M110,86 C170,70 230,74 300,80 C318,80 326,40 340,40 C354,40 362,82 380,86 C450,92 560,92 660,86"/>
<path class="cy-l" stroke="var(--c3)" stroke-dasharray="6 4" d="M110,72 C170,64 230,74 300,82 C318,84 326,66 340,66 C354,66 362,86 380,90 C450,96 560,96 660,80"/>
<text class="cy-s" x="350" y="40" fill="var(--c1)">LH surge</text>
<text class="cy-s" x="600" y="80" fill="var(--c3)">FSH</text>
<text class="cy-s" x="600" y="100" fill="var(--c1)">LH</text>
<line x1="340" y1="30" x2="340" y2="300" stroke="var(--c6)" stroke-width="1.5" stroke-dasharray="4 4"/>
<text class="cy-b" x="340" y="316" text-anchor="middle" fill="var(--c6)">Day 14: ovulation (12–24 h after LH peak)</text>
<text class="cy-b" x="10" y="128">Ovary</text>
<rect x="110" y="112" width="228" height="26" rx="6" fill="var(--fill2)" stroke="var(--c1)"/>
<text class="cy-s" x="224" y="129" text-anchor="middle">FOLLICULAR phase: follicle grows</text>
<rect x="342" y="112" width="318" height="26" rx="6" fill="var(--fill3)" stroke="var(--c3)"/>
<text class="cy-s" x="501" y="129" text-anchor="middle">LUTEAL phase: corpus luteum (~10–14 d)</text>
<text class="cy-b" x="10" y="176">Ovarian</text>
<text class="cy-b" x="10" y="190">hormones</text>
<path class="cy-l" stroke="var(--c4)" d="M110,200 C200,196 280,160 320,152 C336,150 342,178 360,184 C420,190 470,170 520,172 C580,174 620,196 660,200"/>
<path class="cy-l" stroke="var(--c6)" stroke-dasharray="6 4" d="M110,206 C220,206 330,206 360,200 C420,170 480,160 540,162 C600,166 630,200 660,206"/>
<text class="cy-s" x="226" y="160" fill="var(--c4)">Estrogen</text>
<text class="cy-s" x="470" y="154" fill="var(--c6)">Progesterone</text>
<text class="cy-b" x="10" y="248">Endometrium</text>
<rect x="110" y="232" width="62" height="26" rx="6" fill="var(--fill4)" stroke="var(--c6)"/>
<text class="cy-s" x="141" y="249" text-anchor="middle">Menses</text>
<rect x="176" y="232" width="162" height="26" rx="6" fill="var(--fill2)" stroke="var(--c4)"/>
<text class="cy-s" x="257" y="249" text-anchor="middle">PROLIFERATIVE (estrogen)</text>
<rect x="342" y="232" width="318" height="26" rx="6" fill="var(--fill3)" stroke="var(--c6)"/>
<text class="cy-s" x="501" y="249" text-anchor="middle">SECRETORY (progesterone): implantation window</text>
<text class="cy-s" x="110" y="282">Day 1</text>
<text class="cy-s" x="660" y="282" text-anchor="end">Day 28</text>
<text class="cy-s" x="110" y="298">No pregnancy: corpus luteum regresses → progesterone falls → menses.</text>
</svg>`

const journeySvg = `
<svg viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Path of the oocyte and early embryo from ovulation through fertilization in the ampulla, cleavage in the tube, and implantation in the uterine wall around day 6">
<style>
.jr-t{fill:var(--ink);font-size:13px;font-weight:700}
.jr-s{fill:var(--muted);font-size:11px}
.jr-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<text class="jr-t" x="340" y="18" text-anchor="middle">Week 1: from ovulation to implantation</text>
<path d="M60,190 Q60,60 160,60 L300,60 Q340,60 360,90 L560,90 Q610,90 630,60" fill="none" stroke="var(--c6)" stroke-width="18" stroke-linecap="round" opacity="0.25"/>
<path d="M30,140 Q30,250 110,250 Q190,250 190,140 Q190,100 110,100 Q30,100 30,140 Z" fill="var(--fill4)" stroke="var(--c6)" stroke-width="1.5"/>
<text class="jr-b" x="110" y="200" text-anchor="middle">UTERUS</text>
<ellipse cx="640" cy="130" rx="30" ry="20" fill="var(--fill3)" stroke="var(--c3)" stroke-width="1.5"/>
<text class="jr-s" x="640" y="166" text-anchor="middle">ovary</text>
<circle cx="618" cy="72" r="9" fill="var(--paper)" stroke="var(--ink)"/>
<text class="jr-b" x="618" y="48" text-anchor="middle">0</text>
<circle cx="520" cy="90" r="9" fill="var(--paper)" stroke="var(--c1)" stroke-width="2"/>
<circle cx="520" cy="90" r="3" fill="var(--c1)"/>
<text class="jr-b" x="520" y="48" text-anchor="middle">1</text>
<circle cx="420" cy="90" r="10" fill="var(--paper)" stroke="var(--ink)"/>
<line x1="420" y1="80" x2="420" y2="100" stroke="var(--ink)"/>
<text class="jr-b" x="420" y="48" text-anchor="middle">2</text>
<circle cx="190" cy="60" r="11" fill="var(--fill2)" stroke="var(--ink)"/>
<text class="jr-b" x="190" y="38" text-anchor="middle">3</text>
<circle cx="146" cy="150" r="12" fill="var(--fill2)" stroke="var(--ink)"/>
<circle cx="146" cy="150" r="5" fill="var(--paper)" stroke="var(--line)"/>
<text class="jr-b" x="168" y="146">4</text>
<circle cx="66" cy="150" r="12" fill="var(--fill5)" stroke="var(--c6)" stroke-width="2"/>
<text class="jr-b" x="40" y="146">5</text>
<text class="jr-s" x="250" y="146">0 Ovulated secondary oocyte (arrested in metaphase II)</text>
<text class="jr-s" x="250" y="164">1 Fertilization in the AMPULLA (day 0–1)</text>
<text class="jr-s" x="250" y="182">2 Zygote → 2 cells (~30 h)</text>
<text class="jr-s" x="250" y="200">3 16-cell MORULA (~day 3), entering the uterus</text>
<text class="jr-s" x="250" y="218">4 BLASTOCYST in the uterus (~day 4–5)</text>
<text class="jr-s" x="250" y="236">5 Zona pellucida gone → implantation begins (~day 6)</text>
<text class="jr-s" x="250" y="254">   in the anterior or posterior wall of the uterine body</text>
</svg>`

export default {
  summary: [
    '**GnRH → FSH + LH.** FSH recruits **15–20 follicles**; one matures. **Theca interna + granulosa** make estrogen. The **LH surge** finishes **meiosis I** and triggers **ovulation 12–24 h later**. The **corpus luteum** makes **progesterone**; without pregnancy it regresses in ~10 days to the **corpus albicans**. With pregnancy, **hCG from the trophoblast** keeps it alive until the placenta takes over (~3 months).',
    '**Fertilization** occurs in the **ampulla**. Sperm need **capacitation** (~7 h, mostly in the tube) and the **acrosome reaction** (after binding the zona). Phases: corona (hyaluronidase) → zona (acrosin) → membrane fusion. The **cortical and zona reactions block polyspermy**; sperm entry completes **meiosis II** (2nd polar body). The two pronuclei fuse to form the **zygote**.',
    '**Cleavage** = rapid mitoses without growth → blastomeres; **compaction** after the 3rd division; **16-cell morula ~day 3**. In the uterus a cavity forms → **blastocyst**: **embryoblast** (inner cell mass → embryo) and **trophoblast** (→ placenta). The **zona pellucida disappears**, then **implantation** begins (~day 6) in the **anterior or posterior wall of the uterine body**, during the **secretory phase**.',
    '**Ectopic pregnancy**: implantation outside the uterine body, most often the **ampulla** of the uterine tube. Classic picture: amenorrhea, lower abdominal pain, spotting, **hCG rising too slowly**, no intrauterine sac.',
    '**Infertility** affects 15–30% of couples. **IVF** (with or without **ICSI**) accounts for 1–2% of US births; its main risk driver is **multiple gestation**.',
  ],
  sections: [
    {
      id: 'ovarian',
      title: 'Ovarian cycle',
      nodes: [
        {
          type: 'p',
          text: 'The ovarian cycle is the monthly maturation and release of an egg. It is driven from the top down: the **hypothalamus** releases **GnRH** → the **anterior pituitary** releases **FSH and LH** → these drive the ovary. The ~28-day cycle has a **follicular phase (days 1–14)**, **ovulation** mid-cycle, and a **luteal phase (days 14–28)**.',
        },
        { type: 'svg', title: 'Hormones, ovary and endometrium across one cycle', svg: cycleSvg },
        {
          type: 'table',
          title: 'Follicle stages',
          head: ['Stage', 'Features'],
          rows: [
            ['**Primordial follicle**', 'Primary oocyte + a single layer of **flat** follicular cells'],
            ['**Primary follicle**', 'Follicular cells become cuboidal granulosa cells; **zona pellucida** (glycoprotein matrix) appears around the oocyte. FSH stimulates **15–20** to grow each cycle; only **one** fully matures, the rest become **atretic**'],
            ['**Theca folliculi**', 'Connective tissue capsule: **theca interna** (vascular, glandular; makes estrogen with the granulosa cells) and **theca externa** (fibrous capsule; no known endocrine role)'],
            ['**Secondary (vesicular, antral, graafian) follicle**', 'Fluid spaces merge into one **antrum**; the oocyte sits on the **cumulus oophorus**; cumulus cells around the zona form the **corona radiata**'],
          ],
          caption: '"Atretic" literally means "without an opening": a follicle that degenerates instead of ovulating.',
        },
        { type: 'slide', n: 5, caption: 'Follicular development from primordial to secondary follicle.', identify: ['Primordial follicle', 'Primary follicle', 'Zona pellucida', 'Theca interna and externa', 'Antrum'] },
        {
          type: 'callout',
          variant: 'mechanism',
          items: [
            '**Two-cell, two-gonadotropin model**: **LH** drives **theca interna** cells to make **androgens**; these diffuse into **granulosa** cells, where **FSH**-induced **aromatase** converts them to **estradiol**. That is why the lecture says the two cell types make estrogen "in cooperation."',
            'Rising estrogen normally feeds back **negatively**, but once it stays high (~36–48 h) feedback flips to **positive**, producing the **LH surge**.',
          ],
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'Ovulation',
          items: [
            'Triggered by the **LH surge**, which also makes the primary oocyte **finish meiosis I** and start **meiosis II** (it then arrests in metaphase II).',
            'The ovarian surface bulges and an avascular spot, the **stigma**, appears, then ruptures. The **secondary oocyte**, with its corona radiata, is expelled in follicular fluid.',
            'Expulsion is driven by intrafollicular pressure and possibly smooth-muscle contraction in the theca externa.',
            'Ovulation follows the **LH peak by 12–24 hours**.',
          ],
        },
        {
          type: 'list',
          title: 'Luteal phase',
          items: [
            'Granulosa and theca interna cells left in the ruptured follicle are vascularized, take on a yellow pigment (**lutein cells**) and form the **corpus luteum**.',
            'The corpus luteum secretes **progesterone** (and some estrogen).',
            '**No pregnancy**: it degenerates after about **10 days**, hormone output stops, and it scars into the **corpus albicans**.',
            '**Pregnancy**: **hCG** keeps it alive until the placenta takes over hormone production at about **3 months**.',
          ],
        },
        { type: 'slide', n: 9, caption: 'Summary of the ovarian cycle.', identify: ['Primordial and primary follicles', 'Secondary (vesicular) follicle', 'Ovulation', 'Corpus luteum', 'Corpus albicans'] },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'The **luteal phase is fixed at ~14 days**; cycle-length variation comes from the follicular phase. So **ovulation ≈ cycle length − 14 days**.',
            '**Mittelschmerz** = mid-cycle pain from follicle rupture (can mimic appendicitis on the right).',
            '**Combined oral contraceptives** work by suppressing the LH surge (no ovulation) and thickening cervical mucus.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'fertilization',
      title: 'Fertilization',
      nodes: [
        {
          type: 'p',
          text: 'Fertilization is the fusion of male and female gametes into a **zygote**. It happens in the **ampulla of the uterine tube**. Only about **1%** of sperm deposited in the vagina reach the cervix; **uterine and tubal muscle contractions** do most of the transport, with sperm swimming contributing little.',
        },
        {
          type: 'table',
          title: 'Getting sperm ready',
          head: ['Step', 'Where / when', 'What happens'],
          rows: [
            ['**Capacitation**', '~**7 hours**, mostly in the **uterine tube**', 'Conditioning that makes the sperm membrane fragile enough to release its hydrolytic enzymes; only capacitated sperm can pass the corona cells'],
            ['**Acrosome reaction**', 'After binding the **zona pellucida**', 'Release of acrosomal enzymes needed to penetrate the zona'],
          ],
        },
        {
          type: 'table',
          title: 'Phases of fertilization',
          head: ['Phase', 'Barrier', 'Mechanism'],
          rows: [
            ['**1**', '**Corona radiata**', 'Acrosomal **hyaluronidase** (+ tubal mucosal enzymes) disperses the cells'],
            ['**2**', '**Zona pellucida**', '**Acrosin** lets the sperm reach the oocyte membrane; contact changes zona permeability so no further sperm can enter'],
            ['**3**', '**Oocyte membrane**', 'Sperm and oocyte membranes **fuse**; head and tail enter, leaving the sperm\'s plasma membrane behind'],
          ],
        },
        { type: 'slide', n: 13, caption: 'Three phases of fertilization.', identify: ['Corona radiata', 'Zona pellucida', 'Acrosome reaction', 'Fusion with the oocyte membrane'] },
        {
          type: 'table',
          title: 'Three responses of the egg to sperm entry',
          head: ['Response', 'Result'],
          rows: [
            ['**Cortical and zona reactions**', 'Cortical granules are released; the oocyte membrane becomes impermeable and the zona changes structure → **block to polyspermy**'],
            ['**Resumption of meiosis II**', 'Oocyte completes meiosis II → **second polar body** + **definitive oocyte**, whose chromosomes form the **female pronucleus**'],
            ['**Metabolic activation**', 'Starts the molecular events of early embryogenesis'],
          ],
        },
        {
          type: 'list',
          title: 'Forming the zygote',
          items: [
            'The sperm nucleus swells into the **male pronucleus**; the tail detaches and degenerates.',
            'Both pronuclei **replicate their DNA**. The oocyte with 2 pronuclei is an **ootid**.',
            'The pronuclei meet, lose their envelopes, and their chromosomes combine into one diploid set: the **zygote**.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Results of fertilization: **diploid number restored**, **chromosomal sex determined** by the sperm (X or Y), and **cleavage initiated**.',
            'If two sperm enter (polyspermy failure) → **triploidy (69 chromosomes)**, often a **partial hydatidiform mole**.',
            'Most mitochondrial DNA comes from the **oocyte** (sperm mitochondria are destroyed), the basis of **maternal inheritance** of mitochondrial disease.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'cleavage',
      title: 'Cleavage and blastocyst formation',
      nodes: [
        { type: 'svg', title: 'From ovulation to implantation', svg: journeySvg },
        {
          type: 'list',
          title: 'Cleavage',
          items: [
            '**Rapid mitotic divisions without growth**: the cells (**blastomeres**) get smaller with each division, and the conceptus stays the same size inside the zona.',
            'After the **3rd cleavage (8 cells)**, **compaction**: blastomeres maximize contact and are sealed by **tight junctions** into a compact ball.',
            '**~Day 3**: the **16-cell morula**. Its **inner cell mass** → embryo proper; its **outer cell mass** → **trophoblast** → placenta.',
          ],
        },
        { type: 'slide', n: 17, caption: 'Cleavage: from 2 cells to the compacted morula.', identify: ['Two-cell stage', 'Four-cell stage', 'Uncompacted vs compacted embryo', 'Morula'] },
        {
          type: 'list',
          title: 'Blastocyst',
          items: [
            'Soon after the morula enters the uterus, fluid fills a cavity, the **blastocele** (blastocystic cavity): the conceptus is now a **blastocyst**.',
            'Inner cells = **embryoblast**; outer cells = **trophoblast**.',
            'By now the **zona pellucida has disappeared**, which allows implantation to begin.',
          ],
        },
        { type: 'slide', n: 19, caption: 'Progression of the developing conceptus from ovulation to implantation.', identify: ['Fertilization in the ampulla', 'Two-cell stage (~30 h)', 'Morula (~3 days)', 'Blastocyst (~4–5 days)', 'Implantation'] },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'The **zona pellucida** keeps the conceptus from implanting in the tube; it must "hatch" in the uterus. Implantation begins around **day 6**, and the **syncytiotrophoblast** then starts making **hCG**, the basis of pregnancy tests (detectable in blood ~day 8–10).',
            '**Monozygotic twins** usually come from splitting of the **inner cell mass** (days 4–8): **monochorionic, diamniotic**. Earlier splitting (2-cell to morula) gives dichorionic, diamniotic; later gives monoamniotic or conjoined twins.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'uterine',
      title: 'Uterine cycle and implantation',
      nodes: [
        {
          type: 'table',
          title: 'Endometrial phases',
          head: ['Phase', 'Driven by', 'What happens'],
          rows: [
            ['**Follicular / proliferative**', '**Estrogen** (growing follicles)', 'Rebuilds the endometrium after shedding'],
            ['**Secretory / progestational**', '**Progesterone** from the corpus luteum (begins 2–3 days after ovulation)', 'Glands secrete, the stroma swells: ready for implantation'],
            ['**Menstrual**', 'Fall in progesterone (no fertilization)', 'Shedding of the functional endometrium'],
            ['**Gravid**', 'Pregnancy (replaces menstrual phase)', 'Endometrium supports implantation and helps form the placenta'],
          ],
        },
        { type: 'slide', n: 21, caption: 'Changes in the uterine mucosa during the cycle.', identify: ['Proliferative phase', 'Secretory phase', 'Menstrual phase', 'Gravid phase / implantation'] },
        {
          type: 'list',
          title: 'Implantation',
          items: [
            'At implantation, the endometrium is in the **secretory phase** and has 3 layers: superficial **compact** layer, intermediate **spongy** layer and thin **basal** layer.',
            'The blastocyst usually implants in the **anterior or posterior wall of the body of the uterus**, between gland openings.',
            'The **trophoblast** initiates implantation.',
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The lecture labels only the spongy layer as the "functional layer." The **functional layer is the compact + spongy layers together**: the part shed at menstruation. The **basal layer** stays behind and regenerates the endometrium.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Placenta previa**: implantation near or over the **internal os**: **painless** third-trimester bleeding.',
            '**Placenta accreta** spectrum: the decidua basalis is deficient (prior **C-section** scar) and villi invade the myometrium.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'ectopic',
      title: 'Ectopic pregnancy',
      nodes: [
        {
          type: 'p',
          text: 'An ectopic pregnancy implants outside the body of the uterus. The usual cause is **delayed transport** through the tube (scarring from **pelvic inflammatory disease/chlamydia**, prior tubal surgery, endometriosis), so the blastocyst hatches and implants before it reaches the uterus.',
        },
        { type: 'slide', n: 24, caption: 'Sites of ectopic implantation.', identify: ['Ampulla of the uterine tube (most common)', 'Isthmus', 'Peritoneal cavity (abdominal)', 'Cervix', 'Ovary'] },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Most common site: **ampulla** of the uterine tube (~80% of tubal ectopics). Abdominal pregnancies most often implant in the **rectouterine pouch (of Douglas)**.',
            'Presentation: amenorrhea (~6–8 weeks), **unilateral lower abdominal pain**, vaginal spotting, **β-hCG rising less than expected over 48 h**, and **no intrauterine gestational sac** on transvaginal ultrasound above the discriminatory hCG level.',
            'Rupture → hemoperitoneum and shock; blood in the pouch of Douglas. Stable patients may get **methotrexate**; unstable ones go to surgery.',
            'Always check **hCG** in a woman of reproductive age with abdominal pain; ectopic can mimic **appendicitis** on the right.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          items: [
            'The ectopic-pregnancy percentages, the pouch of Douglas detail, the discriminatory hCG level and the treatment options are board-standard material beyond the slides.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'contraception',
      title: 'Contraception, infertility and assisted reproduction',
      nodes: [
        {
          type: 'table',
          title: 'Contraceptive methods',
          head: ['Type', 'Examples', 'Main mechanism'],
          rows: [
            ['**Barrier**', 'Male and female condoms, diaphragm, cervical cap, sponge', 'Keep sperm from reaching the egg'],
            ['**Hormonal**', 'Pill, patch, vaginal ring, injection, implant (male pill in trials)', 'Suppress ovulation; thicken cervical mucus'],
            ['**IUD**', 'Hormonal (levonorgestrel) and **copper**', 'Copper is spermicidal/inflammatory; hormonal thickens mucus and thins the endometrium'],
            ['**Emergency**', 'Emergency contraceptive pills (and copper IUD)', 'Delay or prevent ovulation'],
            ['**Sterilization**', 'Tubal ligation, vasectomy', 'Permanent block of gamete transport'],
          ],
          caption: 'The mechanism column is board-standard material added to the lecture\'s list.',
        },
        {
          type: 'list',
          title: 'Infertility',
          items: [
            'Affects **15–30% of couples**.',
            '**Male**: usually too few sperm and/or **poor motility**.',
            '**Female**: **occluded uterine tubes** (most often after PID), **hostile cervical mucus**, **immunity to sperm**, **anovulation**, and other causes.',
          ],
        },
        {
          type: 'list',
          title: 'In vitro fertilization (IVF)',
          items: [
            'Assisted reproductive technology (**ART**) = eggs and sperm handled in the lab; **1–2% of US births**.',
            '**Gonadotropins** stimulate follicle growth → oocytes retrieved by **transvaginal ultrasound-guided aspiration**.',
            'Fertilization either by adding sperm in culture (**insemination**) or by injecting a single sperm into the cytoplasm (**ICSI**, for severe male-factor infertility).',
            'Embryos grow to the **8-cell** or **blastocyst** stage, then are placed in the uterus by catheter.',
          ],
        },
        { type: 'slide', n: 27, caption: 'Steps of in vitro fertilization.', identify: ['Ultrasound-guided oocyte retrieval', 'Insemination vs ICSI', '8-cell embryo / blastocyst', 'Transfer to the uterus'] },
        {
          type: 'table',
          title: 'Adverse outcomes potentially associated with IVF',
          head: ['Category', 'Examples'],
          rows: [
            ['**Overall**', 'Relatively low success rates; spontaneous abortion'],
            ['**Maternal**', 'Hypertensive disease of pregnancy, gestational diabetes, preterm delivery'],
            ['**Perinatal**', 'Low birth weight, increased birth defects, possible later developmental issues'],
            ['**Main driver**', '**Multiple births**. Also under study: high estradiol and VEGF levels, **epigenetic alterations**'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Ovarian hyperstimulation syndrome** (from gonadotropins/hCG trigger): enlarged ovaries, ascites, hemoconcentration and thrombosis risk.',
            'Imprinting disorders (e.g., **Beckwith-Wiedemann, Angelman**) are slightly more common after ART: the epigenetic link the lecture alludes to.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which hormone initiates the ovarian cycle by stimulating the anterior pituitary?',
      choices: [
        { text: 'Estrogen', why: 'Ovarian; feedback.' },
        { text: 'Progesterone', why: 'Corpus luteum.' },
        { text: 'LH', why: 'Pituitary product.' },
        { text: 'GnRH', why: 'Correct: hypothalamic.' },
        { text: 'hCG', why: 'Trophoblast.' },
      ],
      answer: 3,
      explanation: 'Hypothalamus **GnRH** → pituitary **FSH/LH** → ovary.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which cells cooperate with granulosa cells to produce estrogen?',
      choices: [
        { text: 'Theca externa', why: 'Fibrous capsule; no known endocrine role.' },
        { text: 'Theca interna', why: 'Correct.' },
        { text: 'Cumulus oophorus', why: 'Granulosa cells around the oocyte.' },
        { text: 'Corona radiata', why: 'Granulosa cells on the zona.' },
        { text: 'Germinal epithelium', why: 'Surface of the ovary.' },
      ],
      answer: 1,
      explanation: 'Theca interna (androgens, LH-driven) + granulosa (aromatase, FSH-driven) → estrogen.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Ovulation usually occurs how long after the LH peak?',
      choices: [
        { text: '1–2 hours', why: 'Too soon.' },
        { text: '12–24 hours', why: 'Correct.' },
        { text: '3–4 days', why: 'Too late.' },
        { text: '7 days', why: 'Too late.' },
        { text: '14 days', why: 'That is the luteal phase.' },
      ],
      answer: 1,
      explanation: 'LH surge → ovulation in **12–24 h**.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'If fertilization occurs, what keeps the corpus luteum from degenerating?',
      choices: [
        { text: 'LH from the pituitary', why: 'LH falls in the luteal phase.' },
        { text: 'hCG from the trophoblast', why: 'Correct.' },
        { text: 'Estrogen from the placenta', why: 'Later; not the rescue signal.' },
        { text: 'FSH', why: 'No.' },
        { text: 'Oxytocin', why: 'No.' },
      ],
      answer: 1,
      explanation: '**hCG** (LH-like) maintains the corpus luteum until the placenta takes over (~3 months).',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Fertilization normally takes place in the:',
      choices: [
        { text: 'Cervix', why: 'No.' },
        { text: 'Uterine cavity', why: 'Implantation site.' },
        { text: 'Ampulla of the uterine tube', why: 'Correct.' },
        { text: 'Isthmus of the uterine tube', why: 'No.' },
        { text: 'Ovarian surface', why: 'No.' },
      ],
      answer: 2,
      explanation: '**Ampulla**: also the most common ectopic site.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which acrosomal enzyme is credited with letting sperm penetrate the zona pellucida?',
      choices: [
        { text: 'Hyaluronidase', why: 'Corona radiata.' },
        { text: 'Acrosin', why: 'Correct.' },
        { text: 'Aromatase', why: 'Estrogen synthesis.' },
        { text: 'Collagenase', why: 'No.' },
        { text: 'Lysozyme', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Phase 1 corona = hyaluronidase; phase 2 zona = **acrosin**.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which events prevent polyspermy?',
      choices: [
        { text: 'Capacitation', why: 'Prepares sperm.' },
        { text: 'Acrosome reaction', why: 'Enables penetration.' },
        { text: 'Cortical and zona reactions', why: 'Correct.' },
        { text: 'Compaction', why: 'Cleavage stage.' },
        { text: 'Hatching', why: 'Before implantation.' },
      ],
      answer: 2,
      explanation: 'Cortical granule release changes the membrane and zona → no further sperm.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Completion of the second meiotic division by the oocyte is triggered by:',
      choices: [
        { text: 'The LH surge', why: 'Completes meiosis I.' },
        { text: 'Puberty', why: 'Resumes meiosis I in recruited follicles.' },
        { text: 'Sperm entry', why: 'Correct.' },
        { text: 'Implantation', why: 'Far later.' },
        { text: 'FSH', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Sperm entry → meiosis II completes → **second polar body** + female pronucleus.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The 16-cell stage reached about 3 days after fertilization is the:',
      choices: [
        { text: 'Ootid', why: 'Two pronuclei.' },
        { text: 'Zygote', why: 'One cell.' },
        { text: 'Morula', why: 'Correct.' },
        { text: 'Blastocyst', why: 'Has a cavity.' },
        { text: 'Gastrula', why: 'Week 3.' },
      ],
      answer: 2,
      explanation: '**Morula** (Latin "mulberry").',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which part of the blastocyst gives rise to the embryo proper?',
      choices: [
        { text: 'Trophoblast', why: 'Placenta.' },
        { text: 'Embryoblast (inner cell mass)', why: 'Correct.' },
        { text: 'Blastocele', why: 'Cavity.' },
        { text: 'Zona pellucida', why: 'Glycoprotein coat.' },
        { text: 'Corona radiata', why: 'Maternal cells.' },
      ],
      answer: 1,
      explanation: 'Inner cell mass = **embryoblast**.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'At the time of implantation, the endometrium is normally in which phase?',
      choices: [
        { text: 'Menstrual', why: 'Shedding.' },
        { text: 'Proliferative', why: 'Estrogen phase, before ovulation.' },
        { text: 'Secretory', why: 'Correct.' },
        { text: 'Follicular', why: 'Same as proliferative.' },
        { text: 'Ischemic', why: 'Just before menses.' },
      ],
      answer: 2,
      explanation: 'Progesterone-driven **secretory** endometrium receives the blastocyst.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which structure must disappear before the blastocyst can implant?',
      choices: [
        { text: 'Trophoblast', why: 'It does the implanting.' },
        { text: 'Zona pellucida', why: 'Correct.' },
        { text: 'Embryoblast', why: 'Becomes the embryo.' },
        { text: 'Blastocele', why: 'Persists.' },
        { text: 'Corpus luteum', why: 'Must persist.' },
      ],
      answer: 1,
      explanation: 'The zona prevents tubal implantation; it disappears in the uterus.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 28-year-old woman has right lower abdominal pain and vaginal spotting; her last period was 7 weeks ago. BP 112/70, HR 92, afebrile. Urine hCG positive. Transvaginal ultrasound shows no intrauterine sac and a small adnexal mass in the right tube. Serum hCG has risen only 30% in 48 hours. Which tissue produces the hCG?',
      choices: [
        { text: 'Anterior pituitary', why: 'Makes LH, not hCG.' },
        { text: 'Corpus luteum', why: 'Responds to hCG; does not make it.' },
        { text: 'Trophoblast (syncytiotrophoblast)', why: 'Correct.' },
        { text: 'Zona pellucida', why: 'Glycoprotein coat.' },
        { text: 'Embryoblast', why: 'Embryo proper.' },
      ],
      answer: 2,
      explanation: '**Ectopic pregnancy** (most often the ampulla); hCG is from the **trophoblast** and rises inadequately.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 31-year-old with prior chlamydial pelvic inflammatory disease presents at 6 weeks after her LMP with sudden severe left lower quadrant pain, then dizziness. BP 84/50, HR 128. Abdomen rigid; ultrasound shows free fluid in the rectouterine pouch. What is the most likely explanation and the underlying anatomic cause?',
      choices: [
        { text: 'Ruptured ovarian cyst from excess FSH', why: 'Possible, but history points to tubal scarring and pregnancy.' },
        { text: 'Ruptured tubal ectopic pregnancy from delayed transport through a scarred tube', why: 'Correct.' },
        { text: 'Placenta previa', why: 'Third trimester, painless.' },
        { text: 'Normal implantation bleeding', why: 'Not with shock.' },
        { text: 'Mittelschmerz', why: 'Mid-cycle; no shock.' },
      ],
      answer: 1,
      explanation: 'PID scarring slows the conceptus, so it hatches and implants in the tube. Rupture → hemoperitoneum pooling in the **pouch of Douglas** → shock: emergency surgery.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 26-year-old has regular 35-day cycles and wants to time intercourse. On which cycle day is she most likely to ovulate?',
      choices: [
        { text: 'Day 7', why: 'Too early.' },
        { text: 'Day 14', why: 'Only for a 28-day cycle.' },
        { text: 'Day 21', why: 'Correct: 35 − 14.' },
        { text: 'Day 28', why: 'Too late.' },
        { text: 'Day 32', why: 'Too late.' },
      ],
      answer: 2,
      explanation: 'The **luteal phase is ~14 days** (corpus luteum lifespan); the follicular phase varies. Ovulation ≈ **cycle length − 14**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'An IVF lab notes that an oocyte shows three pronuclei 18 hours after conventional insemination. Failure of which process most likely allowed this?',
      choices: [
        { text: 'Capacitation', why: 'Needed for any fertilization.' },
        { text: 'Cortical and zona reactions', why: 'Correct: block to polyspermy.' },
        { text: 'Compaction', why: 'Later.' },
        { text: 'Acrosome reaction', why: 'Required for entry.' },
        { text: 'Meiosis I of the oocyte', why: 'Completed before ovulation.' },
      ],
      answer: 1,
      explanation: 'Two sperm entered (**polyspermy**) → **triploid** zygote (often a partial mole). Such embryos are not transferred.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A couple has 2 years of infertility. The woman, 30, has regular cycles and normal mid-luteal progesterone. She had PID at 22. Semen analysis is normal. Which test addresses the most likely cause?',
      choices: [
        { text: 'Hysterosalpingogram to assess tubal patency', why: 'Correct.' },
        { text: 'Day-3 FSH only', why: 'Ovulation already confirmed.' },
        { text: 'Repeat semen analysis', why: 'Normal already.' },
        { text: 'Karyotype of the man', why: 'Not indicated.' },
        { text: 'Pituitary MRI', why: 'No signs of pituitary disease.' },
      ],
      answer: 0,
      explanation: '**Occluded uterine tubes** after PID are a leading female cause. Regular cycles and normal luteal progesterone show she ovulates. Treatment could be IVF, which bypasses the tubes.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 34-year-old pregnant after IVF with two transferred embryos asks which factor most explains the higher rates of preterm birth and low birth weight after IVF. Which answer is best?',
      choices: [
        { text: 'ICSI damages the oocyte DNA', why: 'Not the main driver.' },
        { text: 'Multiple gestations', why: 'Correct.' },
        { text: 'Gonadotropins are teratogenic', why: 'No.' },
        { text: 'IVF embryos implant in the tube', why: 'Small ectopic risk; not the driver.' },
        { text: 'Maternal age alone', why: 'Contributes but not the main factor named.' },
      ],
      answer: 1,
      explanation: 'The lecture names **multiple births** as the main driver of IVF morbidity, hence the trend toward **single-embryo transfer**.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 29-year-old at 33 weeks has sudden painless bright-red vaginal bleeding. Fetal heart tones are normal and the uterus is soft and non-tender. Abnormal implantation at which site best explains this?',
      choices: [
        { text: 'Ampulla of the uterine tube', why: 'Ectopic; first trimester.' },
        { text: 'Near or over the internal os', why: 'Correct: placenta previa.' },
        { text: 'Posterior wall of the uterine body', why: 'Normal site.' },
        { text: 'Rectouterine pouch', why: 'Abdominal pregnancy.' },
        { text: 'Ovary', why: 'Ovarian ectopic.' },
      ],
      answer: 1,
      explanation: 'Normal implantation is in the **anterior/posterior wall of the uterine body**. Low implantation → **placenta previa**: painless third-trimester bleeding. No digital exam until it is ruled out.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'Monozygotic twins share one chorion but have separate amnions. At what stage did the embryo most likely split?',
      choices: [
        { text: '2-cell stage', why: 'Gives dichorionic-diamniotic.' },
        { text: 'Morula', why: 'Dichorionic.' },
        { text: 'Blastocyst, by division of the inner cell mass (days 4–8)', why: 'Correct.' },
        { text: 'Bilaminar disc after the amnion forms (days 8–12)', why: 'Monoamniotic.' },
        { text: 'After day 13', why: 'Conjoined.' },
      ],
      answer: 2,
      explanation: 'The trophoblast (→ chorion) has already formed, so splitting the **inner cell mass** gives **one chorion, two amnions**, the most common monozygotic arrangement.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
