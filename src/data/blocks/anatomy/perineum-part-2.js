// Source: ANATOMY/Perineum part 2 OMS (with voiceover).pptx — Dr. A. Imam, MD, PhD (27 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const layersSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Layers around the testis from scrotal skin to the testis, with the abdominal wall layer each comes from">
<style>
.sc-t{fill:var(--ink);font-size:13px;font-weight:700}
.sc-s{fill:var(--muted);font-size:11px}
.sc-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.sc-ln{stroke:var(--muted);stroke-width:1}
</style>
<ellipse cx="170" cy="152" rx="150" ry="130" fill="var(--fill5)" stroke="var(--ink)" stroke-width="1.2"/>
<ellipse cx="170" cy="152" rx="136" ry="118" fill="var(--fill2)" stroke="var(--c1)" stroke-width="1.2"/>
<ellipse cx="170" cy="152" rx="122" ry="106" fill="var(--fill3)" stroke="var(--c3)" stroke-width="1.2"/>
<ellipse cx="170" cy="152" rx="108" ry="94" fill="var(--fill4)" stroke="var(--c6)" stroke-width="1.2"/>
<ellipse cx="170" cy="152" rx="94" ry="82" fill="var(--fill1)" stroke="var(--c5)" stroke-width="2"/>
<ellipse cx="170" cy="152" rx="84" ry="73" fill="var(--paper)" stroke="none"/>
<ellipse cx="170" cy="152" rx="74" ry="64" fill="var(--fill1)" stroke="var(--c5)" stroke-width="2"/>
<ellipse cx="170" cy="152" rx="66" ry="57" fill="var(--paper)" stroke="var(--ink)" stroke-width="3"/>
<ellipse cx="170" cy="152" rx="58" ry="50" fill="var(--fill3)" stroke="none"/>
<text class="sc-b" x="170" y="156" text-anchor="middle">TESTIS</text>
<line class="sc-ln" x1="300" y1="87" x2="376" y2="36"/>
<line class="sc-ln" x1="288" y1="93" x2="376" y2="62"/>
<line class="sc-ln" x1="276" y1="99" x2="376" y2="88"/>
<line class="sc-ln" x1="263" y1="105" x2="376" y2="114"/>
<line class="sc-ln" x1="251" y1="111" x2="376" y2="140"/>
<line class="sc-ln" x1="243" y1="116" x2="376" y2="166"/>
<line class="sc-ln" x1="234" y1="120" x2="376" y2="192"/>
<line class="sc-ln" x1="227" y1="124" x2="376" y2="218"/>
<text class="sc-b" x="380" y="40">Skin + dartos (smooth muscle)</text>
<text class="sc-s" x="380" y="52">← Camper + Scarpa; sympathetic</text>
<text class="sc-b" x="380" y="66" fill="var(--c1)">External spermatic fascia ← EO aponeurosis</text>
<text class="sc-b" x="380" y="92" fill="var(--c3)">Cremasteric fascia + muscle ← IO</text>
<text class="sc-b" x="380" y="118" fill="var(--c6)">Internal spermatic fascia ← transversalis</text>
<text class="sc-b" x="380" y="144">Tunica vaginalis, PARIETAL layer</text>
<text class="sc-s" x="380" y="170">cavity (thin fluid film; HYDROCELE fills it)</text>
<text class="sc-b" x="380" y="196">Tunica vaginalis, VISCERAL layer</text>
<text class="sc-b" x="380" y="222">Tunica ALBUGINEA (fibrous capsule)</text>
<text class="sc-s" x="380" y="236">sends septa → ~250 lobules</text>
<text class="sc-s" x="380" y="270">Tunica vaginalis ← processus vaginalis (peritoneum)</text>
</svg>`

const extravSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Where urine goes after rupture of the membranous versus the spongy urethra">
<style>
.ex-t{fill:var(--ink);font-size:13px;font-weight:700}
.ex-s{fill:var(--muted);font-size:11px}
.ex-b{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<rect x="16" y="20" width="312" height="62" rx="10" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<text class="ex-b" x="172" y="44" text-anchor="middle" fill="var(--c1)">PELVIC FRACTURE</text>
<text class="ex-s" x="172" y="62" text-anchor="middle">tears the MEMBRANOUS (intermediate) urethra</text>
<text class="ex-s" x="172" y="76" text-anchor="middle">"most vulnerable part"</text>
<path d="M172,84 L172,104" stroke="var(--c1)" stroke-width="2.5"/>
<path d="M166,98 L172,108 L178,98 Z" fill="var(--c1)"/>
<rect x="16" y="110" width="312" height="78" rx="10" fill="var(--fill5)" stroke="var(--c1)" stroke-width="1.5"/>
<text class="ex-b" x="172" y="134" text-anchor="middle">Urine + blood → DEEP perineal pouch</text>
<text class="ex-s" x="172" y="154" text-anchor="middle">may rise through the urogenital hiatus</text>
<text class="ex-s" x="172" y="170" text-anchor="middle">→ EXTRAPERITONEAL around prostate and bladder</text>
<text class="ex-s" x="172" y="226" text-anchor="middle">(beyond lecture: blood at the meatus,</text>
<text class="ex-s" x="172" y="242" text-anchor="middle">high-riding prostate; no catheter until imaged)</text>
<rect x="352" y="20" width="312" height="62" rx="10" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2"/>
<text class="ex-b" x="508" y="44" text-anchor="middle" fill="var(--c3)">STRADDLE INJURY</text>
<text class="ex-s" x="508" y="62" text-anchor="middle">tears the SPONGY urethra in the bulb</text>
<text class="ex-s" x="508" y="76" text-anchor="middle">+ Buck fascia</text>
<path d="M508,84 L508,104" stroke="var(--c3)" stroke-width="2.5"/>
<path d="M502,98 L508,108 L514,98 Z" fill="var(--c3)"/>
<rect x="352" y="110" width="312" height="78" rx="10" fill="var(--fill5)" stroke="var(--c3)" stroke-width="1.5"/>
<text class="ex-b" x="508" y="134" text-anchor="middle">→ SUPERFICIAL perineal pouch</text>
<text class="ex-s" x="508" y="154" text-anchor="middle">scrotum · around the penis · up the lower</text>
<text class="ex-s" x="508" y="170" text-anchor="middle">anterior abdominal wall deep to Scarpa</text>
<rect x="352" y="200" width="312" height="86" rx="10" fill="var(--fill4)" stroke="var(--c6)" stroke-width="1.5"/>
<text class="ex-b" x="508" y="222" text-anchor="middle" fill="var(--c6)">BLOCKED from</text>
<text class="ex-s" x="508" y="240" text-anchor="middle">THIGHS: Colles fascia fuses with the fascia lata</text>
<text class="ex-s" x="508" y="256" text-anchor="middle">ANAL TRIANGLE: Colles fuses with the</text>
<text class="ex-s" x="508" y="272" text-anchor="middle">posterior edge of the perineal membrane</text>
<text class="ex-s" x="172" y="276" text-anchor="middle">Buck fascia intact → urine stays along the penis</text>
</svg>`

export default {
  summary: [
    '**Scrotum:** outpouching of the lower anterior abdominal wall (median raphe = fused labioscrotal swellings). Layers: **skin**, **superficial (Colles) fascia** with **dartos** smooth muscle (fat replaced; **sympathetic**; wrinkles the skin), **external spermatic** (EO aponeurosis), **cremasteric** (IO), **internal spermatic** (transversalis fascia), **tunica vaginalis** (double peritoneal sac from the processus vaginalis: parietal + visceral, with a film of fluid). **Tunica albuginea** = tough white capsule deep to the visceral layer, sending **septa** into ~**250 lobules**.',
    '**Testis and ducts:** left testis usually **lower**. Each lobule holds 1–4 **seminiferous tubules** → **rete testis** in the **mediastinum testis** (posterior) → **efferent ductules** → **epididymis** (head, body, tail; stores and matures sperm; **sinus of the epididymis**) → **ductus deferens** (through the inguinal canal and deep ring, down the lateral pelvic wall, **crosses the ureter anteriorly**, along the bladder base; joins the seminal vesicle duct → **ejaculatory duct** → prostatic urethra). **Appendix testis/epididymis** can twist and hurt (prepubertal boys).',
    '**Vessels and nerves:** **testicular a.** (aorta; main), **artery to the ductus** (inferior vesical), **cremasteric a.** (inferior epigastric), all anastomosing. **Pampiniform plexus** = **countercurrent cooling** → single testicular vein: **right → IVC**, **left → left renal vein** (perpendicular, longer) → **left varicocele** more common. Lymph: **testes → lumbar/para-aortic**; **scrotum → superficial inguinal**; membranous urethra/cavernous bodies → internal iliac; **spongy urethra/glans → deep inguinal**. Sympathetic and visceral afferents **T10** (lesser splanchnic, like the ovary); **genitofemoral** supplies the parietal tunica vaginalis (stretch → severe pain).',
    '**Scrotal swellings:** **hydrocele** = serous fluid in the tunica vaginalis (congenital: **patent processus vaginalis**; adult: inflammation, trauma, rarely tumor); **varicocele** = dilated pampiniform veins (**left**); **epididymitis** = infection of the epididymis.',
    '**Urethra and penis:** **bulbourethral glands** in the **deep pouch**, ducts into the **spongy** urethra (homolog of Bartholin). Urethra: **pre-prostatic** (internal sphincter blocks retrograde ejaculation), **prostatic** (ejaculatory ducts on the seminal colliculus), **membranous** (external sphincter; **most vulnerable**), **spongy** (navicular fossa). **Buck (deep) fascia** wraps the **two corpora cavernosa + corpus spongiosum**; intact, it confines a urethral leak to the penis; torn (straddle injury), urine floods the **superficial pouch → scrotum and lower abdominal wall**, never the thighs or anal triangle. Arteries from the **internal pudendal**; deep dorsal vein → **prostatic plexus**.',
  ],

  sections: [
    {
      id: 'scrotum',
      title: 'Scrotum and the coverings of the testis',
      nodes: [
        {
          type: 'list',
          items: [
            'Components of the male superficial perineal region: **scrotum, spermatic cord, testes, epididymis, vas deferens**.',
            'The scrotum is an **outpouching of the lower anterior abdominal wall**, holding the testes, epididymides and lower spermatic cords.',
            'A **raphe** divides it into two compartments and continues forward under the penis and back along the perineum to the anus (line of fusion of the **labioscrotal swellings**).',
          ],
        },
        { type: 'svg', title: 'From skin to testis', svg: layersSvg },
        {
          type: 'table',
          head: ['Layer', 'Derived from', 'Notes'],
          rows: [
            ['**Skin**', 'Abdominal skin', 'Thin, wrinkled, pigmented; single pouch'],
            ['**Superficial (Colles) fascia with dartos**', 'Camper + Scarpa fascia', 'Fat replaced by **dartos smooth muscle**, **sympathetic**; wrinkles the skin (temperature control)'],
            ['**External spermatic fascia**', '**EO aponeurosis**', '—'],
            ['**Cremasteric fascia/muscle**', '**Internal oblique**', 'Cremaster (skeletal) lifts the testis; **genitofemoral n. (L1, L2)**; works with dartos'],
            ['**Internal spermatic fascia**', '**Transversalis fascia**', '—'],
            ['**Tunica vaginalis**', '**Peritoneum** (processus vaginalis)', 'Closed double sac: **parietal** layer against the internal spermatic fascia; **visceral** layer on the front, medial and lateral testis and the epididymis; fluid lets the testis move freely'],
          ],
        },
        {
          type: 'table',
          title: 'Tunica vaginalis vs tunica albuginea',
          head: ['', 'Tunica vaginalis', 'Tunica albuginea'],
          rows: [
            ['**Nature**', 'Double-layered **peritoneal** sac, entered through the inguinal canal', 'Tough **fibrous capsule** (white: *albus*)'],
            ['**Position**', 'Outside; parietal + visceral layers', '**Deep to the visceral** layer of the tunica vaginalis'],
            ['**Function**', 'Smooth, mobile space for the testis', 'Sends **septa** into the testis, dividing it into wedge-shaped **lobules**'],
          ],
        },
        { type: 'slide', n: 3, caption: 'Male superficial perineal structures.', identify: ['Scrotum', 'Spermatic cord', 'Testis and epididymis'] },
        { type: 'slide', n: 4, caption: 'The scrotum.', identify: ['Raphe', 'Compartments'] },
        { type: 'slide', n: 5, caption: 'Layers of the scrotal wall.', identify: ['Dartos', 'Spermatic fasciae', 'Tunica vaginalis'] },
        { type: 'slide', n: 6, caption: 'Tunica vaginalis and tunica albuginea.', identify: ['Parietal and visceral layers', 'Tunica albuginea'] },
      ],
    },

    {
      id: 'testis',
      title: 'Testis, epididymis and ductus deferens',
      nodes: [
        {
          type: 'list',
          title: 'Testis',
          items: [
            'Ellipsoid; develops in the abdomen and **descends before birth**. The **left testis usually hangs lower**.',
            'The tunica vaginalis was originally connected to the abdominal cavity; the connection normally closes after descent, leaving a fibrous remnant.',
            'Internally: ~**250 lobules**, each with **1–4 seminiferous tubules**.',
            '**Mediastinum testis** (hilum) near the posterior border holds the **rete testis**, which joins the seminiferous tubules to the **efferent ductules** of the epididymis.',
            '**Appendix testis** and **appendix epididymis**: embryologic remnants that can **twist** and hurt, mainly in **prepubertal boys**; no surgery needed when the diagnosis is certain.',
          ],
        },
        {
          type: 'list',
          title: 'Epididymis',
          items: [
            'A single long coiled duct along the **posterolateral** testis; **stores and matures** sperm.',
            'Covered by tunica vaginalis except its posterior border; the groove between it and the lateral testis is the **sinus of the epididymis**.',
            '**Head, body, tail**; the tail continues as the **ductus deferens**.',
          ],
        },
        {
          type: 'list',
          title: 'Ductus (vas) deferens',
          items: [
            'From the **tail of the epididymis** through the **inguinal canal** to the **deep ring**.',
            'Down the **lateral pelvic wall**, then medially, **crossing anterior to (over) the ureter**.',
            'Along the **base of the bladder**, in front of the rectum, nearly to the midline, where it joins the **duct of the seminal vesicle** to form the **ejaculatory duct** → **prostatic urethra**.',
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Ductus deferens landmark',
          items: [
            'The slide says the ductus turns medially "almost at the level of the **ischial tuberosity**." Standard texts give the **ischial spine** as the landmark where it turns medially on the pelvic wall.',
            'Remember **"water under the bridge"** here too: the **ureter passes under the ductus deferens** (as it passes under the uterine artery in women).',
          ],
        },
        { type: 'slide', n: 7, caption: 'External features of the testis.', identify: ['Tunica vaginalis', 'Appendix testis'] },
        { type: 'slide', n: 8, caption: 'Internal features of the testis.', identify: ['Lobules and seminiferous tubules', 'Mediastinum testis and rete testis', 'Efferent ductules'] },
        { type: 'slide', n: 9, caption: 'Epididymis.', identify: ['Head, body and tail', 'Sinus of the epididymis'] },
        { type: 'slide', n: 10, caption: 'Course of the ductus deferens.', identify: ['Crossing the ureter', 'Seminal vesicle', 'Ejaculatory duct'] },
      ],
    },

    {
      id: 'cord',
      title: 'Spermatic cord, vessels, lymphatics and nerves',
      nodes: [
        {
          type: 'list',
          title: 'Spermatic cord',
          items: [
            'Suspends the testis; runs from the **deep inguinal ring** to the back of the testis; its wall is formed by the abdominal wall layers.',
            'Contents: **vas deferens**, **testicular a.**, **cremasteric a.**, **artery of the vas**, **pampiniform plexus**, **genital branch of genitofemoral n.**, **sympathetic fibers**, **processus vaginalis** remnant.',
          ],
        },
        {
          type: 'table',
          title: 'Arteries',
          head: ['Artery', 'Origin', 'Supplies'],
          rows: [
            ['**Testicular** (main)', '**Abdominal aorta** (direct)', 'Testis'],
            ['**Artery to the ductus deferens**', '**Inferior vesical** (internal iliac)', 'Ductus deferens, testis'],
            ['**Cremasteric**', '**Inferior epigastric** (external iliac)', 'Spermatic cord coverings, testis'],
          ],
          caption: 'All three anastomose freely within the scrotum.',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Pampiniform plexus and why varicoceles are left-sided',
          items: [
            'Testicular veins form the **pampiniform plexus** around the testicular artery: a **countercurrent heat exchanger** that cools arterial blood, essential for **spermatogenesis**.',
            'It narrows to a single **testicular vein** in the inguinal canal.',
            '**Right** testicular vein → **IVC** at an acute angle. **Left** → **left renal vein**, a **longer** vein meeting at a **right angle** (higher pressure, poorer drainage) → **varicoceles are more common on the left**.',
          ],
        },
        {
          type: 'table',
          title: 'Lymphatic drainage',
          head: ['Region', 'Nodes'],
          rows: [
            ['**Scrotum and perineal skin**', '**Superficial inguinal**'],
            ['**Testes**', '**Lumbar (para-aortic)**: they follow the testicular vessels back to their origin'],
            ['**Membranous urethra and cavernous bodies**', '**Internal iliac**'],
            ['**Spongy urethra and glans penis**', '**Deep inguinal**'],
          ],
        },
        {
          type: 'list',
          title: 'Innervation of the testis',
          items: [
            '**Sympathetic**: **T10** via the **lesser splanchnic** nerves (like the ovary).',
            '**Visceral afferents** follow the same route back to **T10**: testicular pain can be felt **around the umbilicus**.',
            '**Somatic sensory**: the **genitofemoral** nerve supplies the **parietal tunica vaginalis**. Inflammation or fluid that **overstretches the parietal layer** irritates it: severe pain.',
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'Viscerosomatic levels for the gonads',
          beyondLecture: true,
          items: [
            'Gonadal sympathetics arise around **T10–T11**; look for paraspinal tissue texture change there, and **Chapman reflexes** for the gonads along the **pubic ramus/upper symphysis**.',
          ],
        },
        { type: 'slide', n: 11, caption: 'Spermatic cord contents.', identify: ['Vas deferens', 'Testicular artery', 'Pampiniform plexus', 'Cremaster'] },
        { type: 'slide', n: 12, caption: 'Arterial supply of the testis.', identify: ['Testicular artery', 'Artery to the ductus', 'Cremasteric artery'] },
        { type: 'slide', n: 13, caption: 'Venous drainage of the testes.', identify: ['Pampiniform plexus', 'Right testicular vein to IVC', 'Left testicular vein to left renal vein'] },
        { type: 'slide', n: 14, caption: 'Lymphatic drainage.', identify: ['Para-aortic nodes for the testes', 'Superficial inguinal nodes for the scrotum'] },
        { type: 'slide', n: 15, caption: 'Autonomic and somatic innervation of the testes.', identify: ['T10 sympathetics', 'Genitofemoral nerve to the tunica vaginalis'] },
      ],
    },

    {
      id: 'swellings',
      title: 'Scrotal swellings',
      nodes: [
        {
          type: 'table',
          head: ['Condition', 'What it is', 'Cause / clue'],
          rows: [
            ['**Hydrocele**', '**Serous fluid inside the tunica vaginalis**', 'Congenital: **processus vaginalis fails to close**. Adult: **inflammation, trauma**, rarely **testicular tumor**'],
            ['**Varicocele**', 'Gross dilation of the **testicular (pampiniform) veins**', '**Left** more common: longer vein entering the left renal vein at a right angle'],
            ['**Epididymitis**', '**Inflammation of the epididymis**', 'Usually **bacterial** or viral infection'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Telling scrotal masses apart',
          beyondLecture: true,
          items: [
            '**Hydrocele**: painless, **transilluminates**, testis felt within or not separate; communicating (infant) ones change size.',
            '**Varicocele**: "**bag of worms**" above the testis, bigger standing/Valsalva, **decompresses lying down**; can cause **infertility** and testicular atrophy. A **new right-sided** or **non-decompressing** varicocele suggests compression (e.g., **renal cell carcinoma**/IVC obstruction).',
            '**Testicular torsion**: sudden severe pain in an adolescent, **high-riding horizontal testis, absent cremasteric reflex**; untwist within ~6 hours. **Torsion of the appendix testis**: focal pain, "**blue dot**" sign, reflex preserved.',
            '**Testicular cancer**: firm painless mass that does **not transilluminate**; spreads to **para-aortic** nodes, so **no scrotal incision** (inguinal orchiectomy) to avoid opening inguinal drainage.',
          ],
        },
        { type: 'slide', n: 16, caption: 'Hydrocele, varicocele and epididymitis.', identify: ['Fluid in the tunica vaginalis', 'Dilated pampiniform plexus', 'Swollen epididymis'] },
      ],
    },

    {
      id: 'penis',
      title: 'Urethra, penis and urethral injury',
      nodes: [
        {
          type: 'table',
          title: 'Male urethra',
          head: ['Part', 'Features'],
          rows: [
            ['**Pre-prostatic**', '**Internal urethral sphincter**: prevents retrograde flow of semen into the bladder during ejaculation'],
            ['**Prostatic**', 'Through the prostate; receives the **ejaculatory ducts**. **Urethral crest**, **prostatic sinuses**, **seminal colliculus**, **prostatic utricle** (homolog of uterus/vagina)'],
            ['**Membranous**', 'Surrounded by the **external urethral sphincter** in the **deep pouch**; the **most vulnerable** part'],
            ['**Spongy (penile)**', 'In the **corpus spongiosum**; widens into the **navicular fossa** in the glans'],
          ],
          caption: '**Bulbourethral (Cowper) glands**: pea-sized, mucus-secreting, in the **deep pouch** beside the membranous urethra; ducts open into the **spongy** urethra; homolog of the **greater vestibular glands** (which are in the superficial pouch).',
        },
        {
          type: 'table',
          title: 'Penis',
          head: ['Feature', 'Detail'],
          rows: [
            ['**Corpora cavernosa** (2)', 'Proximal **crura** anchored to the **pubic arch**; form the **dorsal** body'],
            ['**Corpus spongiosum** (1)', 'Base (**bulb**) anchored to the **perineal membrane**; forms the **ventral** body and expands as the **glans**; contains the **spongy urethra**'],
            ['**Glans, corona, prepuce, frenulum**', 'Head; its margin; foreskin (double skin fold); median fold from the prepuce to the urethral surface of the glans'],
            ['**Deep fascia (Buck / Gallaudet)**', 'Covers all **three erectile bodies**'],
            ['**Superficial fascia**', 'Continuation of the **dartos** fascia, just under the skin'],
            ['**Arteries**', '**Internal pudendal** branches: **dorsal**, **deep** (cavernosal; erection), **artery of the bulb**, perineal (posterior scrotal)'],
            ['**Veins**', '**Deep dorsal vein** → **prostatic venous plexus**; **superficial dorsal vein** → **superficial external pudendal** vein'],
          ],
        },
        { type: 'svg', title: 'Urethral rupture: where the urine goes', svg: extravSvg },
        {
          type: 'list',
          title: 'Urethral catheterization',
          items: [
            'Used to drain urine from someone who can\'t void, to irrigate the bladder, or to get an uncontaminated sample.',
            'The **curves of the male urethra** must be followed when passing catheters and sounds (beyond lecture: hold the penis up to straighten the distal curve; the **membranous** part, passing through the external sphincter, is the narrowest and least distensible).',
          ],
        },
        {
          type: 'list',
          title: 'Erectile dysfunction',
          items: [
            'Can follow injury to the **prostatic plexus/cavernous nerves** (e.g., prostate surgery); a semirigid or inflatable **penile prosthesis** can replace erectile function.',
            'Also from CNS (hypothalamic) or endocrine (pituitary/testicular) causes with low testosterone, failed autonomic stimulation, or poorly responsive vessels.',
            'Many cases respond to **oral drugs or injections** that relax smooth muscle and increase blood flow into the cavernous sinusoids.',
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: '"Point and Shoot"',
          beyondLecture: true,
          items: [
            '**P**arasympathetic (**pelvic splanchnics, S2–S4**) = **P**oint (erection: cavernous nerves dilate the deep arteries; NO → cGMP).',
            '**S**ympathetic (**T11–L2**, hypogastric) = **S**hoot (emission; closes the internal sphincter). **Somatic pudendal** → bulbospongiosus/ischiocavernosus for ejaculation.',
            '**PDE5 inhibitors** (sildenafil) prolong cGMP; contraindicated with **nitrates**.',
          ],
        },
        { type: 'slide', n: 17, caption: 'Bulbourethral (Cowper) glands.', identify: ['Glands in the deep pouch', 'Ducts to the spongy urethra'] },
        { type: 'slide', n: 18, caption: 'Parts of the male urethra.', identify: ['Pre-prostatic, prostatic, membranous, spongy'] },
        { type: 'slide', n: 20, caption: 'Fascial coverings of the penis.', identify: ['Buck fascia', 'Superficial (dartos) fascia'] },
        { type: 'slide', n: 21, caption: 'External features of the penis.', identify: ['Glans and corona', 'Prepuce and frenulum'] },
        { type: 'slide', n: 22, caption: 'Erectile tissue of the penis.', identify: ['Corpora cavernosa and crura', 'Corpus spongiosum and bulb'] },
        { type: 'slide', n: 23, caption: 'Blood supply of the penis.', identify: ['Dorsal and deep arteries', 'Deep dorsal vein'] },
        { type: 'slide', n: 24, caption: 'Rupture of the male urethra and extravasation of urine.', identify: ['Urine in the superficial pouch', 'Spread into the scrotum and abdominal wall'] },
        { type: 'slide', n: 25, caption: 'Urethral catheterization.', identify: ['Curves of the male urethra'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'The dartos muscle of the scrotum is:',
      choices: [
        { text: 'Skeletal muscle from the internal oblique', why: 'Cremaster.' },
        { text: 'Smooth muscle replacing the fat of the superficial fascia, sympathetically innervated', why: 'Correct.' },
        { text: 'Part of the tunica albuginea', why: 'No.' },
        { text: 'Supplied by the pudendal nerve', why: 'Sympathetic.' },
        { text: 'Derived from transversalis fascia', why: 'Internal spermatic.' },
      ],
      answer: 1,
      explanation: 'Dartos: **smooth muscle**, **sympathetic**; wrinkles the scrotal skin.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The tunica vaginalis is derived from the:',
      choices: [
        { text: 'Transversalis fascia', why: 'Internal spermatic.' },
        { text: 'Peritoneum (processus vaginalis)', why: 'Correct.' },
        { text: 'Internal oblique', why: 'Cremasteric.' },
        { text: 'Scarpa fascia', why: 'Dartos.' },
        { text: 'Gubernaculum', why: 'Becomes the scrotal ligament.' },
      ],
      answer: 1,
      explanation: 'Double-layered **peritoneal** sac (parietal + visceral).',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which structure sends septa into the testis to divide it into lobules?',
      choices: [
        { text: 'Visceral tunica vaginalis', why: 'Superficial to it.' },
        { text: 'Tunica albuginea', why: 'Correct.' },
        { text: 'Internal spermatic fascia', why: 'No.' },
        { text: 'Rete testis', why: 'Ducts.' },
        { text: 'Dartos', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Tough white **tunica albuginea** → septa → ~250 lobules.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The rete testis is located in the:',
      choices: [
        { text: 'Head of the epididymis', why: 'Efferent ductules lead there.' },
        { text: 'Mediastinum testis', why: 'Correct.' },
        { text: 'Seminiferous tubules', why: 'They drain into it.' },
        { text: 'Tunica vaginalis', why: 'No.' },
        { text: 'Spermatic cord', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Seminiferous tubules → **rete testis (mediastinum)** → efferent ductules → epididymis.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The testicular artery arises from the:',
      choices: [
        { text: 'Internal iliac artery', why: 'No.' },
        { text: 'Abdominal aorta', why: 'Correct.' },
        { text: 'Inferior epigastric artery', why: 'Cremasteric.' },
        { text: 'Inferior vesical artery', why: 'Artery to the ductus.' },
        { text: 'Internal pudendal artery', why: 'Penis.' },
      ],
      answer: 1,
      explanation: 'Testes develop in the abdomen and keep their **aortic** supply.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The artery to the ductus deferens is a branch of the:',
      choices: [
        { text: 'Inferior vesical artery', why: 'Correct.' },
        { text: 'Inferior epigastric artery', why: 'Cremasteric.' },
        { text: 'Testicular artery', why: 'No.' },
        { text: 'Superior gluteal artery', why: 'No.' },
        { text: 'External pudendal artery', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Artery to the vas: **inferior vesical** (internal iliac).',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'The left testicular vein drains into the:',
      choices: [
        { text: 'IVC', why: 'That is the right testicular vein.' },
        { text: 'Left renal vein', why: 'Correct.' },
        { text: 'Left internal iliac vein', why: 'No.' },
        { text: 'Hemiazygos vein', why: 'No.' },
        { text: 'Left common iliac vein', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Left → **left renal vein** (perpendicular, longer) → left varicoceles.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Lymph from the testis drains first to the:',
      choices: [
        { text: 'Superficial inguinal nodes', why: 'Scrotal skin.' },
        { text: 'Lumbar (para-aortic) nodes', why: 'Correct.' },
        { text: 'Deep inguinal nodes', why: 'Glans/spongy urethra.' },
        { text: 'Internal iliac nodes', why: 'Membranous urethra.' },
        { text: 'External iliac nodes', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Testes → **para-aortic**; scrotum → superficial inguinal.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Sympathetic innervation and visceral pain of the testis travel with spinal segment:',
      choices: [
        { text: 'T5', why: 'No.' },
        { text: 'T10', why: 'Correct.' },
        { text: 'L3', why: 'No.' },
        { text: 'S2', why: 'Parasympathetic pelvic.' },
        { text: 'C4', why: 'No.' },
      ],
      answer: 1,
      explanation: '**T10** via the **lesser splanchnic** nerves (like the ovary).',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The deep (Buck) fascia of the penis:',
      choices: [
        { text: 'Is continuous with dartos', why: 'Superficial fascia.' },
        { text: 'Covers the two corpora cavernosa and the corpus spongiosum', why: 'Correct.' },
        { text: 'Lines the urethra', why: 'No.' },
        { text: 'Forms the tunica albuginea of the testis', why: 'No.' },
        { text: 'Attaches to the fascia lata', why: 'Colles fascia.' },
      ],
      answer: 1,
      explanation: 'Buck fascia wraps all **three erectile bodies**.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'The ducts of the bulbourethral (Cowper) glands open into the:',
      choices: [
        { text: 'Prostatic urethra', why: 'Prostatic and ejaculatory ducts.' },
        { text: 'Membranous urethra', why: 'The glands lie beside it.' },
        { text: 'Spongy urethra', why: 'Correct.' },
        { text: 'Bladder neck', why: 'No.' },
        { text: 'Navicular fossa only', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Glands in the **deep pouch**, ducts into the **spongy** urethra.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which part of the male urethra does the lecture call the most vulnerable?',
      choices: [
        { text: 'Pre-prostatic', why: 'No.' },
        { text: 'Prostatic', why: 'No.' },
        { text: 'Membranous', why: 'Correct.' },
        { text: 'Spongy', why: 'Injured in straddle injuries, but not the lecture\'s answer.' },
        { text: 'Navicular fossa', why: 'No.' },
      ],
      answer: 2,
      explanation: '**Membranous** urethra (in the deep pouch; torn in pelvic fractures).',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 4-month-old boy has a painless right scrotal swelling that glows when a penlight is held behind it and gets smaller in the morning. What is it, and what failed to close?',
      choices: [
        { text: 'Varicocele; left renal vein', why: 'Veins; no transillumination.' },
        { text: 'Communicating hydrocele; processus vaginalis', why: 'Correct.' },
        { text: 'Testicular tumor; tunica albuginea', why: 'Solid.' },
        { text: 'Spermatocele; rete testis', why: 'Adult cyst.' },
        { text: 'Direct hernia; transversalis fascia', why: 'Elderly.' },
      ],
      answer: 1,
      explanation: '**Hydrocele**: fluid in the tunica vaginalis; congenital form from a **patent processus vaginalis**.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 19-year-old has a dull ache in the left scrotum and a "bag of worms" above the testis that enlarges when he stands and bears down and disappears when he lies flat. Why is the left side typically affected?',
      choices: [
        { text: 'The left testicular artery is larger', why: 'No.' },
        { text: 'The left testicular vein is longer and enters the left renal vein at a right angle', why: 'Correct.' },
        { text: 'The left testis is smaller', why: 'No.' },
        { text: 'The left cremaster is weaker', why: 'No.' },
        { text: 'The left processus vaginalis stays open', why: 'Hydrocele/hernia.' },
      ],
      answer: 1,
      explanation: '**Varicocele**: left vein longer, perpendicular entry into the **left renal vein**.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 58-year-old man has a new right-sided varicocele that does not decompress when he lies down, plus hematuria and flank pain. What should be suspected?',
      choices: [
        { text: 'Normal variant', why: 'Right-sided, non-decompressing is a red flag.' },
        { text: 'A retroperitoneal mass (e.g., renal cell carcinoma) obstructing the right testicular vein/IVC', why: 'Correct.' },
        { text: 'Epididymitis', why: 'No.' },
        { text: 'Hydrocele', why: 'No.' },
        { text: 'Testicular torsion', why: 'Acute pain.' },
      ],
      answer: 1,
      explanation: 'The right testicular vein enters the **IVC**; a new right or fixed varicocele suggests **IVC/renal compression**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A 27-year-old has a firm, painless, non-transilluminating mass in the left testis. Biopsy confirms a germ cell tumor. Which nodes are the first site of lymphatic spread?',
      choices: [
        { text: 'Left superficial inguinal', why: 'Scrotal skin.' },
        { text: 'Para-aortic (lumbar) nodes near the left renal vein', why: 'Correct.' },
        { text: 'Internal iliac', why: 'No.' },
        { text: 'Deep inguinal', why: 'Glans.' },
        { text: 'Left supraclavicular first', why: 'Later.' },
      ],
      answer: 1,
      explanation: 'Testes descend from the abdomen and drain to **para-aortic** nodes.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A man falls astride a beam and develops swelling and bruising of the scrotum, penis and lower anterior abdominal wall, but not the thighs. Which part of the urethra ruptured, and which fascial attachment limits spread into the thigh?',
      choices: [
        { text: 'Membranous urethra; perineal membrane', why: 'Pelvic fracture pattern.' },
        { text: 'Spongy urethra in the bulb (with Buck fascia); Colles fascia fused with the fascia lata', why: 'Correct.' },
        { text: 'Prostatic urethra; puboprostatic ligaments', why: 'No.' },
        { text: 'Pre-prostatic urethra; internal sphincter', why: 'No.' },
        { text: 'Navicular fossa; glans', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Straddle injury → **spongy urethra**; urine in the **superficial pouch**; blocked at the thigh (**fascia lata**) and anal triangle (**perineal membrane**).',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'After a pelvic fracture, a 40-year-old has blood at the urethral meatus and cannot void. Where does extravasated urine first collect?',
      choices: [
        { text: 'Superficial perineal pouch, then the scrotum', why: 'Spongy urethra.' },
        { text: 'Deep perineal pouch, then extraperitoneally around the prostate and bladder', why: 'Correct.' },
        { text: 'Peritoneal cavity', why: 'Bladder dome rupture.' },
        { text: 'Ischioanal fossa', why: 'No.' },
        { text: 'Thigh', why: 'Blocked.' },
      ],
      answer: 1,
      explanation: '**Membranous** urethra rupture → **deep pouch** → up through the UG hiatus, extraperitoneal around the prostate/bladder.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 14-year-old boy wakes with severe left testicular pain and vomiting. The left testis is high and horizontal and the left cremasteric reflex is absent. He also complains of periumbilical pain. Why might the pain be felt near the umbilicus?',
      choices: [
        { text: 'The ilioinguinal nerve supplies the umbilicus', why: 'No.' },
        { text: 'Testicular visceral afferents enter the cord at T10, the umbilical dermatome', why: 'Correct.' },
        { text: 'The testicular artery arises near the umbilicus', why: 'Not the reason.' },
        { text: 'Peritonitis', why: 'No.' },
        { text: 'The genitofemoral nerve supplies the umbilicus', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Testicular visceral pain → **T10** (lecture); torsion: surgical emergency (beyond lecture).',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 9-year-old boy has a tender pea-sized nodule at the upper pole of the right testis with a small bluish spot under the skin; the cremasteric reflex is present and the testis is otherwise normal. What is the diagnosis?',
      choices: [
        { text: 'Testicular torsion', why: 'Reflex absent, diffuse.' },
        { text: 'Torsion of the appendix testis', why: 'Correct.' },
        { text: 'Varicocele', why: 'No.' },
        { text: 'Hydrocele', why: 'No.' },
        { text: 'Testicular tumor', why: 'Painless.' },
      ],
      answer: 1,
      explanation: 'Lecture: appendages can twist and cause pain in prepubertal boys; no surgery if certain ("blue dot" sign, beyond lecture).',
      omm: false,
    },
    {
      id: 'c9',
      stem:
        'After a radical prostatectomy, a 62-year-old cannot achieve an erection despite normal testosterone. Which structures were most likely damaged?',
      choices: [
        { text: 'Pudendal nerves in the pudendal canal', why: 'Distant from the prostate.' },
        { text: 'Prostatic plexus / cavernous nerves (parasympathetic)', why: 'Correct.' },
        { text: 'Genitofemoral nerves', why: 'Cremaster.' },
        { text: 'Ilioinguinal nerves', why: 'Skin.' },
        { text: 'Superior hypogastric plexus only', why: 'Ejaculation more than erection.' },
      ],
      answer: 1,
      explanation: 'Lecture: lesions of the **prostatic plexus/cavernous nerves** → ED (options include PDE5 inhibitors, injections, prosthesis).',
      omm: false,
    },
  ],
}
