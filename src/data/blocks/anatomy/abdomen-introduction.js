// Source: ANATOMY/CAI 2021 Abdomen introduction (with voiceover).pptx — Dr. A. Imam, MD, PhD (63 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const sheathSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rectus sheath in cross-section above and below the arcuate line">
<style>
.rs-t{fill:var(--ink);font-size:13px;font-weight:700}
.rs-s{fill:var(--muted);font-size:11px}
.rs-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.rs-l{fill:none;stroke-width:3.5;stroke-linejoin:round}
</style>
<text class="rs-t" x="170" y="20" text-anchor="middle">ABOVE the arcuate line</text>
<text class="rs-t" x="510" y="20" text-anchor="middle">BELOW the arcuate line</text>
<text class="rs-s" x="170" y="38" text-anchor="middle">front ↑ · lateral ← · midline →|</text>
<text class="rs-s" x="510" y="38" text-anchor="middle">front ↑ · lateral ← · midline →|</text>
<g>
<line x1="270" y1="50" x2="270" y2="200" stroke="var(--line)" stroke-width="2" stroke-dasharray="4 3"/>
<ellipse cx="185" cy="122" rx="62" ry="27" fill="var(--fill2)" stroke="var(--ink)" stroke-width="1.5"/>
<text class="rs-b" x="185" y="126" text-anchor="middle">Rectus</text>
<path class="rs-l" d="M14,96 L100,96 L116,70 L268,70" stroke="var(--c1)"/>
<path class="rs-l" d="M14,118 L100,118 L118,80 L268,80" stroke="var(--c3)"/>
<path class="rs-l" d="M100,118 L118,160 L268,160" stroke="var(--c3)"/>
<path class="rs-l" d="M14,140 L100,140 L116,170 L268,170" stroke="var(--c6)"/>
<path d="M14,186 L268,186" fill="none" stroke="var(--c5)" stroke-width="2.5" stroke-dasharray="6 3"/>
<path d="M14,196 L268,196" fill="none" stroke="var(--muted)" stroke-width="2"/>
<text class="rs-s" x="20" y="218">Anterior layer: EO + anterior half of IO</text>
<text class="rs-s" x="20" y="232">Posterior layer: posterior half of IO + TA</text>
</g>
<g>
<line x1="610" y1="50" x2="610" y2="200" stroke="var(--line)" stroke-width="2" stroke-dasharray="4 3"/>
<ellipse cx="525" cy="122" rx="62" ry="27" fill="var(--fill2)" stroke="var(--ink)" stroke-width="1.5"/>
<text class="rs-b" x="525" y="126" text-anchor="middle">Rectus</text>
<path class="rs-l" d="M354,96 L440,96 L454,62 L608,62" stroke="var(--c1)"/>
<path class="rs-l" d="M354,118 L440,118 L456,72 L608,72" stroke="var(--c3)"/>
<path class="rs-l" d="M354,140 L440,140 L458,82 L608,82" stroke="var(--c6)"/>
<path d="M354,186 L608,186" fill="none" stroke="var(--c5)" stroke-width="2.5" stroke-dasharray="6 3"/>
<path d="M354,196 L608,196" fill="none" stroke="var(--muted)" stroke-width="2"/>
<text class="rs-s" x="360" y="218">ALL three aponeuroses pass IN FRONT</text>
<text class="rs-s" x="360" y="232">Behind the rectus: only transversalis fascia</text>
</g>
<g>
<line x1="20" y1="262" x2="44" y2="262" stroke="var(--c1)" stroke-width="3.5"/>
<text class="rs-s" x="50" y="266">External oblique</text>
<line x1="160" y1="262" x2="184" y2="262" stroke="var(--c3)" stroke-width="3.5"/>
<text class="rs-s" x="190" y="266">Internal oblique</text>
<line x1="296" y1="262" x2="320" y2="262" stroke="var(--c6)" stroke-width="3.5"/>
<text class="rs-s" x="326" y="266">Transversus abdominis</text>
<line x1="470" y1="262" x2="494" y2="262" stroke="var(--c5)" stroke-width="2.5" stroke-dasharray="6 3"/>
<text class="rs-s" x="500" y="266">Transversalis fascia</text>
<line x1="20" y1="284" x2="44" y2="284" stroke="var(--muted)" stroke-width="2"/>
<text class="rs-s" x="50" y="288">Parietal peritoneum</text>
<text class="rs-s" x="190" y="288">Arcuate line ≈ midway between umbilicus and pubic symphysis</text>
</g>
</svg>`

const foldsSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Folds and fossae on the inner surface of the lower anterior abdominal wall, one side">
<style>
.uf-t{fill:var(--ink);font-size:13px;font-weight:700}
.uf-s{fill:var(--muted);font-size:11px}
.uf-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.uf-f{fill:var(--ink);font-size:10.5px;font-weight:700}
</style>
<text class="uf-t" x="340" y="18" text-anchor="middle">Inner (peritoneal) surface of the lower anterior wall, one side</text>
<path d="M170,300 A90,34 0 0 1 350,300 Z" fill="var(--fill2)" stroke="var(--ink)" stroke-width="1.2"/>
<text class="uf-s" x="300" y="292" text-anchor="middle">bladder</text>
<circle cx="260" cy="50" r="9" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/>
<text class="uf-s" x="276" y="44">umbilicus</text>
<line x1="260" y1="59" x2="260" y2="268" stroke="var(--c1)" stroke-width="6" stroke-linecap="round"/>
<line x1="264" y1="58" x2="384" y2="268" stroke="var(--c3)" stroke-width="6" stroke-linecap="round"/>
<path d="M510,280 L372,96" stroke="var(--c2)" stroke-width="5" stroke-linecap="round"/>
<ellipse cx="560" cy="244" rx="20" ry="13" fill="var(--paper)" stroke="var(--c6)" stroke-width="2.5"/>
<text class="uf-f" x="306" y="196" text-anchor="middle">Supra-</text>
<text class="uf-f" x="306" y="209" text-anchor="middle">vesical</text>
<text class="uf-f" x="408" y="186" text-anchor="middle">Medial</text>
<text class="uf-f" x="408" y="199" text-anchor="middle">inguinal fossa</text>
<text class="uf-s" x="408" y="213" text-anchor="middle">(Hesselbach)</text>
<text class="uf-s" x="408" y="227" text-anchor="middle">DIRECT hernia</text>
<text class="uf-f" x="580" y="160" text-anchor="middle">Lateral inguinal</text>
<text class="uf-f" x="580" y="173" text-anchor="middle">fossa</text>
<text class="uf-s" x="580" y="190" text-anchor="middle">deep ring →</text>
<text class="uf-s" x="580" y="204" text-anchor="middle">INDIRECT hernia</text>
<g>
<line x1="16" y1="80" x2="40" y2="80" stroke="var(--c1)" stroke-width="6"/>
<text class="uf-b" x="48" y="84" fill="var(--c1)">Median umbilical fold</text>
<text class="uf-s" x="48" y="98">urachus (allantois remnant)</text>
<line x1="16" y1="124" x2="40" y2="124" stroke="var(--c3)" stroke-width="6"/>
<text class="uf-b" x="48" y="128" fill="var(--c3)">Medial umbilical fold</text>
<text class="uf-s" x="48" y="142">obliterated umbilical artery</text>
<line x1="16" y1="168" x2="40" y2="168" stroke="var(--c2)" stroke-width="5"/>
<text class="uf-b" x="48" y="172" fill="var(--c2)">Lateral umbilical fold</text>
<text class="uf-s" x="48" y="186">inferior epigastric vessels</text>
<ellipse cx="28" cy="214" rx="12" ry="8" fill="var(--paper)" stroke="var(--c6)" stroke-width="2.5"/>
<text class="uf-b" x="48" y="218" fill="var(--c6)">Deep inguinal ring</text>
<text class="uf-s" x="48" y="232">lateral to the inferior epigastrics</text>
</g>
</svg>`

export default {
  summary: [
    '**Abdomen:** a cylindrical chamber from the **inferior thoracic aperture** to the **pelvic inlet**, holding one large **peritoneal cavity**. Surface limits: **costal arch, iliac crests, inguinal ligaments, pubis**; posteriorly the **lumbar column/thoracolumbar fascia**. **4 quadrants**: **transumbilical plane (L3/L4 disc)** + median plane. **9 regions**: **midclavicular lines** × **subcostal** and **transtubercular** planes (the **transpyloric** plane lies halfway between the jugular notch and pubic symphysis).',
    '**Layers:** skin → superficial fascia (below the umbilicus: fatty **Camper** + membranous **Scarpa**, which continues as **Colles fascia** in the perineum, fuses with the **fascia lata** in the thigh, and forms **dartos** in the scrotum) → **external oblique, internal oblique, transversus abdominis** → **transversalis fascia** → **extraperitoneal fat** → **parietal peritoneum**.',
    '**Muscles:** **EO** (lower 8 ribs; fibers **down, forward, medially**; lower border = **inguinal ligament**, medial extension = **lacunar ligament**; **superficial ring**; **external spermatic fascia**), **IO** (thoracolumbar fascia, iliac crest, lateral **2/3** of inguinal lig.; up and medial; **cremaster**), **TA** (lower 6 cartilages, thoracolumbar fascia, crest, lateral **1/3** of inguinal lig.; transverse). IO + TA lower fibers = **conjoint tendon** (pubic crest + pectineal line). **Rectus abdominis** (pubic crest/symphysis → cartilages 5–7 + xiphoid; **3 tendinous intersections**) and **pyramidalis** (subcostal n.; tenses linea alba). Nerves: **T7–T12**, plus **L1** to IO and TA.',
    '**Rectus sheath:** **above the arcuate line**, EO + anterior half of IO in front, posterior half of IO + TA behind. **Below it** (midway umbilicus–symphysis) **all three aponeuroses pass in front**; only **transversalis fascia** lies behind. Contents: rectus, pyramidalis, **superior and inferior epigastric vessels**, **T7–T12** nerves. Inner surface: **median** (urachus), **medial** (umbilical artery) and **lateral** (inferior epigastric vessels) umbilical folds; **medial inguinal fossa (Hesselbach) → direct hernia**, **lateral inguinal fossa (deep ring) → indirect hernia**.',
    '**Nerves/vessels:** T7–T9 above the umbilicus, **T10 = umbilicus**, T11–L1 below; nerves run **between IO and TA**. Arteries: **superior epigastric** (internal thoracic) meets **inferior epigastric** (external iliac) near the umbilicus; musculophrenic, deep circumflex iliac, posterior intercostals 11, subcostal. **Thoracoepigastric vein** (superficial epigastric → lateral thoracic) is an IVC→SVC bypass; **caput medusae** = IVC or portal obstruction. Lymph: superficial **above the umbilicus → axillary**, **below → superficial inguinal**; deep → parasternal, lumbar, external iliac.',
  ],

  sections: [
    {
      id: 'topography',
      title: 'Boundaries, regions and bony framework',
      nodes: [
        {
          type: 'list',
          items: [
            'The abdomen extends from the **inferior margin of the thorax** to the **superior margin of the pelvis**, bounded by the **inferior thoracic aperture** above and the **pelvic inlet** below; the wall encloses **one large peritoneal cavity**.',
            'Surface limits: **costal arch**, **iliac crests**, **inguinal ligaments**, **pubis**, and posteriorly the **thoracolumbar fascia**.',
            'Walls in median section: **anterolateral wall**, **diaphragm**, **lumbar vertebral column**, **pelvic inlet**.',
            'Functions: **house and protect viscera**, help **breathing**, and **change intra-abdominal pressure**.',
            '**Bony framework**: the **five lumbar vertebrae** and discs, the upper expanded parts of the **pelvic bones**, and the lower thoracic wall (**costal margin, ribs 11–12, xiphoid**).',
          ],
        },
        {
          type: 'table',
          head: ['Scheme', 'Lines / planes', 'Use'],
          rows: [
            ['**Four quadrants**', '**Transumbilical plane** (umbilicus, **L3/L4 disc**) + **vertical median plane**', 'Localizing organs and **abdominal pain**'],
            ['**Nine regions**', 'Vertical: **left and right midclavicular lines**. Horizontal: **subcostal plane** (lowest margin of the ribs) and **transtubercular plane** (iliac tubercles). The **transpyloric plane** (halfway between jugular notch and pubic symphysis) is sometimes used instead of the subcostal plane', 'Right/left hypochondriac, epigastric; right/left lumbar (flank), umbilical; right/left inguinal (iliac), hypogastric (suprapubic)'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Landmark vertebral levels',
          beyondLecture: true,
          items: [
            '**Transpyloric plane ≈ L1**: pylorus, gallbladder fundus, pancreatic neck, renal hila, origin of the **SMA**, end of the spinal cord.',
            '**Subcostal plane ≈ L3**; **umbilicus ≈ L3/L4** (T10 dermatome); **supracristal/transtubercular ≈ L4–L5** (aortic bifurcation at L4).',
          ],
        },
        { type: 'slide', n: 4, caption: 'Surface boundaries of the abdomen.', identify: ['Costal arch', 'Iliac crests', 'Inguinal ligaments', 'Pubis'] },
        { type: 'slide', n: 5, caption: 'Walls of the abdomen in median section.', identify: ['Diaphragm', 'Anterolateral wall', 'Lumbar vertebral column', 'Pelvic inlet'] },
        { type: 'slide', n: 8, caption: 'Four quadrants.', identify: ['Transumbilical plane', 'Median plane'] },
        { type: 'slide', n: 9, caption: 'Nine regions.', identify: ['Midclavicular lines', 'Subcostal plane', 'Transtubercular plane'] },
      ],
    },

    {
      id: 'layers',
      title: 'Layers and superficial fascia',
      nodes: [
        {
          type: 'table',
          head: ['Layer (superficial → deep)', 'Notes'],
          rows: [
            ['**Skin**', '—'],
            ['**Superficial (subcutaneous) fascia**', 'Major fat store. Above the umbilicus: a single layer. Below: fatty **Camper** + membranous **Scarpa**'],
            ['**External oblique, internal oblique, transversus abdominis**', 'Three flat muscles in investing fascia, like the three intercostal layers'],
            ['**Transversalis (endo-abdominal) fascia**', 'Lines the deep surface of TA; forms the **deep inguinal ring** and **internal spermatic fascia**'],
            ['**Extraperitoneal fascia**', 'Variable fat, abundant posteriorly; contains vessels such as the **inferior epigastrics**; viscera embedded in it are **retroperitoneal**; anteriorly called **preperitoneal**'],
            ['**Parietal peritoneum**', 'Serous membrane lining the **peritoneal cavity**'],
          ],
        },
        {
          type: 'table',
          title: 'Camper vs Scarpa fascia',
          head: ['', 'Camper', 'Scarpa'],
          rows: [
            ['**Type**', 'Superficial **fatty** layer', 'Deep **membranous** layer: **strong**, used for **surgical closure**'],
            ['**Continuations**', 'Men: loses fat, fuses with Scarpa over the **penis** and in the **scrotum (dartos, with smooth muscle)**. Women: keeps some fat in the **labia majora**', 'Into the perineum as **Colles fascia**; into the thigh, fusing with the **fascia lata** (just below the inguinal ligament)'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Why Scarpa matters: extravasated urine',
          beyondLecture: true,
          items: [
            'A ruptured **spongy (penile) urethra** (straddle injury) leaks urine deep to **Colles/Scarpa fascia**: into the **scrotum, penis and lower anterior abdominal wall**.',
            'It **cannot enter the thigh**, because Scarpa fuses with the **fascia lata** just below the inguinal ligament, and it can\'t pass back into the anal triangle (Colles fascia attaches to the perineal membrane).',
          ],
        },
        { type: 'slide', n: 12, caption: 'Layers of the anterolateral abdominal wall.', identify: ['Camper and Scarpa fascia', 'Three flat muscles', 'Transversalis fascia', 'Parietal peritoneum'] },
        { type: 'slide', n: 13, caption: 'Superficial fascia below the umbilicus.', identify: ['Camper fascia', 'Scarpa fascia continuing into the perineum'] },
      ],
    },

    {
      id: 'muscles',
      title: 'Muscles of the anterolateral wall',
      nodes: [
        {
          type: 'table',
          head: ['Muscle', 'Origin', 'Insertion', 'Fibers', 'Nerve', 'Action'],
          rows: [
            ['**External oblique**', 'Outer surfaces and lower borders of the **lower 8 ribs**', 'Fleshy: **anterior half of iliac crest**. Aponeurosis: xiphoid, **linea alba**, symphysis, **pubic tubercle**, **ASIS**', '**Down, forward, medially** (hands in pockets)', '**T7–T11, subcostal (T12)**', 'Compress contents; flex trunk; **bend and rotate trunk to the same side** (per lecture)'],
            ['**Internal oblique**', '**Thoracolumbar fascia**, anterior **2/3 of iliac crest**, **lateral 2/3 of inguinal ligament**', 'Fleshy: lower borders of the **lower 3 ribs**. Aponeurosis: **cartilages 7–9**, xiphoid, linea alba, **pubic crest, pectineal line** (conjoint tendon)', '**Up, forward, medially**; lowest fibers down and medial', '**T7–T12 + L1** (iliohypogastric, ilioinguinal)', 'Compress; flex; bend and rotate trunk to the same side'],
            ['**Transversus abdominis**', '**Lower 6 costal cartilages**, thoracolumbar fascia, **2/3 of iliac crest**, **lateral 1/3 of inguinal ligament**', 'Xiphoid, linea alba, symphysis; lower fibers → **conjoint tendon**', '**Transverse**; lowest down and medial', '**T7–T12 + L1**', 'Compress contents; rotate trunk to the same side'],
            ['**Rectus abdominis**', '**Pubic crest** and front of the **symphysis**', 'Outer surfaces of **costal cartilages 5–7** and the **xiphoid**', 'Vertical', '**T7–T12**', 'Compress contents; **flex the vertebral column**; tense the wall'],
            ['**Pyramidalis**', 'Pubis and pubic symphysis', '**Linea alba**', 'Small triangle in the sheath', '**Subcostal n.**', '**Tenses the linea alba**; may be absent'],
          ],
          caption: 'Together they enclose and protect viscera, hold them in place, assist **quiet and forced expiration**, **coughing and vomiting**, and raise intra-abdominal pressure for **parturition, micturition and defecation**.',
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Oblique rotation: lecture vs common texts',
          items: [
            'The lecture says **each** oblique rotates the trunk to the **same** side. Most texts say the **external oblique rotates the trunk to the opposite side** and the **internal oblique to the same side** (right EO works with left IO to turn the trunk to the left).',
            'Use the lecture\'s wording for the course exam; the opposite-side EO rule is what most board resources teach.',
          ],
        },
        {
          type: 'table',
          title: 'Features formed by the muscles',
          head: ['Feature', 'Formation'],
          rows: [
            ['**Inguinal ligament**', 'Folded-under **lower border of the EO aponeurosis**, **ASIS → pubic tubercle**; floor of the inguinal canal'],
            ['**Lacunar ligament**', 'Medial extension of the inguinal ligament passing **backward to the pecten pubis**'],
            ['**Superficial (external) inguinal ring**', 'Opening in the **EO aponeurosis**'],
            ['**External spermatic fascia**', 'From the **EO aponeurosis**'],
            ['**Conjoint tendon (falx inguinalis)**', 'Fused lower arching fibers of the **IO and TA aponeuroses** → **pubic crest and pectineal line**'],
            ['**Cremaster muscle/fascia**', 'From the **internal oblique**'],
            ['**Tendinous intersections**', 'Three in rectus: at the **xiphoid tip**, the **umbilicus**, and **midway** between ("six-pack")'],
            ['**Linea alba**', 'Median raphe of fused aponeuroses, **xiphoid → symphysis**; pigmented **linea nigra** in pregnancy'],
            ['**Linea semilunaris**', 'Curved line along the **lateral border of rectus abdominis**'],
          ],
        },
        { type: 'slide', n: 16, caption: 'Rectus abdominis and pyramidalis.', identify: ['Rectus abdominis', 'Pyramidalis'] },
        { type: 'slide', n: 17, caption: 'External oblique.', identify: ['Fibers running down and medially', 'Aponeurosis'] },
        { type: 'slide', n: 18, caption: 'Internal oblique.', identify: ['Fibers running up and medially'] },
        { type: 'slide', n: 19, caption: 'Transversus abdominis.', identify: ['Transverse fibers'] },
        { type: 'slide', n: 20, caption: 'Nerve supply of the anterolateral muscles.', identify: ['Intercostal nerves 7–11', 'Subcostal nerve'] },
        { type: 'slide', n: 23, caption: 'Rectus abdominis attachments.', identify: ['Pubic crest and symphysis', 'Costal cartilages 5–7 and xiphoid'] },
        { type: 'slide', n: 24, caption: 'Tendinous intersections.', identify: ['Three intersections'] },
        { type: 'slide', n: 25, caption: 'Linea alba.', identify: ['Median raphe from xiphoid to symphysis'] },
        { type: 'slide', n: 27, caption: 'Pyramidalis.', identify: ['Pubis to linea alba'] },
        { type: 'slide', n: 29, caption: 'External oblique attachments.', identify: ['Lower 8 ribs', 'Iliac crest', 'Pubic tubercle and ASIS'] },
        { type: 'slide', n: 30, caption: 'Inguinal and lacunar ligaments.', identify: ['Inguinal ligament from ASIS to pubic tubercle', 'Lacunar ligament to the pecten pubis'] },
        { type: 'slide', n: 35, caption: 'Internal oblique attachments.', identify: ['Thoracolumbar fascia', 'Iliac crest and lateral inguinal ligament', 'Lower 3 ribs and cartilages 7–9'] },
        { type: 'slide', n: 36, caption: 'Conjoint tendon.', identify: ['Internal oblique and transversus fibers', 'Pubic crest and pectineal line'] },
        { type: 'slide', n: 41, caption: 'Transversus abdominis attachments.', identify: ['Lower 6 costal cartilages', 'Lateral third of the inguinal ligament'] },
        { type: 'slide', n: 44, caption: 'Summary table of abdominal wall muscles.', identify: ['Origins, insertions, nerves, actions'] },
      ],
    },

    {
      id: 'sheath',
      title: 'Rectus sheath and the inner surface of the wall',
      nodes: [
        { type: 'svg', title: 'Rectus sheath above and below the arcuate line', svg: sheathSvg },
        {
          type: 'table',
          head: ['Aponeurosis', 'From costal margin to the arcuate line', 'Below the arcuate line'],
          rows: [
            ['**External oblique**', 'Covers the **whole front** of the rectus', 'In front'],
            ['**Internal oblique**', '**Splits** at the lateral border of rectus: anterior lamina in front, **posterior lamina behind** (the posterior lamina stops at the arcuate line)', 'In front (anterior lamina continues to the symphysis)'],
            ['**Transversus abdominis**', '**Behind** the rectus', '**In front**'],
            ['**Behind the rectus**', 'Posterior IO lamina + TA aponeurosis, then transversalis fascia', '**Only transversalis fascia** (and peritoneum)'],
          ],
          caption: '**Arcuate line (linea semicircularis):** crescentic lower edge of the posterior sheath, about midway between the umbilicus and pubic symphysis (just below the level of the iliac crest).',
        },
        {
          type: 'list',
          title: 'Contents of the rectus sheath',
          items: [
            '**Muscles:** rectus abdominis, pyramidalis.',
            '**Vessels:** **superior epigastric** (from the internal thoracic) and **inferior epigastric** (from the external iliac), anastomosing within the sheath.',
            '**Nerves:** lower five intercostal nerves (**T7–T11**) and the **subcostal nerve (T12)**.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Rectus sheath hematoma',
          beyondLecture: true,
          items: [
            'Tearing of the **inferior epigastric artery** (often in an **anticoagulated** patient after coughing or straining) bleeds into the sheath.',
            '**Below the arcuate line** there is no posterior sheath, so blood can spread into the **preperitoneal space** and mimic an acute abdomen. Clue: a tender mass that **doesn\'t cross the midline** and stays palpable when the rectus is tensed (Fothergill sign).',
          ],
        },
        { type: 'svg', title: 'Folds and fossae of the inner wall', svg: foldsSvg },
        {
          type: 'table',
          title: 'Folds (and ligaments) on the inner surface',
          head: ['Fold', 'Contains'],
          rows: [
            ['**Falciform ligament**', 'Connects the anterior abdominal wall to the **liver** (above the umbilicus)'],
            ['**Median umbilical fold**', '**Urachus** (remnant of the allantoic duct)'],
            ['**Medial umbilical folds**', 'Remnants of the **umbilical arteries**'],
            ['**Lateral umbilical folds**', 'Overlie the **inferior epigastric vessels**'],
          ],
        },
        {
          type: 'table',
          title: 'Peritoneal fossae',
          head: ['Fossa', 'Location', 'Significance'],
          rows: [
            ['**Supravesical**', 'Between **median and medial** folds', 'Peritoneum reflects from the wall onto the **bladder**'],
            ['**Medial inguinal (Hesselbach triangle)**', 'Between **medial and lateral** folds', 'Site of **direct** inguinal hernias'],
            ['**Lateral inguinal**', '**Lateral to the lateral fold**; contains the **deep inguinal ring**', 'Site of **indirect** inguinal hernias (most common type)'],
          ],
        },
        { type: 'slide', n: 38, caption: 'Internal oblique aponeurosis splitting around the rectus.', identify: ['Anterior and posterior laminae', 'Arcuate line'] },
        { type: 'slide', n: 43, caption: 'Transversus aponeurosis relative to the rectus.', identify: ['Behind the rectus above', 'In front below'] },
        { type: 'slide', n: 46, caption: 'Formation of the rectus sheath.', identify: ['Section above the arcuate line', 'Section below the arcuate line'] },
        { type: 'slide', n: 48, caption: 'Epigastric vessels in the rectus sheath.', identify: ['Superior epigastric vessels', 'Inferior epigastric vessels'] },
        { type: 'slide', n: 50, caption: 'Arcuate line.', identify: ['Lower edge of the posterior rectus sheath', 'Inferior epigastric vessels entering the sheath'] },
        { type: 'slide', n: 53, caption: 'Folds on the posterior surface of the anterior wall.', identify: ['Median, medial and lateral umbilical folds', 'Falciform ligament'] },
        { type: 'slide', n: 54, caption: 'Peritoneal fossae.', identify: ['Supravesical fossa', 'Medial inguinal fossa', 'Lateral inguinal fossa with the deep ring'] },
      ],
    },

    {
      id: 'neurovasc',
      title: 'Nerves, vessels, lymphatics and incisions',
      nodes: [
        {
          type: 'list',
          title: 'Innervation',
          items: [
            'Skin, muscles and **parietal peritoneum**: **anterior rami of T7–T12 and L1**, giving **lateral cutaneous** branches and ending as **anterior cutaneous** branches.',
            'Intercostal nerves leave the spaces **deep to the costal cartilages** and run **between internal oblique and transversus abdominis**, enter the rectus sheath, and exit through its front.',
            '**L1** (iliohypogastric, ilioinguinal) comes from the lumbar plexus and follows a similar path.',
          ],
        },
        {
          type: 'table',
          title: 'Cutaneous innervation',
          head: ['Nerve(s)', 'Skin supplied'],
          rows: [
            ['**T7–T9**', 'Xiphoid to just above the umbilicus'],
            ['**T10**', '**Around the umbilicus**'],
            ['**T11, T12, L1**', 'Just below the umbilicus to (and including) the **pubic area**'],
            ['**Ilioinguinal (L1)**', 'Also the **anterior scrotum/labia majora** and a small area of the thigh'],
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'Referred pain and viscerosomatic levels',
          beyondLecture: true,
          items: [
            'Visceral afferents enter the cord at the same levels as these dermatomes, so early **appendicitis** is felt **around the umbilicus (T10)** before it localizes to the right lower quadrant (parietal peritoneum).',
            'Look for the matching **paraspinal (viscerosomatic) findings**: roughly **T5–T9** upper GI (stomach, liver, gallbladder), **T10–T11** small intestine/appendix/right colon, **T12–L2** left colon.',
          ],
        },
        {
          type: 'table',
          title: 'Arteries',
          head: ['Source', 'Branches to the wall'],
          rows: [
            ['**Internal thoracic a.**', '**Superior epigastric**, **musculophrenic**'],
            ['**External iliac a.**', '**Inferior epigastric**, **deep circumflex iliac**'],
            ['**Aorta**', 'Posterior intercostal of the **11th space**, anterior branches of the **subcostal** a.'],
          ],
          caption: '**Superior and inferior epigastric** arteries anastomose near the **umbilicus**: a link between the **subclavian and external iliac** systems (beyond lecture: a collateral route in **coarctation of the aorta**).',
        },
        {
          type: 'list',
          title: 'Veins: thoracoepigastric vein and caput medusae',
          items: [
            'The **thoracoepigastric vein** is a superficial anastomosis between the **superficial epigastric** (→ femoral) and **lateral thoracic** (→ axillary) veins.',
            'It gives blood that normally drains through the **IVC** a route to the **SVC** when the IVC is blocked.',
            '**Caput medusae**: swollen superficial veins radiating from the umbilicus, with obstruction of the **IVC** or the **hepatic portal vein**.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why caput medusae centers on the umbilicus',
          beyondLecture: true,
          items: [
            'In **portal hypertension** (e.g., cirrhosis), portal blood flows backward through the **paraumbilical veins** (in the falciform ligament / ligamentum teres) to the **superficial epigastric veins** around the umbilicus.',
            'Portal pattern: veins flow **away from the umbilicus**. IVC obstruction: dilated veins on the flanks flow **upward** toward the axilla (thoracoepigastric).',
          ],
        },
        {
          type: 'table',
          title: 'Lymphatics',
          head: ['Drainage', 'Nodes'],
          rows: [
            ['**Superficial, above the umbilicus**', '**Axillary** nodes'],
            ['**Superficial, below the umbilicus**', '**Superficial inguinal** nodes'],
            ['**Deep**', '**Parasternal** (internal thoracic a.), **lumbar** (aorta), **external iliac** (external iliac a.)'],
          ],
        },
        {
          type: 'table',
          title: 'Surgical incisions',
          head: ['Type', 'Examples'],
          rows: [
            ['**Longitudinal**', '**Midline**, paramedian, pararectus'],
            ['**Oblique**', '**McBurney** (oblique, **muscle-splitting**, one-third of the way from the ASIS to the umbilicus; appendectomy), **subcostal**'],
            ['**Transverse**', '**Flank** (retroperitoneal approach)'],
            ['**Transverse, pelvic**', '**Pfannenstiel**: most popular for pelvic surgery; **2–5 cm above the pubic symphysis**, 10–15 cm long'],
          ],
          caption: '**Incisional hernia:** if the muscle and aponeurotic layers don\'t heal, omentum or an organ protrudes through the scar.',
        },
        { type: 'slide', n: 55, caption: 'Innervation of the anterolateral wall.', identify: ['Anterior rami T7–L1', 'Lateral and anterior cutaneous branches'] },
        { type: 'slide', n: 57, caption: 'Cutaneous innervation.', identify: ['T10 at the umbilicus', 'L1 over the pubis'] },
        { type: 'slide', n: 58, caption: 'Arterial supply of the wall.', identify: ['Superior and inferior epigastric arteries', 'Musculophrenic and deep circumflex iliac arteries'] },
        { type: 'slide', n: 59, caption: 'Thoracoepigastric vein.', identify: ['Superficial epigastric vein', 'Lateral thoracic vein'] },
        { type: 'slide', n: 60, caption: 'Caput medusae.', identify: ['Dilated veins radiating from the umbilicus'] },
        { type: 'slide', n: 61, caption: 'Lymphatic drainage of the abdominal wall.', identify: ['Axillary nodes above the umbilicus', 'Superficial inguinal nodes below'] },
        { type: 'slide', n: 62, caption: 'Surgical incisions.', identify: ['Midline', 'McBurney', 'Pfannenstiel', 'Subcostal'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'The transumbilical plane, which divides the abdomen into quadrants, passes through the:',
      choices: [
        { text: 'L1 vertebra', why: 'Transpyloric.' },
        { text: 'L3/L4 intervertebral disc', why: 'Correct.' },
        { text: 'T10 vertebra', why: 'Dermatome, not vertebral level.' },
        { text: 'L5/S1 disc', why: 'No.' },
        { text: 'T12/L1 disc', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Transumbilical plane: umbilicus and **L3/L4 disc**.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Scarpa fascia continues into the perineum as:',
      choices: [
        { text: 'Dartos fascia only', why: 'Dartos involves both layers in the scrotum.' },
        { text: 'Colles fascia', why: 'Correct.' },
        { text: 'Transversalis fascia', why: 'Deep layer.' },
        { text: 'Fascia lata', why: 'It fuses with this in the thigh, but becomes Colles in the perineum.' },
        { text: 'Buck fascia', why: 'Deep fascia of the penis.' },
      ],
      answer: 1,
      explanation: 'Scarpa (membranous) → **Colles fascia**; fuses with fascia lata in the thigh.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The inguinal ligament is formed by the:',
      choices: [
        { text: 'Lower border of the internal oblique', why: 'IO arches over the canal.' },
        { text: 'Folded lower border of the external oblique aponeurosis', why: 'Correct.' },
        { text: 'Transversalis fascia', why: 'Posterior wall.' },
        { text: 'Conjoint tendon', why: 'IO + TA.' },
        { text: 'Lacunar ligament', why: 'Medial extension of it.' },
      ],
      answer: 1,
      explanation: '**EO aponeurosis** folds under from **ASIS to pubic tubercle**.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The conjoint tendon is formed by the aponeuroses of:',
      choices: [
        { text: 'External and internal obliques', why: 'No.' },
        { text: 'Internal oblique and transversus abdominis', why: 'Correct.' },
        { text: 'External oblique and transversus abdominis', why: 'No.' },
        { text: 'Rectus abdominis and pyramidalis', why: 'No.' },
        { text: 'Transversalis fascia and peritoneum', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lower arching fibers of **IO + TA** → pubic crest and pectineal line.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Below the arcuate line, the posterior wall of the rectus sheath consists of:',
      choices: [
        { text: 'Internal oblique and transversus aponeuroses', why: 'Above the line.' },
        { text: 'Transversalis fascia only', why: 'Correct.' },
        { text: 'All three aponeuroses', why: 'They pass in front.' },
        { text: 'External oblique aponeurosis', why: 'Always anterior.' },
        { text: 'Scarpa fascia', why: 'Superficial.' },
      ],
      answer: 1,
      explanation: 'Below the arcuate line **all three aponeuroses go in front**; only **transversalis fascia** (and peritoneum) behind.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The medial umbilical fold contains the:',
      choices: [
        { text: 'Urachus', why: 'Median fold.' },
        { text: 'Obliterated umbilical artery', why: 'Correct.' },
        { text: 'Inferior epigastric vessels', why: 'Lateral fold.' },
        { text: 'Ligamentum teres', why: 'Falciform.' },
        { text: 'Ductus deferens', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Median = urachus; **medial = umbilical artery remnant**; lateral = inferior epigastric vessels.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'The deep inguinal ring lies within which fossa?',
      choices: [
        { text: 'Supravesical', why: 'Medial.' },
        { text: 'Medial inguinal', why: 'Direct hernia site.' },
        { text: 'Lateral inguinal', why: 'Correct.' },
        { text: 'Paraduodenal', why: 'No.' },
        { text: 'Hepatorenal', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Lateral inguinal fossa, **lateral to the inferior epigastrics** → indirect hernias.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which dermatome supplies the skin around the umbilicus?',
      choices: [
        { text: 'T7', why: 'Near the xiphoid.' },
        { text: 'T10', why: 'Correct.' },
        { text: 'T12', why: 'Below.' },
        { text: 'L1', why: 'Pubis.' },
        { text: 'T4', why: 'Nipple.' },
      ],
      answer: 1,
      explanation: '**T10 = umbilicus**.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which muscles receive innervation from L1 in addition to the lower thoracic nerves?',
      choices: [
        { text: 'External oblique and rectus abdominis', why: 'T7–T12 only.' },
        { text: 'Internal oblique and transversus abdominis', why: 'Correct.' },
        { text: 'Pyramidalis and rectus', why: 'Subcostal / T7–T12.' },
        { text: 'External oblique only', why: 'No.' },
        { text: 'Rectus only', why: 'No.' },
      ],
      answer: 1,
      explanation: 'IO and TA get **L1** (iliohypogastric, ilioinguinal).',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The intercostal and subcostal nerves run through the anterolateral abdominal wall between:',
      choices: [
        { text: 'Skin and Camper fascia', why: 'Only terminal branches.' },
        { text: 'External and internal obliques', why: 'No.' },
        { text: 'Internal oblique and transversus abdominis', why: 'Correct.' },
        { text: 'Transversus and transversalis fascia', why: 'No.' },
        { text: 'Transversalis fascia and peritoneum', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Neurovascular plane: **between IO and TA** (like the intercostal plane).',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Superficial lymph from the skin below the umbilicus drains to the:',
      choices: [
        { text: 'Axillary nodes', why: 'Above the umbilicus.' },
        { text: 'Superficial inguinal nodes', why: 'Correct.' },
        { text: 'Parasternal nodes', why: 'Deep.' },
        { text: 'Lumbar nodes', why: 'Deep.' },
        { text: 'Popliteal nodes', why: 'No.' },
      ],
      answer: 1,
      explanation: 'The umbilicus is the watershed: above → axillary; below → **superficial inguinal**.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'The pyramidalis muscle is innervated by the ___ and acts to ___.',
      choices: [
        { text: 'Ilioinguinal nerve; flex the trunk', why: 'No.' },
        { text: 'Subcostal nerve; tense the linea alba', why: 'Correct.' },
        { text: 'Genitofemoral nerve; elevate the testis', why: 'Cremaster.' },
        { text: 'T10; compress the abdomen', why: 'No.' },
        { text: 'Obturator nerve; adduct the thigh', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Pyramidalis: **subcostal n.**; **tenses linea alba**; may be absent.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 56-year-old man with alcoholic cirrhosis and ascites has dilated, tortuous superficial veins radiating outward from his umbilicus. Which obstruction underlies this finding?',
      choices: [
        { text: 'Superior vena cava', why: 'Upper chest veins.' },
        { text: 'Hepatic portal venous system (portal hypertension)', why: 'Correct.' },
        { text: 'Left renal vein', why: 'Varicocele.' },
        { text: 'Femoral vein', why: 'Leg.' },
        { text: 'Azygos vein', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Caput medusae** = portal (or IVC) obstruction; portal blood reaches the umbilicus via paraumbilical veins.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A patient with a chronic IVC thrombus has a long dilated superficial vein running from the groin up the lateral trunk toward the axilla. Which vessels does this vein connect?',
      choices: [
        { text: 'Superior and inferior epigastric arteries', why: 'Arteries, deep.' },
        { text: 'Superficial epigastric (femoral) and lateral thoracic (axillary) veins', why: 'Correct.' },
        { text: 'Paraumbilical and portal veins', why: 'Portal pattern.' },
        { text: 'Azygos and hemiazygos', why: 'Deep.' },
        { text: 'Internal thoracic and musculophrenic veins', why: 'Deep.' },
      ],
      answer: 1,
      explanation: 'The **thoracoepigastric vein** bypasses the IVC, returning blood via the SVC.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 72-year-old on warfarin develops sudden painful swelling in the right lower abdominal wall after a coughing fit. CT shows a hematoma within the rectus sheath below the umbilicus, spreading behind the muscle. Which vessel tore, and why did the blood spread posteriorly so easily?',
      choices: [
        { text: 'Superior epigastric artery; no posterior sheath above the umbilicus', why: 'The posterior sheath is present above.' },
        { text: 'Inferior epigastric artery; below the arcuate line only transversalis fascia lies behind the rectus', why: 'Correct.' },
        { text: 'Deep circumflex iliac; it runs inside the sheath', why: 'Lateral.' },
        { text: 'Musculophrenic artery', why: 'Upper.' },
        { text: 'Superficial epigastric vein', why: 'Subcutaneous.' },
      ],
      answer: 1,
      explanation: 'Rectus sheath hematoma from the **inferior epigastric**; no posterior aponeurotic layer **below the arcuate line**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A newborn has clear fluid leaking from the umbilicus that tests positive for urea and creatinine. Which embryologic remnant has failed to close, and which fold would normally contain it?',
      choices: [
        { text: 'Vitelline duct; lateral umbilical fold', why: 'Vitelline leaks stool; not in that fold.' },
        { text: 'Urachus; median umbilical fold', why: 'Correct.' },
        { text: 'Umbilical artery; medial umbilical fold', why: 'No urine.' },
        { text: 'Umbilical vein; falciform ligament', why: 'No urine.' },
        { text: 'Processus vaginalis; deep ring', why: 'No.' },
      ],
      answer: 1,
      explanation: 'The urachus (allantois remnant) normally fibroses in the **median umbilical fold**; patent urachus → urine from the umbilicus.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A 19-year-old has 12 hours of vague periumbilical pain that has now moved to the right lower quadrant. The surgeon makes an oblique, muscle-splitting incision one-third of the way from the ASIS to the umbilicus. Which incision is this, and why was the early pain periumbilical?',
      choices: [
        { text: 'Pfannenstiel; L1 referral', why: 'Suprapubic transverse.' },
        { text: 'McBurney; visceral afferents from the appendix enter at T10, the umbilical dermatome', why: 'Correct.' },
        { text: 'Subcostal; T7 referral', why: 'Gallbladder.' },
        { text: 'Midline; T12 referral', why: 'No.' },
        { text: 'Flank; L2 referral', why: 'Retroperitoneal.' },
      ],
      answer: 1,
      explanation: 'McBurney incision (lecture). Visceral pain refers to the **T10** dermatome (beyond lecture) until the parietal peritoneum is irritated.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 31-year-old needs a cesarean delivery. The obstetrician prefers the most popular transverse pelvic incision, placed 2–5 cm above the pubic symphysis. What is it called?',
      choices: [
        { text: 'McBurney', why: 'Appendix.' },
        { text: 'Pfannenstiel', why: 'Correct.' },
        { text: 'Kocher (subcostal)', why: 'Upper abdomen.' },
        { text: 'Paramedian', why: 'Longitudinal.' },
        { text: 'Flank', why: 'Retroperitoneal.' },
      ],
      answer: 1,
      explanation: '**Pfannenstiel**: 2–5 cm above the symphysis, 10–15 cm long.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 63-year-old who had a midline laparotomy a year ago has a bulge along the scar that enlarges when he coughs. What is it?',
      choices: [
        { text: 'Indirect inguinal hernia', why: 'Deep ring.' },
        { text: 'Incisional hernia', why: 'Correct.' },
        { text: 'Spigelian hernia', why: 'Linea semilunaris.' },
        { text: 'Rectus diastasis only', why: 'No fascial defect.' },
        { text: 'Lipoma', why: 'Doesn\'t enlarge with cough.' },
      ],
      answer: 1,
      explanation: '**Incisional hernia**: failed healing of muscle/aponeurosis → omentum or organ protrudes through the scar.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A melanoma is excised from the skin of the right lower abdomen, 6 cm below the umbilicus. Which lymph nodes should be examined first for spread?',
      choices: [
        { text: 'Right axillary', why: 'Above the umbilicus.' },
        { text: 'Right superficial inguinal', why: 'Correct.' },
        { text: 'Parasternal', why: 'Deep.' },
        { text: 'Lumbar (para-aortic)', why: 'Deep.' },
        { text: 'Popliteal', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Superficial lymph **below the umbilicus → superficial inguinal nodes**.',
      omm: false,
    },
    {
      id: 'c9',
      stem:
        'A boy falls astride a bicycle crossbar and ruptures his spongy urethra. Urine collects in the scrotum, penis and lower abdominal wall but not in the thigh. Which fascial attachment prevents spread into the thigh?',
      choices: [
        { text: 'Camper fascia fusing with the inguinal ligament', why: 'Fatty layer; no.' },
        { text: 'Scarpa fascia fusing with the fascia lata just below the inguinal ligament', why: 'Correct.' },
        { text: 'Transversalis fascia attaching to the iliac crest', why: 'Deep.' },
        { text: 'External spermatic fascia', why: 'Cord.' },
        { text: 'Linea alba', why: 'Midline.' },
      ],
      answer: 1,
      explanation: 'Scarpa/Colles fascia **fuses with the fascia lata** (lecture: continues into the thigh and fuses), sealing off the thigh.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
