// Source: ANATOMY/Abdominal wall, Inguinal canal and spermatic cord with (voice over).pptx — Dr. A. Imam, MD, PhD (34 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const herniaSvg = `
<svg viewBox="0 0 680 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Right groin from the front: deep ring lateral to the inferior epigastric artery, Hesselbach triangle medial to it, and the paths of indirect and direct hernias">
<style>
.hn-t{fill:var(--ink);font-size:13px;font-weight:700}
.hn-s{fill:var(--muted);font-size:11px}
.hn-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.hn-ln{stroke:var(--muted);stroke-width:1}
</style>
<text class="hn-t" x="340" y="18" text-anchor="middle">Right groin, anterior view (lateral ← → medial)</text>
<rect x="470" y="34" width="100" height="216" rx="10" fill="var(--fill2)" stroke="var(--ink)" stroke-width="1"/>
<text class="hn-s" x="520" y="54" text-anchor="middle">rectus</text>
<text class="hn-s" x="520" y="68" text-anchor="middle">abdominis</text>
<path d="M262,170 L470,92 L470,254 Z" fill="var(--fill3)" stroke="var(--c3)" stroke-width="1.5" opacity="0.9"/>
<line x1="56" y1="86" x2="476" y2="258" stroke="var(--ink)" stroke-width="3"/>
<circle cx="56" cy="86" r="6" fill="var(--ink)"/>
<text class="hn-s" x="40" y="74">ASIS</text>
<circle cx="476" cy="258" r="6" fill="var(--ink)"/>
<text class="hn-s" x="486" y="276">pubic tubercle</text>
<text class="hn-s" x="300" y="210" transform="rotate(22 300 210)">inguinal ligament</text>
<path d="M258,168 C300,140 380,104 470,80" fill="none" stroke="var(--c2)" stroke-width="5" stroke-linecap="round"/>
<path d="M219,124 L436,220" fill="none" stroke="var(--c5)" stroke-width="14" stroke-linecap="round" opacity="0.35"/>
<ellipse cx="215" cy="122" rx="20" ry="13" fill="var(--paper)" stroke="var(--c6)" stroke-width="3"/>
<path d="M426,214 L450,226 L430,238 Z" fill="var(--paper)" stroke="var(--c1)" stroke-width="2.5"/>
<path d="M150,60 C196,70 214,90 216,104" fill="none" stroke="var(--c6)" stroke-width="2.5"/>
<path d="M210,100 L216,112 L222,100 Z" fill="var(--c6)"/>
<circle cx="390" cy="186" r="13" fill="var(--paper)" stroke="var(--c3)" stroke-width="2.5"/>
<path d="M383,186 L397,186 M390,179 L390,193" stroke="var(--c3)" stroke-width="2"/>
<text class="hn-b" x="20" y="40" fill="var(--c6)">INDIRECT: enters the deep ring</text>
<text class="hn-s" x="20" y="54">lateral to inferior epigastrics</text>
<text class="hn-b" x="186" y="150" text-anchor="end" fill="var(--c6)">Deep ring</text>
<text class="hn-s" x="186" y="164" text-anchor="end">(transversalis fascia)</text>
<line class="hn-ln" x1="560" y1="118" x2="440" y2="96"/>
<text class="hn-b" x="580" y="114" fill="var(--c2)">Inferior</text>
<text class="hn-b" x="580" y="128" fill="var(--c2)">epigastric a.</text>
<line class="hn-ln" x1="580" y1="176" x2="404" y2="186"/>
<text class="hn-b" x="584" y="172" fill="var(--c3)">DIRECT:</text>
<text class="hn-s" x="584" y="186">bulges through</text>
<text class="hn-s" x="584" y="200">Hesselbach</text>
<text class="hn-s" x="584" y="214">triangle</text>
<line class="hn-ln" x1="360" y1="290" x2="436" y2="234"/>
<text class="hn-b" x="350" y="296" text-anchor="end" fill="var(--c1)">Superficial ring (EO aponeurosis)</text>
</svg>`

const coverSvg = `
<svg viewBox="0 0 680 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Layers of the abdominal wall and the coverings of the spermatic cord and testis they become">
<style>
.cv-t{fill:var(--ink);font-size:13px;font-weight:700}
.cv-s{fill:var(--muted);font-size:11px}
.cv-b{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<text class="cv-t" x="170" y="20" text-anchor="middle">Abdominal wall layer</text>
<text class="cv-t" x="510" y="20" text-anchor="middle">Becomes (cord / scrotum)</text>
<g>
<rect x="20" y="34" width="300" height="32" rx="8" fill="var(--fill5)"/>
<text class="cv-b" x="170" y="55" text-anchor="middle">Camper + Scarpa (superficial fascia)</text>
<rect x="360" y="34" width="300" height="32" rx="8" fill="var(--fill5)"/>
<text class="cv-b" x="510" y="55" text-anchor="middle">Dartos fascia (+ smooth muscle)</text>
<rect x="20" y="78" width="300" height="32" rx="8" fill="var(--fill2)"/>
<text class="cv-b" x="170" y="99" text-anchor="middle" fill="var(--c1)">External oblique aponeurosis</text>
<rect x="360" y="78" width="300" height="32" rx="8" fill="var(--fill2)"/>
<text class="cv-b" x="510" y="99" text-anchor="middle" fill="var(--c1)">External spermatic fascia</text>
<rect x="20" y="122" width="300" height="32" rx="8" fill="var(--fill3)"/>
<text class="cv-b" x="170" y="143" text-anchor="middle" fill="var(--c3)">Internal oblique</text>
<rect x="360" y="122" width="300" height="32" rx="8" fill="var(--fill3)"/>
<text class="cv-b" x="510" y="143" text-anchor="middle" fill="var(--c3)">Cremaster muscle + fascia</text>
<rect x="20" y="166" width="300" height="32" rx="8" fill="var(--fill1)"/>
<text class="cv-b" x="170" y="187" text-anchor="middle">Transversus abdominis</text>
<rect x="360" y="166" width="300" height="32" rx="8" fill="var(--fill1)"/>
<text class="cv-b" x="510" y="187" text-anchor="middle">No layer (arches over the canal)</text>
<rect x="20" y="210" width="300" height="32" rx="8" fill="var(--fill4)"/>
<text class="cv-b" x="170" y="231" text-anchor="middle" fill="var(--c6)">Transversalis fascia</text>
<rect x="360" y="210" width="300" height="32" rx="8" fill="var(--fill4)"/>
<text class="cv-b" x="510" y="231" text-anchor="middle" fill="var(--c6)">Internal spermatic fascia</text>
<rect x="20" y="254" width="300" height="32" rx="8" fill="var(--fill5)"/>
<text class="cv-b" x="170" y="275" text-anchor="middle">Parietal peritoneum</text>
<rect x="360" y="254" width="300" height="32" rx="8" fill="var(--fill5)"/>
<text class="cv-b" x="510" y="275" text-anchor="middle">Processus vaginalis → tunica vaginalis</text>
</g>
<g stroke="var(--muted)" stroke-width="1.5">
<line x1="322" y1="50" x2="356" y2="50"/><line x1="322" y1="94" x2="356" y2="94"/><line x1="322" y1="138" x2="356" y2="138"/>
<line x1="322" y1="182" x2="356" y2="182"/><line x1="322" y1="226" x2="356" y2="226"/><line x1="322" y1="270" x2="356" y2="270"/>
</g>
</svg>`

export default {
  summary: [
    '**Inguinal canal:** an oblique passage **~4 cm** long, **1.5 cm above the medial half of the inguinal ligament**, from the **deep ring** (oval opening in the **transversalis fascia**, ~1.3 cm above the midpoint of the inguinal ligament, **lateral to the inferior epigastric artery**) to the **superficial ring** (triangular gap in the **external oblique aponeurosis**, by the pubic tubercle). In the **newborn** the deep ring lies almost directly behind the superficial ring (short, straight canal).',
    '**Walls:** **anterior** = EO aponeurosis (whole length) + **IO fibers in the lateral third**; **posterior** = **transversalis fascia** (whole length) + **conjoint tendon (medial half)** + reflected inguinal ligament (medial quarter); **roof** = arched fibers of **IO and TA**; **floor** = grooved **inguinal ligament** (+ **lacunar ligament** medially). **Contents:** spermatic cord (men) or **round ligament of the uterus** (women), **ilioinguinal nerve**, **genital branch of the genitofemoral nerve**.',
    '**Spermatic cord:** ductus deferens, **testicular artery**, **pampiniform plexus**, lymphatics, artery/vein of the ductus, cremasteric vessels, genital branch of genitofemoral n., autonomic/visceral afferent fibers, **processus vaginalis remnant**. **Coverings** (deep → superficial): **internal spermatic fascia** (transversalis fascia), **cremasteric fascia/muscle** (internal oblique), **external spermatic fascia** (EO aponeurosis). **Cremasteric reflex (L1):** afferent **ilioinguinal**, efferent **genital branch of genitofemoral**.',
    '**Defenses of the canal:** obliquity; guarding (IO strengthens the front opposite the deep ring, conjoint tendon the back opposite the superficial ring); slit valve (crura of the superficial ring); flap valve (posterior wall pressed on the anterior); **shutter** (arched IO/TA lower the roof onto the floor); ball valve (cremaster pulls the testis up to the superficial ring).',
    '**Indirect vs direct hernia:** **indirect** = through the **deep ring, lateral to the inferior epigastric vessels**, along the canal in the cord coverings into the **scrotum**; **patent processus vaginalis**; young; most common; **narrow neck → strangulates**. **Direct** = through the **posterior wall in Hesselbach triangle** (inferior epigastrics laterally, **rectus** medially, **inguinal ligament** inferiorly), **medial** to the vessels; elderly, weak wall; broad neck; rarely enters the scrotum; reduces on lying down.',
  ],

  sections: [
    {
      id: 'canal',
      title: 'The inguinal canal',
      nodes: [
        {
          type: 'list',
          items: [
            'The **groin (inguinal region)** is where the anterior abdominal wall meets the thigh.',
            'Layers of the wall here: skin, subcutaneous fat, **Scarpa fascia**, **external oblique**, **internal oblique**, **transversus abdominis**, **transversalis fascia**, **preperitoneal fat**, **peritoneum**.',
            'The canal runs **downward and medially** from the deep to the superficial ring; ~**4 cm** long, **1.5 cm above the medial half** of the inguinal ligament.',
            'In the **newborn**, the deep ring lies **almost directly behind** the superficial ring.',
          ],
        },
        {
          type: 'table',
          title: 'The rings',
          head: ['', 'Deep (internal) ring', 'Superficial (external) ring'],
          rows: [
            ['**Opening in**', '**Transversalis fascia** (oval)', '**External oblique aponeurosis** (triangular)'],
            ['**Location**', '~**1.3 cm above the inguinal ligament**, **midway between ASIS and pubic symphysis**, **lateral to the inferior epigastric artery**', 'By the **pubic tubercle** (see warning)'],
            ['**Fascia from its margins**', '**Internal spermatic fascia**', '**External spermatic fascia** (from the crura)'],
            ['**Other**', 'Felt as a skin depression above the inguinal ligament 2–4 cm superolateral to the pubic tubercle', '**Lateral crus** stronger; **medial crus** thin, interlacing with the opposite side; **intercrural fibers** arch over the apex'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Superficial ring position: two slides disagree',
          items: [
            'One slide says the superficial ring lies "immediately above and **medial** to the pubic tubercle"; the palpation slide (and standard texts) put it **superolateral** to the pubic tubercle.',
            'Use **superolateral** (just above and lateral to the pubic tubercle). That is also the landmark that separates inguinal hernias (**above** the tubercle/ligament) from femoral hernias (**below and lateral**).',
          ],
        },
        {
          type: 'table',
          title: 'Boundaries',
          head: ['Wall', 'Formed by'],
          rows: [
            ['**Anterior**', 'Whole length: skin, superficial fascia, **external oblique aponeurosis**. **Lateral one-third**: fleshy fibers of the **internal oblique**'],
            ['**Posterior**', 'Whole length: **transversalis fascia**. **Medial half**: **conjoint tendon**. **Medial one-fourth**: **reflected part of the inguinal ligament**'],
            ['**Roof**', '**Arched fibers of the internal oblique and transversus abdominis**'],
            ['**Floor**', 'Grooved upper surface of the **inguinal ligament**; medially the upper surface of the **lacunar ligament**'],
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'MALT, starting from the top and going clockwise',
          beyondLecture: true,
          items: [
            '**M**uscles (IO + TA arches) = roof; **A**poneuroses (EO + IO) = anterior wall; **L**igaments (inguinal + lacunar) = floor; **T**endon + **T**ransversalis fascia (conjoint tendon) = posterior wall.',
            '"**2 M\'s, 2 A\'s, 2 L\'s, 2 T\'s**."',
          ],
        },
        {
          type: 'table',
          title: 'Contents',
          head: ['Men', 'Women'],
          rows: [
            ['**Spermatic cord**', '**Round ligament of the uterus** (uterus → **labia majora**)'],
            ['**Ilioinguinal nerve**', '**Ilioinguinal nerve**'],
            ['**Genital branch of the genitofemoral nerve**', '**Genital branch of the genitofemoral nerve**'],
          ],
        },
        { type: 'slide', n: 5, caption: 'Position of the inguinal canal.', identify: ['Canal above the medial half of the inguinal ligament'] },
        { type: 'slide', n: 6, caption: 'Structures passing through the canal.', identify: ['Spermatic cord', 'Ilioinguinal nerve', 'Round ligament in women'] },
        { type: 'slide', n: 7, caption: 'Deep and superficial rings.', identify: ['Deep inguinal ring', 'Superficial inguinal ring'] },
        { type: 'slide', n: 8, caption: 'Deep inguinal ring.', identify: ['Opening in transversalis fascia', 'Inferior epigastric artery medial to it'] },
        { type: 'slide', n: 9, caption: 'Superficial inguinal ring.', identify: ['Lateral and medial crura', 'Intercrural fibers'] },
        { type: 'slide', n: 10, caption: 'Anterior wall of the canal.', identify: ['External oblique aponeurosis', 'Internal oblique laterally'] },
        { type: 'slide', n: 11, caption: 'Posterior wall of the canal.', identify: ['Transversalis fascia', 'Conjoint tendon medially'] },
        { type: 'slide', n: 12, caption: 'Roof and floor.', identify: ['Arching internal oblique and transversus', 'Inguinal ligament and lacunar ligament'] },
        { type: 'slide', n: 13, caption: 'Summary of the walls and openings.', identify: ['All four walls', 'Both rings'] },
      ],
    },

    {
      id: 'cord',
      title: 'Development, spermatic cord and female canal',
      nodes: [
        {
          type: 'list',
          title: 'Development',
          items: [
            'Before the gonads descend from the posterior abdominal wall, a peritoneal pouch, the **processus vaginalis**, forms.',
            'It pushes through the layers of the anterior abdominal wall and picks up a **covering from each**, becoming a tube with multiple coverings: the basic structure of the inguinal canal.',
            'The process finishes when the **processus vaginalis obliterates** (from **week 7 post-fertilization to birth**).',
          ],
        },
        { type: 'svg', title: 'From wall layers to cord coverings', svg: coverSvg },
        {
          type: 'table',
          title: 'Spermatic cord',
          head: ['Contents', 'Coverings (deep → superficial)'],
          rows: [
            ['**Ductus deferens**; **artery and vein of the ductus**', '**Internal spermatic fascia**: from **transversalis fascia**; attached to the margins of the **deep ring**'],
            ['**Testicular artery**; **pampiniform plexus** (testicular veins); lymphatics', '**Cremasteric fascia** with **cremaster muscle**: from the **internal oblique**'],
            ['**Cremasteric artery and vein**; **genital branch of genitofemoral n.**', '**External spermatic fascia**: from the **EO aponeurosis**; attached to the margins of the **superficial ring**'],
            ['**Sympathetic and visceral afferent fibers**; **ilioinguinal n.** (per lecture); **remnant of processus vaginalis**', '—'],
          ],
          caption: 'Beyond lecture: strictly, the ilioinguinal nerve runs in the canal **on the cord, outside the spermatic fasciae**.',
        },
        {
          type: 'table',
          title: 'Cremaster and the cremasteric reflex',
          head: ['Feature', 'Detail'],
          rows: [
            ['**Action**', '**Elevates the testis**'],
            ['**Innervation**', '**Genital branch of the genitofemoral nerve**'],
            ['**Stimulus**', 'Stroking the skin of the **upper anterior/medial thigh**'],
            ['**Afferent limb**', '**Ilioinguinal nerve** → cord at **L1**'],
            ['**Efferent limb**', '**Genital branch of the genitofemoral nerve** (L1–L2) → cremaster contracts, testis rises'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Cremasteric reflex in the clinic',
          beyondLecture: true,
          items: [
            'An **absent cremasteric reflex** with an acutely painful, high-riding testis = **testicular torsion** (surgical emergency).',
            'The reflex is usually **preserved in epididymitis**, where elevating the testis may relieve pain (**Prehn sign**).',
          ],
        },
        {
          type: 'list',
          title: 'Female inguinal canal',
          items: [
            'Contents: genital branch of the genitofemoral nerve, ilioinguinal nerve (part of the canal), **round ligament of the uterus** (remnant of the **gubernaculum**).',
            'The round ligament enters the **deep ring** and leaves the **superficial ring** as a few strands attaching to the connective tissue of the **labia majora**.',
            'It acquires the **same coverings** as the cord in men.',
          ],
        },
        {
          type: 'table',
          title: 'Defense mechanisms of the canal',
          head: ['Mechanism', 'How it works'],
          rows: [
            ['**1. Obliquity**', 'Deep and superficial rings lie in **different planes**, not in line'],
            ['**2. Guarding**', 'Opposite the **deep ring**, the **anterior** wall is reinforced by fleshy **IO**; opposite the **superficial ring**, the **posterior** wall by the **conjoint tendon** and reflected inguinal ligament'],
            ['**3. Slit valve**', 'The two **crura of the superficial ring** come together'],
            ['**4. Flap valve**', 'Raised pressure pushes the **posterior wall forward** against the anterior wall, closing the canal'],
            ['**5. Shutter**', 'Arched **IO and TA** act as half-sphincters, pulling the **roof down onto the floor**'],
            ['**6. Ball valve**', '**Cremaster** contracts and pulls the **testis up toward the superficial ring**'],
          ],
        },
        { type: 'slide', n: 15, caption: 'Development: processus vaginalis and testicular descent.', identify: ['Processus vaginalis', 'Gubernaculum', 'Acquired coverings'] },
        { type: 'slide', n: 16, caption: 'Spermatic cord contents.', identify: ['Ductus deferens', 'Testicular artery', 'Pampiniform plexus'] },
        { type: 'slide', n: 17, caption: 'Fasciae of the spermatic cord.', identify: ['Internal spermatic fascia', 'Cremasteric fascia', 'External spermatic fascia'] },
        { type: 'slide', n: 18, caption: 'Cremaster muscle and reflex.', identify: ['Cremaster', 'Ilioinguinal afferent', 'Genitofemoral efferent'] },
        { type: 'slide', n: 19, caption: 'Female inguinal canal.', identify: ['Round ligament of the uterus', 'Labia majora attachment'] },
        { type: 'slide', n: 21, caption: 'Defense mechanisms of the canal.', identify: ['Obliquity', 'Guarding', 'Slit valve'] },
      ],
    },

    {
      id: 'hernia',
      title: 'Inguinal hernias',
      nodes: [
        {
          type: 'list',
          items: [
            '**Hernia**: abnormal protrusion of a viscus (or part of one) through a weak point in the wall of its containing cavity.',
            'Causes: **raised intra-abdominal pressure** (persistent cough, smoking, straining) and/or **weakness of the wall** (congenital, or acquired, e.g., after surgery).',
            'Parts (per figure): **defect (orifice)**, **neck**, **sac**, **contents**.',
          ],
        },
        { type: 'svg', title: 'Indirect vs direct inguinal hernia', svg: herniaSvg },
        {
          type: 'table',
          title: 'Hesselbach (inguinal) triangle',
          head: ['Border', 'Structure'],
          rows: [
            ['**Lateral**', '**Inferior epigastric artery**'],
            ['**Medial**', '**Lateral border of rectus abdominis**'],
            ['**Inferior**', '**Inguinal ligament**'],
          ],
          caption: 'It lies in the **posterior wall** of the canal (the medial inguinal fossa from inside).',
        },
        {
          type: 'table',
          title: 'Indirect vs direct',
          head: ['', 'Indirect', 'Direct'],
          rows: [
            ['**Route**', 'Through the **deep ring**, **lateral** to the inferior epigastric vessels, along the **whole canal**', 'Through the **posterior wall (transversalis fascia) in Hesselbach triangle**, **medial** to the vessels'],
            ['**Cause**', '**Patent or reopened processus vaginalis**', '**Weak abdominal wall/muscle**'],
            ['**Age**', 'Any age; common in the **young**', '**Elderly**'],
            ['**Frequency**', '**Most common** type; much more in **men**', 'Less common'],
            ['**Side**', 'Unilateral in 2/3 (**right more common**)', '**Bilateral** in more than half'],
            ['**Coverings**', 'Inside the cord: **all three spermatic fasciae**', 'Doesn\'t traverse the whole canal; may exit the superficial ring'],
            ['**Scrotum**', '**Enters** (complete)', 'Usually **does not** (incomplete)'],
            ['**Reduction**', 'Reduced **manually**', 'Reduces **spontaneously on lying down**'],
            ['**Neck**', '**Narrow → more liable to strangulate**', 'Broad'],
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'MDs don\'t LIe',
          beyondLecture: true,
          items: [
            '**M**edial to the inferior epigastrics = **D**irect; **L**ateral = **I**ndirect.',
            'Both inguinal hernias emerge **above** the inguinal ligament; a **femoral** hernia comes out **below** it, **lateral to the pubic tubercle**, through the femoral canal (medial to the femoral vein); more common in **women**, high strangulation risk.',
          ],
        },
        {
          type: 'list',
          title: 'Examining for an inguinal hernia',
          items: [
            'Invaginate the skin of the **upper scrotum** with the index finger and follow the cord **superolaterally** to the **superficial ring**; a dilated ring may admit the fingertip painlessly.',
            'The **deep ring** is a skin depression above the inguinal ligament, **2–4 cm superolateral** to the pubic tubercle.',
            '**Indirect**: impulse on cough felt at the **superficial ring** (fingertip) and a mass at the deep ring.',
            '**Direct**: place the fingers over the **inguinal triangle** (lateral to the superficial ring) and have the patient cough or strain: a **forceful impulse** against the finger pads.',
          ],
        },
        {
          type: 'table',
          title: 'Treatment terms',
          head: ['Operation', 'Meaning'],
          rows: [
            ['**Herniotomy**', 'Excision of the hernial sac (beyond lecture: alone, used in children)'],
            ['**Herniorrhaphy**', 'Herniotomy + repair/suturing of the posterior wall'],
            ['**Hernioplasty**', 'Reinforcing the wall, usually with **mesh**; **open or laparoscopic**'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Nerves at risk in hernia repair',
          beyondLecture: true,
          items: [
            'The **ilioinguinal nerve** (in the canal) and the **iliohypogastric** and **genital branch of genitofemoral** nerves can be cut or trapped by mesh or sutures.',
            'Result: **numbness or chronic pain of the anterior scrotum/labium and upper medial thigh**, sometimes a weak cremasteric reflex (lost afferent limb).',
          ],
        },
        { type: 'slide', n: 20, caption: 'Hesselbach triangle.', identify: ['Inferior epigastric artery', 'Lateral border of rectus', 'Inguinal ligament'] },
        { type: 'slide', n: 26, caption: 'Indirect and direct inguinal hernias.', identify: ['Indirect sac in the cord', 'Direct bulge through the posterior wall'] },
        { type: 'slide', n: 28, caption: 'Indirect inguinal hernia.', identify: ['Sac through the deep ring lateral to the inferior epigastrics', 'Extension into the scrotum'] },
        { type: 'slide', n: 29, caption: 'Direct inguinal hernia.', identify: ['Sac medial to the inferior epigastrics', 'Hesselbach triangle'] },
        { type: 'slide', n: 31, caption: 'Differences between direct and indirect hernias.', identify: ['Age, route, neck, reduction'] },
        { type: 'slide', n: 33, caption: 'Palpating the superficial inguinal ring.', identify: ['Finger invaginating the scrotal skin', 'Superficial ring superolateral to the pubic tubercle'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'The deep inguinal ring is an opening in the:',
      choices: [
        { text: 'External oblique aponeurosis', why: 'Superficial ring.' },
        { text: 'Transversalis fascia', why: 'Correct.' },
        { text: 'Internal oblique', why: 'No ring.' },
        { text: 'Conjoint tendon', why: 'No.' },
        { text: 'Parietal peritoneum', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Deep ring: **transversalis fascia**, lateral to the inferior epigastric artery.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The internal spermatic fascia is derived from the:',
      choices: [
        { text: 'External oblique aponeurosis', why: 'External spermatic.' },
        { text: 'Internal oblique', why: 'Cremasteric.' },
        { text: 'Transversalis fascia', why: 'Correct.' },
        { text: 'Transversus abdominis', why: 'No covering.' },
        { text: 'Scarpa fascia', why: 'Dartos.' },
      ],
      answer: 2,
      explanation: 'Deep → superficial: **internal spermatic (transversalis)**, cremasteric (IO), external spermatic (EO).',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The cremasteric fascia and muscle are derived from the:',
      choices: [
        { text: 'External oblique', why: 'External spermatic.' },
        { text: 'Internal oblique', why: 'Correct.' },
        { text: 'Transversus abdominis', why: 'No.' },
        { text: 'Rectus abdominis', why: 'No.' },
        { text: 'Peritoneum', why: 'Tunica vaginalis.' },
      ],
      answer: 1,
      explanation: '**Internal oblique** → cremaster.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The anterior wall of the inguinal canal is reinforced in its lateral third by the:',
      choices: [
        { text: 'Conjoint tendon', why: 'Posterior, medial.' },
        { text: 'Fleshy fibers of the internal oblique', why: 'Correct.' },
        { text: 'Lacunar ligament', why: 'Floor.' },
        { text: 'Transversalis fascia', why: 'Posterior.' },
        { text: 'Reflected inguinal ligament', why: 'Posterior.' },
      ],
      answer: 1,
      explanation: 'IO guards the front **opposite the deep ring**.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The medial half of the posterior wall of the inguinal canal is strengthened by the:',
      choices: [
        { text: 'Internal oblique fleshy fibers', why: 'Anterior, lateral.' },
        { text: 'Conjoint tendon', why: 'Correct.' },
        { text: 'Inguinal ligament', why: 'Floor.' },
        { text: 'External oblique aponeurosis', why: 'Anterior.' },
        { text: 'Cremaster', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Posterior wall: transversalis fascia throughout; **conjoint tendon medially** (opposite the superficial ring).',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The floor of the inguinal canal is formed by the:',
      choices: [
        { text: 'Arched fibers of IO and TA', why: 'Roof.' },
        { text: 'Inguinal ligament, with the lacunar ligament medially', why: 'Correct.' },
        { text: 'Transversalis fascia', why: 'Posterior wall.' },
        { text: 'Pectineal ligament only', why: 'No.' },
        { text: 'Rectus abdominis', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Floor: grooved **inguinal ligament** + **lacunar ligament** medially.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'In women, the inguinal canal transmits the:',
      choices: [
        { text: 'Ovarian artery', why: 'Suspensory ligament of the ovary.' },
        { text: 'Round ligament of the uterus, ilioinguinal nerve and genital branch of genitofemoral nerve', why: 'Correct.' },
        { text: 'Ovarian ligament', why: 'Ovary to uterus.' },
        { text: 'Uterine artery', why: 'Pelvis.' },
        { text: 'Obturator nerve', why: 'Obturator canal.' },
      ],
      answer: 1,
      explanation: 'Round ligament (gubernaculum remnant) → labia majora.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'The efferent limb of the cremasteric reflex is the:',
      choices: [
        { text: 'Ilioinguinal nerve', why: 'Afferent.' },
        { text: 'Genital branch of the genitofemoral nerve', why: 'Correct.' },
        { text: 'Iliohypogastric nerve', why: 'No.' },
        { text: 'Pudendal nerve', why: 'No.' },
        { text: 'Obturator nerve', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Afferent **ilioinguinal**; efferent **genital branch of genitofemoral**; L1.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The lateral boundary of Hesselbach triangle is the:',
      choices: [
        { text: 'Lateral border of rectus abdominis', why: 'Medial.' },
        { text: 'Inferior epigastric artery', why: 'Correct.' },
        { text: 'Inguinal ligament', why: 'Inferior.' },
        { text: 'Deep inguinal ring', why: 'Lateral to the triangle.' },
        { text: 'Medial umbilical fold', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lateral: **inferior epigastric a.**; medial: rectus; inferior: inguinal ligament.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which structure is NOT found in the spermatic cord?',
      choices: [
        { text: 'Ductus deferens', why: 'Content.' },
        { text: 'Pampiniform plexus', why: 'Content.' },
        { text: 'Testicular artery', why: 'Content.' },
        { text: 'Iliohypogastric nerve', why: 'Correct: emerges above the superficial ring, outside the cord.' },
        { text: 'Genital branch of the genitofemoral nerve', why: 'Content.' },
      ],
      answer: 3,
      explanation: 'The **iliohypogastric** pierces the EO above the superficial ring and supplies suprapubic skin.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'An indirect inguinal hernia enters the canal:',
      choices: [
        { text: 'Medial to the inferior epigastric vessels through Hesselbach triangle', why: 'Direct.' },
        { text: 'Through the deep ring, lateral to the inferior epigastric vessels', why: 'Correct.' },
        { text: 'Below the inguinal ligament', why: 'Femoral.' },
        { text: 'Through the linea alba', why: 'Epigastric hernia.' },
        { text: 'Through the umbilicus', why: 'Umbilical.' },
      ],
      answer: 1,
      explanation: '**Lateral = Indirect**: deep ring.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which canal defense works by arched internal oblique and transversus fibers lowering the roof onto the floor during straining?',
      choices: [
        { text: 'Flap valve', why: 'Posterior wall against anterior wall.' },
        { text: 'Shutter mechanism', why: 'Correct.' },
        { text: 'Ball valve', why: 'Cremaster/testis.' },
        { text: 'Slit valve', why: 'Crura.' },
        { text: 'Obliquity', why: 'Ring positions.' },
      ],
      answer: 1,
      explanation: '**Shutter**: arched IO/TA act as demi-sphincters.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 6-week-old boy has an intermittent right scrotal swelling that increases when he cries. The swelling extends from the groin into the scrotum and transmits an impulse. What is the underlying anatomic defect?',
      choices: [
        { text: 'Weak transversalis fascia in Hesselbach triangle', why: 'Direct; elderly.' },
        { text: 'Patent processus vaginalis (congenital indirect inguinal hernia)', why: 'Correct.' },
        { text: 'Femoral canal defect', why: 'Below the ligament.' },
        { text: 'Varicocele', why: 'Veins; no cough impulse.' },
        { text: 'Undescended testis', why: 'Empty scrotum.' },
      ],
      answer: 1,
      explanation: 'Infant indirect hernia: a **patent processus vaginalis** lets bowel through the deep ring into the scrotum.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 74-year-old man with COPD has a broad bulge in the right groin above the inguinal ligament that disappears when he lies down and doesn\'t enter the scrotum. At surgery, the sac lies medial to the inferior epigastric vessels. Which hernia is this?',
      choices: [
        { text: 'Indirect inguinal', why: 'Lateral to the vessels.' },
        { text: 'Direct inguinal', why: 'Correct.' },
        { text: 'Femoral', why: 'Below the ligament.' },
        { text: 'Spigelian', why: 'Linea semilunaris.' },
        { text: 'Obturator', why: 'Obturator canal.' },
      ],
      answer: 1,
      explanation: '**Direct**: Hesselbach triangle, elderly, broad neck, reduces lying down; raised pressure (cough).',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'During a hernia exam, the physician invaginates the scrotal skin, follows the cord to the superficial ring, and feels an impulse strike the fingertip when the patient coughs. What does this suggest?',
      choices: [
        { text: 'Direct hernia', why: 'Felt on the finger pads over the triangle.' },
        { text: 'Indirect hernia descending along the canal', why: 'Correct.' },
        { text: 'Femoral hernia', why: 'Below the ligament.' },
        { text: 'Hydrocele', why: 'No cough impulse.' },
        { text: 'Normal finding', why: 'Not a forceful impulse.' },
      ],
      answer: 1,
      explanation: 'Lecture: impulse at the **fingertip in the superficial ring** + a mass at the deep ring → **indirect**.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'During repair of an indirect inguinal hernia in a 25-year-old man, the surgeon opens the coverings of the sac from superficial to deep. In what order are they met?',
      choices: [
        { text: 'Internal spermatic, cremasteric, external spermatic', why: 'Deep to superficial.' },
        { text: 'External spermatic, cremasteric, internal spermatic', why: 'Correct.' },
        { text: 'Cremasteric, external spermatic, internal spermatic', why: 'No.' },
        { text: 'Transversalis fascia only', why: 'Direct.' },
        { text: 'Dartos only', why: 'No.' },
      ],
      answer: 1,
      explanation: 'An indirect sac lies within the cord: **EO → IO → transversalis** derivatives.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 30-year-old man has a known groin hernia that has become tense, tender and irreducible over 6 hours, with vomiting. Which type is more likely to strangulate, and why?',
      choices: [
        { text: 'Direct; broad neck', why: 'Broad neck rarely strangulates.' },
        { text: 'Indirect; narrow neck at the deep ring', why: 'Correct.' },
        { text: 'Direct; passes through the deep ring', why: 'No.' },
        { text: 'Indirect; always bilateral', why: 'No.' },
        { text: 'Both equally', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Indirect hernias have a **narrow neck** → more liable to **strangulate** (beyond lecture: femoral hernias are highest risk overall).',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'During a sports physical, stroking the skin of the upper medial thigh of a 14-year-old boy makes the testis on that side rise. Which nerves carry this reflex, and at which spinal level?',
      choices: [
        { text: 'Pudendal and pelvic splanchnics; S2–S4', why: 'Bulbocavernosus reflex.' },
        { text: 'Ilioinguinal (afferent) and genital branch of genitofemoral (efferent); L1', why: 'Correct.' },
        { text: 'Obturator (afferent) and femoral (efferent); L2–L4', why: 'No.' },
        { text: 'Iliohypogastric only; T12', why: 'No.' },
        { text: 'Sciatic; L5–S1', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Cremasteric reflex: **ilioinguinal → L1 → genital branch of genitofemoral → cremaster**.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'Three months after an open inguinal hernia repair with mesh, a 45-year-old man has burning pain and numbness over the anterior scrotum and the upper medial thigh. Which nerve was most likely injured?',
      choices: [
        { text: 'Femoral nerve', why: 'Anterior thigh and quadriceps.' },
        { text: 'Ilioinguinal nerve', why: 'Correct.' },
        { text: 'Obturator nerve', why: 'Medial thigh, adductors.' },
        { text: 'Lateral femoral cutaneous nerve', why: 'Lateral thigh.' },
        { text: 'Pudendal nerve', why: 'Perineum.' },
      ],
      answer: 1,
      explanation: 'The **ilioinguinal** runs in the canal; it supplies the **anterior scrotum** and a small area of the **medial thigh**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 28-year-old woman has a reducible swelling in the upper labium majus that enlarges with coughing. Which structure normally runs along the same path from the deep ring to the labium?',
      choices: [
        { text: 'Ovarian ligament', why: 'Ovary to uterus.' },
        { text: 'Round ligament of the uterus', why: 'Correct.' },
        { text: 'Broad ligament', why: 'Peritoneal fold.' },
        { text: 'Suspensory ligament of the ovary', why: 'Carries ovarian vessels.' },
        { text: 'Uterosacral ligament', why: 'Posterior.' },
      ],
      answer: 1,
      explanation: 'Female indirect hernia follows the **round ligament** through the canal to the **labium majus**.',
      omm: false,
    },
    {
      id: 'c9',
      stem:
        'A 66-year-old woman has a tender, irreducible lump in the groin that lies below the inguinal ligament and lateral to the pubic tubercle. Which hernia is this?',
      choices: [
        { text: 'Indirect inguinal', why: 'Above the ligament.' },
        { text: 'Direct inguinal', why: 'Above the ligament.' },
        { text: 'Femoral', why: 'Correct.' },
        { text: 'Umbilical', why: 'Midline.' },
        { text: 'Incisional', why: 'No scar.' },
      ],
      answer: 2,
      explanation: 'Below the ligament, lateral to the pubic tubercle, in a woman → **femoral hernia** (high strangulation risk).',
      omm: false,
      beyondLecture: true,
    },
  ],
}
