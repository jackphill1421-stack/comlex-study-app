// Source: FMM4/Histology_export (1).zip › Female_Pregnancy_Histology_Fall_2026_November_12_10am_11am.pdf — Edward Friedlander (121 pages)
// Content marked beyondLecture is board-standard material not on the slides.

const ovSvg = `<svg viewBox="0 0 680 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Top: stages of ovarian follicle development. Primordial follicle: primary oocyte arrested in prophase I surrounded by a single layer of flat follicle cells. Primary follicle: follicle cells become cuboidal granulosa cells and the oocyte secretes the zona pellucida. Secondary (preantral) follicle: multiple granulosa layers, with theca interna and theca externa forming from stroma. Antral follicle: fluid-filled antrum (liquor folliculi) forms. Graafian follicle: about 1 cm, oocyte on the cumulus oophorus with the corona radiata. After ovulation, the corpus luteum forms from granulosa lutein and theca lutein cells, and without pregnancy it regresses to a corpus albicans. Bottom: the endometrial cycle. Days 1 to 5 menstrual phase, functional layer shed. Days 5 to 14 proliferative phase under estrogen from the developing follicle: straight narrow glands, many mitoses, spiral arteries regrow. Day 14 LH surge and ovulation. Days 15 to 28 secretory phase under progesterone from the corpus luteum: subnuclear glycogen vacuoles at days 16 to 17 are the first sign of ovulation, then tortuous saw-tooth glands with secretions, stromal edema and predecidual change, and coiled spiral arteries. Around day 24 the corpus luteum declines, progesterone falls, spiral arteries constrict and the functional layer sloughs. The basal layer, supplied by straight arteries, persists.">
<style>.ov-t{fill:var(--ink);font-size:13px;font-weight:700}.ov-h{fill:var(--ink);font-size:10.5px;font-weight:700}.ov-v{fill:var(--ink);font-size:10px}.ov-s{fill:var(--muted);font-size:9.5px}</style>
<defs><marker id="ov-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="ov-t" x="340" y="18" text-anchor="middle">Follicle development and the endometrial cycle</text>
<circle cx="50" cy="82" r="16" fill="var(--fill5)" stroke="var(--line)" stroke-width="1.2"/>
<circle cx="50" cy="82" r="11" fill="var(--fill2)" stroke="var(--line)" stroke-width="1.2"/>
<text class="ov-h" x="50" y="140" text-anchor="middle">Primordial</text>
<text class="ov-s" x="50" y="153" text-anchor="middle">flat cells</text>
<line x1="69" y1="82" x2="125" y2="82" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ov-ar)"/>
<circle cx="150" cy="82" r="21" fill="var(--fill3)" stroke="var(--line)" stroke-width="1.2"/>
<circle cx="150" cy="82" r="14" fill="var(--paper)" stroke="var(--c4)" stroke-width="2"/>
<circle cx="150" cy="82" r="11" fill="var(--fill2)" stroke="var(--line)" stroke-width="1.2"/>
<text class="ov-h" x="150" y="140" text-anchor="middle">Primary</text>
<text class="ov-s" x="150" y="153" text-anchor="middle">cuboidal + ZP</text>
<line x1="174" y1="82" x2="217" y2="82" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ov-ar)"/>
<circle cx="255" cy="82" r="34" fill="var(--fill1)" stroke="var(--line)" stroke-width="1.2"/>
<circle cx="255" cy="82" r="28" fill="var(--fill3)" stroke="var(--line)" stroke-width="1.2"/>
<circle cx="255" cy="82" r="14" fill="var(--paper)" stroke="var(--c4)" stroke-width="2"/>
<circle cx="255" cy="82" r="11" fill="var(--fill2)" stroke="var(--line)" stroke-width="1.2"/>
<text class="ov-h" x="255" y="140" text-anchor="middle">Secondary</text>
<text class="ov-s" x="255" y="153" text-anchor="middle">multilayer + theca</text>
<line x1="292" y1="82" x2="328" y2="82" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ov-ar)"/>
<circle cx="370" cy="82" r="38" fill="var(--fill1)" stroke="var(--line)" stroke-width="1.2"/>
<circle cx="370" cy="82" r="32" fill="var(--fill3)" stroke="var(--line)" stroke-width="1.2"/>
<circle cx="378" cy="78" r="14" fill="var(--paper)" stroke="var(--line)" stroke-width="1.2"/>
<circle cx="356" cy="88" r="9" fill="var(--fill2)" stroke="var(--line)" stroke-width="1.2"/>
<text class="ov-h" x="370" y="140" text-anchor="middle">Antral</text>
<text class="ov-s" x="370" y="153" text-anchor="middle">antrum forms</text>
<line x1="411" y1="82" x2="444" y2="82" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ov-ar)"/>
<circle cx="490" cy="82" r="42" fill="var(--fill1)" stroke="var(--line)" stroke-width="1.2"/>
<circle cx="490" cy="82" r="36" fill="var(--fill3)" stroke="var(--line)" stroke-width="1.2"/>
<circle cx="490" cy="82" r="30" fill="var(--paper)" stroke="var(--line)" stroke-width="1.2"/>
<circle cx="472" cy="96" r="13" fill="var(--fill3)" stroke="var(--line)" stroke-width="1.2"/>
<circle cx="472" cy="96" r="8" fill="var(--fill2)" stroke="var(--line)" stroke-width="1.2"/>
<text class="ov-h" x="490" y="140" text-anchor="middle">Graafian</text>
<text class="ov-s" x="490" y="153" text-anchor="middle">cumulus, corona</text>
<line x1="535" y1="82" x2="568" y2="82" stroke="var(--muted)" stroke-width="1.6" marker-end="url(#ov-ar)"/>
<circle cx="610" cy="82" r="38" fill="var(--fill5)" stroke="var(--line)" stroke-width="1.2"/>
<path d="M580,82 q15,-22 30,0 t30,0" fill="none" stroke="var(--c5)" stroke-width="2"/>
<circle cx="610" cy="82" r="10" fill="var(--fill1)" stroke="var(--line)" stroke-width="1.2"/>
<text class="ov-h" x="610" y="140" text-anchor="middle">Corpus luteum</text>
<text class="ov-s" x="610" y="153" text-anchor="middle">lutein cells</text>
<text class="ov-s" x="553" y="60" text-anchor="middle">ovulation</text>
<text class="ov-s" x="50" y="170" text-anchor="start">Oocyte: arrested in prophase I from fetal life → completes meiosis I just before ovulation → arrested in metaphase II until fertilization.</text>
<rect x="40.0" y="200" width="88.9" height="24" rx="0" fill="var(--fill1)" stroke="var(--line)"/>
<text class="ov-h" x="84.4" y="216" text-anchor="middle">Menstrual</text>
<rect x="128.9" y="200" width="200.0" height="24" rx="0" fill="var(--fill3)" stroke="var(--line)"/>
<text class="ov-h" x="228.9" y="216" text-anchor="middle">Proliferative (estrogen)</text>
<rect x="328.9" y="200" width="311.1" height="24" rx="0" fill="var(--fill4)" stroke="var(--line)"/>
<text class="ov-h" x="484.4" y="216" text-anchor="middle">Secretory (progesterone)</text>
<text class="ov-s" x="40.0" y="238" text-anchor="middle">d1</text>
<text class="ov-s" x="128.9" y="238" text-anchor="middle">d5</text>
<text class="ov-s" x="328.9" y="238" text-anchor="middle">d14</text>
<text class="ov-s" x="551.1" y="238" text-anchor="middle">d24</text>
<text class="ov-s" x="640.0" y="238" text-anchor="middle">d28</text>
<line x1="328.9" y1="194" x2="328.9" y2="228" stroke="var(--c1)" stroke-width="2"/>
<text class="ov-h" x="328.9" y="190" text-anchor="middle" style="fill:var(--c1)">LH surge → ovulation</text>
<line x1="551.1" y1="200" x2="551.1" y2="228" stroke="var(--c5)" stroke-width="2" stroke-dasharray="3 2"/>
<rect x="40" y="250" width="190" height="98" rx="6" fill="var(--fill1)" stroke="var(--line)"/>
<text class="ov-h" x="50" y="267" text-anchor="start">Menstrual (d1–5)</text>
<text class="ov-v" x="50" y="283" text-anchor="start">Functional layer shed</text>
<text class="ov-v" x="50" y="298" text-anchor="start">Basal layer stays</text>
<text class="ov-v" x="50" y="313" text-anchor="start">(straight arteries)</text>
<text class="ov-s" x="50" y="330" text-anchor="start">CL dies ~d24 → ↓ P</text>
<rect x="240" y="250" width="190" height="98" rx="6" fill="var(--fill3)" stroke="var(--line)"/>
<text class="ov-h" x="250" y="267" text-anchor="start">Proliferative</text>
<text class="ov-v" x="250" y="283" text-anchor="start">Straight narrow glands</text>
<text class="ov-v" x="250" y="298" text-anchor="start">Many mitoses; late</text>
<text class="ov-v" x="250" y="313" text-anchor="start">pseudostratified, wavy</text>
<text class="ov-s" x="250" y="330" text-anchor="start">1 → ~3 mm thick</text>
<rect x="440" y="250" width="200" height="98" rx="6" fill="var(--fill4)" stroke="var(--line)"/>
<text class="ov-h" x="450" y="267" text-anchor="start">Secretory</text>
<text class="ov-v" x="450" y="283" text-anchor="start">d16–17: subnuclear vacuoles</text>
<text class="ov-v" x="450" y="298" text-anchor="start">Tortuous saw-tooth glands</text>
<text class="ov-v" x="450" y="313" text-anchor="start">Edema, coiled spiral arteries,</text>
<text class="ov-s" x="450" y="330" text-anchor="start">predecidual stroma; up to ~1 cm</text>
</svg>`

export default {
  summary: [
    '**Ovary**: surface "germinal epithelium" (actually **mesothelium**), **tunica albuginea**, follicle-rich **cortex**, vascular **medulla**. Follicles: **primordial** (flat cells) → **primary** (cuboidal granulosa, **zona pellucida**) → **secondary/antral** (multilayer granulosa, **antrum**, **theca interna** (LH receptors, androgen) and **theca externa**) → **Graafian** (~1 cm; **cumulus oophorus**, **corona radiata**). After ovulation: **corpus luteum** (granulosa lutein + theca lutein cells) → **corpus albicans**.',
    '**Oviduct**: highly folded mucosa (most at the fimbriae/ampulla), **simple columnar** epithelium of **ciliated** and **secretory** cells ("peg cells" are just resting secretory cells), muscularis (inner circular, outer longitudinal), no submucosa. **Ampulla = usual site of fertilization** and of **ectopic pregnancy**.',
    '**Endometrium**: **basal layer** (straight arteries, persists) + **functional layer** (spiral arteries, shed). **Proliferative** (estrogen): straight glands, mitoses. **Secretory** (progesterone): **subnuclear glycogen vacuoles** (first sign of ovulation), tortuous saw-tooth glands, edema, **decidualized** stroma, coiled spiral arteries. **Myometrium**: thickest smooth muscle in the body (hypertrophy and hyperplasia in pregnancy).',
    '**Cervix**: **ectocervix** = nonkeratinized stratified squamous (glycogen-rich); **endocervix** = mucinous columnar with clefts. The **squamocolumnar junction / transformation zone** is where **HPV-related dysplasia and cancer** begin (Pap smear target). **Vagina**: nonkeratinized stratified squamous, **no glands**.',
    '**Placenta**: chorionic villi covered by **cytotrophoblast** (inner, cellular, stem) and **syncytiotrophoblast** (outer, multinucleated, makes **hCG**, forms knots). **Hofbauer cells** are fetal macrophages. Extravillous trophoblast remodels **spiral arteries**; failure → **preeclampsia**. **Umbilical cord**: 2 arteries, 1 vein, **Wharton’s jelly**. **Breast**: ducts with **luminal + myoepithelial** layers, TDLUs; estrogen → ducts, progesterone → lobules, prolactin → milk, oxytocin → let-down.',
  ],
  sections: [
    {
      id: 'ovary',
      title: 'Ovary and follicle development',
      nodes: [
        {
          type: 'list',
          items: [
            'Vessels enter at the **hilum** and branch through the soft **medulla**, which blends into the very cellular **cortex** where gametogenesis and steroidogenesis occur.',
            'A newborn girl has > **half a million** oocytes, all she will ever have; most disappear (atresia) before puberty. They are **primary oocytes arrested in prophase I** until just before ovulation.',
            'Surface: a single layer of cuboidal cells misnamed the **"germinal epithelium"**: it is **mesothelium** continuous with the mesovarium. Beneath it lies a dense collagenous **tunica albuginea**.',
            'Cortical stroma is unusually cellular (spindle cells with some smooth muscle) and differentiates into **theca** around growing follicles.',
            'A few Leydig-like **hilus cells** sit in the ovarian hilum (source of rare androgen-secreting tumors).',
          ],
        },
        { type: 'svg', title: 'Follicles and the endometrial cycle', svg: ovSvg },
        { type: 'slide', n: 9, caption: 'Ovary in reproductive life: cortex with follicles at various stages (including a large Graafian follicle) in dense stroma, over a medulla.', identify: ['Cortex', 'Medulla', 'Graafian follicle', 'Small follicles'] },
        { type: 'slide', n: 10, caption: 'Ovarian surface epithelium ("germinal epithelium"): a single layer of cuboidal mesothelial cells over the stroma.', identify: ['Surface (mesothelial) epithelium', 'Ovarian stroma'] },
        { type: 'slide', n: 12, caption: 'Primordial follicles: an oocyte surrounded by a single layer of flat (squamous) follicle cells.', identify: ['Primordial follicle', 'Oocyte', 'Flat follicular cells'] },
        { type: 'slide', n: 13, caption: 'Primary follicle: the follicle cells become cuboidal around the oocyte.', identify: ['Primary follicle', 'Oocyte', 'Cuboidal follicular cells'] },
        { type: 'slide', n: 14, caption: 'Growing primary/early secondary follicle: multiple layers of granulosa cells and a pink zona pellucida secreted around the oocyte.', identify: ['Oocyte', 'Zona pellucida', 'Granulosa cells'] },
        { type: 'slide', n: 18, caption: 'Developing follicle with granulosa cells, zona pellucida, and surrounding stromal cells forming the theca folliculi (interna and externa).', identify: ['Theca folliculi', 'Granulosa cells', 'Zona pellucida', 'Oocyte'] },
        {
          type: 'table',
          title: 'Follicle cell layers',
          head: ['Layer', 'Features', 'Function'],
          rows: [
            ['**Granulosa cells**', 'Avascular (separated from theca by a basement membrane); FSH receptors (LH receptors later)', '**Aromatase**: converts theca androgens → **estradiol**; make inhibin, AMH; later progesterone'],
            ['**Theca interna**', 'Richly vascular, steroidogenic; **LH receptors**', 'Makes **androgens** (androstenedione) from cholesterol'],
            ['**Theca externa**', 'Fibroblasts with **contractile** (smooth-muscle-like) properties', 'Helps expel the oocyte at ovulation'],
            ['**Zona pellucida**', 'Glycoprotein coat (ZP proteins) made by the oocyte', 'Sperm binding; blocks polyspermy (cortical reaction)'],
            ['**Corona radiata / cumulus oophorus**', 'Granulosa cells attached to the oocyte', 'Released with the egg at ovulation'],
          ],
          caption: 'Two-cell, two-gonadotropin model: LH → theca → androgen; FSH → granulosa → aromatase → estrogen.',
          beyondLecture: true,
        },
        { type: 'slide', n: 24, caption: 'Secondary (antral) follicle: a fluid-filled antrum (liquor folliculi) among the granulosa cells, with theca interna outside; the oocyte has reached maximum size.', identify: ['Antrum', 'Zona granulosa', 'Theca interna', 'Oocyte', 'Zona pellucida'] },
        { type: 'slide', n: 25, caption: 'Enlarging secondary follicle: the oocyte sits on a mound of granulosa cells (cumulus oophorus) projecting into the antrum.', identify: ['Antrum', 'Cumulus oophorus', 'Oocyte', 'Theca'] },
        { type: 'slide', n: 27, caption: 'Corona radiata: the granulosa cells closest to the oocyte, outside the zona pellucida, that stay attached at ovulation.', identify: ['Corona radiata', 'Zona pellucida', 'Oocyte'] },
        { type: 'slide', n: 28, caption: 'Mature (Graafian) follicle, up to ~1 cm, with only a thin rim of cortex over it before ovulation.', identify: ['Graafian follicle', 'Antrum', 'Cumulus with oocyte', 'Smaller follicles'] },
        {
          type: 'list',
          title: 'Ovulation and the corpus luteum',
          items: [
            'Before ovulation, blood flow to the bulging surface (**stigma**) stops, the tissue dies, the theca externa contracts, and the oocyte with its cumulus is released; the fimbriae and cilia capture it.',
            'Several follicles start each month; one becomes dominant and the rest become **atretic**.',
            'The collapsed follicle becomes the **corpus luteum** (blood clot in the center, vessels invade the granulosa). **Granulosa lutein cells** (larger, paler, central) and **theca lutein cells** (smaller, darker, peripheral in the infoldings). Wavy infoldings reflect the collapsed sphere.',
            'Without pregnancy, the corpus luteum regresses (~day 24 progesterone falls) and becomes a white collagenous scar, the **corpus albicans**. With pregnancy, **hCG** rescues it for the first trimester (~8–10 weeks, until the placenta takes over progesterone production).',
            'After menopause, no ova or normal follicles remain.',
          ],
        },
        { type: 'slide', n: 34, caption: 'Corpus luteum: large pale granulosa lutein cells and smaller theca lutein cells.', identify: ['Granulosa lutein cells', 'Theca lutein cells'] },
        { type: 'slide', n: 38, caption: 'Corpus albicans: a pale, hyalinized collagenous scar left when the corpus luteum regresses.', identify: ['Corpus albicans', 'Ovarian stroma'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Who makes what in the corpus luteum',
          text: 'The lecture says granulosa lutein cells make estrogen and progesterone and theca lutein cells make estrogen and androgen. More precisely, **granulosa lutein cells** make most of the **progesterone** and (via **aromatase**) the **estradiol**; **theca lutein cells** make **androgens** (and some progesterone), which the granulosa cells aromatize. Theca cells have little aromatase of their own.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Where ovarian cancers come from',
          text: 'The lecture repeats the traditional belief that the surface epithelium is the origin of most ovarian cancers. Current evidence shows that most **high-grade serous carcinomas** (the most common and lethal type) begin as **serous tubal intraepithelial carcinoma (STIC) in the fimbriated end of the fallopian tube** and spread to the ovary. That is why **salpingectomy** is now offered for risk reduction (e.g., opportunistic salpingectomy, BRCA carriers). Some other types (endometrioid, clear cell) arise from endometriosis.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'oviduct',
      title: 'Oviduct (fallopian/uterine tube)',
      nodes: [
        {
          type: 'list',
          items: [
            'Parts: **infundibulum with fimbriae**, **ampulla** (widest; usual site of **fertilization**), **isthmus**, and **intramural** segment in the uterine wall.',
            'Mucosa: extensively **folded** (most complex near the fimbriae). Muscularis: **inner circular, outer longitudinal**, thick in places; serosa. **No muscularis mucosae or submucosa**.',
            'Epithelium: **simple columnar** with **ciliated cells** (beat toward the uterus) and **secretory cells** (nourishing fluid). Both change through the cycle. **"Peg cells"** are resting secretory cells with little cytoplasm, a perpetuated textbook term.',
          ],
        },
        { type: 'slide', n: 44, caption: 'Oviduct epithelium: simple columnar with ciliated cells (paler, with cilia) and secretory cells (darker nuclei, less cytoplasm).', identify: ['Ciliated cells', 'Secretory cells', 'Lamina propria'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Ectopic pregnancy',
          text: 'About **95% of ectopic pregnancies are tubal**, most in the **ampulla**. Risk factors: prior **PID/salpingitis** (Chlamydia, gonorrhea), prior ectopic, tubal surgery, IUD failure, smoking, assisted reproduction. Present with amenorrhea, abdominal pain and vaginal bleeding; **β-hCG above the discriminatory zone without an intrauterine sac** on transvaginal ultrasound. Rupture → hemoperitoneum, shock. The tubal mucosa can decidualize; the endometrium shows decidua without villi (**Arias-Stella** reaction). Treatment: **methotrexate** (stable, unruptured) or surgery. Kartagener syndrome (immotile cilia) also raises risk.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'uterus',
      title: 'Uterus: myometrium and endometrium',
      nodes: [
        {
          type: 'list',
          items: [
            '**Endometrium**: the most complicated mucosa in the body. **Myometrium**: the thickest muscularis in the body, continuous with the tube and ligaments; interlaced bundles, mostly longitudinal; **arcuate arteries** in its midportion. **Serosa** (perimetrium) where present.',
            'In pregnancy myometrial cells undergo both **hypertrophy and hyperplasia**.',
            'Endometrial blood supply: **straight (basal) arteries** feed the thin **basal layer**, which persists; **spiral arteries** feed the **functional layer**, which is rebuilt and shed every month.',
            'Cervical wall: some muscle, much **fibrous tissue and elastic fibers**, and muscular vessels, which let it dilate enormously and control bleeding from tears in childbirth.',
          ],
        },
        { type: 'slide', n: 54, caption: 'Endometrial vascular supply: straight arteries to the basal layer and spiral arteries to the functional layer, which is regenerated each month.', identify: ['Functional layer', 'Basal layer', 'Spiral artery', 'Straight artery', 'Arcuate artery', 'Uterine gland'] },
        { type: 'slide', n: 58, caption: 'Early proliferative endometrium: loose stroma with new slender, straight glands rebuilding the functional layer.', identify: ['Functionalis', 'Straight glands', 'Loose stroma'] },
        { type: 'slide', n: 62, caption: 'Late proliferative endometrium: glands become wavy with pseudostratified nuclei; spiral arteries are regrowing (~3 mm thick mid-cycle).', identify: ['Endometrial glands', 'Spiral arteries', 'Endometrial stroma', 'Myometrium'] },
        { type: 'slide', n: 64, caption: 'Early secretory endometrium: subnuclear glycogen vacuoles push the nuclei toward the lumen, the first histologic sign that ovulation has occurred.', identify: ['Subnuclear vacuoles', 'Gland epithelium'] },
        { type: 'slide', n: 67, caption: 'Secretory endometrium: tortuous glands with scalloped (saw-tooth) lumens filled with secretions.', identify: ['Tortuous glands', 'Saw-tooth lumens', 'Myometrium'] },
        { type: 'slide', n: 70, caption: 'Late secretory endometrium: coiled spiral arteries and decidualized stromal cells with abundant pink cytoplasm (up to ~1 cm thick).', identify: ['Spiral arteries', 'Decidualized stromal cells', 'Surface epithelium'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Endometrial pathology hooks',
          items: [
            '**Unopposed estrogen** (anovulation/PCOS, obesity, tamoxifen, estrogen-only HRT) → **endometrial hyperplasia** → **endometrioid adenocarcinoma** (postmenopausal bleeding).',
            '**Endometriosis**: functional endometrium outside the uterus → cyclic pain, infertility, "chocolate cysts"; **adenomyosis**: endometrium in the myometrium → enlarged, boggy uterus.',
            '**Leiomyoma** (fibroid): benign smooth-muscle tumor of myometrium; estrogen-sensitive, grows in pregnancy.',
            '**Asherman syndrome**: loss of the basal layer after aggressive curettage → intrauterine adhesions, secondary amenorrhea.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'cervix-vagina',
      title: 'Cervix and vagina',
      nodes: [
        {
          type: 'list',
          items: [
            '**Ectocervix**: nonkeratinized **stratified squamous** epithelium, often glycogen-rich.',
            '**Endocervix**: tall **mucin-secreting columnar** epithelium (a few ciliated cells) with deep **clefts** (not true glands). Mucus plug protects the uterus; mid-cycle mucus becomes thin and supports sperm.',
            '**Squamocolumnar junction / transformation zone**: where columnar epithelium undergoes **squamous metaplasia**; its position shifts with age, puberty, pregnancy and OCPs. **Nabothian cysts** are mucus trapped under metaplastic squamous epithelium.',
            '**Vagina**: nonkeratinized stratified squamous, **no glands** (lubrication from cervical mucus and transudate), thin inner circular and thick outer longitudinal muscle, loose adventitia.',
            '**Bartholin glands** are the female counterparts of **Cowper’s (bulbourethral) glands**.',
          ],
        },
        { type: 'slide', n: 73, caption: 'Squamocolumnar junction / transformation zone between stratified squamous ectocervix and columnar endocervix.', identify: ['Stratified squamous epithelium', 'Columnar epithelium', 'Transformation zone'] },
        { type: 'slide', n: 74, caption: 'Ectocervix: nonkeratinized stratified squamous epithelium with glycogen-rich superficial cells.', identify: ['Basal layer', 'Intermediate layers', 'Superficial glycogenated cells'] },
        { type: 'slide', n: 75, caption: 'Endocervix: tall mucin-producing columnar epithelium with basal nuclei.', identify: ['Mucinous columnar cells', 'Stroma'] },
        { type: 'slide', n: 94, caption: 'Vagina: nonkeratinized stratified squamous epithelium, no glands, over lamina propria and smooth muscle.', identify: ['Stratified squamous epithelium', 'Lamina propria', 'Smooth muscle'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Cervical cancer screening',
          text: 'High-risk **HPV 16 and 18** infect the immature metaplastic cells of the **transformation zone**. **E6** degrades **p53**; **E7** inactivates **Rb**. Dysplasia (**CIN 1–3**) → invasive **squamous cell carcinoma**. Pap cytology shows **koilocytes** (raisinoid nuclei with perinuclear halos) and high nuclear:cytoplasmic ratio cells. US screening begins at **21**: cytology every 3 years (21–29), then primary HPV every 5 years or co-testing (30–65). **HPV vaccination** (ideally age 11–12) prevents most cases.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'placenta',
      title: 'Placenta and umbilical cord',
      nodes: [
        {
          type: 'list',
          items: [
            '**Chorionic villi** float in the **intervillous space** filled with maternal blood; anchoring villi attach to the decidua.',
            'Villus covering: inner **cytotrophoblast** (single cells with distinct borders, the dividing stem layer) and outer **syncytiotrophoblast** (multinucleated syncytium, no borders; secretes **hCG**, hPL, progesterone, estriol). In late pregnancy the syncytium forms **knots** and the cytotrophoblast becomes sparse, thinning the barrier.',
            '**Hofbauer cells**: fetal macrophages in the villous stroma (CD163+).',
            '**Extravillous trophoblast** invades the decidua and myometrium and **remodels spiral arteries** into wide, low-resistance vessels. Inadequate remodeling → placental ischemia → **preeclampsia** ("toxemia of pregnancy").',
            '**Decidua**: progesterone-transformed endometrial stroma (large pale polygonal cells).',
          ],
        },
        { type: 'slide', n: 86, caption: 'Chorionic villi: vascularized villous cores covered by trophoblast, floating in maternal blood.', identify: ['Chorionic villi', 'Fetal capillaries', 'Intervillous space'] },
        { type: 'slide', n: 87, caption: 'Late-term placenta: syncytiotrophoblast forming syncytial knots (arrows) on the villous surfaces.', identify: ['Syncytial knots', 'Villous capillaries'] },
        { type: 'slide', n: 88, caption: 'hCG immunostain highlights the syncytiotrophoblast (S) layer over the villi, distinct from the cytotrophoblast (I).', identify: ['Syncytiotrophoblast (hCG+)', 'Cytotrophoblast', 'Villous core'] },
        { type: 'slide', n: 92, caption: 'Umbilical cord: two umbilical arteries, one umbilical vein and the allantois remnant in Wharton’s jelly, covered by amnion.', identify: ['Umbilical arteries', 'Umbilical vein', 'Allantois', 'Wharton’s jelly'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Placental board pearls',
          items: [
            '**Single umbilical artery** → associated with congenital (renal, cardiac) anomalies and aneuploidy.',
            '**Gestational trophoblastic disease**: **complete mole** (46,XX paternal; very high hCG; no fetal parts; "snowstorm"; p57 negative) vs **partial mole** (69,XXY; fetal parts); **choriocarcinoma** (malignant cyto- + syncytiotrophoblast, no villi; lung metastases).',
            '**Placenta accreta spectrum**: villi attach to/invade myometrium where decidua is deficient (prior C-section, placenta previa).',
            '**Preeclampsia**: new HTN after 20 weeks + proteinuria or end-organ damage; ↑ **sFlt-1**, ↓ PlGF; **aspirin** prophylaxis for high risk; **Mg sulfate** for seizure prophylaxis; delivery is definitive.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'breast',
      title: 'Breast',
      nodes: [
        {
          type: 'list',
          items: [
            '**15–20 lobes**, each with its own **lactiferous duct** opening on the nipple; their acini intermingle. **Cooper (suspensory) ligaments** are fibroelastic; the stroma is fat and fibrous tissue.',
            '**Nipple and areola**: modified skin with crisscrossing smooth muscle (erection with touch or oxytocin); **Montgomery tubercles** are modified sebaceous glands. Each duct dilates into a **lactiferous sinus** lined by stratified squamous epithelium.',
            'Ducts: **two cell layers**: inner **luminal** (cuboidal/columnar) and outer **myoepithelial** cells on a basement membrane. **Loss of the myoepithelial layer = invasion**, the key to breast pathology.',
            'Functional unit: **terminal duct lobular unit (TDLU)** = terminal duct + ductules/acini. Most breast cancers start here.',
            'Hormones: **estrogen → ducts**; **progesterone → lobules**; **prolactin → milk production**; **oxytocin → milk ejection** (myoepithelial contraction).',
            'Through the cycle: later in the month, more stromal edema and taller acinar cells. **Pregnancy**: TDLUs elongate and multiply; true **alveoli** develop and mature; **colostrum** (with lipid droplets) appears late.',
            '**Lactation**: almost entirely glands; **lipid by apocrine** and **protein/lactose by merocrine** secretion.',
            'Male and prepubertal breasts: a few small ducts. **Gynecomastia** is ductal proliferation **without lobules**. Lobules involute after menopause.',
          ],
        },
        { type: 'slide', n: 104, caption: 'Breast duct schematic: inner luminal (ductal) epithelial cells and outer myoepithelial cells on a basement membrane, surrounded by stroma.', identify: ['Luminal epithelial cells', 'Myoepithelial cells', 'Basement membrane', 'Lumen'] },
        { type: 'slide', n: 107, caption: 'Terminal duct lobular unit: a terminal ductule leading into a cluster of small ductules/acini in specialized intralobular stroma.', identify: ['Terminal ductule', 'Lobule (acini)', 'Duct system'] },
        { type: 'slide', n: 115, caption: 'Breast before pregnancy (left: small resting lobule) vs late pregnancy (right: lobules hugely expanded with alveoli).', identify: ['Resting lobule', 'Pregnancy-expanded alveoli'] },
        { type: 'slide', n: 117, caption: 'Lactating breast: lobules packed with dilated alveoli secreting milk (lipid by apocrine, protein/lactose by merocrine secretion).', identify: ['Dilated alveoli', 'Milk secretion', 'Thin septa'] },
        {
          type: 'table',
          title: 'Breast histology → pathology (beyond lecture)',
          head: ['Lesion', 'Key histology', 'Note'],
          rows: [
            ['**Fibroadenoma**', 'Proliferating stroma compressing ducts; myoepithelium intact', 'Young women; mobile, rubbery; grows in pregnancy'],
            ['**Intraductal papilloma**', 'Papillary fronds with fibrovascular cores, myoepithelium present', '**Bloody nipple discharge**, under the areola'],
            ['**DCIS**', 'Malignant cells **within** ducts; myoepithelium/BM intact', 'Comedo necrosis → microcalcifications'],
            ['**Invasive ductal carcinoma**', 'Malignant glands **without myoepithelium** in desmoplastic stroma', 'Most common invasive type'],
            ['**Lobular carcinoma**', 'Discohesive single-file cells (**E-cadherin loss**)', 'Often bilateral/multifocal'],
            ['**Paget disease of nipple**', 'Malignant cells in nipple epidermis', 'Underlying DCIS/carcinoma'],
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'The ovarian "germinal epithelium" is actually:',
      choices: [
        { text: 'Modified mesothelium', why: 'Correct.' },
        { text: 'The source of oocytes', why: 'Oocytes come from primordial germ cells of the yolk sac.' },
        { text: 'Stratified squamous epithelium', why: 'Cuboidal.' },
        { text: 'Granulosa cells', why: 'No.' },
        { text: 'Theca cells', why: 'No.' },
      ],
      answer: 0,
      explanation: 'A misnomer kept for tradition.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'A primary follicle is defined by:',
      choices: [
        { text: 'Cuboidal follicle cells around the oocyte', why: 'Correct.' },
        { text: 'A single layer of flat cells', why: 'Primordial.' },
        { text: 'An antrum', why: 'Secondary.' },
        { text: 'A cumulus oophorus', why: 'Late secondary/Graafian.' },
        { text: 'Lutein cells', why: 'Corpus luteum.' },
      ],
      answer: 0,
      explanation: 'The zona pellucida appears as it grows.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which follicular layer has LH receptors and makes androgens?',
      choices: [
        { text: 'Theca interna', why: 'Correct.' },
        { text: 'Theca externa', why: 'Contractile.' },
        { text: 'Granulosa', why: 'Aromatase; FSH receptors.' },
        { text: 'Corona radiata', why: 'Granulosa cells.' },
        { text: 'Zona pellucida', why: 'Glycoprotein coat.' },
      ],
      answer: 0,
      explanation: 'Two-cell model.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Primary oocytes in a newborn girl are arrested in:',
      choices: [
        { text: 'Prophase I', why: 'Correct.' },
        { text: 'Metaphase II', why: 'After ovulation until fertilization.' },
        { text: 'Anaphase I', why: 'No.' },
        { text: 'G2 of mitosis', why: 'No.' },
        { text: 'Telophase II', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Completed just before ovulation.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The most common site of fertilization is the:',
      choices: [
        { text: 'Ampulla of the uterine tube', why: 'Correct.' },
        { text: 'Isthmus', why: 'No.' },
        { text: 'Uterine cavity', why: 'No.' },
        { text: 'Ovarian surface', why: 'No.' },
        { text: 'Cervix', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Also the most common ectopic site.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The endometrial layer that persists through menstruation is supplied by:',
      choices: [
        { text: 'Straight (basal) arteries', why: 'Correct.' },
        { text: 'Spiral arteries', why: 'Functional layer.' },
        { text: 'Arcuate arteries only', why: 'In the myometrium.' },
        { text: 'Ovarian arteries', why: 'No.' },
        { text: 'Umbilical arteries', why: 'No.' },
      ],
      answer: 0,
      explanation: 'The basal layer regenerates the functional layer.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'The first histologic sign that ovulation has occurred is:',
      choices: [
        { text: 'Subnuclear glycogen vacuoles in endometrial glands', why: 'Correct.' },
        { text: 'Mitotic figures in glands', why: 'Proliferative.' },
        { text: 'Decidualized stroma', why: 'Late secretory.' },
        { text: 'Straight narrow glands', why: 'Proliferative.' },
        { text: 'Stromal breakdown', why: 'Menstrual.' },
      ],
      answer: 0,
      explanation: 'Days 16–17.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'The ectocervix is lined by:',
      choices: [
        { text: 'Nonkeratinized stratified squamous epithelium', why: 'Correct.' },
        { text: 'Mucinous simple columnar', why: 'Endocervix.' },
        { text: 'Keratinized stratified squamous', why: 'Skin.' },
        { text: 'Transitional epithelium', why: 'Bladder.' },
        { text: 'Pseudostratified ciliated', why: 'Airway.' },
      ],
      answer: 0,
      explanation: 'Glycogen-rich.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which villous layer secretes hCG?',
      choices: [
        { text: 'Syncytiotrophoblast', why: 'Correct.' },
        { text: 'Cytotrophoblast', why: 'Stem layer.' },
        { text: 'Hofbauer cells', why: 'Macrophages.' },
        { text: 'Decidual cells', why: 'Maternal.' },
        { text: 'Amnion', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Multinucleated outer layer.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The normal umbilical cord contains:',
      choices: [
        { text: 'Two arteries and one vein in Wharton’s jelly', why: 'Correct.' },
        { text: 'One artery and two veins', why: 'Reversed.' },
        { text: 'One artery and one vein', why: 'Single umbilical artery: abnormal.' },
        { text: 'Two arteries and two veins', why: 'Right vein regresses.' },
        { text: 'Three arteries', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Covered by amnion.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Normal breast ducts have:',
      choices: [
        { text: 'Inner luminal and outer myoepithelial cell layers', why: 'Correct.' },
        { text: 'A single layer of myoepithelium only', why: 'No.' },
        { text: 'Stratified squamous epithelium throughout', why: 'Only the lactiferous sinus.' },
        { text: 'Ciliated columnar cells', why: 'No.' },
        { text: 'Transitional epithelium', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Loss of myoepithelium suggests invasion.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Milk ejection from the breast is caused by:',
      choices: [
        { text: 'Oxytocin contracting myoepithelial cells', why: 'Correct.' },
        { text: 'Prolactin', why: 'Milk production.' },
        { text: 'Estrogen', why: 'Duct growth.' },
        { text: 'Progesterone', why: 'Lobule growth.' },
        { text: 'hCG', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Let-down reflex.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 28-year-old with prior chlamydial PID has 7 weeks of amenorrhea, left lower quadrant pain and spotting. β-hCG is 3,200 mIU/mL; transvaginal ultrasound shows no intrauterine pregnancy. Most likely location?',
      choices: [
        { text: 'Ampulla of the left fallopian tube', why: 'Correct.' },
        { text: 'Ovary', why: 'Rare.' },
        { text: 'Cervix', why: 'Rare.' },
        { text: 'Abdominal cavity', why: 'Rare.' },
        { text: 'Normal intrauterine pregnancy not yet visible', why: 'hCG is above the discriminatory zone.' },
      ],
      answer: 0,
      explanation: 'Tubal scarring from PID delays transport.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem: 'An endometrial biopsy from an infertile woman on cycle day 22 shows straight, narrow glands with mitoses and no subnuclear vacuoles. What does this suggest?',
      choices: [
        { text: 'Anovulation (no progesterone effect)', why: 'Correct.' },
        { text: 'Normal secretory endometrium', why: 'Would be tortuous with secretions.' },
        { text: 'Pregnancy', why: 'Would show decidua.' },
        { text: 'Menstruation', why: 'No.' },
        { text: 'Atrophic endometrium', why: 'Mitoses argue against.' },
      ],
      answer: 0,
      explanation: 'Proliferative pattern late in the cycle (e.g., PCOS).',
      omm: false,
    },
    {
      id: 'c3',
      stem: 'A 26-year-old’s Pap smear shows cells with enlarged dark nuclei and perinuclear clearing. Colposcopic biopsy is from the area where columnar epithelium meets squamous epithelium. Which viral proteins drive the lesion?',
      choices: [
        { text: 'HPV E6 (degrades p53) and E7 (inactivates Rb)', why: 'Correct.' },
        { text: 'HSV ICP0', why: 'No.' },
        { text: 'EBV LMP-1', why: 'No.' },
        { text: 'HBV X protein', why: 'No.' },
        { text: 'HIV Tat', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Koilocytes in the transformation zone.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem: 'A 34-year-old at 33 weeks has BP 168/112, headache and proteinuria. Which placental abnormality is thought to underlie her condition?',
      choices: [
        { text: 'Failed remodeling of spiral arteries by extravillous trophoblast', why: 'Correct. Preeclampsia.' },
        { text: 'Excess syncytial knots only', why: 'Consequence, not cause.' },
        { text: 'Single umbilical artery', why: 'No.' },
        { text: 'Complete mole', why: 'No.' },
        { text: 'Placenta previa', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Placental ischemia → sFlt-1 → endothelial dysfunction.',
      omm: false,
    },
    {
      id: 'c5',
      stem: 'A 19-year-old with vaginal bleeding at 12 weeks has a uterus large for dates, β-hCG 250,000 and a "snowstorm" ultrasound with no fetal parts. Karyotype of the tissue?',
      choices: [
        { text: '46,XX of entirely paternal origin', why: 'Correct. Complete mole.' },
        { text: '69,XXY', why: 'Partial mole.' },
        { text: '45,X', why: 'Turner.' },
        { text: '47,XX,+21', why: 'No.' },
        { text: '46,XY maternal', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Empty egg fertilized by one sperm that duplicates.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem: 'A breast core biopsy shows malignant cells filling ducts; a myoepithelial immunostain is positive around every involved duct. Diagnosis?',
      choices: [
        { text: 'Ductal carcinoma in situ', why: 'Correct.' },
        { text: 'Invasive ductal carcinoma', why: 'Myoepithelium would be absent.' },
        { text: 'Fibroadenoma', why: 'Benign stroma.' },
        { text: 'Lactating adenoma', why: 'No.' },
        { text: 'Gynecomastia', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Intact myoepithelium = noninvasive.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem: 'A 40-year-old BRCA1 carrier asks about reducing ovarian cancer risk after childbearing. Where do most high-grade serous "ovarian" carcinomas begin?',
      choices: [
        { text: 'Fimbriated end of the fallopian tube', why: 'Correct. STIC.' },
        { text: 'Ovarian surface mesothelium exclusively', why: 'Traditional view; now revised.' },
        { text: 'Corpus luteum', why: 'No.' },
        { text: 'Endocervix', why: 'No.' },
        { text: 'Hilus cells', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Risk-reducing salpingo-oophorectomy removes the tube too.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 26-year-old with primary dysmenorrhea has lower lumbar and sacral tissue texture changes with a T10–L2 paraspinal restriction. Which OMT approach is consistent with the uterus’s autonomic supply?',
      choices: [
        { text: 'Address T10–L2 (sympathetic viscerosomatic levels) and sacral/pelvic diaphragm (parasympathetic S2–S4) with gentle techniques', why: 'Correct.' },
        { text: 'Treat only C3–C5', why: 'Diaphragm.' },
        { text: 'Treat T1–T4 only', why: 'Head/neck/heart.' },
        { text: 'HVLA to the coccyx', why: 'Not indicated.' },
        { text: 'OMT is contraindicated during menses', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Uterus: sympathetic T10–L2, parasympathetic pelvic splanchnics S2–S4; Chapman points for uterus at the pubic symphysis region.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
