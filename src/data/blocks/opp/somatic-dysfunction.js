// Source: OPP/Somatic Dysfunction F26.pptx — Ethan Worthington, DO (34 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const LEVELS = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12', 'L1', 'L2']

// Lecture chart (slide 29): sympathetic spinal levels by viscus.
const VSR = [
  ['Head &amp; neck', 'T1', 'T4', 'c4'],
  ['Heart', 'T1', 'T5', 'c1'],
  ['Lungs', 'T2', 'T7', 'c1'],
  ['Esophagus', 'T3', 'T6', 'c1'],
  ['Stomach, liver, GB, spleen, pancreas, duodenum*', 'T5', 'T9', 'c5'],
  ['Jejunum, ileum', 'T10', 'T11', 'c5'],
  ['Ascending + prox. ⅔ transverse colon, appendix', 'T10', 'T11', 'c5'],
  ['Distal ⅓ transverse, descending, sigmoid, rectum', 'T12', 'L2', 'c5'],
  ['Kidneys', 'T10', 'L1', 'c2'],
  ['Adrenal medulla', 'T10', 'T11', 'c2'],
  ['Upper ureters', 'T10', 'T11', 'c2'],
  ['Lower ureters', 'T12', 'L1', 'c2'],
  ['Bladder', 'T11', 'L2', 'c2'],
  ['Gonads', 'T10', 'T11', 'c2'],
  ['Uterus &amp; cervix', 'T10', 'L2', 'c2'],
  ['Prostate, erectile tissue', 'T11', 'L2', 'c2'],
  ['Upper extremities', 'T2', 'T7', 'c6'],
  ['Lower extremities', 'T10', 'L2', 'c6'],
]

function vsrSvg() {
  const x0 = 300
  const w = 33
  const y0 = 56
  const h = 24
  const height = y0 + VSR.length * h + 52
  let s = `<svg viewBox="0 0 ${x0 + LEVELS.length * w + 10} ${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Viscerosomatic levels chart">
<style>.vs-t{fill:var(--ink);font-size:12px}.vs-l{fill:var(--ink);font-size:11px;font-weight:700;text-anchor:middle}.vs-s{fill:var(--muted);font-size:11px}.vs-g{stroke:var(--line);stroke-width:1;opacity:.5}</style>
<text class="vs-t" x="10" y="20" font-weight="700">Sympathetic (viscerosomatic) levels — lecture chart</text>`
  LEVELS.forEach((lv, i) => {
    const cx = x0 + i * w + w / 2
    s += `<text class="vs-l" x="${cx}" y="${y0 - 10}">${lv}</text>`
    s += `<line class="vs-g" x1="${x0 + i * w}" y1="${y0 - 4}" x2="${x0 + i * w}" y2="${y0 + VSR.length * h}"/>`
  })
  s += `<line class="vs-g" x1="${x0 + LEVELS.length * w}" y1="${y0 - 4}" x2="${x0 + LEVELS.length * w}" y2="${y0 + VSR.length * h}"/>`
  VSR.forEach(([name, a, b, color], r) => {
    const y = y0 + r * h
    const i0 = LEVELS.indexOf(a)
    const i1 = LEVELS.indexOf(b)
    s += `<text class="vs-t" x="10" y="${y + 16}">${name}</text>`
    s += `<rect x="${x0 + i0 * w + 2}" y="${y + 4}" width="${(i1 - i0 + 1) * w - 4}" height="${h - 8}" rx="5" fill="var(--${color})" opacity="0.85"/>`
    s += `<text x="${x0 + ((i0 + i1 + 1) / 2) * w}" y="${y + 16}" font-size="10" font-weight="700" text-anchor="middle" fill="var(--paper)">${a}–${b}</text>`
  })
  s += `<text class="vs-s" x="10" y="${y0 + VSR.length * h + 22}">*Duodenum before the ligament of Treitz.</text>`
  s += `<text class="vs-s" x="10" y="${y0 + VSR.length * h + 40}">Parasympathetics: vagus down to the splenic flexure + kidneys, adrenal, upper ureters; S2–S4 for everything below.</text></svg>`
  return s
}

const barrierSvg = `
<svg viewBox="0 0 760 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Barrier concept diagram">
<style>
.br-t{fill:var(--ink);font-size:13px}
.br-b{fill:var(--ink);font-size:13px;font-weight:700}
.br-s{fill:var(--muted);font-size:11px}
.br-an{stroke:var(--c1);stroke-width:4}
.br-ph{stroke:var(--c2);stroke-width:3}
.br-rb{stroke:var(--c5);stroke-width:4}
.br-n{stroke:var(--ink);stroke-width:2;stroke-dasharray:5 4}
.br-dn{stroke:var(--c6);stroke-width:3;stroke-dasharray:5 4}
</style>
<defs>
<marker id="br-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--c3)"/></marker>
<marker id="br-arr-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--c5)"/></marker>
<pattern id="br-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="var(--c5)" stroke-width="3"/></pattern>
</defs>

<text class="br-b" x="20" y="26">Normal motion</text>
<rect x="80" y="40" width="600" height="44" fill="var(--fill5)"/>
<rect x="160" y="40" width="440" height="44" fill="var(--fill3)"/>
<line class="br-an" x1="80" y1="34" x2="80" y2="90"/><line class="br-an" x1="680" y1="34" x2="680" y2="90"/>
<line class="br-ph" x1="160" y1="34" x2="160" y2="90"/><line class="br-ph" x1="600" y1="34" x2="600" y2="90"/>
<line class="br-n" x1="380" y1="34" x2="380" y2="90"/>
<text class="br-t" x="386" y="68">N</text>
<text class="br-s" x="270" y="66">active range</text>
<text class="br-s" x="88" y="66">elastic</text><text class="br-s" x="612" y="66">elastic</text>
<text class="br-s" x="40" y="106">Anatomic barrier (limit of PASSIVE motion)</text>
<text class="br-s" x="420" y="106">Physiologic barrier (limit of ACTIVE motion)</text>

<text class="br-b" x="20" y="150">With somatic dysfunction</text>
<rect x="80" y="164" width="600" height="44" fill="var(--fill5)"/>
<rect x="160" y="164" width="320" height="44" fill="var(--fill3)"/>
<rect x="480" y="164" width="120" height="44" fill="url(#br-hatch)" opacity=".55"/>
<line class="br-an" x1="80" y1="158" x2="80" y2="214"/><line class="br-an" x1="680" y1="158" x2="680" y2="214"/>
<line class="br-ph" x1="160" y1="158" x2="160" y2="214"/><line class="br-ph" x1="600" y1="158" x2="600" y2="214"/>
<line class="br-rb" x1="480" y1="152" x2="480" y2="220"/>
<line class="br-n" x1="380" y1="158" x2="380" y2="214"/>
<line class="br-dn" x1="320" y1="158" x2="320" y2="214"/>
<text class="br-t" x="384" y="192">N</text>
<text class="br-t" x="300" y="192" fill="var(--c6)">N′</text>
<text class="br-s" x="486" y="190">motion loss</text>
<text class="br-b" x="440" y="146" fill="var(--c5)">Restrictive barrier</text>
<text class="br-s" x="200" y="232">N′ = dysfunctional neutral: the middle of the range that is left, shifted AWAY from the restriction</text>

<line x1="300" y1="262" x2="170" y2="262" stroke="var(--c3)" stroke-width="4" marker-end="url(#br-arr-g)"/>
<text class="br-b" x="120" y="286" fill="var(--c3)">INDIRECT → toward ease</text>
<text class="br-s" x="120" y="302">away from the restrictive barrier</text>
<line x1="340" y1="262" x2="470" y2="262" stroke="var(--c5)" stroke-width="4" marker-end="url(#br-arr-o)"/>
<text class="br-b" x="380" y="286" fill="var(--c5)">DIRECT → toward bind</text>
<text class="br-s" x="380" y="302">engages the restrictive barrier</text>
</svg>`

export default {
  summary: [
    '**Somatic dysfunction (SD)** = impaired or altered function of related components of the somatic system: **skeletal, arthrodial and myofascial structures and their related vascular, lymphatic and neural elements**. SD is the **only indication for OMT**.',
    'Diagnose with **TART**: **T**issue texture change, **A**symmetry, **R**estriction of motion, **T**enderness (the more the better). In the lecture\'s own vignette, **tenderness alone** with normal tissue, symmetry and full motion **is not SD**; look for another explanation.',
    '**Acute SD:** warm, moist, red, boggy, ↑ muscle tone/spasm, sharp pain, minimal somatovisceral effects. **Chronic SD:** cool, dry, pale, fibrotic/ropy, ↓ tone, dull ache with paresthesias, **somatovisceral effects common**.',
    '**Barriers:** anatomic = limit of **passive** motion; physiologic = limit of **active** motion; elastic = the range between them; **restrictive** = functional limit that abnormally shortens the physiologic range (the barrier of SD); pathologic = restriction from tissue pathology. **SD is named for its direction of ease.** Direct technique engages the barrier; indirect moves away from it.',
    '**Viscerosomatic levels (lecture chart):** head/neck T1–4 · **heart T1–5** · lungs T2–7 · esophagus T3–6 · **stomach/liver/GB/spleen/pancreas/duodenum T5–9** · small bowel, ascending colon, appendix, adrenal, gonads, upper ureters T10–11 · **kidneys T10–L1** · distal colon/rectum T12–L2 · bladder, prostate T11–L2 · uterus T10–L2 · **UE T2–7 · LE T10–L2**.',
  ],

  sections: [
    {
      id: 'definition',
      title: 'Definition, types and key lesion',
      nodes: [
        {
          type: 'p',
          text:
            '**Somatic dysfunction:** impaired or altered function of related components of the somatic (body framework) system — **skeletal, arthrodial and myofascial structures, and their related vascular, lymphatic and neural elements**. It is the **ONLY indication for OMT**.',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          beyondLecture: true,
          text:
            'Why one dysfunctional segment matters beyond itself: abnormal afferent input (muscle spindles, nociceptors) from a dysfunctional segment **lowers the firing threshold of that spinal cord segment (facilitation)**. A facilitated segment over-fires its **motor output** (hypertonic paraspinals) and its **sympathetic output** to the skin, vessels and viscera supplied by the same level. That is the basis for every reflex below and for the "segmental" pattern of TART findings.',
        },
        {
          type: 'table',
          title: 'Primary vs secondary somatic dysfunction',
          head: ['', 'Cause', 'What it can lead to / examples'],
          rows: [
            ['**Primary SD**', 'Trauma or **repetitive microtrauma**', 'Can start many symptoms: local pain, somatosensory referred pain, muscle guarding, somatosomatic and somatovisceral reflexes, and secondary dysfunction'],
            ['**Secondary SD**', 'Arises **as a response to other conditions**', 'Degenerative disc disease, facet arthritis, mechanical effects of spinal deformities, primary SD, or other secondary SD'],
          ],
        },
        {
          type: 'table',
          title: 'Segmental reflexes (from lecture notes)',
          head: ['Reflex', 'Stimulus → response', 'Example (beyond lecture)'],
          rows: [
            ['**Somatosomatic**', 'Localized somatic stimulus → reflex response in segmentally related **somatic** structures', 'Lumbar SD → hypertonic segmentally related hip muscles'],
            ['**Somatovisceral**', 'Localized somatic stimulation → reflex response in segmentally related **visceral** structures', 'Chronic upper thoracic SD → ↑ sympathetic tone to heart/lungs'],
            ['**Viscerosomatic**', 'Localized **visceral** stimulus → reflex response in segmentally related **somatic** structures', 'Cholecystitis → right T5–T9 paraspinal TTC; MI → upper thoracic (T1–T5) TTC'],
            ['**Viscerovisceral**', 'Visceral stimulus → reflex response in segmentally related **visceral** structures', 'Distension of one organ changing motility of another'],
          ],
        },
        { type: 'heading', text: '"Key lesion" / area of greatest restriction' },
        {
          type: 'list',
          items: [
            'The somatic dysfunction that **causes and maintains an entire pattern of dysfunction**.',
            'Frequently the **most restricted structure** in the patient\'s body.',
            'Correcting it gives the **greatest improvement in the patient\'s overall physiology**.',
          ],
        },
      ],
    },

    {
      id: 'tart',
      title: 'TART: how somatic dysfunction is found',
      nodes: [
        {
          type: 'table',
          head: ['Letter', 'Meaning', 'How you find it (lecture)'],
          rows: [
            ['**T**', '**Tissue texture change (TTA)**', 'Palpation: **temperature, moisture (skin drag), red reflex, bogginess, ropiness/stringiness**. Helps separate acute from chronic. The skill comes with practice.'],
            ['**A**', '**Asymmetry**', 'Observation and palpation of the body in general, a region, or a segment; static exam (no motion) and active/passive ROM.'],
            ['**R**', '**Restriction of motion**', 'Active and passive; can involve superficial fascia, muscles, deep fascia or joints. Can be observed during movement but **should be palpated** (fascial drag, segmental motion testing). Relying on observation alone causes errors.'],
            ['**T**', '**Tenderness**', 'With palpation; patient feedback.'],
          ],
        },
        {
          type: 'list',
          title: 'Tools for finding TART',
          items: ['Careful observation of the musculoskeletal system', 'Careful, intelligent, thoughtful palpation', 'Motion testing', 'Patient feedback'],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'How many TART findings? (lecture is inconsistent)',
          items: [
            'Slide 6: diagnosis "requires **one** of the above (the more the better)."',
            'The lecture\'s own practice question: a patient with **tenderness only** (no tissue texture change, symmetric, full active and passive ROM) **does NOT have SD**. OMT is not warranted and the pain needs another explanation.',
            'Another practice answer describes SD "as evidenced by at least **two** of the criteria."',
            '**Practical rule:** tenderness is subjective and is never enough by itself. Look for objective findings (T, A, R). Board reviews emphasize **restriction of motion** and **tissue texture change**.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          text:
            '**Red reflex:** stroke two fingers down the paraspinals. Over **acute** SD the skin **stays red** longer (local vasodilation). Over **chronic** SD it **blanches quickly / turns white** (sympathetic vasoconstriction). This shows up on COMLEX.',
        },
      ],
    },

    {
      id: 'acute-chronic',
      title: 'Acute vs chronic somatic dysfunction',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          beyondLecture: true,
          items: [
            '**Acute:** local inflammatory mediators → **vasodilation and leaky capillaries** (warm, red, boggy edema), ↑ **sudomotor activity** (moist), and reflex **muscle contraction/spasm** guarding the segment. Pain fibers fire sharply.',
            '**Chronic:** long-standing facilitation → sustained **sympathetic vasoconstriction** (cool, pale) and ↓ sweating (dry). Prolonged congestion and immobility → **fibroblast activity and fibrosis** (ropy, stringy, contracted). Muscle loses tone and the segment\'s reflex effects on viscera become established.',
          ],
        },
        {
          type: 'table',
          title: 'Lecture comparison (slides 9 & 13)',
          head: ['Feature', 'Acute', 'Chronic'],
          rows: [
            ['Pain', 'Severe, cutting, **sharp**', '**Dull, achy** with paresthesias'],
            ['Skin', '**Warm, moist, red**, inflamed', '**Cool, pale**'],
            ['Tissue texture', 'Warmth, moisture, bogginess, tissue contraction', '**Dryness, coolness, fibrosis, contracture**'],
            ['Musculature', 'Locally **↑ tone**, contraction, **spasm**', '**↓ tone**, flaccid, mushy, **ropiness**; somatosomatic reflexes common'],
            ['Soft tissue', '**Boggy edema**, acute congestion', 'Congestion, doughy, stringy, **fibrotic**, thickened, resistant, contracted'],
            ['Visceral', '**Minimal** somatovisceral reflex effects', '**Common** somatovisceral reflex effects'],
            ['Red reflex (beyond lecture)', 'Erythema **persists**', '**Blanches** quickly'],
          ],
        },
      ],
    },

    {
      id: 'barriers',
      title: 'Barrier concept and naming SD',
      nodes: [
        {
          type: 'table',
          head: ['Barrier', 'Lecture definition', 'Think of it as'],
          rows: [
            ['**Anatomic**', 'Limit of motion imposed by an anatomic structure; **the limit of passive range of motion**', 'Going past it = tissue damage (fracture, dislocation, rupture)'],
            ['**Physiologic**', '**Limit of active range of motion**', 'How far the patient can move it themselves'],
            ['**Elastic**', 'Range **between the physiologic and anatomic barrier** in which passive ligamentous stretching occurs before tissue disruption', 'The "give" an examiner feels after the patient stops'],
            ['**Restrictive**', 'A **functional limit that abnormally diminishes the normal physiologic range**', 'The barrier of SD; it can release with treatment'],
            ['**Pathologic**', 'Restriction of joint motion **associated with pathologic change of tissues**', 'Osteophytes, contracture, fusion; it is permanent and doesn\'t release with OMT'],
          ],
        },
        { type: 'svg', title: 'Barriers with and without SD', svg: barrierSvg, caption: 'Redrawn from the lecture\'s barrier diagrams (slides 18–22).' },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Classic stem: the patient actively moves less than the other side (e.g., abducts 75° vs 90°), but **the examiner can passively move it further** → the limit is a **restrictive barrier**, not the physiologic barrier (lecture practice question).',
            'If motion stops early **actively and passively** with a hard end-feel and imaging shows degenerative change → **pathologic barrier**.',
            { text: '**HVLA** carries the segment **through the restrictive barrier** with a short, quick thrust but must **not reach the anatomic barrier**.', beyondLecture: true },
          ],
        },
        { type: 'heading', text: 'Describing (naming) somatic dysfunction' },
        {
          type: 'list',
          items: [
            'Best described by **the direction of ease of motion** (emphasized in the lecture). Can also be described by the position of a part relative to an adjacent structure, or by the direction of restriction.',
            { text: 'Example: **T6 FRrSr** = T6 is **flexed, rotated right and sidebent right**. It moves freely into flexion, right rotation and right sidebending, and is **restricted** in extension, left rotation and left sidebending.', beyondLecture: true },
          ],
        },
        {
          type: 'list',
          title: 'Ease and bind (slide 23)',
          items: ['**Ease of motion is found by moving away from the barrier**.', '**Resistance increases as we approach a barrier**.', 'In SD, neutral shifts to a **dysfunctional neutral**, and resistance rises sooner on the restricted side.'],
        },
        {
          type: 'slide',
          n: 17,
          caption: 'Motion-loss diagram: anatomic (A), physiologic (P) and restrictive (R) barriers, original midline/neutral (N) and the new midline in somatic dysfunction, with the shaded zone of motion loss.',
          identify: ['A = anatomic barrier, P = physiologic barrier, R = restrictive ("pathologic" in this older figure) barrier', 'New midline shifted away from the restriction', 'Bind on the restricted side, ease on the free side'],
        },
        {
          type: 'slide',
          n: 20,
          caption: 'Barrier concept with somatic dysfunction: the restrictive barrier cuts into the normal physiologic range; the dysfunctional neutral moves away from it.',
          identify: ['Restrictive barrier (orange)', 'Dysfunctional neutral vs normal neutral (N)'],
        },
      ],
    },

    {
      id: 'direct-indirect',
      title: 'Direct vs indirect technique',
      nodes: [
        {
          type: 'table',
          title: 'The two basic principles of all OMT techniques',
          head: ['', 'Direct', 'Indirect'],
          rows: [
            ['Movement', 'Tissues moved **toward the restrictive barrier**', 'Tissues moved **away from the restrictive barrier**'],
            ['Barrier', '**Directly confronts** the barrier (**bind**)', '**No confrontation** with the barrier (**ease**)'],
            ['Tissue effect', 'Myofascial structures are **stretched, then relax**', 'Tension taken off tissues; **guarding mechanisms decreased or released**'],
            ['End result (both)', 'Relaxed tissue → **improved blood and lymphatic flow**', 'Relaxed tissue → **improved blood and lymphatic flow**'],
          ],
        },
        {
          type: 'p',
          text:
            'For direct technique the physician must know the anatomy being treated (musculotendinous **origin and insertion, depth** of the muscle or fascia, **muscle type**). The direction, depth and force vary from region to region (lecture notes, from Nicholas *Atlas of Osteopathic Techniques*).',
        },
        {
          type: 'table',
          title: 'Technique classification as shown in the lecture (slide 25)',
          head: ['Indirect', 'Can be either (straddle the line)', 'Direct'],
          rows: [
            ['Functional method', 'Visceral manipulation', 'Thrust technique (HVLA)'],
            ['Counterstrain', 'Osteopathic cranial manipulative medicine', 'Lymphatic techniques'],
            ['', 'Still technique', 'Soft tissue technique'],
            ['', 'Muscle energy', ''],
            ['', 'Articulatory technique', ''],
            ['', 'Facilitated positional release', ''],
            ['', 'Myofascial release', ''],
            ['', 'BLT / LAS', ''],
            ['', 'Integrated neuromuscular release', ''],
          ],
          caption:
            'Board convention (beyond lecture): **muscle energy and articulatory are usually taught as direct**, and **FPR and BLT are usually taught as indirect**. Still technique starts indirect and finishes through the barrier. For the school exam, follow the slide.',
        },
        {
          type: 'slide',
          n: 25,
          caption: 'Lecture graphic sorting technique types from indirect (left) to direct (right); boxes crossing the green line can be done either way.',
        },
        {
          type: 'slide',
          n: 21,
          caption: 'Indirect method: physician-directed force moves away from the restrictive barrier.',
        },
        {
          type: 'slide',
          n: 22,
          caption: 'Direct method: physician-directed force moves into the restrictive barrier.',
        },
      ],
    },

    {
      id: 'sd-vs-damage',
      title: 'Somatic dysfunction vs structural damage',
      nodes: [
        {
          type: 'table',
          head: ['Somatic dysfunction', 'Structural damage'],
          rows: [
            ['**Functional and positional** change', '**Structural** change'],
            ['Muscle length and tone **unable to return to physiologic neutral**', '**Disrupted** tissue'],
            ['Joint surfaces apposed in a position that **won\'t allow normal ROM**', '**Fibrosed or scarred**, **deformed** or **malformed** tissue'],
          ],
        },
        {
          type: 'list',
          items: [
            'A **sprained ankle** has structural damage by definition (micro to full ligament tears). It is **not** an example of SD, but probably **has concurrent SD**.',
            'SD may be present, and **often remains, after the structural damage has healed**.',
            'A **fracture is not SD**. Look for SD in the surrounding structures (lecture practice question).',
          ],
        },
        {
          type: 'list',
          title: 'Why recognizing SD matters (slide 26)',
          items: ['Treatable with OMT', 'Helps confirm a diagnosis (structural or visceral)', 'Improves diagnostic accuracy', 'Recognizing and treating it helps the patient reach their health potential'],
        },
      ],
    },

    {
      id: 'viscerosomatic',
      title: 'Viscerosomatic levels (lecture chart)',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          text:
            'Visceral afferents return to the **same spinal segments that send that organ its sympathetic preganglionics**. A diseased organ bombards those segments → the segment becomes **facilitated** → paraspinal muscle hypertonicity and tissue texture change appear at those **thoracolumbar levels**. That is why the sympathetic chart doubles as a **"where to look for TART"** chart.',
        },
        { type: 'svg', title: 'Sympathetic levels at a glance', svg: vsrSvg(), caption: 'Built from the lecture\'s simplified testing chart (slide 29).' },
        {
          type: 'table',
          title: 'Full lecture chart (slide 29)',
          head: ['Viscera', 'Sympathetic levels', 'Parasympathetic'],
          rows: [
            ['Head and neck', 'T1–4', 'CN III, VII, IX, X'],
            ['Heart', 'T1–5', 'Vagus'],
            ['Lung', 'T2–7', 'Vagus'],
            ['Esophagus', 'T3–6', 'Vagus'],
            ['Stomach', 'T5–9', 'Vagus'],
            ['Liver', 'T5–9', 'Vagus'],
            ['Gallbladder', 'T5–9', 'Vagus'],
            ['Spleen', 'T5–9', 'Vagus'],
            ['Pancreas', 'T5–9', 'Vagus'],
            ['Duodenum (before ligament of Treitz)', 'T5–9', 'Vagus'],
            ['Jejunum', 'T10–11', 'Vagus'],
            ['Ileum', 'T10–11', 'Vagus'],
            ['Ascending colon, proximal ⅔ transverse colon, appendix', 'T10–11', 'Vagus'],
            ['Distal ⅓ transverse colon', 'T12–L2', 'S2–4'],
            ['Descending & sigmoid colon (after splenic flexure)', 'T12–L2', 'S2–4'],
            ['Rectum', 'T12–L2', 'S2–4'],
            ['Kidneys', 'T10–L1', 'Vagus'],
            ['Adrenal medulla', 'T10–11', 'Vagus'],
            ['Upper ureters', 'T10–11', 'Vagus'],
            ['Lower ureters', 'T12–L1', 'S2–4'],
            ['Bladder', 'T11–L2', 'S2–4'],
            ['Gonads', 'T10–11', 'S2–4'],
            ['Uterus and cervix', 'T10–L2', 'S2–4'],
            ['Erectile tissue of penis and clitoris', 'T11–L2', 'S2–4'],
            ['Prostate', 'T11–L2', 'S2–4'],
            ['Upper extremities', 'T2–7', 'None'],
            ['Lower extremities', 'T10–L2', 'None'],
          ],
          caption: 'The lecture notes this chart is simplified for testing and doesn\'t reflect the full variability of the autonomic nervous system (sources: Seffinger 2018; DiGiovanna 2020).',
        },
        {
          type: 'slide',
          n: 30,
          caption: 'Expanded chart from Nicholas & Nicholas listing sympathetic innervation, parasympathetic innervation, and the paraspinal levels where sympathetic and parasympathetic reflexes are found (including laterality).',
          identify: ['Parasympathetic (vagal) reflex findings at **occiput–C2**', 'Pelvic splanchnic reflex findings at **S2–S4**', 'Laterality column (e.g., right vs left for GI organs)'],
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            'Laterality often tested: **gallbladder, liver, appendix, ascending colon → right**; **stomach, spleen → left**; **heart usually left**; kidneys, ureters, gonads → same side as the organ.',
            'Viscerosomatic findings are typically **deep, involve 2 or more adjacent segments, feel "acute" (warm, boggy, hypertonic)**, and **return quickly after OMT** because the visceral driver persists.',
            'Vagal viscerosomatic findings → **OA/C1–C2** tissues; pelvic splanchnic → **sacrum (S2–S4)**.',
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          beyondLecture: true,
          text:
            'Using the chart for treatment: **sympathetic** levels → rib raising or paraspinal inhibition at the matching thoracolumbar segments (e.g., T10–L2 for ileus after surgery). **Parasympathetic** → OA release/suboccipital (vagus) or sacral rocking (S2–S4).',
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Which of the following is the definition of somatic dysfunction?',
      choices: [
        { text: 'Structural change in tissue such as scarring or fibrosis', why: 'This describes structural damage, which the lecture contrasts with SD.' },
        { text: 'Impaired or altered function of related components of the somatic system and their related vascular, lymphatic and neural elements', why: 'Correct. Lecture/Glossary definition.' },
        { text: 'Any musculoskeletal pain reported by the patient', why: 'Pain (tenderness) is one TART element and is not enough by itself.' },
        { text: 'A limitation of motion caused by pathologic change of tissues', why: 'This describes the pathologic barrier.' },
        { text: 'Loss of motion at the anatomic barrier', why: 'The anatomic barrier is the normal limit of passive motion.' },
      ],
      answer: 1,
      explanation: 'SD = **impaired or altered function** of related components of the somatic (body framework) system: skeletal, arthrodial, myofascial structures and their related vascular, lymphatic and neural elements.',
      omm: true,
    },
    {
      id: 'f2',
      stem: 'According to the lecture, what is the only indication for osteopathic manipulative treatment?',
      choices: [
        { text: 'Musculoskeletal pain', why: 'Pain without SD (e.g., tenderness only) doesn\'t warrant OMT.' },
        { text: 'Somatic dysfunction', why: 'Correct. "Is the ONLY indication for OMT!"' },
        { text: 'Structural damage such as a ligament tear', why: 'Structural damage isn\'t SD, though SD may coexist.' },
        { text: 'Patient request', why: 'A request doesn\'t create an indication.' },
        { text: 'A positive viscerosomatic reflex', why: 'The somatic component of a viscerosomatic reflex is treated because it is SD, not because of the reflex itself.' },
      ],
      answer: 1,
      explanation: 'Somatic dysfunction is the **only** indication for OMT.',
      omm: true,
    },
    {
      id: 'f3',
      stem: 'Which is an example of secondary somatic dysfunction?',
      choices: [
        { text: 'Paraspinal dysfunction after lifting a heavy box', why: 'Trauma or strain → primary SD.' },
        { text: 'Dysfunction from repetitive microtrauma on an assembly line', why: 'Repetitive microtrauma → primary SD.' },
        { text: 'Dysfunction arising from facet arthritis', why: 'Correct. Secondary SD arises in response to other conditions such as DDD, facet arthritis or spinal deformity.' },
        { text: 'A whiplash injury in a car crash', why: 'Direct trauma → primary SD.' },
        { text: 'A fall onto the buttocks', why: 'Direct trauma → primary SD.' },
      ],
      answer: 2,
      explanation: '**Primary SD** = trauma or repetitive microtrauma. **Secondary SD** = a response to another condition (DDD, facet arthritis, spinal deformity, or other primary or secondary SD).',
      omm: true,
    },
    {
      id: 'f4',
      stem: 'The "key lesion" is best defined as the somatic dysfunction that:',
      choices: [
        { text: 'Is most tender to palpation', why: 'Tenderness doesn\'t identify the key lesion.' },
        { text: 'Causes and maintains an entire pattern of dysfunction', why: 'Correct. It is often the most restricted area; fixing it gives the greatest overall improvement.' },
        { text: 'Is always located at a spinal transition zone', why: 'It can be anywhere.' },
        { text: 'Has the most acute tissue texture changes', why: 'Acuity doesn\'t define it.' },
        { text: 'Is caused by a viscerosomatic reflex', why: 'A key lesion can be primary or secondary.' },
      ],
      answer: 1,
      explanation: 'Key lesion ("area of greatest restriction"): **causes and maintains the whole pattern**, is frequently the **most restricted** structure, and its correction yields the **greatest improvement** in overall physiology.',
      omm: true,
    },
    {
      id: 'f5',
      stem: 'Which set of tissue texture findings is most consistent with ACUTE somatic dysfunction?',
      choices: [
        { text: 'Cool, dry, ropy tissue with decreased tone', why: 'Chronic findings.' },
        { text: 'Warm, moist, boggy tissue with increased tone', why: 'Correct. Inflammation → vasodilation, edema, ↑ sweating, reflex contraction.' },
        { text: 'Pale, doughy tissue with fibrosis', why: 'Chronic findings.' },
        { text: 'Cool, moist tissue with flaccid muscle', why: 'Mixed. Coolness and flaccidity are chronic.' },
        { text: 'Normal temperature with contracture', why: 'Contracture is chronic.' },
      ],
      answer: 1,
      explanation: 'Acute tissue texture change = **warmth, moisture, bogginess, tissue contraction** (↑ tone, spasm). Chronic = **dryness, coolness, fibrosis, contracture**.',
      omm: true,
    },
    {
      id: 'f6',
      stem: 'Which feature is characteristic of CHRONIC rather than acute somatic dysfunction?',
      choices: [
        { text: 'Severe, sharp, cutting pain', why: 'Acute.' },
        { text: 'Red, inflamed skin', why: 'Acute.' },
        { text: 'Boggy edema', why: 'Acute.' },
        { text: 'Common somatovisceral reflex effects', why: 'Correct. Chronic facilitation makes somatovisceral effects common; in acute SD they are minimal.' },
        { text: 'Local muscle spasm', why: 'Acute (↑ tone).' },
      ],
      answer: 3,
      explanation: 'Chronic SD: dull achy pain with paresthesias, cool pale skin, ↓ tone/ropiness, fibrotic tissue, and **common somatovisceral effects**.',
      omm: true,
    },
    {
      id: 'f7',
      stem: 'The lecture states that the positional and motion aspects of somatic dysfunction are best described using which of the following?',
      choices: [
        { text: 'The direction of restriction', why: 'Acceptable, but not the preferred method.' },
        { text: 'The direction of ease of motion', why: 'Correct. SD is named for where it moves freely.' },
        { text: 'The most tender point', why: 'Tenderness locates SD; it doesn\'t describe its motion.' },
        { text: 'The patient\'s position of comfort', why: 'This relates to counterstrain positioning, not SD nomenclature.' },
        { text: 'The anatomic barrier', why: 'The anatomic barrier is the normal passive limit.' },
      ],
      answer: 1,
      explanation: 'SD is described by **direction of ease** (e.g., T6 FRrSr = flexed, rotated right, sidebent right; restricted in the opposite directions).',
      omm: true,
    },
    {
      id: 'f8',
      stem: 'The limit of passive range of motion imposed by an anatomic structure is the:',
      choices: [
        { text: 'Physiologic barrier', why: 'Limit of active ROM.' },
        { text: 'Anatomic barrier', why: 'Correct.' },
        { text: 'Elastic barrier', why: 'The range between physiologic and anatomic barriers.' },
        { text: 'Restrictive barrier', why: 'A functional limit within the physiologic range.' },
        { text: 'Pathologic barrier', why: 'Restriction from pathologic tissue change.' },
      ],
      answer: 1,
      explanation: '**Anatomic barrier** = limit of **passive** motion. **Physiologic barrier** = limit of **active** motion.',
      omm: true,
    },
    {
      id: 'f9',
      stem: 'The range between the physiologic and anatomic barriers, in which passive ligamentous stretching occurs before tissue disruption, is called the:',
      choices: [
        { text: 'Restrictive barrier', why: 'A functional limit that shrinks the physiologic range.' },
        { text: 'Pathologic barrier', why: 'Restriction from tissue pathology.' },
        { text: 'Elastic barrier', why: 'Correct.' },
        { text: 'Dysfunctional neutral', why: 'The shifted midpoint of available motion in SD, not a range.' },
        { text: 'Physiologic barrier', why: 'The limit of active motion, the inner edge of this range.' },
      ],
      answer: 2,
      explanation: 'The **elastic barrier** is the zone between the physiologic and anatomic barriers where passive ligamentous stretch occurs before tissue disruption.',
      omm: true,
    },
    {
      id: 'f10',
      stem: 'Which is the best example of a pathologic barrier?',
      choices: [
        { text: 'Hypertonic paraspinal muscle limiting thoracic rotation', why: 'A functional restriction → restrictive barrier.' },
        { text: 'Osteophytes in an osteoarthritic knee limiting flexion', why: 'Correct. Restriction caused by pathologic change in the tissues.' },
        { text: 'Normal end-range of elbow extension', why: 'Anatomic barrier.' },
        { text: 'The point where a patient stops actively bending forward', why: 'Physiologic barrier.' },
        { text: 'Fascial tension felt when approaching a dysfunctional segment\'s bind', why: 'Restrictive barrier.' },
      ],
      answer: 1,
      explanation: '**Pathologic barrier** = restriction associated with **pathologic change of tissues** (osteophytes, contracture, fusion). It isn\'t expected to release with OMT.',
      omm: true,
    },
    {
      id: 'f11',
      stem: 'An indirect OMT technique is defined as one that:',
      choices: [
        { text: 'Moves tissues toward the restrictive barrier', why: 'That is direct.' },
        { text: 'Moves tissues away from the restrictive barrier toward ease', why: 'Correct. No confrontation with the barrier; guarding decreases.' },
        { text: 'Uses a high-velocity thrust', why: 'HVLA is a direct technique.' },
        { text: 'Requires patient muscle contraction', why: 'That describes muscle energy, a different classification.' },
        { text: 'Targets the anatomic barrier', why: 'No technique should target the anatomic barrier.' },
      ],
      answer: 1,
      explanation: '**Direct** = toward the barrier (bind), tissue stretched then relaxes. **Indirect** = away from the barrier (ease), tension taken off, guarding released. Both improve blood and lymph flow.',
      omm: true,
    },
    {
      id: 'f12',
      stem: 'Per the lecture\'s viscerosomatic chart, sympathetic innervation of the kidneys arises from which spinal levels?',
      choices: [
        { text: 'T5–T9', why: 'Upper GI organs (stomach, liver, GB, spleen, pancreas, duodenum).' },
        { text: 'T10–L1', why: 'Correct.' },
        { text: 'T12–L2', why: 'Distal colon, rectum.' },
        { text: 'T1–T5', why: 'Heart.' },
        { text: 'T2–T7', why: 'Lungs and upper extremities.' },
      ],
      answer: 1,
      explanation: 'Kidneys: **T10–L1** sympathetic, **vagus** parasympathetic (lecture chart).',
      omm: true,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 44-year-old man has had right-sided thoracic pain for 1 week. He denies fever, chills, night sweats, nausea, vomiting, diarrhea, change in appetite, weight loss or recent injury. Temperature 37.0 °C, BP 126/80 mm Hg, pulse 72/min. Postural exam shows no scoliosis, and the thoracic spine is symmetric. There is localized tenderness over the right 6th rib angle posteriorly. There are no tissue texture or temperature changes, and active and passive motion of the thoracic spine and rib cage is full. He asks for OMT because his cousin is a DO. What is the most accurate response?',
      choices: [
        { text: '"Yes — you meet criteria for somatic dysfunction, so OMT is warranted."', why: 'He has only one subjective finding; there is no objective evidence of SD.' },
        { text: '"Yes — you are tender over the rib angle, so we can try to help that today."', why: 'Tenderness alone isn\'t an indication for OMT.' },
        { text: '"I don\'t think OMT is warranted. You don\'t have somatic dysfunction, so we need to find another explanation for your pain."', why: 'Correct. No T, A or R; only tenderness. Unexplained pain needs a workup.' },
        { text: '"Yes — tenderness is the main criterion for somatic dysfunction."', why: 'Tenderness is the most subjective criterion, not the main one.' },
        { text: '"I\'m a DO, but I don\'t do manipulation; I\'ll refer you to physical therapy."', why: 'This dodges the clinical question and still treats without a diagnosis.' },
      ],
      answer: 2,
      explanation:
        'From the lecture\'s practice question. SD is diagnosed with **TART**, and SD is the **only indication for OMT**. With no tissue texture change, no asymmetry and **full motion**, isolated tenderness doesn\'t establish SD. Pain without SD needs a diagnostic explanation (rib lesion, zoster before the rash, visceral referral, etc.).',
      omm: true,
    },
    {
      id: 'c2',
      stem:
        'You give a talk on OMT to physicians and researchers. After you define somatic dysfunction, an MD asks: "So if a 34-year-old has a car crash and fractures his right humerus, is the fractured humerus somatic dysfunction?" (Picture this patient in the ED: BP 132/84 mm Hg, pulse 98/min, obvious midshaft deformity.) What is the most accurate reply?',
      choices: [
        { text: '"Yes. Structural damage is the same thing as somatic dysfunction."', why: 'The lecture explicitly separates the two.' },
        { text: '"Yes. Structural damage and somatic dysfunction always occur together."', why: 'They often coexist, but not always, and they are still different things.' },
        { text: '"Yes. Any fracture equals somatic dysfunction."', why: 'A fracture is structural damage (disrupted tissue).' },
        { text: '"No. Structural damage and SD aren\'t the same, but you will often find SD in nearby structures, shown by TART findings."', why: 'Correct.' },
        { text: '"Yes, as long as there is tenderness, tissue texture change, asymmetry or restriction."', why: 'TART findings in a fractured bone come from the structural injury itself; that still isn\'t SD.' },
      ],
      answer: 3,
      explanation:
        'Lecture: SD = **functional and positional** change; structural damage = **disrupted, fibrosed, deformed or malformed** tissue. A fracture (like a sprained ankle) is structural damage that **often has concurrent SD** in surrounding tissues. That SD may persist after the fracture heals.',
      omm: true,
    },
    {
      id: 'c3',
      stem:
        'A 17-year-old right-handed high school pitcher has right shoulder pain. Vitals are normal. He actively abducts his left shoulder to 90° but his right only to 75°. When you support his right arm, you can passively abduct it to 90° with little resistance. Structural exam shows hypertonicity of the right posterior rotator cuff and a tender point in the right infraspinatus. What is the barrier at 75° of abduction in his right shoulder?',
      choices: [
        { text: 'Anatomic barrier', why: 'The anatomic barrier is the limit of passive motion; you moved past 75° passively.' },
        { text: 'Physiologic barrier', why: 'Tempting, since 75° is where active motion stops, but it is abnormally reduced compared with the other side.' },
        { text: 'Pathologic barrier', why: 'Nothing suggests pathologic tissue change, and passive motion is full.' },
        { text: 'Elastic barrier', why: 'The elastic barrier is a range beyond the physiologic barrier, not a stopping point.' },
        { text: 'Restrictive barrier', why: 'Correct. A functional limit that abnormally diminishes the normal physiologic range.' },
      ],
      answer: 4,
      explanation:
        'From the lecture\'s practice question. Two steps: (1) active motion stops at 75° vs 90° on the normal side, so the physiologic range is **abnormally diminished**; (2) passive motion reaches normal, so the limit is **functional**, not structural. That is the **restrictive barrier** of somatic dysfunction.',
      omm: true,
    },
    {
      id: 'c4',
      stem:
        'A classmate is preparing a case presentation on a 61-year-old man with an acute inferior-wall myocardial infarction (BP 148/92 mm Hg, pulse 104/min, diaphoretic) and needs to describe the viscerosomatic findings. Using your lecture\'s chart, at which spinal levels would you expect reflex somatic dysfunction?',
      choices: [
        { text: 'T1–T5', why: 'Correct. Lecture chart: heart = T1–5.' },
        { text: 'T5–T7', why: 'This doesn\'t match the cardiac levels.' },
        { text: 'T5–T9 on the left', why: 'T5–T9 is the upper GI level (stomach and spleen on the left).' },
        { text: 'T11–L1', why: 'Kidney/ureter territory.' },
        { text: 'T6–T9 on the right', why: 'Gallbladder/liver pattern.' },
      ],
      answer: 0,
      explanation:
        'From the lecture\'s practice question. Cardiac sympathetic innervation (and so viscerosomatic reflex findings) = **T1–T5**. Board resources often add **"left-sided"** for the heart. Parasympathetic (vagal) reflex findings would be at **occiput–C2**.',
      omm: true,
    },
    {
      id: 'c5',
      stem:
        'A 46-year-old woman has 2 days of right upper quadrant pain that started after a fatty meal. Temperature 38.3 °C, BP 132/84 mm Hg, pulse 104/min, respiratory rate 18/min. She stops inspiring during deep palpation under the right costal margin. Structural exam shows deep, warm, boggy tissue texture change and paraspinal hypertonicity at right T6–T8, involving several adjacent segments. The findings return within an hour after soft tissue treatment. Which best explains her paraspinal findings?',
      choices: [
        { text: 'Primary somatic dysfunction from repetitive microtrauma', why: 'Nothing suggests mechanical strain, and primary SD wouldn\'t recur this quickly.' },
        { text: 'Somatovisceral reflex from thoracic SD causing gallbladder inflammation', why: 'This reverses the direction. The organ is driving the somatic findings.' },
        { text: 'Viscerosomatic reflex from the gallbladder at its T5–T9 sympathetic levels', why: 'Correct. Visceral afferents facilitate the matching segments.' },
        { text: 'Viscerosomatic reflex from the small intestine at T10–T11', why: 'Wrong organ and wrong levels.' },
        { text: 'Somatosomatic reflex from a lumbar key lesion', why: 'A somatosomatic reflex wouldn\'t explain fever and a positive Murphy sign.' },
      ],
      answer: 2,
      explanation:
        'Step 1: fever + postprandial RUQ pain + Murphy sign = **acute cholecystitis**. Step 2: gallbladder sympathetics = **T5–T9** (lecture chart), classically **right-sided**. The paraspinal findings are a **viscerosomatic reflex**. They are deep, span adjacent segments, look acute, and **recur quickly** because the visceral driver persists.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 29-year-old warehouse worker strained his low back lifting a pallet 2 days ago. Temperature 37.1 °C, BP 124/78 mm Hg, pulse 84/min. He describes sharp, severe pain. The left L2–L4 paraspinals are warm, moist and boggy with palpable spasm, and stroking the area leaves a red line that persists. Which process best explains the warmth and moisture?',
      choices: [
        { text: 'Sustained sympathetic vasoconstriction from chronic facilitation', why: 'This produces the cool, pale, dry skin of chronic SD.' },
        { text: 'Local inflammation with vasodilation and increased sudomotor activity', why: 'Correct. Acute SD: vasodilation (warm, red, boggy) and ↑ sweating (moist).' },
        { text: 'Fibrosis and contracture of the paraspinal fascia', why: 'Chronic change, not seen at 2 days.' },
        { text: 'A viscerosomatic reflex from the kidney', why: 'No visceral symptoms, and the trigger is mechanical.' },
        { text: 'Decreased lymphatic flow causing chronic congestion', why: 'Chronic congestion feels doughy and cool, not warm and moist.' },
      ],
      answer: 1,
      explanation:
        'This is **acute primary SD** (trauma 2 days ago): **warm, moist, red, boggy, ↑ tone/spasm, sharp pain**, and the **red reflex persists**. Local inflammatory mediators cause vasodilation and edema, and sudomotor activity increases.',
      omm: true,
    },
    {
      id: 'c7',
      stem:
        'A 63-year-old office worker has had a dull, achy upper back and neck pain with intermittent paresthesias for 10 months. BP 138/86 mm Hg, pulse 70/min, BMI 31. She also describes frequent heartburn. The upper thoracic paraspinals are cool, pale, dry and ropy with decreased tone, and stroking the skin causes rapid blanching. Which statement about her somatic dysfunction is most accurate?',
      choices: [
        { text: 'It is acute, and somatovisceral effects are unlikely', why: 'Every finding here is chronic.' },
        { text: 'It is chronic, and somatovisceral reflex effects are common', why: 'Correct. Chronic SD: cool, pale, dry, ropy, ↓ tone, dull ache, and common somatovisceral effects.' },
        { text: 'It is chronic, so OMT is contraindicated', why: 'Chronic SD is still SD and still an indication for OMT.' },
        { text: 'It is structural damage, not somatic dysfunction', why: 'Fibrosis is a tissue texture change of chronic SD, not structural damage of a bone or ligament.' },
        { text: 'It is acute, with boggy edema expected on deeper palpation', why: 'Bogginess is acute; chronic tissue is doughy or fibrotic.' },
      ],
      answer: 1,
      explanation:
        'Chronic SD (lecture): **dull achy pain with paresthesias, cool pale skin, ↓ tone, ropiness, fibrosis**, and **somatovisceral effects are common**. Her upper thoracic facilitation could plausibly add to upper GI symptoms (esophagus T3–T6, stomach T5–T9).',
      omm: true,
    },
    {
      id: 'c8',
      stem:
        'A 71-year-old man has had progressive right knee pain and stiffness for 6 years. BP 142/84 mm Hg, pulse 68/min. There is crepitus and bony enlargement of the joint. He can flex the knee actively to 95°. When you try to flex it passively, motion stops abruptly at 95° with a hard end-feel. Radiographs show joint-space narrowing and osteophytes. What is the barrier at 95° of flexion?',
      choices: [
        { text: 'Restrictive barrier', why: 'A restrictive barrier is functional; passive motion would usually go beyond it.' },
        { text: 'Pathologic barrier', why: 'Correct. Restriction associated with pathologic tissue change (osteophytes, joint-space loss).' },
        { text: 'Anatomic barrier', why: 'The normal anatomic barrier of knee flexion is much further. This limit is caused by disease.' },
        { text: 'Physiologic barrier', why: 'Active and passive limits are the same, and both are abnormal.' },
        { text: 'Elastic barrier', why: 'The elastic barrier is a range, and there is no elastic give here.' },
      ],
      answer: 1,
      explanation:
        'Active = passive = 95° with a **hard end-feel** and **degenerative change on imaging** → **pathologic barrier**. Compare the restrictive barrier, where the patient stops early but the examiner can go further.',
      omm: true,
    },
    {
      id: 'c9',
      stem:
        'A 38-year-old woman has mid-back pain. Vitals are normal. Segmental exam shows T5 rotates and sidebends more easily to the right, and the segment moves more freely when the spine is flexed. You plan an indirect technique. Which positioning of T5 is appropriate?',
      choices: [
        { text: 'Extension, left rotation, left sidebending', why: 'This moves into the restrictive barrier = direct.' },
        { text: 'Flexion, right rotation, right sidebending', why: 'Correct. T5 FRrSr; indirect = into the ease.' },
        { text: 'Flexion, left rotation, left sidebending', why: 'Mixed. Left rotation and left sidebending are the restricted directions.' },
        { text: 'Extension, right rotation, right sidebending', why: 'Mixed. Extension is the restricted direction.' },
        { text: 'Neutral, with a thrust into left rotation', why: 'A thrust into the barrier is direct (HVLA).' },
      ],
      answer: 1,
      explanation:
        'Step 1: SD is named by ease → **T5 FRrSr** (flexed, rotated right, sidebent right). Step 2: **indirect** = move away from the restrictive barrier, toward ease → place T5 in **flexion, right rotation, right sidebending**. Direct would be the reverse.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c10',
      stem:
        'A 29-year-old woman has painful menstrual cramps each cycle. Temperature 36.8 °C, BP 112/70 mm Hg, pulse 74/min. Pelvic exam and ultrasound are normal. Structural exam shows paraspinal tissue texture changes from T10 through L2 and boggy tissue over the sacrum at S2–S4. Using the lecture chart, which organ best explains both the thoracolumbar and sacral findings?',
      choices: [
        { text: 'Ovaries', why: 'Gonads are T10–T11 only, which doesn\'t account for T12–L2.' },
        { text: 'Uterus and cervix', why: 'Correct. T10–L2 sympathetic and S2–S4 parasympathetic.' },
        { text: 'Sigmoid colon', why: 'T12–L2 + S2–S4 doesn\'t explain the T10–T11 findings.' },
        { text: 'Kidneys', why: 'T10–L1 with vagal parasympathetics; no sacral component.' },
        { text: 'Bladder', why: 'T11–L2 + S2–S4 misses T10.' },
      ],
      answer: 1,
      explanation:
        'Match both columns of the chart: **uterus and cervix = T10–L2 sympathetic + S2–S4 parasympathetic**. The other options each match only part of the pattern.',
      omm: true,
    },
  ],
}
