// Source: ANATOMY/Posterior Abdominal wall and Diaphragm (with voiceover).pptx — Dr. A. Imam, MD, PhD (37 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const hiatusSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The three major openings of the diaphragm by vertebral level and contents">
<style>
.dh-t{fill:var(--ink);font-size:13px;font-weight:700}
.dh-s{fill:var(--muted);font-size:11px}
.dh-b{fill:var(--ink);font-size:12px;font-weight:700}
</style>
<text class="dh-t" x="340" y="20" text-anchor="middle">Major openings of the diaphragm</text>
<rect x="70" y="36" width="44" height="236" rx="8" fill="var(--fill1)" stroke="var(--ink)" stroke-width="1.2"/>
<text class="dh-b" x="92" y="72" text-anchor="middle">T8</text>
<text class="dh-b" x="92" y="148" text-anchor="middle">T10</text>
<text class="dh-b" x="92" y="224" text-anchor="middle">T12</text>
<line x1="114" y1="68" x2="160" y2="68" stroke="var(--c1)" stroke-width="2.5"/>
<line x1="114" y1="144" x2="160" y2="144" stroke="var(--c3)" stroke-width="2.5"/>
<line x1="114" y1="220" x2="160" y2="220" stroke="var(--c2)" stroke-width="2.5"/>
<rect x="160" y="40" width="500" height="60" rx="10" fill="var(--fill2)" stroke="var(--c1)" stroke-width="1.5"/>
<text class="dh-b" x="176" y="62" fill="var(--c1)">CAVAL opening — in the central tendon</text>
<text class="dh-s" x="176" y="80">IVC · right phrenic nerve · lymph vessels</text>
<text class="dh-s" x="176" y="94">tendon is pulled open as the diaphragm contracts (helps venous return)</text>
<rect x="160" y="116" width="500" height="60" rx="10" fill="var(--fill3)" stroke="var(--c3)" stroke-width="1.5"/>
<text class="dh-b" x="176" y="138" fill="var(--c3)">ESOPHAGEAL hiatus — fleshy part of the right crus</text>
<text class="dh-s" x="176" y="156">esophagus · right and left vagal trunks</text>
<text class="dh-s" x="176" y="170">esophageal branches of the left gastric vessels</text>
<rect x="160" y="192" width="500" height="60" rx="10" fill="var(--fill4)" stroke="var(--c2)" stroke-width="1.5"/>
<text class="dh-b" x="176" y="214" fill="var(--c2)">AORTIC hiatus — behind the median arcuate ligament</text>
<text class="dh-s" x="176" y="232">aorta · thoracic duct · azygos vein</text>
<text class="dh-s" x="176" y="246">technically behind the diaphragm, so not squeezed in inspiration</text>
<text class="dh-s" x="340" y="290" text-anchor="middle">"I 8 10 Eggs At 12": IVC T8, Esophagus T10, Aorta T12</text>
</svg>`

const plexSvg = `
<svg viewBox="0 0 680 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Branches of the lumbar plexus emerging lateral, anterior and medial to psoas major">
<style>
.lp2-t{fill:var(--ink);font-size:13px;font-weight:700}
.lp2-s{fill:var(--muted);font-size:11px}
.lp2-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.lp2-n{fill:none;stroke-width:3.5;stroke-linecap:round}
</style>
<text class="lp2-t" x="340" y="20" text-anchor="middle">Lumbar plexus (T12–L4) and psoas major, anterior view of the right side</text>
<text class="lp2-s" x="120" y="40" text-anchor="middle">← LATERAL</text>
<text class="lp2-s" x="560" y="40" text-anchor="middle">MEDIAL →</text>
<rect x="296" y="48" width="88" height="250" rx="30" fill="var(--fill2)" stroke="var(--c1)" stroke-width="2"/>
<text class="lp2-b" x="340" y="70" text-anchor="middle">PSOAS</text>
<text class="lp2-b" x="340" y="84" text-anchor="middle">MAJOR</text>
<rect x="470" y="48" width="40" height="250" rx="8" fill="var(--fill1)" stroke="var(--ink)" stroke-width="1"/>
<text class="lp2-s" x="490" y="66" text-anchor="middle">T12</text>
<text class="lp2-s" x="490" y="106" text-anchor="middle">L1</text>
<text class="lp2-s" x="490" y="146" text-anchor="middle">L2</text>
<text class="lp2-s" x="490" y="186" text-anchor="middle">L3</text>
<text class="lp2-s" x="490" y="226" text-anchor="middle">L4</text>
<text class="lp2-s" x="490" y="266" text-anchor="middle">L5</text>
<path class="lp2-n" d="M298,100 L170,92" stroke="var(--c3)"/>
<text class="lp2-b" x="164" y="90" text-anchor="end">Iliohypogastric (L1)</text>
<path class="lp2-n" d="M298,116 L170,118" stroke="var(--c3)"/>
<text class="lp2-b" x="164" y="122" text-anchor="end">Ilioinguinal (L1)</text>
<path class="lp2-n" d="M298,164 L170,172" stroke="var(--c5)"/>
<text class="lp2-b" x="164" y="170" text-anchor="end">Lateral femoral</text>
<text class="lp2-s" x="164" y="184" text-anchor="end">cutaneous (L2, L3)</text>
<path class="lp2-n" d="M298,226 L170,250" stroke="var(--c2)"/>
<text class="lp2-b" x="164" y="250" text-anchor="end">Femoral (L2–L4)</text>
<text class="lp2-s" x="164" y="264" text-anchor="end">in the groove with iliacus</text>
<circle cx="340" cy="140" r="6" fill="var(--c6)"/>
<path class="lp2-n" d="M340,146 L340,300" stroke="var(--c6)" stroke-dasharray="7 4"/>
<text class="lp2-b" x="352" y="136" fill="var(--c6)">Genito-</text>
<text class="lp2-b" x="352" y="150" fill="var(--c6)">femoral</text>
<text class="lp2-s" x="352" y="164">(L1, L2)</text>
<text class="lp2-s" x="352" y="178">pierces</text>
<text class="lp2-s" x="352" y="192">the front</text>
<path class="lp2-n" d="M382,228 L560,250" stroke="var(--c4)"/>
<text class="lp2-b" x="566" y="246">Obturator</text>
<text class="lp2-s" x="566" y="260">(L2–L4)</text>
<path class="lp2-n" d="M382,262 L560,292" stroke="var(--c4)" stroke-dasharray="3 3"/>
<text class="lp2-b" x="566" y="290">Lumbosacral</text>
<text class="lp2-s" x="566" y="304">trunk (L4, L5)</text>
</svg>`

export default {
  summary: [
    '**Posterior abdominal wall:** bones = lumbar vertebrae (large, increasing L1→L5; sagittal facets favor flexion/extension), sacrum, iliac fossae, **ribs 11–12** (rib 12 behind the upper poles of both kidneys, rib 11 behind the left). Muscles: **psoas major** medially (T12–L5 bodies, discs, TPs → **lesser trochanter** with iliacus; **L1–L4 ventral rami**; main **hip flexor**), **psoas minor** (60%; L1), **quadratus lumborum** laterally (iliolumbar lig. + iliac crest → **rib 12**; T12–L3; lateral flexion, fixes rib 12 in inspiration), **iliacus** inferiorly (**femoral n.**), **diaphragm** above. **Psoas abscess** (TB spine) tracks in the psoas sheath **under the inguinal ligament** into the upper thigh.',
    '**Diaphragm:** dome (right cupola higher over the liver: **right dome at rib 5, left at the 5th intercostal space** in expiration). Origins: **sternal** (xiphoid), **costal** (lower 6 cartilages), **vertebral** (**right crus L1–L3**, **left crus L1–L2**, **median, medial and lateral arcuate ligaments**) → **central tendon**. **Phrenic nerves = motor**; lower 6–7 intercostals = sensory to the periphery. Main muscle of **inspiration** (increases vertical diameter). Blood: musculophrenic, pericardiacophrenic, superior phrenic above; **inferior phrenic** below.',
    '**Openings:** **T8 caval** (central tendon: **IVC, right phrenic n.**, lymph), **T10 esophageal** (right crus: **esophagus, both vagi**, esophageal branches of left gastric vessels), **T12 aortic** (behind the median arcuate ligament: **aorta, thoracic duct, azygos**). Minor: **splanchnic nerves** pierce the crura, **sympathetic trunks** pass behind the **medial arcuate ligaments**, **superior epigastric a.** between sternal and costal slips. **Traumatic diaphragmatic hernia**: motor vehicle accidents, usually **left** (the liver protects the right), through the **lumbocostal triangle**.',
    '**Abdominal aorta:** on L1–L4, bifurcating at **L4** just **left of midline** into the common iliacs. Unpaired visceral: **celiac, SMA, IMA**; paired visceral: **middle suprarenal, renal, gonadal**; parietal: **inferior phrenic, lumbar, median sacral**. **Ruptured AAA**: severe abdominal/back pain, about **90% mortality** if unrecognized; open graft or **endovascular** repair. **IVC**: drains everything below the diaphragm, pierces it at **T8**; tributaries = common iliacs, lumbar, **right** gonadal, renal, **right** suprarenal, inferior phrenic, hepatic; **none from the GI tract** (that is the portal vein).',
    '**IVC obstruction collaterals (3):** **inferior ↔ superior epigastric** veins; **superficial epigastric ↔ lateral thoracic** (thoracoepigastric, to the axillary v.); **epidural venous plexus ↔ lumbar veins ↔ azygos system** (via the **ascending lumbar** veins). **Lumbar plexus** (L1–L4 + T12) forms inside **psoas**: lateral = **iliohypogastric, ilioinguinal (L1), lateral femoral cutaneous (L2–L3), femoral (L2–L4)**; anterior = **genitofemoral (L1–L2)**; medial = **obturator (L2–L4)** and **lumbosacral trunk (L4–L5)**. Sympathetic trunks enter **deep to the medial arcuate ligaments** (4 lumbar ganglia; **lumbar splanchnics** carry preganglionic fibers).',
  ],

  sections: [
    {
      id: 'wall',
      title: 'Bones and muscles of the posterior abdominal wall',
      nodes: [
        {
          type: 'table',
          title: 'Bony framework',
          head: ['Bone', 'Features'],
          rows: [
            ['**Lumbar vertebrae**', 'Largest vertebrae, enlarging **L1 → L5**; short stocky pedicles, long slender TPs, large stubby spines; articular facets face **medially/laterally** (sagittal), favoring **flexion and extension**; the discs complete the midline boundary'],
            ['**Sacrum**', 'Five fused vertebrae, wedge-shaped; concave anterior surface; anterior and posterior **sacral foramina** for the rami'],
            ['**Pelvic bones**', 'Ilia meet the sacrum at the **SI joints**; the medial surface of each **iliac fossa** (with iliacus) is part of the wall'],
            ['**Ribs 11 and 12**', 'No sternal or costal articulation; single head facet; no neck or tubercle. **Rib 11** lies behind the upper **left** kidney; **rib 12** behind the upper part of **both** kidneys and anchors many muscles and ligaments'],
          ],
        },
        {
          type: 'table',
          title: 'Muscles',
          head: ['Muscle', 'Origin', 'Insertion', 'Nerve', 'Action'],
          rows: [
            ['**Psoas major** (medial)', 'Sides of **T12 and all lumbar bodies** and discs; lumbar **TPs**', 'With iliacus, as **iliopsoas**, into the **lesser trochanter**; passes **behind the lateral inguinal ligament**', '**Ventral rami L1–L4** (lecture)', 'From origin: **main flexor of the thigh**. From insertion: **flexes the trunk** on the thigh (sitting up from lying)'],
            ['**Psoas minor** (in ~60%)', 'Bodies of **T12, L1** and the disc between', 'Long tendon to the **pectineal line** and iliopectineal eminence', '**Ventral ramus L1**', 'Weak flexor of the lumbar spine'],
            ['**Quadratus lumborum** (lateral)', '**Iliolumbar ligament** + adjoining 5 cm of the **inner lip of the iliac crest**', 'Medial half of the lower border of **rib 12** (+ lumbar TPs)', '**Subcostal (T12)** + ventral rami **L1–L3**', '**Lateral flexion** of the spine; **fixes rib 12** so the diaphragm can pull against it (inspiration)'],
            ['**Iliacus** (inferior)', '**Iliac fossa** and upper lateral sacrum', '**Lesser trochanter**', '**Femoral n. (L2–L4)**', '**Flexes the thigh** at the hip'],
          ],
          caption: 'Boundaries of the region: psoas **medially**, quadratus lumborum **laterally**, iliacus **inferiorly**, diaphragm **superiorly**.',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why a psoas abscess shows up in the thigh',
          items: [
            '**Tuberculosis** of a lumbar (or lower thoracic) vertebra spreads into the **psoas sheath**, which thickens into a tough, **stocking-like tube**.',
            'Pus runs **down inside the tube**, over the pelvic brim and **deep to the inguinal ligament**, and surfaces as a swelling in the **upper thigh** (by the lesser trochanter), far from the infected spine.',
            'Thoracic disease can also track down from the **posterior mediastinum**.',
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'Psoas syndrome',
          beyondLecture: true,
          items: [
            'A **hypertonic psoas** pulls the patient into **flexion and side-bending toward the tight side**; extending the hip hurts (**positive Thomas test**).',
            'Classic structural findings: an upper-lumbar (**L1–L2**) **flexed** somatic dysfunction, a pelvic shift, and **contralateral piriformis** spasm with sciatic-type pain.',
            'Treat with counterstrain or MET for the psoas, after the L1–L2 dysfunction. A positive **psoas sign** (pain on hip extension) is also a classic finding in **retrocecal appendicitis**.',
          ],
        },
        { type: 'slide', n: 3, caption: 'Posterior abdominal wall.', identify: ['Lumbar vertebrae', 'Psoas, quadratus lumborum, iliacus', 'Diaphragm'] },
        { type: 'slide', n: 4, caption: 'Lumbar vertebrae.', identify: ['Short pedicles', 'Long slender transverse processes', 'Sagittal facets'] },
        { type: 'slide', n: 8, caption: 'Muscle boundaries of the region.', identify: ['Psoas major and minor', 'Quadratus lumborum', 'Iliacus'] },
        { type: 'slide', n: 9, caption: 'Psoas major.', identify: ['Origin from bodies and TPs', 'Iliopsoas tendon to the lesser trochanter'] },
        { type: 'slide', n: 11, caption: 'Psoas minor and quadratus lumborum.', identify: ['Psoas minor tendon', 'Quadratus lumborum to rib 12'] },
        { type: 'slide', n: 12, caption: 'Psoas abscess.', identify: ['Pus tracking in the psoas sheath', 'Swelling below the inguinal ligament'] },
        { type: 'slide', n: 13, caption: 'Iliacus.', identify: ['Iliac fossa origin'] },
      ],
    },

    {
      id: 'diaphragm',
      title: 'Diaphragm',
      nodes: [
        {
          type: 'list',
          items: [
            'Large dome-shaped **musculotendinous** partition between the thoracic and abdominal cavities: convex upward, concave below.',
            'The **right cupola** sits higher because of the **liver**. In normal expiration the **right dome is at rib 5** and the **left at the 5th intercostal space** (relevant when percussing).',
            'Fibers converge on a crescentic **central tendon** that lies more anterior than posterior.',
          ],
        },
        {
          type: 'table',
          title: 'Origins',
          head: ['Part', 'Attachment'],
          rows: [
            ['**Sternal**', 'Two slips from the back of the **xiphoid**'],
            ['**Costal**', 'Inner surfaces of the **lower 6 costal cartilages**'],
            ['**Right crus**', 'Bodies of **L1–L3**'],
            ['**Left crus**', 'Bodies of **L1–L2**'],
            ['**Median arcuate ligament**', 'Tendinous arch joining the two crura (over the aorta)'],
            ['**Medial arcuate ligament** (R, L)', '**Crus → tip of the L1 transverse process** (over psoas)'],
            ['**Lateral arcuate ligament** (R, L)', '**L1 transverse process → rib 12** (over quadratus lumborum)'],
          ],
        },
        {
          type: 'list',
          title: 'Nerves, action, relations',
          items: [
            '**Phrenic nerves**: **motor** (beyond lecture: **C3–C5**, "keep the diaphragm alive").',
            '**Lower 6–7 intercostal nerves**: **sensory** to the periphery.',
            'Action: **main muscle of inspiration**; it descends and increases the **vertical** diameter of the thorax.',
            'Above: central tendon with the **pericardium/heart**; each cupola with its **pleura and lung base**.',
            'Below: right cupola with the **right liver lobe, right kidney and suprarenal**; left cupola with the **left liver lobe, gastric fundus, spleen, left kidney and suprarenal**.',
          ],
        },
        { type: 'svg', title: 'The three major openings', svg: hiatusSvg },
        {
          type: 'table',
          title: 'Minor structures passing the diaphragm ("S, S, S")',
          head: ['Structure', 'Route'],
          rows: [
            ['**Splanchnic nerves**', 'Pierce the **crura**'],
            ['**Sympathetic trunks**', 'Pass **behind the medial arcuate ligaments**'],
            ['**Superior epigastric artery**', 'Between the slips of the **sternal** origin and the costal origin'],
          ],
        },
        {
          type: 'list',
          title: 'Blood supply',
          items: [
            'Above: **musculophrenic** and **pericardiacophrenic** (internal thoracic), **superior phrenic** (thoracic aorta).',
            'Below: **inferior phrenic arteries** (abdominal aorta). Veins accompany the arteries.',
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Traumatic diaphragmatic hernia',
          items: [
            'A sudden large rise in **intrathoracic or intra-abdominal pressure**, most often in a **motor vehicle accident**.',
            'Usually **left-sided**: the **liver** shields the right dome.',
            'Occurs through the **lumbocostal triangle**, a nonmuscular gap of variable size.',
            'Beyond lecture: suspect it with **bowel sounds in the left chest**, an elevated or obscured left hemidiaphragm, or an NG tube curling into the chest.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Diaphragm board pearls',
          beyondLecture: true,
          items: [
            '**Referred shoulder (C4) pain**: irritation of the central diaphragm (subphrenic abscess, splenic rupture with **Kehr sign**, gallbladder) travels in the **phrenic nerve**.',
            '**Phrenic nerve palsy** → that hemidiaphragm is **elevated** and moves paradoxically **up** on sniffing.',
            '**Congenital diaphragmatic hernia** is usually **posterolateral (Bochdalek), left**: failed pleuroperitoneal membrane → bowel in the chest → **pulmonary hypoplasia**.',
            '**Sliding hiatal hernia**: GE junction moves up through the esophageal hiatus (GERD); **paraesophageal**: fundus herniates beside a normally placed GE junction.',
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'The diaphragm in OMM',
          beyondLecture: true,
          items: [
            'The thoracoabdominal diaphragm is the main **pump of lymph and venous return**: each descent drops intrathoracic pressure and raises abdominal pressure.',
            'A **flattened** diaphragm (restricted doming) is treated with **doming/thoracoabdominal release**; check the **C3–C5** cervical segments (phrenic nerve) and the **thoracolumbar junction** (crural attachments, T12–L2).',
          ],
        },
        { type: 'slide', n: 14, caption: 'Diaphragm from below.', identify: ['Central tendon', 'Right and left domes'] },
        { type: 'slide', n: 15, caption: 'Origins of the diaphragm.', identify: ['Right and left crura', 'Median, medial and lateral arcuate ligaments', 'Costal and sternal slips'] },
        { type: 'slide', n: 17, caption: 'Relations of the diaphragm.', identify: ['Pericardium on the central tendon', 'Liver and stomach below'] },
        { type: 'slide', n: 18, caption: 'Major openings of the diaphragm.', identify: ['Caval T8', 'Esophageal T10', 'Aortic T12'] },
        { type: 'slide', n: 20, caption: 'Domes of the diaphragm on a radiograph.', identify: ['Right dome at rib 5', 'Left dome at the 5th intercostal space'] },
        { type: 'slide', n: 21, caption: 'Blood supply of the diaphragm.', identify: ['Musculophrenic and pericardiacophrenic arteries', 'Inferior phrenic arteries'] },
        { type: 'slide', n: 22, caption: 'Traumatic diaphragmatic hernia.', identify: ['Left-sided rupture', 'Lumbocostal triangle'] },
      ],
    },

    {
      id: 'vessels',
      title: 'Abdominal aorta, IVC and lymphatics',
      nodes: [
        {
          type: 'table',
          title: 'Branches of the abdominal aorta',
          head: ['Group', 'Branches'],
          rows: [
            ['**Visceral, unpaired**', '**Celiac trunk**, **superior mesenteric**, **inferior mesenteric**'],
            ['**Visceral, paired**', '**Middle suprarenal**, **renal**, **testicular/ovarian**'],
            ['**Parietal (posterior)**', '**Inferior phrenic**, **lumbar** arteries, **median sacral**'],
            ['**Terminal**', '**Right and left common iliac** arteries at **L4**, just left of midline'],
          ],
          caption: 'The aorta descends on the front of the **L1–L4** vertebral bodies.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Vertebral levels of the aortic branches',
          beyondLecture: true,
          items: [
            '**Celiac T12**, **SMA L1**, **renal arteries L1–L2**, **gonadal L2**, **IMA L3**, **bifurcation L4**.',
            'The **left renal vein** passes between the **SMA and aorta**; compression there (**nutcracker syndrome**) causes hematuria and a **left varicocele** (the left gonadal vein drains into the left renal vein).',
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Abdominal aortic aneurysm',
          items: [
            'Rupture causes **severe abdominal or back pain**; unrecognized, mortality is nearly **90%** from blood loss.',
            'Repair: open the aneurysm, insert a **prosthetic graft**, and wrap the aortic wall over it, or treat by **endovascular** catheter techniques.',
            'Beyond lecture: risk factors are **smoking**, male sex, age >65, atherosclerosis; most are **infrarenal**. Classic rupture triad: **pain, hypotension, pulsatile mass**. One-time **ultrasound screening** for men 65–75 who have ever smoked.',
          ],
        },
        {
          type: 'list',
          title: 'Inferior vena cava',
          items: [
            'Returns blood from everything **below the diaphragm** to the right atrium; pierces the diaphragm at **T8**.',
            'Tributaries: **common iliac**, **lumbar**, **right testicular/ovarian**, **renal**, **right suprarenal**, **inferior phrenic** and **hepatic** veins.',
            '**No tributaries from the GI tract**: gut blood goes to the liver through the **portal vein**, then reaches the IVC via the hepatic veins.',
            '**Ascending lumbar veins** link the common iliac, iliolumbar and lumbar veins with the **azygos and hemiazygos** veins: key collaterals if the IVC is blocked.',
          ],
        },
        {
          type: 'table',
          title: 'Three collateral routes if the IVC is obstructed or ligated',
          head: ['Route', 'Connection'],
          rows: [
            ['**1. Deep anterior wall**', '**Inferior epigastric** veins ↔ **superior epigastric** veins (→ internal thoracic → SVC)'],
            ['**2. Superficial wall**', '**Superficial epigastric** ↔ tributaries of the **axillary** vein (**thoracoepigastric vein**)'],
            ['**3. Posterior**', '**Epidural (vertebral) venous plexus** ↔ **lumbar veins** ↔ **azygos system**'],
          ],
        },
        {
          type: 'list',
          title: 'Lymphatics',
          items: [
            '**Retroaortic** and **lateral aortic (lumbar)** nodes drain the soft tissue and musculoskeletal structures of the posterior wall → **lumbar trunks** → **cisterna chyli** → **thoracic duct**.',
            'Node groups along the aorta: inferior phrenic, **celiac**, **superior mesenteric**, **inferior mesenteric**, lumbar (lateral aortic/caval), retroaortic, common iliac.',
            'The **upper half** of the posterior wall (superficial) drains to the **axillary** nodes.',
          ],
        },
        { type: 'slide', n: 23, caption: 'Abdominal aorta.', identify: ['Course on L1–L4', 'Bifurcation at L4'] },
        { type: 'slide', n: 24, caption: 'Branches of the abdominal aorta.', identify: ['Celiac, SMA, IMA', 'Renal and gonadal arteries', 'Lumbar arteries'] },
        { type: 'slide', n: 25, caption: 'Abdominal aortic aneurysm and graft repair.', identify: ['Aneurysmal infrarenal aorta', 'Prosthetic graft'] },
        { type: 'slide', n: 26, caption: 'Inferior vena cava.', identify: ['Formation from the common iliac veins', 'Passage through the diaphragm at T8'] },
        { type: 'slide', n: 27, caption: 'Tributaries of the IVC.', identify: ['Renal veins', 'Right gonadal vein', 'Hepatic veins'] },
        { type: 'slide', n: 29, caption: 'Collateral routes for abdominopelvic venous blood.', identify: ['Epigastric anastomoses', 'Thoracoepigastric vein', 'Vertebral venous plexus'] },
        { type: 'slide', n: 30, caption: 'Lymph drainage of the posterior wall.', identify: ['Lumbar nodes', 'Cisterna chyli'] },
        { type: 'slide', n: 31, caption: 'Lymph node groups of the posterior wall.', identify: ['Preaortic (celiac, SMA, IMA) nodes', 'Lateral aortic nodes', 'Common iliac nodes'] },
      ],
    },

    {
      id: 'nerves',
      title: 'Sympathetic trunk and lumbar plexus',
      nodes: [
        {
          type: 'list',
          title: 'Abdominal sympathetic trunk',
          items: [
            'Enters the abdomen **deep to the medial arcuate ligament**, descends **anterolateral** to the vertebral bodies, and passes over the **sacral promontory** into the pelvis.',
            '**Four pairs of lumbar paravertebral ganglia**.',
            '**Lumbar splanchnic nerves** carry **preganglionic** sympathetic fibers to the **prevertebral (aortic) plexuses and ganglia** around the aorta.',
          ],
        },
        { type: 'svg', title: 'Branches of the lumbar plexus', svg: plexSvg },
        {
          type: 'table',
          title: 'Lumbar plexus',
          head: ['Branch', 'Roots', 'Emerges from psoas', 'Notes'],
          rows: [
            ['**Iliohypogastric**', '**L1**', 'Lateral border', 'Suprapubic skin; IO and TA'],
            ['**Ilioinguinal**', '**L1**', 'Lateral border', 'Through the inguinal canal; anterior scrotum/labium, upper medial thigh'],
            ['**Lateral femoral cutaneous**', '**L2, L3**', 'Lateral border', 'Lateral thigh skin'],
            ['**Femoral**', '**L2–L4**', 'Lateral border (groove between psoas and iliacus)', 'Anterior thigh'],
            ['**Genitofemoral**', '**L1, L2**', '**Anterior surface**', '**Genital branch** through the **deep inguinal ring**; **femoral branch** under the inguinal ligament'],
            ['**Obturator**', '**L2–L4**', '**Medial border**', 'Medial thigh (adductors)'],
            ['**Lumbosacral trunk**', '**L4, L5**', '**Medial border**', 'Joins the **sacral plexus**'],
          ],
          caption: 'The plexus is formed from the **anterior rami of L1–L3 and most of L4**, with a contribution from **T12**, **inside psoas major**, anterior to the lumbar transverse processes.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Lumbar plexus nerve lesions',
          beyondLecture: true,
          items: [
            '**Lateral femoral cutaneous**: compressed under the lateral inguinal ligament (tight belts, obesity, pregnancy) → burning numbness of the lateral thigh, no weakness = **meralgia paresthetica**.',
            '**Femoral**: weak knee extension, lost patellar reflex, numb anterior thigh/medial leg (retroperitoneal or iliopsoas hematoma, e.g., on anticoagulants).',
            '**Obturator**: weak adduction, medial thigh numbness (pelvic surgery, pelvic fracture, labor).',
          ],
        },
        { type: 'slide', n: 33, caption: 'Abdominal sympathetic trunk.', identify: ['Lumbar ganglia', 'Lumbar splanchnic nerves'] },
        { type: 'slide', n: 34, caption: 'Plexuses and ganglia around the aorta.', identify: ['Celiac ganglion', 'Superior and inferior mesenteric ganglia', 'Superior hypogastric plexus'] },
        { type: 'slide', n: 35, caption: 'Formation of the lumbar plexus.', identify: ['Roots T12–L4', 'Within psoas'] },
        { type: 'slide', n: 36, caption: 'Branches of the lumbar plexus.', identify: ['Lateral, anterior and medial branches relative to psoas'] },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Psoas major inserts on the:',
      choices: [
        { text: 'Greater trochanter', why: 'Gluteus medius/minimus.' },
        { text: 'Lesser trochanter, with iliacus', why: 'Correct.' },
        { text: 'Pectineal line', why: 'Psoas minor.' },
        { text: 'Iliac crest', why: 'No.' },
        { text: 'Rib 12', why: 'Quadratus lumborum.' },
      ],
      answer: 1,
      explanation: 'Psoas + iliacus = **iliopsoas** → **lesser trochanter**; main hip flexor.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which muscle fixes the 12th rib so the diaphragm can contract effectively during inspiration?',
      choices: [
        { text: 'Psoas major', why: 'Hip flexor.' },
        { text: 'Quadratus lumborum', why: 'Correct.' },
        { text: 'Iliacus', why: 'Hip flexor.' },
        { text: 'Psoas minor', why: 'Weak lumbar flexor.' },
        { text: 'Transversus abdominis', why: 'Compression.' },
      ],
      answer: 1,
      explanation: '**QL**: iliac crest/iliolumbar lig. → rib 12; lateral flexion; fixes rib 12.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The right crus of the diaphragm arises from the bodies of:',
      choices: [
        { text: 'L1–L2', why: 'Left crus.' },
        { text: 'L1–L3', why: 'Correct.' },
        { text: 'T12–L1', why: 'No.' },
        { text: 'L2–L4', why: 'No.' },
        { text: 'T10–T12', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Right crus L1–L3** (bigger); left crus L1–L2.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The lateral arcuate ligament extends from the:',
      choices: [
        { text: 'Right crus to the left crus', why: 'Median arcuate.' },
        { text: 'Crus to the L1 transverse process', why: 'Medial arcuate.' },
        { text: 'L1 transverse process to rib 12', why: 'Correct.' },
        { text: 'Xiphoid to costal cartilage 7', why: 'No.' },
        { text: 'Iliac crest to L5', why: 'Iliolumbar.' },
      ],
      answer: 2,
      explanation: 'Lateral arcuate: **L1 TP → rib 12** (over quadratus lumborum).',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which structures pass through the esophageal hiatus at T10?',
      choices: [
        { text: 'IVC and right phrenic nerve', why: 'T8.' },
        { text: 'Esophagus and the right and left vagal trunks', why: 'Correct.' },
        { text: 'Aorta, thoracic duct and azygos', why: 'T12.' },
        { text: 'Sympathetic trunks', why: 'Behind medial arcuate ligaments.' },
        { text: 'Superior epigastric artery', why: 'Sternal–costal gap.' },
      ],
      answer: 1,
      explanation: 'T10 (right crus): **esophagus, both vagi**, esophageal branches of left gastric vessels.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The caval opening lies at T8 in the central tendon and transmits the IVC and the:',
      choices: [
        { text: 'Left phrenic nerve', why: 'Pierces the left dome.' },
        { text: 'Right phrenic nerve', why: 'Correct.' },
        { text: 'Thoracic duct', why: 'Aortic hiatus.' },
        { text: 'Vagal trunks', why: 'Esophageal hiatus.' },
        { text: 'Greater splanchnic nerve', why: 'Crura.' },
      ],
      answer: 1,
      explanation: 'T8: **IVC, right phrenic n.**, lymph vessels.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which structures pass through the aortic hiatus?',
      choices: [
        { text: 'Aorta, thoracic duct, azygos vein', why: 'Correct.' },
        { text: 'Aorta and vagal trunks', why: 'Vagi at T10.' },
        { text: 'Aorta and IVC', why: 'IVC at T8.' },
        { text: 'Aorta and sympathetic trunks', why: 'Trunks behind medial arcuate ligaments.' },
        { text: 'Aorta and hemiazygos', why: 'Hemiazygos pierces the left crus.' },
      ],
      answer: 0,
      explanation: 'T12, behind the median arcuate ligament.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Motor supply to the diaphragm is from the:',
      choices: [
        { text: 'Lower intercostal nerves', why: 'Sensory to the periphery.' },
        { text: 'Phrenic nerves', why: 'Correct.' },
        { text: 'Vagus nerves', why: 'No.' },
        { text: 'Subcostal nerves', why: 'No.' },
        { text: 'Greater splanchnic nerves', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Phrenic = motor** (C3–C5); lower intercostals sensory peripherally.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The abdominal aorta bifurcates into the common iliac arteries at:',
      choices: [
        { text: 'L1', why: 'SMA.' },
        { text: 'L2', why: 'No.' },
        { text: 'L4, just left of midline', why: 'Correct.' },
        { text: 'S1', why: 'No.' },
        { text: 'T12', why: 'Aortic hiatus.' },
      ],
      answer: 2,
      explanation: 'Bifurcation at the lower border of **L4**.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which aortic branch is a PAIRED visceral branch?',
      choices: [
        { text: 'Celiac trunk', why: 'Unpaired.' },
        { text: 'Inferior mesenteric artery', why: 'Unpaired.' },
        { text: 'Renal artery', why: 'Correct.' },
        { text: 'Lumbar artery', why: 'Paired parietal.' },
        { text: 'Median sacral artery', why: 'Parietal.' },
      ],
      answer: 2,
      explanation: 'Paired visceral: **middle suprarenal, renal, gonadal**.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which branch of the lumbar plexus emerges from the anterior surface of psoas major?',
      choices: [
        { text: 'Femoral', why: 'Lateral.' },
        { text: 'Obturator', why: 'Medial.' },
        { text: 'Genitofemoral', why: 'Correct.' },
        { text: 'Ilioinguinal', why: 'Lateral.' },
        { text: 'Lumbosacral trunk', why: 'Medial.' },
      ],
      answer: 2,
      explanation: '**Genitofemoral (L1–L2)** pierces the front of psoas.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which tributary drains into the IVC directly on the right but into the renal vein on the left?',
      choices: [
        { text: 'Hepatic vein', why: 'Directly into IVC.' },
        { text: 'Gonadal (and suprarenal) vein', why: 'Correct.' },
        { text: 'Lumbar vein', why: 'IVC or ascending lumbar.' },
        { text: 'Inferior phrenic vein', why: 'IVC.' },
        { text: 'Common iliac vein', why: 'Forms IVC.' },
      ],
      answer: 1,
      explanation: 'Lecture lists **right** gonadal and **right** suprarenal as IVC tributaries; the left ones drain into the **left renal vein**.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 34-year-old immigrant with weight loss and night sweats has lower back pain and a soft, fluctuant swelling in the upper medial thigh just below the inguinal ligament. Imaging shows destruction of L1–L2 with a fluid collection along psoas. How did the pus reach the thigh?',
      choices: [
        { text: 'Through the femoral canal medial to the femoral vein', why: 'Femoral hernia route.' },
        { text: 'Down the psoas sheath, over the pelvic brim, deep to the inguinal ligament', why: 'Correct.' },
        { text: 'Through the obturator canal', why: 'No.' },
        { text: 'Through the inguinal canal', why: 'No.' },
        { text: 'By hematogenous spread to the thigh', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Psoas abscess** (spinal TB) tracks in the thickened psoas sheath **under the inguinal ligament** into the upper thigh.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'After a high-speed car crash, a 26-year-old has dyspnea, decreased breath sounds and bowel sounds over the left lower chest. Why is the left side typically involved?',
      choices: [
        { text: 'The left dome is higher', why: 'The right is higher.' },
        { text: 'The liver buffers and shields the right dome', why: 'Correct.' },
        { text: 'The left crus is thicker', why: 'The right crus is larger.' },
        { text: 'The esophageal hiatus is on the left', why: 'Right crus.' },
        { text: 'The left phrenic nerve is longer', why: 'Irrelevant.' },
      ],
      answer: 1,
      explanation: '**Traumatic diaphragmatic hernia**: usually **left**; the liver protects the right.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 72-year-old male smoker collapses with sudden severe back and abdominal pain. BP is 78/40, and there is a tender pulsatile mass above the umbilicus. What is the diagnosis, and roughly what is the mortality if it goes unrecognized?',
      choices: [
        { text: 'Renal colic; <1%', why: 'No shock or pulsatile mass.' },
        { text: 'Ruptured abdominal aortic aneurysm; ~90%', why: 'Correct.' },
        { text: 'Acute pancreatitis; 10%', why: 'No pulsatile mass.' },
        { text: 'Perforated ulcer; 50%', why: 'No.' },
        { text: 'Psoas abscess; 5%', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Ruptured **AAA**: unrecognized mortality ~**90%**; open or endovascular repair.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A patient with a chronic infrarenal IVC occlusion has no leg edema. Imaging shows large ascending lumbar veins draining into the azygos and hemiazygos veins. Which of the three collateral routes is this?',
      choices: [
        { text: 'Inferior to superior epigastric veins', why: 'Anterior deep route.' },
        { text: 'Thoracoepigastric vein', why: 'Superficial route.' },
        { text: 'Vertebral/epidural plexus and lumbar veins to the azygos system', why: 'Correct.' },
        { text: 'Portal-systemic anastomoses', why: 'Portal hypertension.' },
        { text: 'Pulmonary veins', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Posterior route: **epidural plexus ↔ lumbar veins ↔ ascending lumbar ↔ azygos system**.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 40-year-old with a left subphrenic abscess complains of pain at the tip of the left shoulder. Which nerve carries this referred pain?',
      choices: [
        { text: 'Lower intercostal nerves', why: 'Peripheral diaphragm → abdominal wall pain.' },
        { text: 'Phrenic nerve (C3–C5)', why: 'Correct.' },
        { text: 'Vagus', why: 'No.' },
        { text: 'Greater splanchnic', why: 'No.' },
        { text: 'Suprascapular', why: 'Shoulder muscles, not referral.' },
      ],
      answer: 1,
      explanation: 'Central diaphragm sensation travels in the **phrenic nerve**, referring to the **C4** shoulder dermatome.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 45-year-old gardener stands bent forward and side-bent to the right after a weekend of weeding. Extending the right hip reproduces his pain, he has a flexed somatic dysfunction at L1, and the left piriformis is tender. What is the most likely diagnosis?',
      choices: [
        { text: 'Lumbar disc herniation at L5–S1', why: 'Radicular, SLR positive.' },
        { text: 'Right psoas syndrome', why: 'Correct.' },
        { text: 'Quadratus lumborum strain only', why: 'Lateral flexion; no hip extension pain.' },
        { text: 'Spondylolisthesis', why: 'No.' },
        { text: 'Sacroiliitis', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Psoas syndrome**: flexed, side-bent toward the tight psoas, pain with hip extension, upper-lumbar flexed SD, contralateral piriformis spasm.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 32-year-old pregnant woman has burning and numbness over the lateral thigh with normal strength and reflexes. Which lumbar plexus branch is compressed, and where?',
      choices: [
        { text: 'Femoral; in the femoral triangle', why: 'Weakness, reflex loss.' },
        { text: 'Lateral femoral cutaneous (L2–L3); under the lateral inguinal ligament', why: 'Correct.' },
        { text: 'Obturator; in the obturator canal', why: 'Medial thigh.' },
        { text: 'Genitofemoral; at the deep ring', why: 'Scrotum/labium and small upper thigh area.' },
        { text: 'Ilioinguinal; in the inguinal canal', why: 'Medial groin.' },
      ],
      answer: 1,
      explanation: '**Meralgia paresthetica**: purely sensory LFCN entrapment near the ASIS.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'On a chest X-ray in expiration, the right hemidiaphragm projects at the level of rib 5 and the left one slightly lower. Which organ accounts for the higher right dome?',
      choices: [
        { text: 'Heart', why: 'Central tendon, left.' },
        { text: 'Liver', why: 'Correct.' },
        { text: 'Stomach', why: 'Under the left dome.' },
        { text: 'Spleen', why: 'Left.' },
        { text: 'Right kidney', why: 'Contributes slightly, but the liver dominates.' },
      ],
      answer: 1,
      explanation: 'Right dome **rib 5**, left dome **5th ICS**: the **liver** pushes the right cupola up.',
      omm: false,
    },
    {
      id: 'c9',
      stem:
        'After cardiac surgery, a 60-year-old\'s chest X-ray shows a markedly elevated left hemidiaphragm that moves upward when he sniffs (fluoroscopy). What is the cause?',
      choices: [
        { text: 'Left phrenic nerve injury', why: 'Correct.' },
        { text: 'Left vagus injury', why: 'Hoarseness.' },
        { text: 'Lower intercostal nerve injury', why: 'Sensory to the periphery.' },
        { text: 'Traumatic diaphragmatic rupture', why: 'Would show bowel in the chest.' },
        { text: 'Pleural effusion', why: 'No paradoxical motion.' },
      ],
      answer: 0,
      explanation: 'A paralyzed hemidiaphragm is passively **pulled up** during sniffing (paradoxical motion): **phrenic nerve** injury.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
