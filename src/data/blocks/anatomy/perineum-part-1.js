// Source: ANATOMY/Perineum part 1 (with voiceover).pptx — Dr. A. Imam, MD, PhD (33 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const diamondSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diamond-shaped perineum divided into urogenital and anal triangles">
<style>
.pd-t{fill:var(--ink);font-size:13px;font-weight:700}
.pd-s{fill:var(--muted);font-size:11px}
.pd-b{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<text class="pd-t" x="340" y="18" text-anchor="middle">Perineum from below (lithotomy view)</text>
<path d="M340,40 L200,150 L340,150 Z" fill="var(--fill2)" stroke="none"/>
<path d="M340,40 L480,150 L340,150 Z" fill="var(--fill2)" stroke="none"/>
<path d="M200,150 L340,276 L480,150 Z" fill="var(--fill3)" stroke="none"/>
<path d="M340,40 L200,150" stroke="var(--c1)" stroke-width="4"/>
<path d="M340,40 L480,150" stroke="var(--c1)" stroke-width="4"/>
<path d="M200,150 L340,276" stroke="var(--c3)" stroke-width="4" stroke-dasharray="8 4"/>
<path d="M480,150 L340,276" stroke="var(--c3)" stroke-width="4" stroke-dasharray="8 4"/>
<line x1="200" y1="150" x2="480" y2="150" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="4 3"/>
<circle cx="340" cy="40" r="7" fill="var(--ink)"/>
<circle cx="200" cy="150" r="7" fill="var(--ink)"/>
<circle cx="480" cy="150" r="7" fill="var(--ink)"/>
<circle cx="340" cy="276" r="7" fill="var(--ink)"/>
<text class="pd-b" x="352" y="44">Pubic symphysis</text>
<text class="pd-b" x="188" y="146" text-anchor="end">Ischial tuberosity</text>
<text class="pd-b" x="492" y="146">Ischial tuberosity</text>
<text class="pd-b" x="352" y="290">Coccyx</text>
<text class="pd-s" x="250" y="88" text-anchor="end" fill="var(--c1)">ischiopubic ramus</text>
<text class="pd-s" x="250" y="230" text-anchor="end" fill="var(--c3)">sacrotuberous ligament</text>
<text class="pd-b" x="340" y="112" text-anchor="middle">UROGENITAL</text>
<text class="pd-b" x="340" y="126" text-anchor="middle">triangle (smaller)</text>
<text class="pd-s" x="340" y="140" text-anchor="middle">external genitalia</text>
<circle cx="340" cy="196" r="12" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/>
<text class="pd-s" x="340" y="200" text-anchor="middle">anus</text>
<text class="pd-b" x="470" y="214">ANAL triangle (larger)</text>
<text class="pd-s" x="470" y="228">anal canal +</text>
<text class="pd-s" x="470" y="242">ischioanal fossae</text>
<text class="pd-s" x="560" y="164" text-anchor="middle">interischial line</text>
</svg>`

const pouchSvg = `
<svg viewBox="0 0 680 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Layers of the urogenital triangle: deep and superficial perineal pouches">
<style>
.pp-t{fill:var(--ink);font-size:13px;font-weight:700}
.pp-s{fill:var(--muted);font-size:11px}
.pp-b{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<text class="pp-t" x="340" y="18" text-anchor="middle">Urogenital triangle in coronal section (top = pelvis, bottom = skin)</text>
<rect x="20" y="30" width="640" height="34" rx="8" fill="var(--fill5)"/>
<text class="pp-b" x="40" y="52">Pelvic diaphragm (levator ani) — pelvic cavity above</text>
<rect x="20" y="70" width="640" height="6" fill="var(--c5)"/>
<text class="pp-s" x="660" y="90" text-anchor="end">superior fascia of the UG diaphragm</text>
<rect x="20" y="94" width="640" height="70" rx="8" fill="var(--fill2)" stroke="var(--c1)" stroke-width="1.5"/>
<text class="pp-b" x="40" y="116" fill="var(--c1)">DEEP PERINEAL POUCH</text>
<text class="pp-s" x="40" y="134">Both: external urethral sphincter, deep transverse perineal, internal pudendal a., dorsal n. of penis/clitoris</text>
<text class="pp-s" x="40" y="150">Male: membranous urethra, bulbourethral (Cowper) glands · Female: urethra, lower vagina</text>
<rect x="20" y="170" width="640" height="10" fill="var(--c6)"/>
<text class="pp-b" x="660" y="196" text-anchor="end" fill="var(--c6)">PERINEAL MEMBRANE (inferior fascia of UG diaphragm)</text>
<rect x="20" y="204" width="640" height="70" rx="8" fill="var(--fill3)" stroke="var(--c3)" stroke-width="1.5"/>
<text class="pp-b" x="40" y="226" fill="var(--c3)">SUPERFICIAL PERINEAL POUCH</text>
<text class="pp-s" x="40" y="244">Both: ischiocavernosus, bulbospongiosus, superficial transverse perineal; perineal branches of pudendal n.</text>
<text class="pp-s" x="40" y="260">Male: root of penis (bulb, crura) · Female: bulbs of vestibule, crura of clitoris, Bartholin glands</text>
<rect x="20" y="280" width="640" height="8" fill="var(--c2)"/>
<text class="pp-b" x="40" y="304" fill="var(--c2)">Colles fascia (membranous superficial fascia, = Scarpa) → then fatty layer and skin</text>
</svg>`

export default {
  summary: [
    '**Perineum:** diamond-shaped region **below the pelvic diaphragm**, bounded by the **pubic symphysis**, **ischiopubic rami**, **ischial tuberosities**, **sacrotuberous ligaments** and **coccyx**. A line between the ischial tuberosities divides it into the smaller anterior **urogenital triangle** (external genitalia) and the larger posterior **anal triangle** (anal canal + two fat-filled **ischioanal fossae**). The **pudendal (Alcock) canal**, carrying the pudendal nerve and vessels, runs in the **lateral wall** of the ischioanal fossa (on obturator internus fascia).',
    '**Anal canal** (4 cm, down and back): **anal columns** joined by **anal valves** form the **pectinate (dentate) line**; anal glands open into the **sinuses** above the valves (infection → **abscess**). **Above** the line: endoderm/hindgut, columnar epithelium, **superior rectal a./v. (portal)**, **internal iliac nodes**, **visceral (painless)** nerves, **internal** hemorrhoids. **Below**: ectoderm/proctodeum, squamous, **inferior rectal a./v. (caval)**, **superficial inguinal nodes**, **somatic inferior rectal n. (painful)**, **external** hemorrhoids. **Hilton white line** = mucocutaneous junction at the lower end of the internal sphincter; the **pecten** between the lines is non-keratinized squamous.',
    '**Sphincters:** **internal** (thickened circular smooth muscle, involuntary, autonomic, ends at the white line); **external** (skeletal, voluntary; subcutaneous, superficial, deep (blends with puborectalis); **inferior rectal n. + perineal branch of S4**). Superior rectal (portal) ↔ middle/inferior rectal (systemic) veins form a **portocaval anastomosis**, but most internal hemorrhoids occur **without** portal hypertension.',
    '**Urogenital triangle:** **perineal membrane** (inferior fascia of the UG diaphragm) divides it into the **deep pouch** (above: external urethral sphincter, deep transverse perineal, **membranous urethra + bulbourethral glands** in men; urethra + lower vagina in women) and the **superficial pouch** (below, roofed by the membrane, floored by **Colles fascia**: ischiocavernosus, bulbospongiosus, superficial transverse perineal, **bulb/crura**, **Bartholin glands**). **Perineal body**: central anchor of the perineal muscles; tearing in childbirth → **pelvic organ prolapse**.',
    '**Nerves:** **pudendal (S2–S4)**: formed on piriformis, leaves the pelvis, hooks around the **sacrospinous ligament/ischial spine**, enters the pudendal canal → **inferior rectal**, **perineal**, **dorsal nerve of penis/clitoris**. **Pudendal block** at the **ischial spine**; it spares the **anterior perineum** (ilioinguinal/genitofemoral), so add an **ilioinguinal block**. Arteries: **internal pudendal** (internal iliac) branches supply nearly all; the **anterior scrotum/labia** gets the **external pudendal** (femoral).',
  ],

  sections: [
    {
      id: 'boundaries',
      title: 'Boundaries, triangles and the ischioanal fossa',
      nodes: [
        { type: 'svg', title: 'Perineal triangles', svg: diamondSvg },
        {
          type: 'list',
          items: [
            'Diamond-shaped region **inferior to the pelvic outlet**, separated from the pelvic cavity by the **pelvic diaphragm**; holds the ends of the GI and urinary tracts and the external genitalia.',
            'Boundaries: **pubic symphysis** (front), **ischiopubic rami** (anterolateral), **ischial tuberosities** (lateral), **sacrotuberous ligaments** (posterolateral), **sacrum and coccyx** (back).',
            '**Roof**: fascia on the underside of the pelvic diaphragm. **Floor**: perineal skin.',
          ],
        },
        {
          type: 'table',
          title: 'Ischioanal fossa',
          head: ['Feature', 'Detail'],
          rows: [
            ['**Lateral wall**', '**Ischium** and **obturator internus** (the **pudendal canal** lies in its fascia)'],
            ['**Medial wall**', '**Levator ani** and the **anal canal**'],
            ['**Anterior limit**', '**Perineal body** and the UG diaphragm (beyond lecture: an anterior recess extends above the UG diaphragm)'],
            ['**Contents**', 'Mostly **fat**; **pudendal nerve and vessels** (and inferior rectal branches crossing to the anal canal)'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Ischioanal abscess',
          items: [
            'Usually from an **infected anal gland** spreading into the ischioanal fat.',
            'Very painful; key sign is **fullness and tenderness between the anus and the ischial tuberosity**.',
            'May rupture into the anal canal, rectum or perianal skin (beyond lecture: a common cause of **anal fistula**).',
          ],
        },
        { type: 'slide', n: 3, caption: 'Boundaries of the perineum.', identify: ['Urogenital and anal triangles', 'Ischial tuberosities', 'Coccyx'] },
        { type: 'slide', n: 4, caption: 'Contents of the perineal triangles.', identify: ['Anal canal', 'Ischioanal fossae', 'External genitalia'] },
        { type: 'slide', n: 5, caption: 'Ischioanal fossa and pudendal canal.', identify: ['Obturator internus', 'Levator ani', 'Pudendal canal'] },
        { type: 'slide', n: 6, caption: 'Ischioanal abscess.', identify: ['Abscess lateral to the anal canal'] },
      ],
    },

    {
      id: 'anal',
      title: 'Anal canal',
      nodes: [
        {
          type: 'list',
          items: [
            'Begins **1 inch below and in front of the coccyx** (anorectal junction) and ends at the **anus**; runs **downward and backward**; ~**4 cm**; lies entirely in the perineum.',
            '**Anal columns (of Morgagni)**: longitudinal mucosal folds, joined at their lower ends by **anal valves**. Above each valve is an **anal sinus** receiving an **anal gland** (infection → **anal abscess**).',
            'The scalloped line of valves is the **pectinate (dentate) line**.',
            '**Hilton (white) line**: **mucocutaneous junction**, at the lower end of the **internal anal sphincter**. Between the two lines is the **pecten** (non-keratinized stratified squamous, **bluish** from the venous plexus beneath); below the white line the lining is **keratinized** squamous.',
          ],
        },
        {
          type: 'table',
          title: 'Above vs below the pectinate line',
          head: ['', 'Above the pectinate line', 'Below the pectinate line'],
          rows: [
            ['**Origin**', '**Hindgut** (endoderm)', '**Proctodeum** (ectoderm)'],
            ['**Epithelium**', 'Columnar', 'Stratified squamous (non-keratinized, then keratinized below the white line)'],
            ['**Artery**', '**Superior rectal** (from the **IMA**)', '**Inferior rectal** (internal pudendal ← internal iliac)'],
            ['**Vein**', '**Superior rectal → IMV → portal** system', '**Inferior rectal → internal pudendal → IVC** (caval system)'],
            ['**Lymph**', '**Internal iliac** nodes', '**Superficial inguinal** nodes'],
            ['**Nerve**', '**Visceral** (inferior hypogastric plexus): stretch only, **painless**', '**Somatic**: **inferior rectal n.**, **painful**'],
            ['**Hemorrhoids**', '**Internal**: painless, bright red bleeding', '**External**: painful (thrombosed), skin-covered'],
            ['**Cancer**', 'Adenocarcinoma (beyond lecture)', 'Squamous cell carcinoma (beyond lecture)'],
          ],
        },
        {
          type: 'table',
          title: 'Anal sphincters',
          head: ['', 'Internal', 'External'],
          rows: [
            ['**Muscle**', 'Thickened **circular smooth muscle**; stops at the white line', '**Skeletal**; three parts: **subcutaneous** (ring around the anus), **superficial** (to the coccyx and anococcygeal ligament), **deep** (blends with **puborectalis**)'],
            ['**Control**', '**Involuntary**', '**Voluntary**'],
            ['**Nerve**', '**Autonomic**', '**Inferior rectal nerve** + **perineal branch of S4**'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Hemorrhoids and the portocaval anastomosis',
          items: [
            '**Internal hemorrhoids** are prolapses of rectal mucosa containing the normally dilated veins of the **internal rectal venous plexus**, likely from breakdown of the **muscularis mucosae**. Prolapsed ones can be squeezed by the sphincters, then **strangulate and ulcerate**.',
            'Bleeding is **bright red** because of abundant **arteriovenous anastomoses**.',
            '**External hemorrhoids** are **thrombi** in the **external rectal plexus**, covered by skin.',
            'Predisposing factors: **pregnancy**, **chronic constipation**, anything that impedes venous return or **raises intra-abdominal pressure**.',
            'The **superior rectal (portal)** and **middle/inferior rectal (systemic)** veins anastomose, so portal hypertension can make them varicose, but **most internal hemorrhoids occur without portal hypertension**.',
            'A needle or incision **above** the pectinate line is **painless** (visceral afferents); **below** it is very painful (somatic inferior rectal nerve).',
          ],
        },
        { type: 'slide', n: 8, caption: 'Internal features of the anal canal.', identify: ['Anal columns', 'Anal valves and sinuses', 'Pectinate line'] },
        { type: 'slide', n: 9, caption: 'Pectinate line vs Hilton line.', identify: ['Hindgut vs proctodeum', 'Portal vs caval venous drainage', 'Internal iliac vs superficial inguinal lymph'] },
        { type: 'slide', n: 11, caption: 'Internal anal sphincter.', identify: ['Thickened circular muscle ending at the white line'] },
        { type: 'slide', n: 12, caption: 'External anal sphincter.', identify: ['Subcutaneous, superficial and deep parts', 'Puborectalis'] },
        { type: 'slide', n: 13, caption: 'Internal and external hemorrhoids.', identify: ['Internal rectal venous plexus', 'External rectal venous plexus'] },
        { type: 'slide', n: 14, caption: 'Rectal venous anastomoses.', identify: ['Superior rectal vein to the IMV', 'Middle and inferior rectal veins to the IVC'] },
      ],
    },

    {
      id: 'ug',
      title: 'Urogenital diaphragm, perineal body and deep pouch',
      nodes: [
        {
          type: 'list',
          items: [
            '**UG diaphragm**: a triangular muscle layer (**sphincter urethrae** + **deep transverse perineal** muscles) between superior and inferior fascial layers, filling the gap under the **pubic arch**.',
            '**Perineal membrane**: thickened **inferior** fascia of the UG diaphragm; divides the UG triangle into the **deep** (above) and **superficial** (below) pouches.',
            'Beyond lecture: many current texts describe no true superior fascia; the deep pouch is then open above toward the pelvis.',
          ],
        },
        {
          type: 'table',
          title: 'Perineal body (central tendon of the perineum)',
          head: ['Feature', 'Detail'],
          rows: [
            ['**Location**', 'Pyramidal fibromuscular mass at the junction of the UG and anal triangles: between **penile bulb and anus** (men), **vagina and anus** (women)'],
            ['**Attachments**', '**External anal sphincter**, **bulbospongiosus**, **superficial and deep transverse perineal**, **anterior levator ani**, external urethral sphincter'],
            ['**Function**', 'Integrity of the **pelvic floor**, especially in women: the final support of the pelvic viscera'],
            ['**Disruption**', 'Stretching/tearing in **childbirth** → loss of support → **prolapse** of bladder, uterus and/or vagina'],
          ],
        },
        { type: 'svg', title: 'Deep and superficial perineal pouches', svg: pouchSvg },
        {
          type: 'table',
          title: 'Deep perineal pouch',
          head: ['', 'Male', 'Female'],
          rows: [
            ['**Boundaries**', 'Roof: superior fascia of the UG diaphragm; floor: **perineal membrane**', 'Same'],
            ['**Contents**', '**Membranous urethra**, **external urethral sphincter**, **deep transverse perineal**, **bulbourethral glands**, internal pudendal a., artery to the bulb, **dorsal nerve of penis**, perineal nerve', '**Lower third of the vagina**, **urethra**, **external urethral sphincter**, internal pudendal a., artery to the bulb, **dorsal nerve of clitoris**'],
          ],
        },
        {
          type: 'table',
          title: 'Urethra',
          head: ['Part', 'Features'],
          rows: [
            ['**Female urethra**', 'Very short (**2–4 cm**); plastered to the front of the lower vagina; opens into the **vestibule** in front of the vaginal opening; upper part urothelium, distal part stratified squamous'],
            ['**Male: pre-prostatic**', '**Internal urethral sphincter** (stops semen refluxing into the bladder during ejaculation)'],
            ['**Male: prostatic**', '**Urethral crest**; **prostatic sinuses** (prostatic ducts); **seminal colliculus** with the **prostatic utricle** (blind pouch, homolog of the **uterus/vagina**) and openings of the **ejaculatory ducts**'],
            ['**Male: membranous**', 'Surrounded by the **external urethral sphincter**; in the deep pouch'],
            ['**Male: spongy (penile)**', 'In the corpus spongiosum; widens into the **navicular fossa**'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Urethral injuries',
          beyondLecture: true,
          items: [
            '**Pelvic fracture** → **membranous** urethra tears (posterior urethral injury): blood at the meatus, **high-riding prostate**; urine collects in the retropubic space/deep pouch.',
            '**Straddle injury** → **bulbar (spongy)** urethra: urine and blood leak into the **superficial pouch**, spreading deep to **Colles fascia** into the scrotum, penis and lower abdominal wall, but **not the thighs or anal triangle**.',
          ],
        },
        { type: 'slide', n: 15, caption: 'Urogenital diaphragm.', identify: ['Sphincter urethrae', 'Deep transverse perineal muscle'] },
        { type: 'slide', n: 16, caption: 'Perineal membrane and perineal body.', identify: ['Perineal membrane', 'Perineal body'] },
        { type: 'slide', n: 17, caption: 'Disruption of the perineal body.', identify: ['Prolapse after loss of perineal support'] },
        { type: 'slide', n: 18, caption: 'Deep perineal pouch.', identify: ['External urethral sphincter', 'Bulbourethral glands', 'Membranous urethra'] },
        { type: 'slide', n: 20, caption: 'Parts of the male urethra.', identify: ['Pre-prostatic', 'Prostatic', 'Membranous', 'Spongy'] },
        { type: 'slide', n: 21, caption: 'Prostatic urethra.', identify: ['Urethral crest', 'Seminal colliculus', 'Prostatic utricle', 'Ejaculatory duct openings'] },
      ],
    },

    {
      id: 'superficial',
      title: 'Perineal fascia, superficial pouch and external genitalia',
      nodes: [
        {
          type: 'table',
          title: 'Perineal fascia (continuation of the abdominal wall fascia)',
          head: ['Layer', 'Description'],
          rows: [
            ['**Superficial fatty layer**', 'Continuous with **Camper fascia**; forms the **mons pubis and labia majora** in women'],
            ['**Membranous layer (Colles fascia)**', 'Continuous with **Scarpa fascia** above and the **fascia lata** laterally; **fuses posteriorly with the perineal membrane**; replaced by **dartos** in the scrotum'],
            ['**Deep (perineal) fascia**', 'Covers the superficial perineal muscles and the penis/clitoris'],
          ],
        },
        {
          type: 'table',
          title: 'Superficial perineal pouch (between perineal membrane and Colles fascia)',
          head: ['Female', 'Male'],
          rows: [
            ['Superficial perineal muscles (bulbospongiosus, ischiocavernosus, superficial transverse perineal)', 'Same three muscles'],
            ['**Bulbs of the vestibule** (either side of the vaginal orifice)', '**Bulb of the penis**'],
            ['**Crura of the clitoris**', '**Corpora cavernosa** (crura) and **corpus spongiosum**'],
            ['**Greater vestibular (Bartholin) glands**', '(Bulbourethral glands are in the **deep** pouch)'],
            ['Labia minora', 'Scrotum and testes (per lecture)'],
            ['Perineal branches of the pudendal nerve', 'Perineal branches of the pudendal nerve'],
          ],
        },
        {
          type: 'table',
          title: 'Superficial perineal muscles (all pudendal n., S2–S4)',
          head: ['Muscle', 'Attachments', 'Action'],
          rows: [
            ['**Ischiocavernosus**', '**Ischial tuberosity and ramus** → crus of the clitoris/penis', 'Forces blood from the crus into the body: **erection**'],
            ['**Bulbospongiosus (female)**', 'Perineal body → bulb of the vestibule, body of the clitoris', 'Forces blood into the distal clitoris'],
            ['**Bulbospongiosus (male)**', 'Perineal body and midline raphe → perineal membrane, corpus cavernosum', 'Erection; **compresses the corpus spongiosum** to expel residual **urine/semen**'],
            ['**Superficial transverse perineal**', 'Ischial tuberosity and ramus → **perineal body**', '**Stabilizes the perineal body**'],
          ],
        },
        {
          type: 'list',
          title: 'Vulva and vestibule',
          items: [
            'Vulva (female superficial perineal region): **labia majora, labia minora, vestibule, clitoris**, sebaceous glands, **Bartholin glands**.',
            '**Vestibule**: the space between the labia minora, receiving the openings of the **vagina and urethra**.',
          ],
        },
        {
          type: 'table',
          title: 'Clinical: episiotomy and Bartholin glands',
          head: ['Topic', 'Detail'],
          rows: [
            ['**Episiotomy**', 'Surgical incision of the perineum and inferoposterior vaginal wall to enlarge the orifice; indicated for **arrested/protracted descent**, **instrumental delivery (forceps)**, or to expedite delivery for **fetal distress**; **routine** use is debated and declining. Types: **median** and **mediolateral**'],
            ['**Bartholin glands**', 'Pea-sized, **posterior to the bulbs of the vestibule**; ducts open into the vaginal orifice; secrete lubricating **mucus**; homolog of the **bulbourethral glands**'],
            ['**Bartholin cyst / abscess**', 'Duct **blockage** → cyst; **infection** → abscess; both painful, at the **posterolateral** vaginal opening'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Median vs mediolateral episiotomy',
          beyondLecture: true,
          items: [
            '**Median (midline)**: through the perineal body; heals well but can **extend into the external anal sphincter and rectum** (3rd/4th-degree tears).',
            '**Mediolateral**: angled away from the anus; protects the sphincter but cuts more muscle (more pain, blood loss).',
          ],
        },
        { type: 'slide', n: 22, caption: 'Perineal fascia.', identify: ['Colles fascia', 'Perineal membrane', 'Deep perineal fascia'] },
        { type: 'slide', n: 23, caption: 'Superficial perineal pouch.', identify: ['Perineal membrane roof', 'Colles fascia floor', 'Contents'] },
        { type: 'slide', n: 24, caption: 'Superficial perineal muscles.', identify: ['Ischiocavernosus', 'Bulbospongiosus', 'Superficial transverse perineal'] },
        { type: 'slide', n: 25, caption: 'Female superficial perineal pouch.', identify: ['Bulbs of the vestibule', 'Crura of the clitoris', 'Greater vestibular glands'] },
        { type: 'slide', n: 26, caption: 'Vulva.', identify: ['Labia majora and minora', 'Vestibule', 'Clitoris'] },
        { type: 'slide', n: 27, caption: 'Episiotomy.', identify: ['Median and mediolateral incisions'] },
        { type: 'slide', n: 28, caption: 'Greater vestibular (Bartholin) glands.', identify: ['Glands posterior to the vestibular bulbs', 'Duct openings'] },
      ],
    },

    {
      id: 'nerves',
      title: 'Nerves and vessels of the perineum',
      nodes: [
        {
          type: 'table',
          title: 'Sources of nerve supply',
          head: ['Nerve', 'Roots', 'Supplies'],
          rows: [
            ['**Genital branch of genitofemoral**', 'L1, L2', '**Cremaster** and **scrotal skin** (men); **labia majora** and **mons pubis** skin (women)'],
            ['**Pudendal**', '**S2–S4**', '**Perineal muscles**, anal canal mucosa (below the pectinate line), **external urethral and anal sphincters**, external genitalia, perianal and perineal skin'],
            ['**Perineal branch of the posterior femoral cutaneous**', 'S1–S3', 'Runs beneath Colles fascia to the skin of the **scrotum/labium majus** ("long scrotal nerve")'],
          ],
          caption: 'Beyond lecture: the **ilioinguinal nerve (L1)** also supplies the anterior scrotum/labium and mons.',
        },
        {
          type: 'list',
          title: 'Pudendal nerve',
          items: [
            'Formed from the anterior rami of **S2, S3, S4** on the front of **piriformis** (behind the inferior gluteal artery).',
            'Leaves the pelvis, travels **around the sacrospinous ligament** (at the **ischial spine**), and enters the **pudendal canal** with the pudendal vessels.',
            'Branches: **inferior rectal** (external anal sphincter, anal canal, perianal skin), **perineal** (posterior scrotal/labial skin, urethral and vaginal mucosa, **perineal muscles**), **dorsal nerve of the penis/clitoris** (skin and sensation).',
            'The **ischial spine** is the key landmark for a **pudendal nerve block**.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why a pudendal block isn\'t enough on its own',
          items: [
            'For labor pain, local anesthetic is injected where the pudendal nerve crosses the **lateral sacrospinous ligament near the ischial spine** (transvaginally).',
            'It numbs **most** of the perineum, but the **anterior** perineum (mons, anterior labia) is supplied by the **ilioinguinal** nerve (and genital branch of genitofemoral), which comes from the **lumbar** plexus.',
            'An **ilioinguinal block** is added to cover that area.',
          ],
        },
        {
          type: 'table',
          title: 'Arteries',
          head: ['Artery', 'Origin'],
          rows: [
            ['**Internal pudendal**', '**Internal iliac** artery'],
            ['**Inferior rectal**', 'Internal pudendal'],
            ['**Perineal**', 'Internal pudendal → **posterior scrotal/labial** and **artery of the bulb**'],
            ['**Deep and dorsal arteries of the penis/clitoris**', 'Terminal branches of the internal pudendal'],
            ['**External pudendal**', '**Femoral** artery: **anterior scrotum/labia majora** (the only exception)'],
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'Pelvic floor and pudendal nerve in OMM',
          beyondLecture: true,
          items: [
            'The pudendal nerve can be irritated where it hooks around the **ischial spine/sacrospinous ligament** and in **Alcock canal** (e.g., cyclists): **pudendal neuralgia** with perineal pain worse sitting.',
            'Pelvic floor (levator ani) hypertonicity and **sacral/coccygeal** dysfunction are addressed with **ischiorectal fossa release** and sacral techniques.',
          ],
        },
        { type: 'slide', n: 29, caption: 'Sensory and motor innervation of the perineum.', identify: ['Genital branch of genitofemoral', 'Pudendal nerve', 'Perineal branch of posterior femoral cutaneous'] },
        { type: 'slide', n: 30, caption: 'Pudendal nerve.', identify: ['Origin S2–S4', 'Around the ischial spine', 'Inferior rectal, perineal and dorsal branches'] },
        { type: 'slide', n: 31, caption: 'Pudendal and ilioinguinal nerve blocks.', identify: ['Needle at the ischial spine', 'Areas anesthetized'] },
        { type: 'slide', n: 32, caption: 'Blood supply of the perineum.', identify: ['Internal pudendal branches', 'External pudendal artery'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'The line that divides the perineum into urogenital and anal triangles runs between the:',
      choices: [
        { text: 'Anterior superior iliac spines', why: 'Abdomen.' },
        { text: 'Ischial tuberosities', why: 'Correct.' },
        { text: 'Ischial spines', why: 'Midpelvis.' },
        { text: 'Pubic tubercles', why: 'No.' },
        { text: 'Posterior superior iliac spines', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Interischial line: anterior **UG** (smaller), posterior **anal** (larger).',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The pudendal (Alcock) canal lies in the:',
      choices: [
        { text: 'Medial wall of the ischioanal fossa', why: 'Levator ani/anal canal.' },
        { text: 'Lateral wall of the ischioanal fossa (obturator internus fascia)', why: 'Correct.' },
        { text: 'Deep perineal pouch', why: 'No.' },
        { text: 'Inguinal canal', why: 'No.' },
        { text: 'Greater sciatic foramen', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lateral wall: ischium + **obturator internus**; pudendal canal there.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Lymph from the anal canal below the pectinate line drains to the:',
      choices: [
        { text: 'Internal iliac nodes', why: 'Above.' },
        { text: 'Superficial inguinal nodes', why: 'Correct.' },
        { text: 'Inferior mesenteric nodes', why: 'Rectum.' },
        { text: 'Para-aortic nodes', why: 'No.' },
        { text: 'Popliteal nodes', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Below the pectinate line → **superficial inguinal**.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Why is a needle prick above the pectinate line painless?',
      choices: [
        { text: 'No nerves there', why: 'Visceral nerves are present.' },
        { text: 'It is supplied by visceral afferents, insensitive to prick', why: 'Correct.' },
        { text: 'It is supplied by the inferior rectal nerve', why: 'That is below, and painful.' },
        { text: 'It is covered by keratinized epithelium', why: 'Columnar.' },
        { text: 'The pudendal nerve is blocked there', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Above: **visceral** (painless to cutting/prick); below: **somatic inferior rectal n.** (painful).',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Hilton (white) line marks the:',
      choices: [
        { text: 'Hindgut–proctodeum junction', why: 'Pectinate line.' },
        { text: 'Mucocutaneous junction at the lower end of the internal anal sphincter', why: 'Correct.' },
        { text: 'Upper end of the anal columns', why: 'Anorectal junction.' },
        { text: 'Puborectalis sling', why: 'No.' },
        { text: 'Junction of the deep and superficial external sphincter', why: 'No.' },
      ],
      answer: 1,
      explanation: 'White line: **mucocutaneous junction**, lower end of the **internal sphincter**; pecten lies between it and the pectinate line.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The internal anal sphincter is:',
      choices: [
        { text: 'Skeletal muscle supplied by the inferior rectal nerve', why: 'External.' },
        { text: 'Smooth muscle, involuntary, supplied by autonomic nerves', why: 'Correct.' },
        { text: 'Part of levator ani', why: 'No.' },
        { text: 'Supplied by the perineal branch of S4 only', why: 'External.' },
        { text: 'Present only in women', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Internal = thickened **circular smooth muscle**, involuntary, autonomic.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'The superior rectal vein drains into the:',
      choices: [
        { text: 'Internal iliac vein', why: 'Middle rectal.' },
        { text: 'Inferior mesenteric vein (portal system)', why: 'Correct.' },
        { text: 'Internal pudendal vein', why: 'Inferior rectal.' },
        { text: 'IVC directly', why: 'No.' },
        { text: 'Left renal vein', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Superior rectal → **IMV → portal**; middle/inferior rectal → systemic (IVC).',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'In men, the bulbourethral (Cowper) glands lie in the:',
      choices: [
        { text: 'Superficial perineal pouch', why: 'Bartholin glands are there in women.' },
        { text: 'Deep perineal pouch', why: 'Correct.' },
        { text: 'Ischioanal fossa', why: 'No.' },
        { text: 'Prostate', why: 'No.' },
        { text: 'Retropubic space', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Deep pouch (male): membranous urethra, external urethral sphincter, **bulbourethral glands**.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The greater vestibular (Bartholin) glands are homologous to the:',
      choices: [
        { text: 'Prostate', why: 'Skene glands are often compared.' },
        { text: 'Bulbourethral glands', why: 'Correct.' },
        { text: 'Seminal vesicles', why: 'No.' },
        { text: 'Prostatic utricle', why: 'Homolog of uterus/vagina.' },
        { text: 'Testes', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Bartholin ↔ **bulbourethral** glands.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Colles fascia is continuous with ___ and fuses posteriorly with ___.',
      choices: [
        { text: 'Camper fascia; the anococcygeal body', why: 'No.' },
        { text: 'Scarpa fascia; the perineal membrane', why: 'Correct.' },
        { text: 'Transversalis fascia; the sacrotuberous ligament', why: 'No.' },
        { text: 'Fascia lata; the ischial spine', why: 'No.' },
        { text: 'Buck fascia; the coccyx', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Colles = **Scarpa** continuation; fuses with the **perineal membrane** behind (and fascia lata laterally).',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'The prostatic utricle is the male homolog of the:',
      choices: [
        { text: 'Bartholin glands', why: 'Bulbourethral.' },
        { text: 'Uterus and vagina', why: 'Correct.' },
        { text: 'Clitoris', why: 'Penis.' },
        { text: 'Ovary', why: 'Testis.' },
        { text: 'Labia majora', why: 'Scrotum.' },
      ],
      answer: 1,
      explanation: 'Utricle: blind pouch on the seminal colliculus; paramesonephric remnant.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'The pudendal nerve arises from ___ and is blocked near the ___.',
      choices: [
        { text: 'L4–S1; ischial tuberosity', why: 'No.' },
        { text: 'S2–S4; ischial spine', why: 'Correct.' },
        { text: 'L1–L2; pubic tubercle', why: 'Genitofemoral/ilioinguinal.' },
        { text: 'S1–S3; greater trochanter', why: 'No.' },
        { text: 'S4–Co1; coccyx', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Pudendal **S2–S4**; block at the **ischial spine**/sacrospinous ligament.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 35-year-old woman, 30 weeks pregnant and constipated, notices bright red blood on the toilet paper without pain. Anoscopy shows dilated veins above the pectinate line. What are these, and why are they painless?',
      choices: [
        { text: 'External hemorrhoids; somatic innervation', why: 'External are painful.' },
        { text: 'Internal hemorrhoids; visceral innervation above the pectinate line', why: 'Correct.' },
        { text: 'Anal fissure; somatic', why: 'Very painful.' },
        { text: 'Rectal varices; portal hypertension', why: 'No liver disease.' },
        { text: 'Anal carcinoma', why: 'Unlikely.' },
      ],
      answer: 1,
      explanation: '**Internal hemorrhoids** (internal rectal plexus); bright red from AV anastomoses; **painless** (visceral).',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 28-year-old has a sudden, exquisitely painful bluish lump at the anal margin after heavy lifting. Which venous plexus is thrombosed, and which nerve carries the pain?',
      choices: [
        { text: 'Internal rectal plexus; pelvic splanchnic nerves', why: 'Painless region.' },
        { text: 'External rectal plexus; inferior rectal nerve', why: 'Correct.' },
        { text: 'Superior rectal vein; vagus', why: 'No.' },
        { text: 'Prostatic plexus; pudendal', why: 'No.' },
        { text: 'Pampiniform plexus; genitofemoral', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Thrombosed external hemorrhoid**: external plexus, skin-covered, **somatic inferior rectal n.**',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 45-year-old diabetic has fever and severe throbbing pain beside the anus, with a tender, full area between the anus and the right ischial tuberosity. What is the likely source of infection?',
      choices: [
        { text: 'Bartholin gland', why: 'Vulvar.' },
        { text: 'An infected anal gland spreading into the ischioanal fat', why: 'Correct.' },
        { text: 'Pilonidal sinus', why: 'Natal cleft over the sacrum.' },
        { text: 'Prostatitis', why: 'No.' },
        { text: 'Psoas abscess', why: 'Thigh.' },
      ],
      answer: 1,
      explanation: '**Ischioanal abscess**: anal gland infection; fullness/tenderness between anus and ischial tuberosity.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'During the second stage of labor, a pudendal block is placed transvaginally near the ischial spine. The patient still feels pain over the mons pubis and the front of the labia. Which additional block is needed?',
      choices: [
        { text: 'Obturator nerve block', why: 'Medial thigh.' },
        { text: 'Ilioinguinal nerve block', why: 'Correct.' },
        { text: 'Femoral nerve block', why: 'Anterior thigh.' },
        { text: 'Sciatic block', why: 'No.' },
        { text: 'Repeat pudendal block', why: 'Doesn\'t reach the anterior perineum.' },
      ],
      answer: 1,
      explanation: 'The anterior perineum is **ilioinguinal** (lumbar plexus) territory: add an **ilioinguinal block**.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'Years after a difficult vaginal delivery with a large perineal tear, a 58-year-old woman has a sensation of vaginal fullness and a bulge of the anterior vaginal wall with straining. Loss of which structure\'s support is the lecture\'s explanation?',
      choices: [
        { text: 'Sacrospinous ligament', why: 'Not the main point.' },
        { text: 'Perineal body', why: 'Correct.' },
        { text: 'Round ligament', why: 'No.' },
        { text: 'Bulbospongiosus only', why: 'Part of it.' },
        { text: 'Ischiocavernosus', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Tearing of the **perineal body** removes the final pelvic floor support → **prolapse** (here, bladder: cystocele).',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 24-year-old has a painful, fluctuant swelling at the 5 o\'clock position of the vaginal opening, with redness and fever. Which gland is involved, and in which perineal space does it lie?',
      choices: [
        { text: 'Skene gland; deep pouch', why: 'Periurethral.' },
        { text: 'Bartholin (greater vestibular) gland; superficial pouch', why: 'Correct.' },
        { text: 'Bulbourethral gland; deep pouch', why: 'Male.' },
        { text: 'Anal gland; ischioanal fossa', why: 'Perianal.' },
        { text: 'Sebaceous gland; skin', why: 'Not this location/size.' },
      ],
      answer: 1,
      explanation: '**Bartholin abscess**: gland posterior to the vestibular bulb, in the **superficial pouch**.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 66-year-old has a squamous cell carcinoma of the anal canal below the pectinate line. Which lymph nodes should be examined first for metastasis?',
      choices: [
        { text: 'Internal iliac', why: 'Above the line.' },
        { text: 'Superficial inguinal', why: 'Correct.' },
        { text: 'Inferior mesenteric', why: 'Rectum.' },
        { text: 'Celiac', why: 'No.' },
        { text: 'Axillary', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Below the pectinate line → **superficial inguinal** nodes (squamous epithelium → SCC).',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'After a midline (median) episiotomy, a laceration extends posteriorly through the perineal body. Which structure is at greatest risk next?',
      choices: [
        { text: 'Bulb of the vestibule', why: 'Lateral.' },
        { text: 'External anal sphincter', why: 'Correct.' },
        { text: 'Ischiocavernosus', why: 'Lateral.' },
        { text: 'Bartholin duct', why: 'Lateral.' },
        { text: 'Pudendal nerve trunk', why: 'In the pudendal canal.' },
      ],
      answer: 1,
      explanation: 'Median episiotomies can extend into the **external anal sphincter** and rectum (3rd/4th-degree tears).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c9',
      stem:
        'A 55-year-old with cirrhosis has variceal bleeding from the rectum. Which venous connection is the portocaval anastomosis involved?',
      choices: [
        { text: 'Left gastric ↔ esophageal veins', why: 'Esophageal varices.' },
        { text: 'Superior rectal ↔ middle and inferior rectal veins', why: 'Correct.' },
        { text: 'Paraumbilical ↔ superficial epigastric veins', why: 'Caput medusae.' },
        { text: 'Retroperitoneal colic ↔ lumbar veins', why: 'Not rectal.' },
        { text: 'Testicular ↔ renal veins', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Portal **superior rectal** ↔ systemic **middle/inferior rectal** veins; most hemorrhoids, though, are not portal hypertension.',
      omm: false,
    },
  ],
}
