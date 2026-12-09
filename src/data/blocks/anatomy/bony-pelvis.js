// Source: ANATOMY/ANATOMY OF BONY PELVIS, JOINTS, AND SUPPORTING LIGAMENTS (WITH VOICEOVER).pptx — Dr. A. Imam, MD, PhD (78 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const sexSvg = `
<svg viewBox="0 0 680 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Female vs male pelvic inlet shape and subpubic angle">
<style>
.sx-t{fill:var(--ink);font-size:13px;font-weight:700}
.sx-s{fill:var(--muted);font-size:11px}
.sx-b{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<text class="sx-t" x="170" y="20" text-anchor="middle" fill="var(--c3)">FEMALE</text>
<text class="sx-t" x="510" y="20" text-anchor="middle" fill="var(--c1)">MALE</text>
<text class="sx-s" x="340" y="44" text-anchor="middle">pelvic inlet, from above</text>
<ellipse cx="170" cy="110" rx="104" ry="64" fill="var(--fill3)" stroke="var(--c3)" stroke-width="2.5"/>
<text class="sx-s" x="170" y="76" text-anchor="middle">sacral promontory ↑</text>
<text class="sx-b" x="170" y="114" text-anchor="middle">round / oval, LARGER</text>
<path d="M510,180 C455,156 418,120 424,88 C430,58 476,52 510,80 C544,52 590,58 596,88 C602,120 565,156 510,180 Z" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2.5"/>
<text class="sx-s" x="510" y="50" text-anchor="middle">promontory ↓</text>
<text class="sx-b" x="510" y="122" text-anchor="middle">HEART-shaped,</text>
<text class="sx-b" x="510" y="136" text-anchor="middle">smaller</text>
<text class="sx-s" x="340" y="204" text-anchor="middle">subpubic angle (pubic arch), from the front</text>
<path d="M90,296 L170,226 L250,296" fill="none" stroke="var(--c3)" stroke-width="5" stroke-linejoin="round"/>
<path d="M150,244 A26,26 0 0 0 190,244" fill="none" stroke="var(--c3)" stroke-width="2"/>
<text class="sx-b" x="170" y="292" text-anchor="middle">WIDE (≈ 90°+)</text>
<path d="M470,296 L510,226 L550,296" fill="none" stroke="var(--c1)" stroke-width="5" stroke-linejoin="round"/>
<path d="M499,246 A22,22 0 0 0 521,246" fill="none" stroke="var(--c1)" stroke-width="2"/>
<text class="sx-b" x="610" y="270">NARROW</text>
<text class="sx-s" x="610" y="284">(≈ 60–70°)</text>
<text class="sx-s" x="170" y="314" text-anchor="middle">"L" for the thumb-index angle</text>
<text class="sx-s" x="510" y="314" text-anchor="middle">"V" for the index-middle angle</text>
</svg>`

const levSvg = `
<svg viewBox="0 0 680 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pelvic diaphragm from above: parts of levator ani and coccygeus">
<style>
.lv-t{fill:var(--ink);font-size:13px;font-weight:700}
.lv-s{fill:var(--muted);font-size:11px}
.lv-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.lv-m{fill:none;stroke-linecap:round;opacity:0.85}
</style>
<text class="lv-t" x="290" y="18" text-anchor="middle">Pelvic diaphragm from above (anterior at top)</text>
<rect x="315" y="32" width="50" height="18" rx="6" fill="var(--fill1)" stroke="var(--ink)"/>
<text class="lv-s" x="340" y="45" text-anchor="middle">pubis</text>
<path d="M300,46 C200,80 160,160 176,232" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="5 3"/>
<path d="M380,46 C480,80 520,160 504,232" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="5 3"/>
<text class="lv-s" x="140" y="120" text-anchor="end">arcus</text>
<text class="lv-s" x="140" y="134" text-anchor="end">tendineus</text>
<circle cx="176" cy="236" r="6" fill="var(--ink)"/>
<circle cx="504" cy="236" r="6" fill="var(--ink)"/>
<text class="lv-s" x="160" y="256" text-anchor="end">ischial spine</text>
<rect x="320" y="282" width="40" height="22" rx="8" fill="var(--fill1)" stroke="var(--ink)"/>
<text class="lv-s" x="340" y="316" text-anchor="middle">coccyx / anococcygeal body</text>
<path class="lv-m" d="M188,150 C200,220 270,272 330,286" stroke="var(--c3)" stroke-width="22"/>
<path class="lv-m" d="M492,150 C480,220 410,272 350,286" stroke="var(--c3)" stroke-width="22"/>
<path class="lv-m" d="M182,234 C230,270 290,292 324,294" stroke="var(--c6)" stroke-width="14"/>
<path class="lv-m" d="M498,234 C450,270 390,292 356,294" stroke="var(--c6)" stroke-width="14"/>
<path class="lv-m" d="M296,56 C236,120 246,230 326,280" stroke="var(--c1)" stroke-width="16"/>
<path class="lv-m" d="M384,56 C444,120 434,230 354,280" stroke="var(--c1)" stroke-width="16"/>
<path class="lv-m" d="M318,56 C282,140 290,206 340,208 C390,206 398,140 362,56" stroke="var(--c2)" stroke-width="12"/>
<ellipse cx="340" cy="96" rx="14" ry="10" fill="var(--paper)" stroke="var(--ink)"/>
<ellipse cx="340" cy="130" rx="18" ry="12" fill="var(--paper)" stroke="var(--ink)"/>
<circle cx="340" cy="178" r="15" fill="var(--paper)" stroke="var(--ink)"/>
<text class="lv-s" x="340" y="100" text-anchor="middle">u</text>
<text class="lv-s" x="340" y="134" text-anchor="middle">v</text>
<text class="lv-s" x="340" y="182" text-anchor="middle">rectum</text>
<g>
<rect x="530" y="52" width="14" height="14" rx="3" fill="var(--c2)"/>
<text class="lv-b" x="550" y="63">Puborectalis</text>
<text class="lv-s" x="550" y="77">sling: continence</text>
<rect x="530" y="96" width="14" height="14" rx="3" fill="var(--c1)"/>
<text class="lv-b" x="550" y="107">Pubococcygeus</text>
<text class="lv-s" x="550" y="121">→ anococcygeal body</text>
<rect x="530" y="140" width="14" height="14" rx="3" fill="var(--c3)"/>
<text class="lv-b" x="550" y="151">Iliococcygeus</text>
<text class="lv-s" x="550" y="165">arcus → coccyx</text>
<rect x="530" y="184" width="14" height="14" rx="3" fill="var(--c6)"/>
<text class="lv-b" x="550" y="195">(Ischio)coccygeus</text>
<text class="lv-s" x="550" y="209">on sacrospinous lig.</text>
<text class="lv-s" x="530" y="240">u = urethra, v = vagina</text>
<text class="lv-s" x="530" y="254">through the U-shaped</text>
<text class="lv-s" x="530" y="268">urogenital hiatus</text>
</g>
</svg>`

export default {
  summary: [
    '**Bony pelvis** = two **hip bones** + **sacrum** (+ coccyx). Each hip bone = **ilium** (largest, fan-shaped), **ischium** (toughest; we sit on the **ischial tuberosities**), **pubis** (most delicate), fused in the **acetabulum**, separated during development by the **triradiate cartilage**. Functions: transfer weight from the axial skeleton to the limbs, anchor big muscles, protect pelvic viscera, and form the **birth canal**.',
    '**False (greater) pelvis** lies above the **pelvic brim/inlet** (no obstetric significance; supports ileum and sigmoid); **true (lesser) pelvis** lies between inlet and outlet (rectum, bladder, reproductive organs; great obstetric significance). **Inlet**: sacral **promontory** and alae, **arcuate lines**, **pubic symphysis**. **Outlet**: **coccyx tip**, **ischial tuberosities + sacrotuberous ligaments**, **pubic arch**.',
    '**Female vs male:** female bones lighter; shallow false pelvis; wide, shallow cavity; **round/oval, larger inlet**; larger outlet; **wide subpubic angle**; straighter, more mobile coccyx; everted tuberosities and spines. Male: heavier; deep, narrow cavity; **heart-shaped inlet**; **acute subpubic angle**; spines point medially. Types: gynecoid, android, anthropoid, platypelloid.',
    '**Joints and ligaments:** **pubic symphysis** = **secondary cartilaginous** (fibrocartilage; superior pubic + inferior **arcuate pubic** ligaments). **SI joint** = **plane synovial** (hyaline on the sacrum, fibrocartilage on the ilium), the strongest synovial joint: **anterior**, **posterior (strongest)** and **interosseous** SI ligaments. **Sacrotuberous** (PSIS/sacrum → ischial tuberosity) and **sacrospinous** (sacrum → **ischial spine**) turn the sciatic notches into the **greater and lesser sciatic foramina**. **Iliolumbar** ligament: **L5 TP → iliac crest**.',
    '**Pelvic diaphragm** = **levator ani** (**puborectalis** sling for continence, **pubococcygeus**, **iliococcygeus**) + **(ischio)coccygeus**, with a **U-shaped urogenital hiatus**; **S2–S4**. **Peritoneum**: supravesical and paravesical fossae; **vesicouterine** (shallow) and **rectouterine pouch of Douglas** (deeper) in women; **rectovesical pouch** in men. **Cervical ligaments**: **transverse cervical (cardinal)** carries the **uterine vessels above the ureter**; **pubocervical** (tear → **urinary incontinence**); **uterosacral**. Potential spaces: **retropubic** (bladder) and **retrorectal**.',
  ],

  sections: [
    {
      id: 'hipbone',
      title: 'Hip bone and pelvic girdle',
      nodes: [
        {
          type: 'table',
          head: ['Part', 'Description', 'Key features'],
          rows: [
            ['**Ilium**', 'Largest, fan-shaped, superior', '**Iliac crest** from **ASIS** to **PSIS**; **AIIS** and **PIIS** below them; **gluteal surface** (gluteal muscles); medial surface = **iliac fossa** (iliacus) + **auricular facet** (SI joint); arcuate line'],
            ['**Ischium**', 'Toughest, posteroinferior', '**Body**; **ischial tuberosity** (sitting); **ischial spine**; **ischial ramus** joining the inferior pubic ramus'],
            ['**Pubis**', 'Most delicate, anteroinferior, V-shaped', '**Body**, **superior** and **inferior rami**; **pubic tubercle** (inguinal ligament); obturator crest and groove; pubic crest; pectineal line'],
            ['**Acetabulum**', '"Vinegar cup" where all three meet', 'Horseshoe-shaped **lunate** articular surface (hyaline cartilage) for the femoral head'],
            ['**Obturator foramen**', 'The "hole" in the hip bone', 'Closed by the obturator membrane except the **obturator canal** (obturator groove)'],
          ],
          caption: 'The three bones are separated by the **triradiate cartilage** in the acetabulum until they fuse (beyond lecture: around age 15–17).',
        },
        {
          type: 'list',
          title: 'Functions of the bony pelvis',
          items: [
            '**Transfer weight** from the upper axial skeleton to the lower limbs, especially during movement.',
            'Attachment for large **trunk and lower-limb muscles**.',
            'Contain and protect the **lower abdominal and pelvic viscera**.',
            'In women, bony support of the **birth canal**; accommodates the fetal head late in pregnancy.',
          ],
        },
        { type: 'slide', n: 3, caption: 'Bony pelvis and pelvic girdle.', identify: ['Hip bones', 'Sacrum and coccyx'] },
        { type: 'slide', n: 11, caption: 'Ilium, ischium and pubis meeting in the acetabulum.', identify: ['Acetabulum', 'Ilium', 'Ischium', 'Pubis'] },
        { type: 'slide', n: 12, caption: 'Triradiate cartilage.', identify: ['Y-shaped cartilage separating the three bones'] },
        { type: 'slide', n: 26, caption: 'Features of the hip bone.', identify: ['ASIS, AIIS, PSIS, PIIS', 'Ischial spine and tuberosity', 'Obturator foramen', 'Pubic tubercle'] },
      ],
    },

    {
      id: 'pelves',
      title: 'True and false pelvis; male vs female',
      nodes: [
        {
          type: 'table',
          head: ['', 'False (greater) pelvis', 'True (lesser) pelvis'],
          rows: [
            ['**Position**', '**Above** the pelvic brim/inlet', '**Below** the inlet, down to the outlet'],
            ['**Walls**', 'Lumbar vertebrae behind, **ilia** laterally, lower anterior abdominal wall in front', 'Sacrum and coccyx behind, **ischia** laterally, **pubic rami** in front'],
            ['**Contents**', 'Supports lower abdominal viscera (**ileum, sigmoid colon**)', 'Terminal GI and urinary tracts and **reproductive organs**'],
            ['**Obstetric significance**', 'None', '**Great**'],
          ],
        },
        {
          type: 'table',
          title: 'Inlet and outlet',
          head: ['', 'Pelvic inlet (brim)', 'Pelvic outlet'],
          rows: [
            ['**Posterior**', '**Sacral promontory** and **alae** of the sacrum', '**Tip of the coccyx**'],
            ['**Lateral**', '**Arcuate line** (of the ilium)', '**Ischial tuberosities** and inferior margin of the **sacrotuberous ligament**'],
            ['**Anterior**', '**Pubic symphysis**', '**Pubic arch** (inferior border of the ischiopubic rami)'],
          ],
          caption: 'The angle under the pubic arch, the **subpubic angle**, is larger in women.',
        },
        { type: 'svg', title: 'Female vs male pelvis', svg: sexSvg },
        {
          type: 'table',
          title: 'Sex differences',
          head: ['Feature', 'Female', 'Male'],
          rows: [
            ['**Bones**', 'Lighter, thinner', 'Heavier, thicker'],
            ['**False pelvis**', 'Shallow', 'Deep'],
            ['**Pelvic cavity**', '**Wide and shallow**', 'Narrow and deep'],
            ['**Inlet**', '**Round/oval, larger**', '**Heart-shaped**, smaller'],
            ['**Outlet**', 'Comparatively **large**', 'Comparatively small'],
            ['**Subpubic angle**', '**Large**', '**Acute**'],
            ['**Coccyx**', 'More flexible, straighter', 'Less flexible, more curved'],
            ['**Ischial tuberosities and spines**', 'More **everted**', 'Tuberosities longer, pointing straight; spines face more **medially**'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Types of female pelvis',
          beyondLecture: true,
          items: [
            '**Gynecoid** (most common, about half of women): round inlet; ideal for vaginal delivery.',
            '**Android** (male-type): heart-shaped inlet, narrow forepelvis, prominent spines; risk of **arrest of descent**.',
            '**Anthropoid**: oval inlet with a long **AP** diameter; favors occiput-posterior positions.',
            '**Platypelloid** (least common): flat, wide **transverse** inlet; short AP diameter.',
            'The shortest AP diameter the head must pass is the **obstetric conjugate** (promontory to the back of the symphysis, ≥10 cm); the **interspinous diameter** (~10 cm) is usually the narrowest part of the midpelvis.',
          ],
        },
        { type: 'slide', n: 46, caption: 'False and true pelvis.', identify: ['Pelvic brim', 'Greater pelvis above', 'Lesser pelvis below'] },
        { type: 'slide', n: 48, caption: 'Pelvic inlet.', identify: ['Sacral promontory', 'Arcuate line', 'Pubic symphysis'] },
        { type: 'slide', n: 49, caption: 'Pelvic outlet.', identify: ['Coccyx', 'Ischial tuberosities', 'Pubic arch'] },
        { type: 'slide', n: 50, caption: 'Female and male pelves.', identify: ['Inlet shape', 'Subpubic angle'] },
        { type: 'slide', n: 51, caption: 'Radiographs of male and female pelves.', identify: ['Wider subpubic angle in the female'] },
        { type: 'slide', n: 52, caption: 'Types of female pelvis.', identify: ['Gynecoid', 'Android', 'Anthropoid', 'Platypelloid'] },
      ],
    },

    {
      id: 'joints',
      title: 'Joints and ligaments of the pelvic girdle',
      nodes: [
        {
          type: 'table',
          head: ['Joint / ligament', 'Description'],
          rows: [
            ['**Pubic symphysis**', '**Secondary cartilaginous** joint; pubic bones joined by a fibrocartilage disc; some movement, especially during **parturition**'],
            ['**Superior and inferior pubic ligaments**', 'Reinforce the disc; **superior is stronger**; the inferior is the **arcuate pubic ligament**'],
            ['**Sacroiliac joint**', '**Plane synovial**; the **most stable and strongest** synovial joint; sacral surface **hyaline** cartilage, iliac surface **fibrocartilage**; small movement'],
            ['**Anterior SI ligament**', 'Thickening of the joint capsule, front of the sacral surface to the auricular margin of the ilium'],
            ['**Posterior SI ligament**', '**Strongest of the three**; deep part horizontal, superficial part oblique-vertical'],
            ['**Interosseous SI ligament**', 'Very short bands between the articular surfaces; **prevents subluxation/dislocation**'],
            ['**Sacrotuberous ligament**', 'Broad base on the **PSIS** and posterior SI ligament (and side of sacrum/coccyx) → apex on the **ischial tuberosity**'],
            ['**Sacrospinous ligament**', 'Thin triangle, **lateral sacrum** → **tip of the ischial spine**; blends with the sacrotuberous'],
            ['**Iliolumbar ligament**', 'Strong; **tip of the L5 transverse process** → posterior inner lip of the **iliac crest**'],
          ],
          caption: 'Sacrotuberous + sacrospinous convert the greater and lesser **sciatic notches** into the **greater and lesser sciatic foramina**.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'What passes through the sciatic foramina',
          beyondLecture: true,
          items: [
            '**Greater sciatic foramen**: **piriformis**; above it the **superior gluteal** vessels and nerve; below it the **inferior gluteal** vessels/nerve, **sciatic nerve**, posterior femoral cutaneous nerve, nerve to obturator internus, **pudendal nerve** and **internal pudendal** vessels.',
            '**Lesser sciatic foramen**: **obturator internus tendon**, nerve to obturator internus, and the **pudendal nerve and internal pudendal vessels**, which re-enter to reach the perineum (pudendal canal), hooking around the **ischial spine/sacrospinous ligament**.',
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'Pelvic joints in OMM',
          beyondLecture: true,
          items: [
            'The **SI joint** moves only a little but is a frequent source of low back and buttock pain; the **standing flexion test** localizes **iliosacral (innominate)** dysfunction, the **seated flexion test** localizes **sacroiliac (sacral)** dysfunction (the positive side is the side that moves further).',
            'Innominate dysfunctions: anterior/posterior rotation, up/down slips, in/out flares; **pubic shears** at the symphysis (often treated first).',
            'The **iliolumbar ligament** is a classic tender point/pain generator in lower lumbar dysfunction (L5).',
          ],
        },
        { type: 'slide', n: 53, caption: 'Pubic symphysis and sacroiliac joints.', identify: ['Fibrocartilaginous disc', 'Auricular surfaces'] },
        { type: 'slide', n: 54, caption: 'Sacroiliac and pubic ligaments.', identify: ['Anterior, posterior and interosseous SI ligaments', 'Arcuate pubic ligament'] },
        { type: 'slide', n: 55, caption: 'Sacrotuberous, sacrospinous and iliolumbar ligaments.', identify: ['Greater and lesser sciatic foramina', 'Ischial spine and tuberosity', 'Iliolumbar ligament'] },
      ],
    },

    {
      id: 'floor',
      title: 'Pelvic walls and pelvic diaphragm',
      nodes: [
        {
          type: 'table',
          title: 'Walls and floor of the pelvic cavity',
          head: ['Wall', 'Formed by'],
          rows: [
            ['**Anterior**', 'Two **pubic bones** and the **pubic symphysis**'],
            ['**Lateral**', 'Pelvic surfaces of **ilium and ischium**, **obturator internus** and its fascia, fibers of **levator ani**'],
            ['**Posterior**', '**Sacrum, coccyx**, origin of **piriformis** (the **sacral plexus** lies on the front of piriformis)'],
            ['**Posterolateral**', '**Sacrotuberous and sacrospinous ligaments**, bulk of piriformis, obturator internus and fascia, **arcus tendineus**'],
            ['**Floor**', '**Pelvic diaphragm**: levator ani + its fascia and **coccygeus**'],
          ],
        },
        {
          type: 'list',
          title: 'Pelvic diaphragm',
          items: [
            'A **hammock** of **levator ani** and **coccygeus (ischiococcygeus)** with their fascia, stretching from the **pubis** in front to the **coccyx** behind and from one side wall to the other.',
            'Incomplete in front: the **U-shaped urogenital hiatus** passes the **urethra** (and **vagina** in women).',
            'Supports the pelvic viscera and contributes to the **external urethral and anal sphincters**; under **voluntary** control.',
          ],
        },
        { type: 'svg', title: 'Parts of levator ani', svg: levSvg },
        {
          type: 'table',
          head: ['Part', 'Course', 'Notes'],
          rows: [
            ['**Pubococcygeus**', 'Pubis → back to the **anococcygeal body**', 'Fibers loop around the **prostate (levator prostatae)** or **vagina (pubovaginalis)**'],
            ['**Puborectalis**', 'Sling around the **anorectal junction**', '**Major role in fecal continence** (holds the anorectal angle)'],
            ['**Iliococcygeus**', '**Arcus tendineus** → anococcygeal body and **coccyx**', 'Thin posterolateral part'],
            ['**Ischiococcygeus (coccygeus)**', 'Ischial spine → sacrum/coccyx, lying on the **sacrospinous ligament**', 'Completes the back of the diaphragm; often called a separate muscle'],
          ],
          caption: 'Levator ani is supplied by **S2–S4** (beyond lecture: nerve to levator ani from S3–S4 above, branches of the **pudendal nerve** below).',
        },
        {
          type: 'list',
          title: 'Functions of levator ani',
          items: [
            '**Supports and maintains** the pelvic viscera in position.',
            '**Resists rises in intrapelvic pressure** during coughing, straining and expulsive efforts.',
            '**Sphincter action** on the anorectal junction.',
            'Acts as a **vaginal sphincter** in women.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Pelvic floor injury',
          beyondLecture: true,
          items: [
            'Vaginal childbirth can stretch or tear levator ani (especially **pubococcygeus/puborectalis**) and the fascial supports, leading to **pelvic organ prolapse** (cystocele, uterine prolapse, rectocele), **stress urinary incontinence**, and fecal incontinence.',
            'Strengthening with **Kegel exercises** targets the pubococcygeus.',
          ],
        },
        { type: 'slide', n: 56, caption: 'Walls and floor of the pelvic cavity.', identify: ['Obturator internus', 'Levator ani', 'Pubic bones'] },
        { type: 'slide', n: 57, caption: 'Posterior wall.', identify: ['Piriformis', 'Sacral plexus on piriformis', 'Sacrospinous and sacrotuberous ligaments'] },
        { type: 'slide', n: 58, caption: 'Pelvic diaphragm.', identify: ['Levator ani', 'Coccygeus', 'Urogenital hiatus'] },
        { type: 'slide', n: 59, caption: 'Panoramic view of the pelvic floor.', identify: ['Three elements of levator ani'] },
        { type: 'slide', n: 60, caption: 'Elements of levator ani.', identify: ['Pubococcygeus', 'Puborectalis', 'Iliococcygeus', 'Ischiococcygeus'] },
        { type: 'slide', n: 61, caption: 'Functions of levator ani.', identify: ['Puborectalis maintaining the anorectal angle'] },
      ],
    },

    {
      id: 'peritoneum',
      title: 'Pelvic peritoneum and fascia',
      nodes: [
        {
          type: 'list',
          items: [
            'Pelvic peritoneum is **continuous** with abdominal peritoneum at the inlet and drapes over the viscera, forming folds and pouches.',
            '**Supravesical fossa**: peritoneum reflecting onto the top of the **bladder**; depth varies with bladder filling; both sexes.',
          ],
        },
        {
          type: 'table',
          head: ['Pouch / fossa', 'Female', 'Male'],
          rows: [
            ['**Supravesical fossa**', 'Above the bladder', 'Above the bladder'],
            ['**Paravesical fossae**', 'Either side of the bladder', 'Either side of the bladder'],
            ['**Between bladder and next organ**', '**Vesicouterine pouch**: **shallow**, a route for **cancer spread** between bladder and uterus', '**Rectovesical pouch** (bladder ↔ rectum)'],
            ['**Between uterus and rectum**', '**Rectouterine pouch (of Douglas)**: **deeper**', '—'],
            ['**Pararectal fossae**', 'Lateral extensions of the rectouterine pouch', 'Lateral extensions of the rectovesical pouch'],
            ['**Ureteric folds**', '—', 'Peritoneum over the **ureter and vas deferens** behind the bladder; separate paravesical and pararectal fossae'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'The lowest point of the peritoneal cavity',
          beyondLecture: true,
          items: [
            'Upright, fluid (blood, pus, ascites) collects in the **rectouterine pouch** in women and the **rectovesical pouch** in men.',
            'The pouch of Douglas lies just behind the **posterior vaginal fornix**, so it can be reached by **culdocentesis** or felt on rectal/vaginal exam.',
          ],
        },
        {
          type: 'list',
          title: 'Pelvic fascia',
          items: [
            'Connective tissue filling the space between the pelvic peritoneum and the walls/floor not taken by viscera: lines walls, surrounds viscera, covers vessels, forms septa and ligaments.',
            '**Parietal** layer lines the muscles (e.g., obturator internus fascia); **visceral** layer ensheaths organs; **endopelvic fascia** fills the space between them.',
            'Potential spaces: **retropubic (prevesical)** lets the **bladder** expand; **retrorectal (presacral)** lets the **rectal ampulla** expand.',
          ],
        },
        {
          type: 'table',
          title: 'Female cervical ligaments (condensations of endopelvic fascia)',
          head: ['Ligament', 'Course', 'Notes'],
          rows: [
            ['**Transverse cervical (cardinal, Mackenrodt)**', 'Lateral cervix and vaginal fornix → **lateral pelvic wall**', '**Direct support of the uterus**; nerves to cervix/vagina pass in its upper part; the **uterine vessels pass above the ureter** here'],
            ['**Pubocervical**', 'Uterus → forward around the bladder → **pubis**', 'A tear in the **pubocervical sling** can cause **urinary incontinence**'],
            ['**Uterosacral (sacrogenital)**', 'Back of the cervix → around the rectum → **middle of the sacrum**', 'Main nerve route to the cervix from the **hypogastric plexus**; raise the **rectouterine folds**'],
            ['**Rectovaginal septum**', 'Between the posterior vagina and the rectum', '—'],
          ],
          caption: 'Functions: keep the viscera arranged, give perineal/pelvic muscles a **fixed framework**, and protect the vessels and nerves of the viscera.',
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: '"Water under the bridge"',
          beyondLecture: true,
          items: [
            'The **ureter (water)** runs **under** the **uterine artery (bridge)** in the cardinal ligament, about 2 cm lateral to the cervix.',
            'During **hysterectomy**, clamping the uterine artery here can **ligate or cut the ureter**.',
          ],
        },
        {
          type: 'table',
          title: 'Male pelvic fascia',
          head: ['Structure', 'Description'],
          rows: [
            ['**Prostatic fascia**', 'Around the front and sides of the prostate; encloses the **prostatic venous plexus**; continuous behind with the rectovesical septum'],
            ['**Puboprostatic ligaments**', 'Paired fibromuscular bands to the prostatic capsule, around the bladder neck and urethra'],
            ['**Rectovesical (rectoprostatic) septum**', 'From the **perineal body** up to the floor of the rectovesical pouch; separates **prostate and bladder base** from the **rectum**; invests the seminal glands and ampullae of the ductus'],
          ],
        },
        { type: 'slide', n: 64, caption: 'Pelvic peritoneum.', identify: ['Supravesical fossa', 'Peritoneum over the bladder'] },
        { type: 'slide', n: 66, caption: 'Female pouches and fossae.', identify: ['Vesicouterine pouch', 'Rectouterine pouch (Douglas)', 'Pararectal fossae'] },
        { type: 'slide', n: 68, caption: 'Male pouches and fossae.', identify: ['Rectovesical pouch', 'Ureteric fold'] },
        { type: 'slide', n: 70, caption: 'Retropubic and retrorectal spaces.', identify: ['Retropubic space', 'Presacral space'] },
        { type: 'slide', n: 72, caption: 'Cervical ligaments.', identify: ['Transverse cervical (cardinal)', 'Pubocervical', 'Uterosacral'] },
        { type: 'slide', n: 74, caption: 'Pubocervical sling and incontinence.', identify: ['Intact vs torn support of the bladder neck'] },
        { type: 'slide', n: 76, caption: 'Male pelvic fascia.', identify: ['Prostatic fascia', 'Puboprostatic ligament'] },
        { type: 'slide', n: 77, caption: 'Rectoprostatic fascia.', identify: ['Septum between prostate and rectum'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'The ilium, ischium and pubis meet and fuse in the:',
      choices: [
        { text: 'Obturator foramen', why: 'Bounded by pubis and ischium.' },
        { text: 'Acetabulum', why: 'Correct.' },
        { text: 'Pubic symphysis', why: 'Two pubic bones.' },
        { text: 'Greater sciatic notch', why: 'Ilium/ischium.' },
        { text: 'Auricular surface', why: 'Ilium only.' },
      ],
      answer: 1,
      explanation: 'They meet in the **acetabulum**, separated during development by the **triradiate cartilage**.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which forms the lateral boundary of the pelvic inlet?',
      choices: [
        { text: 'Ischial tuberosity', why: 'Outlet.' },
        { text: 'Arcuate line', why: 'Correct.' },
        { text: 'Sacrotuberous ligament', why: 'Outlet.' },
        { text: 'Iliac crest', why: 'False pelvis.' },
        { text: 'Ischial spine', why: 'Midpelvis.' },
      ],
      answer: 1,
      explanation: 'Inlet: **promontory/alae**, **arcuate lines**, **pubic symphysis**.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The lateral boundaries of the pelvic outlet are the:',
      choices: [
        { text: 'Arcuate lines', why: 'Inlet.' },
        { text: 'Ischial tuberosities and sacrotuberous ligaments', why: 'Correct.' },
        { text: 'Iliac crests', why: 'No.' },
        { text: 'Sacrospinous ligaments', why: 'No.' },
        { text: 'Obturator foramina', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Outlet: coccyx, **ischial tuberosities + sacrotuberous ligaments**, pubic arch.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'A pelvis with a round, large inlet and a wide subpubic angle is most likely:',
      choices: [
        { text: 'Male', why: 'Heart-shaped, acute angle.' },
        { text: 'Female', why: 'Correct.' },
        { text: 'Android', why: 'Male-type.' },
        { text: 'Pediatric', why: 'Not the distinguishing feature.' },
        { text: 'Cannot be determined', why: 'These are classic sex features.' },
      ],
      answer: 1,
      explanation: 'Female: **round/oval inlet, wide subpubic angle**, shallow wide cavity.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The pubic symphysis is a:',
      choices: [
        { text: 'Plane synovial joint', why: 'SI joint.' },
        { text: 'Secondary cartilaginous joint', why: 'Correct.' },
        { text: 'Primary cartilaginous joint', why: 'Synchondrosis.' },
        { text: 'Syndesmosis', why: 'No.' },
        { text: 'Hinge joint', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Symphysis** = secondary cartilaginous (fibrocartilage disc).',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'According to the lecture, the strongest of the sacroiliac ligaments is the:',
      choices: [
        { text: 'Anterior sacroiliac', why: 'Capsular thickening.' },
        { text: 'Posterior sacroiliac', why: 'Correct.' },
        { text: 'Iliolumbar', why: 'Not an SI ligament proper.' },
        { text: 'Sacrospinous', why: 'Accessory.' },
        { text: 'Arcuate pubic', why: 'Symphysis.' },
      ],
      answer: 1,
      explanation: 'Lecture: **posterior SI** is the strongest; **interosseous** prevents subluxation.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'The sacrospinous ligament attaches laterally to the:',
      choices: [
        { text: 'Ischial tuberosity', why: 'Sacrotuberous.' },
        { text: 'Ischial spine', why: 'Correct.' },
        { text: 'Iliac crest', why: 'Iliolumbar.' },
        { text: 'Pubic tubercle', why: 'Inguinal.' },
        { text: 'Greater trochanter', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Sacrospinous → **ischial spine**; sacrotuberous → **ischial tuberosity**.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'The iliolumbar ligament connects the:',
      choices: [
        { text: 'L5 transverse process to the iliac crest', why: 'Correct.' },
        { text: 'L5 spinous process to the sacrum', why: 'No.' },
        { text: 'Sacrum to the ischial spine', why: 'Sacrospinous.' },
        { text: 'PSIS to the ischial tuberosity', why: 'Sacrotuberous.' },
        { text: 'L1 TP to rib 12', why: 'Lateral arcuate.' },
      ],
      answer: 0,
      explanation: '**Tip of L5 TP → posterior inner lip of the iliac crest**.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which part of levator ani forms a sling around the anorectal junction and is most important for fecal continence?',
      choices: [
        { text: 'Iliococcygeus', why: 'Thin, posterolateral.' },
        { text: 'Puborectalis', why: 'Correct.' },
        { text: 'Coccygeus', why: 'Posterior.' },
        { text: 'Pubovaginalis', why: 'Around the vagina.' },
        { text: 'Obturator internus', why: 'Lateral wall.' },
      ],
      answer: 1,
      explanation: '**Puborectalis** sling keeps the anorectal angle.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The pelvic diaphragm is supplied by spinal segments:',
      choices: [
        { text: 'L1–L2', why: 'No.' },
        { text: 'L4–S1', why: 'No.' },
        { text: 'S2–S4', why: 'Correct.' },
        { text: 'S5–Co1', why: 'No.' },
        { text: 'T12–L1', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Levator ani: **S2–S4**.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'In women, the deepest peritoneal pouch in the pelvis is the:',
      choices: [
        { text: 'Vesicouterine pouch', why: 'Shallow.' },
        { text: 'Rectouterine pouch (of Douglas)', why: 'Correct.' },
        { text: 'Supravesical fossa', why: 'Variable, shallow.' },
        { text: 'Paravesical fossa', why: 'No.' },
        { text: 'Rectovesical pouch', why: 'Male.' },
      ],
      answer: 1,
      explanation: 'Rectouterine pouch: **deeper** than the vesicouterine.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which ligament carries the uterine vessels, which pass above the ureter?',
      choices: [
        { text: 'Round ligament', why: 'Inguinal canal.' },
        { text: 'Transverse cervical (cardinal) ligament', why: 'Correct.' },
        { text: 'Uterosacral ligament', why: 'Nerves.' },
        { text: 'Pubocervical ligament', why: 'Anterior support.' },
        { text: 'Suspensory ligament of the ovary', why: 'Ovarian vessels.' },
      ],
      answer: 1,
      explanation: 'Cardinal ligament: uterine vessels **above the ureter** ("water under the bridge").',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 52-year-old woman who had three large vaginal deliveries leaks urine when she coughs or sneezes. Exam shows descent of the bladder neck. Damage to which support is most directly implicated by the lecture?',
      choices: [
        { text: 'Uterosacral ligament', why: 'Posterior uterine support.' },
        { text: 'Pubocervical fascial sling', why: 'Correct.' },
        { text: 'Round ligament', why: 'No role in continence.' },
        { text: 'Iliolumbar ligament', why: 'No.' },
        { text: 'Sacrospinous ligament', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Lecture: a tear in the **pubocervical sling** can cause **urinary incontinence** (with levator ani weakness).',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 26-year-old woman with a suspected ruptured ectopic pregnancy has free fluid on ultrasound. Standing, where does intraperitoneal blood collect first?',
      choices: [
        { text: 'Vesicouterine pouch', why: 'Shallow.' },
        { text: 'Rectouterine pouch (of Douglas)', why: 'Correct.' },
        { text: 'Hepatorenal pouch', why: 'Lowest when supine.' },
        { text: 'Retropubic space', why: 'Extraperitoneal.' },
        { text: 'Paravesical fossa', why: 'No.' },
      ],
      answer: 1,
      explanation: 'The **pouch of Douglas** is the lowest point of the female peritoneal cavity upright.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'After an abdominal hysterectomy, a 46-year-old has flank pain and rising creatinine. Imaging shows a ligated left ureter 2 cm lateral to the cervix. Which structure was being clamped when the injury occurred?',
      choices: [
        { text: 'Ovarian artery in the suspensory ligament', why: 'Higher; ureter crosses near the pelvic brim.' },
        { text: 'Uterine artery in the cardinal ligament', why: 'Correct.' },
        { text: 'Round ligament', why: 'Anterior; no ureter.' },
        { text: 'Internal pudendal artery', why: 'Perineum.' },
        { text: 'Superior vesical artery', why: 'Not at the cervix.' },
      ],
      answer: 1,
      explanation: 'The **uterine artery crosses above the ureter** in the **cardinal ligament**; clamping it risks the ureter.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A forensic anthropologist finds a pelvis with a heart-shaped inlet, a narrow subpubic angle and medially pointing ischial spines. What is the most likely sex?',
      choices: [
        { text: 'Female', why: 'Round inlet, wide angle.' },
        { text: 'Male', why: 'Correct.' },
        { text: 'Cannot be determined', why: 'Classic features.' },
        { text: 'Child', why: 'Not these features.' },
        { text: 'Platypelloid female', why: 'Flat, wide inlet.' },
      ],
      answer: 1,
      explanation: 'Male: **heart-shaped inlet, acute subpubic angle, medially directed spines**, deep narrow cavity.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 60-year-old man has fecal incontinence after a low pelvic surgery that disrupted the muscular sling behind the anorectal junction. Which muscle was injured?',
      choices: [
        { text: 'Internal anal sphincter', why: 'Smooth muscle; passive tone.' },
        { text: 'Puborectalis', why: 'Correct.' },
        { text: 'Obturator internus', why: 'Hip rotator.' },
        { text: 'Piriformis', why: 'No.' },
        { text: 'Iliococcygeus', why: 'Minor role.' },
      ],
      answer: 1,
      explanation: '**Puborectalis** maintains the anorectal angle: major role in **fecal continence**.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 38-year-old has right low back and buttock pain. In the standing flexion test, the right PSIS moves superiorly farther than the left; the seated flexion test is symmetric. Where is the dysfunction?',
      choices: [
        { text: 'Right sacroiliac (sacral) dysfunction', why: 'The seated test would be positive.' },
        { text: 'Right iliosacral (innominate) dysfunction', why: 'Correct.' },
        { text: 'Left innominate dysfunction', why: 'The positive side moves further.' },
        { text: 'L5 disc herniation', why: 'Not tested this way.' },
        { text: 'Pubic symphysis fracture', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Positive **standing** flexion test on the right = **right innominate** (iliosacral) dysfunction; the seated test checks the sacrum.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'An obstetrician notes that a patient\'s pelvis has a heart-shaped inlet, prominent ischial spines and a narrow subpubic arch. Labor stalls in the midpelvis. Which pelvic type is this?',
      choices: [
        { text: 'Gynecoid', why: 'Round inlet; ideal.' },
        { text: 'Android', why: 'Correct.' },
        { text: 'Anthropoid', why: 'Long AP oval.' },
        { text: 'Platypelloid', why: 'Flat transverse.' },
        { text: 'Normal female', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Android** (male-type) pelvis predisposes to **arrest of descent**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'As the bladder fills, it rises out of the pelvis anteriorly without entering the peritoneal cavity, which allows a suprapubic needle to enter it safely above the pubis. Which potential space does the bladder expand into?',
      choices: [
        { text: 'Retrorectal (presacral) space', why: 'Rectal ampulla.' },
        { text: 'Retropubic (prevesical) space', why: 'Correct.' },
        { text: 'Rectovesical pouch', why: 'Peritoneal.' },
        { text: 'Ischioanal fossa', why: 'Perineum.' },
        { text: 'Deep perineal pouch', why: 'Perineum.' },
      ],
      answer: 1,
      explanation: 'The **retropubic space** accommodates bladder expansion, stripping peritoneum off the anterior wall (beyond lecture: basis of suprapubic cystostomy).',
      omm: false,
    },
  ],
}
