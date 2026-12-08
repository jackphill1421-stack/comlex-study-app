// Source: ANATOMY/UE 06_Brachial Plexus (with voiceover).pptx — Kamal Abouzaid, MD, PhD (20 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const plexusSvg = `
<svg viewBox="0 0 820 470" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schematic of the brachial plexus">
<style>
.bp-t{fill:var(--ink);font-size:13px}
.bp-b{fill:var(--ink);font-size:13px;font-weight:700}
.bp-s{fill:var(--muted);font-size:11px}
.bp-h{fill:var(--ink);font-size:12px;font-weight:800;letter-spacing:.06em}
.bp-r{stroke:var(--c1);stroke-width:5;fill:none;stroke-linecap:round}
.bp-tr{stroke:var(--c2);stroke-width:7;fill:none;stroke-linecap:round}
.bp-a{stroke:var(--c3);stroke-width:4;fill:none;stroke-linecap:round}
.bp-p{stroke:var(--c4);stroke-width:4;fill:none;stroke-linecap:round;stroke-dasharray:9 5}
.bp-c{stroke:var(--c5);stroke-width:7;fill:none;stroke-linecap:round}
.bp-n{stroke:var(--ink);stroke-width:3;fill:none;stroke-linecap:round}
.bp-m{fill:var(--paper);stroke:var(--ink);stroke-width:1.5}
.bp-mt{fill:var(--ink);font-size:10px;font-weight:700;text-anchor:middle}
</style>
<text class="bp-h" x="40" y="24">ROOTS</text>
<text class="bp-h" x="196" y="24">TRUNKS</text>
<text class="bp-h" x="300" y="24">DIVISIONS</text>
<text class="bp-h" x="468" y="24">CORDS</text>
<text class="bp-h" x="640" y="24">TERMINAL NERVES</text>
<text class="bp-s" x="20" y="40">between ant. &amp; mid. scalene</text>
<text class="bp-s" x="196" y="40">supraclavicular</text>
<text class="bp-s" x="300" y="40">retroclavicular</text>
<text class="bp-s" x="468" y="40">infraclavicular (deep to pec minor)</text>

<!-- roots -->
<path class="bp-r" d="M60 100 L200 130"/><path class="bp-r" d="M60 160 L200 130"/>
<path class="bp-r" d="M60 230 L200 230"/>
<path class="bp-r" d="M60 300 L200 330"/><path class="bp-r" d="M60 360 L200 330"/>
<text class="bp-b" x="22" y="104">C5</text><text class="bp-b" x="22" y="164">C6</text>
<text class="bp-b" x="22" y="234">C7</text><text class="bp-b" x="22" y="304">C8</text><text class="bp-b" x="22" y="364">T1</text>

<!-- trunks -->
<path class="bp-tr" d="M200 130 L255 130"/><path class="bp-tr" d="M200 230 L255 230"/><path class="bp-tr" d="M200 330 L255 330"/>
<text class="bp-s" x="196" y="117">Superior</text><text class="bp-s" x="196" y="217">Middle</text><text class="bp-s" x="196" y="317">Inferior</text>

<!-- divisions -->
<path class="bp-a" d="M255 130 L340 108 L470 130"/>
<path class="bp-a" d="M255 230 L340 205 L470 130"/>
<path class="bp-a" d="M255 330 L340 312 L470 340"/>
<path class="bp-p" d="M255 130 L340 152 L470 238"/>
<path class="bp-p" d="M255 230 L340 252 L470 238"/>
<path class="bp-p" d="M255 330 L340 352 L470 238"/>

<!-- cords -->
<path class="bp-c" d="M470 130 L530 130"/><path class="bp-c" d="M470 238 L530 238"/><path class="bp-c" d="M470 340 L530 340"/>
<text class="bp-b" x="472" y="118">Lateral</text><text class="bp-b" x="472" y="226">Posterior</text><text class="bp-b" x="472" y="366">Medial</text>

<!-- terminal nerves -->
<path class="bp-n" d="M530 130 L620 80"/>
<path class="bp-n" d="M530 130 L585 170 L620 170"/>
<path class="bp-n" d="M530 340 L585 170"/>
<path class="bp-n" d="M530 238 L620 218"/>
<path class="bp-n" d="M530 238 L620 262"/>
<path class="bp-n" d="M530 340 L620 380"/>
<text class="bp-t" x="628" y="84">Musculocutaneous <tspan class="bp-s">C5–7</tspan></text>
<text class="bp-t" x="628" y="174">Median <tspan class="bp-s">C5–T1 (lat. + med. roots)</tspan></text>
<text class="bp-t" x="628" y="222">Axillary <tspan class="bp-s">C5–6</tspan></text>
<text class="bp-t" x="628" y="266">Radial <tspan class="bp-s">C5–T1</tspan></text>
<text class="bp-t" x="628" y="384">Ulnar <tspan class="bp-s">C8–T1 (+C7)</tspan></text>

<!-- collateral branch markers -->
<circle class="bp-m" cx="95" cy="107" r="9"/><text class="bp-mt" x="95" y="111">1</text>
<circle class="bp-m" cx="140" cy="117" r="9"/><text class="bp-mt" x="140" y="121">2</text>
<circle class="bp-m" cx="140" cy="143" r="9"/><text class="bp-mt" x="140" y="147">2</text>
<circle class="bp-m" cx="140" cy="230" r="9"/><text class="bp-mt" x="140" y="234">2</text>
<circle class="bp-m" cx="214" cy="130" r="9"/><text class="bp-mt" x="214" y="134">3</text>
<circle class="bp-m" cx="240" cy="130" r="9"/><text class="bp-mt" x="240" y="134">4</text>
<circle class="bp-m" cx="500" cy="130" r="9"/><text class="bp-mt" x="500" y="134">5</text>
<circle class="bp-m" cx="482" cy="340" r="9"/><text class="bp-mt" x="482" y="344">6</text>
<circle class="bp-m" cx="502" cy="340" r="9"/><text class="bp-mt" x="502" y="344">7</text>
<circle class="bp-m" cx="522" cy="340" r="9"/><text class="bp-mt" x="522" y="344">8</text>
<circle class="bp-m" cx="482" cy="238" r="9"/><text class="bp-mt" x="482" y="242">9</text>
<circle class="bp-m" cx="502" cy="238" r="9"/><text class="bp-mt" x="502" y="242">10</text>
<circle class="bp-m" cx="522" cy="238" r="9"/><text class="bp-mt" x="522" y="242">11</text>

<!-- legend -->
<text class="bp-s" x="20" y="414">1 Dorsal scapular (C5) · 2 Long thoracic (C5–7) · 3 Suprascapular (C4–6) · 4 N. to subclavius (C5–6) · 5 Lateral pectoral (C5–7)</text>
<text class="bp-s" x="20" y="432">6 Medial pectoral · 7 Medial cutaneous n. of arm · 8 Medial cutaneous n. of forearm (all C8–T1)</text>
<text class="bp-s" x="20" y="450">9 Upper subscapular (C5) · 10 Thoracodorsal (C6–8) · 11 Lower subscapular (C6)   —   solid green = anterior division · dashed purple = posterior division</text>
</svg>`

export default {
  summary: [
    'Formed by the **anterior (ventral) rami of C5–T1** (± C4, T2) and organized **Roots → Trunks → Divisions → Cords → Branches** ("Randy Travis Drinks Cold Texas Beer"). Roots run **between the anterior and middle scalenes with the subclavian artery**; trunks are supraclavicular, divisions retroclavicular, cords infraclavicular and named by their relation to the **2nd part of the axillary artery** (deep to pectoralis minor).',
    '**Anterior divisions → flexor compartments** (lateral & medial cords). **Posterior divisions of all three trunks → posterior cord → extensors** (axillary, radial nerves).',
    '**Erb–Duchenne (C5–C6, superior trunk):** excessive increase in the neck–shoulder angle (birth injury, fall on the shoulder) → arm **adducted & medially rotated**, forearm **extended & pronated** = "waiter\'s tip"; sensory loss over the lateral arm, forearm and thumb.',
    '**Klumpke (C8–T1, inferior trunk):** arm forced up/abducted (grabbing to break a fall, traction on the arm during delivery) → **claw hand** (paralyzed intrinsics), medial arm/forearm/hand sensory loss, ± **Horner syndrome** (T1 sympathetics).',
    '**Thoracic outlet syndrome:** plexus (usually lower roots) ± subclavian vessels compressed at the superior thoracic aperture; bony anomaly (cervical rib, bifid 1st rib) in ~30%; neurologic > vascular; **Adson sign** = radial pulse lost with shoulder abduction + external rotation.',
  ],

  sections: [
    {
      id: 'organization',
      title: 'Organization: roots → terminal branches',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          text:
            'Every limb muscle is built from several myotomes, so it needs fibers from several spinal segments. The plexus re-sorts segmental ventral rami into **multisegmental named peripheral nerves**: one nerve carries several cord segments, and one segment feeds several nerves. That is why a **root lesion** (dermatome/myotome pattern) looks different from a **peripheral nerve lesion** (one nerve\'s territory).',
        },
        {
          type: 'svg',
          title: 'Brachial plexus schematic',
          svg: plexusSvg,
          caption: 'Schematic, not to scale. Root values follow the lecture. Scroll sideways on a phone.',
        },
        {
          type: 'table',
          title: 'Level by level',
          head: ['Level', 'Formed by', 'Where', 'Key relationship'],
          rows: [
            ['Roots', 'Anterior rami **C5, C6, C7, C8, T1** (contributions from C4 and T2)', 'Pass **between anterior and middle scalenes** with the **subclavian artery**', 'Receive sympathetic fibers from the **middle and inferior cervical ganglia via gray rami**'],
            ['Trunks', '**Superior** = C5 + C6 · **Middle** = C7 alone · **Inferior** = C8 + T1', 'Inferior neck (**supraclavicular**)', '**Inferior trunk lies on the 1st rib, posterior to the subclavian artery**'],
            ['Divisions', 'Each trunk → anterior + posterior division', 'Cervicoaxillary canal (**retroclavicular**)', 'Anterior → **flexor** compartments; posterior → **extensor** compartments'],
            ['Cords', '**Lateral** = anterior divisions of superior + middle trunks · **Medial** = anterior division of inferior trunk (only one) · **Posterior** = posterior divisions of **all three** trunks', 'Axilla (**infraclavicular**), deep to **pectoralis minor**', 'Named by position around the **2nd part of the axillary artery**'],
            ['Branches', 'Collateral branches + 5 terminal nerves', 'Axilla → limb', 'Median nerve forms from a lateral and a medial root (the "M")'],
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          text: '**R**andy **T**ravis **D**rinks **C**old **T**exas **B**eer = **R**oots, **T**runks, **D**ivisions, **C**ords, **B**ranches (5 roots, 3 trunks, 6 divisions, 3 cords, 5 terminal nerves).',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          beyondLecture: true,
          text:
            'Why anterior = flexor and posterior = extensor: in the limb bud, muscle precursors split into a **ventral (flexor) mass** and a **dorsal (extensor) mass**. Each ventral ramus splits to follow them. So the **posterior cord supplies every extensor** (deltoid via axillary, triceps and wrist/finger extensors via radial), and the lateral + medial cords supply the flexors.',
        },
        { type: 'heading', text: 'Variations: pre-fixed vs post-fixed plexus' },
        {
          type: 'list',
          items: [
            '**Pre-fixed:** superiormost root **C4**, inferiormost root **C8** (plexus shifted up).',
            '**Post-fixed:** superiormost root **C6**, inferiormost root **T2** (plexus shifted down).',
            'In a **post-fixed** plexus the **inferior trunk may be compressed by the 1st rib**, producing neurological symptoms. Why: the lowest contributing ramus comes from below the 1st rib (T2), so the inferior trunk has to climb more steeply over the rib and is stretched across it.',
          ],
        },
        {
          type: 'slide',
          n: 3,
          caption: 'Dissection overview of the plexus in the root of the neck, plus the pre-/post-fixed definitions.',
          identify: ['Anterior and middle scalenes with the roots emerging between them', 'Subclavian artery passing with the roots', 'Superior, middle and inferior trunks above the clavicle', 'Inferior trunk resting on the 1st rib'],
        },
        {
          type: 'slide',
          n: 8,
          caption: 'Color-coded schematic (roots → trunks → divisions → cords → terminal nerves) used throughout the lecture.',
          identify: ['Dorsal scapular and long thoracic nerves leaving the roots', 'Suprascapular nerve and nerve to subclavius leaving the superior trunk', 'The single anterior division of the inferior trunk forming the medial cord'],
        },
      ],
    },

    {
      id: 'branches',
      title: 'Branches and root values',
      nodes: [
        {
          type: 'table',
          title: 'Every branch in the lecture',
          head: ['Branch', 'Arises from', 'Roots', 'Supplies', 'Classic lesion clue'],
          rows: [
            ['Dorsal scapular', 'C5 **root**', 'C5', 'Rhomboids, levator scapulae', 'Scapula drifts laterally / mild winging at rest'],
            ['Long thoracic', 'C5–C7 **roots**', 'C5, C6, C7', 'Serratus anterior', '**Medial winging** of the scapula on pushing (axillary dissection, mastectomy, stab wound)'],
            ['Suprascapular', '**Superior trunk**', 'C4, C5, C6', 'Supraspinatus, infraspinatus', 'Weak start of abduction + weak lateral rotation (suprascapular notch entrapment)'],
            ['Nerve to subclavius', '**Superior trunk**', 'C5, C6', 'Subclavius', 'Rarely tested'],
            ['Lateral pectoral', '**Lateral cord**', 'C5, C6, C7', 'Pectoralis major', 'Named for the cord it comes from, not its position'],
            ['Musculocutaneous', '**Lateral cord** (terminal)', 'C5, C6, C7', 'Coracobrachialis, biceps, brachialis; skin of lateral forearm', 'Weak elbow flexion & supination, numb lateral forearm'],
            ['Median — lateral root', '**Lateral cord** (terminal)', 'C5, C6, C7', 'Joins medial root → median nerve', '—'],
            ['Medial pectoral', '**Medial cord**', 'C8, T1', 'Pectoralis minor & major', '—'],
            ['Medial cutaneous n. of arm', '**Medial cord**', 'C8, T1', 'Skin of medial arm', 'Numb medial arm → lower trunk / medial cord, **not** ulnar'],
            ['Medial cutaneous n. of forearm', '**Medial cord**', 'C8, T1', 'Skin of medial forearm', 'Numb medial forearm → lower trunk / medial cord, **not** ulnar'],
            ['Ulnar', '**Medial cord** (terminal)', 'C8, T1 (+ **C7** via a communicating branch from the median)', 'FCU, medial FDP, most intrinsic hand muscles', 'Claw of ring & little fingers, numb medial 1½ digits'],
            ['Median — medial root', '**Medial cord** (terminal)', 'C8, T1', 'With lateral root: most forearm flexors, thenar muscles, lateral 2 lumbricals', 'Ape hand, "hand of benediction" on fist, carpal tunnel'],
            ['Upper subscapular', '**Posterior cord**', 'C5', 'Subscapularis (upper)', '—'],
            ['Thoracodorsal', '**Posterior cord**', 'C6, C7, C8', 'Latissimus dorsi', 'Weak extension/adduction/medial rotation; at risk in axillary dissection'],
            ['Lower subscapular', '**Posterior cord**', 'C6', 'Subscapularis (lower), teres major', '—'],
            ['Axillary', '**Posterior cord** (terminal)', 'C5, C6', 'Deltoid, teres minor; skin over the lower deltoid', 'Surgical-neck fracture / anterior dislocation → flat shoulder, weak abduction, numb "regimental badge" patch'],
            ['Radial', '**Posterior cord** (terminal)', 'C5, C6, C7, C8, T1', 'All extensors of arm & forearm (triceps, brachioradialis, wrist & finger extensors)', 'Midshaft humerus fracture (radial groove) → **wrist drop**'],
          ],
          caption: '"Arises from" and "Roots" columns are from the lecture. "Supplies" and "Classic lesion clue" are board-standard additions (beyond lecture).',
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Lecture vs textbooks',
          text:
            'The lecture gives the **upper subscapular nerve as C5** and the **lower subscapular nerve as C6**. Many references list both as C5–C6. Use the lecture values for school exams; boards almost never ask these root values.',
        },
        { type: 'heading', text: 'The median nerve "M"' },
        {
          type: 'p',
          text:
            'The **lateral root** (terminal branch of the lateral cord) and **medial root** (terminal branch of the medial cord) join **anterior to the axillary artery** to form the median nerve. With the musculocutaneous nerve (lateral) and ulnar nerve (medial) they make an **M**, which is how you find the plexus in the axilla during dissection.',
        },
        {
          type: 'slide',
          n: 14,
          caption: 'The median nerve forming from lateral and medial roots around the axillary artery.',
          identify: ['Lateral, medial and posterior cords around the axillary artery', 'Lateral root and medial root of the median nerve', 'Musculocutaneous, ulnar, axillary and radial nerves'],
        },
        {
          type: 'slide',
          n: 16,
          caption: 'Dissection with the lateral and medial cords retracted to show the posterior cord and its branches.',
          identify: ['Posterior cord behind the axillary artery', 'Upper and lower subscapular nerves', 'Thoracodorsal nerve to latissimus dorsi', 'Axillary nerve entering the quadrangular space with the posterior circumflex humeral artery', 'Radial nerve continuing down the arm'],
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            '**Posterior cord lesion** = axillary + radial + thoracodorsal + subscapular deficits: weak abduction (deltoid), **wrist drop**, weak arm extension/adduction, numb posterior arm/forearm and lateral shoulder. Elbow flexion is spared.',
            '**Lateral cord lesion** = musculocutaneous + lateral root of median: weak elbow flexion & supination, weak pronation/radial wrist flexion, numb lateral forearm. Hand intrinsics spared.',
            '**Medial cord lesion** = ulnar + medial root of median + medial cutaneous nerves: intrinsic hand weakness, numb medial arm and forearm.',
            'A trunk or cord lesion is localized by finding deficits in **two or more named nerves** that share it.',
          ],
        },
      ],
    },

    {
      id: 'block',
      title: 'Axillary sheath and brachial plexus block',
      nodes: [
        {
          type: 'p',
          text:
            'The **axillary sheath** is a sleeve-like extension of the **prevertebral layer of deep cervical fascia** that encloses the **axillary artery and the brachial plexus**. Injecting anesthetic into the sheath interrupts conduction in the peripheral nerves and anesthetizes **all structures supplied by the cords**.',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          text:
            'The prevertebral fascia covers the scalenes. When the roots and subclavian artery emerge between the anterior and middle scalenes, they carry a sleeve of this fascia with them down into the axilla. Because it is one continuous tube, anesthetic injected anywhere along it spreads along the plexus.',
        },
        {
          type: 'list',
          title: 'Approaches shown in the lecture figure',
          items: ['**Cervical (interscalene)** approach — at the roots/trunks between the scalenes', '**Supraclavicular** approach — at the trunks/divisions above the clavicle', '**Axillary** approach — at the cords/terminal nerves around the axillary artery'],
        },
        {
          type: 'slide',
          n: 17,
          caption: 'Needle positions for cervical, supraclavicular and axillary blocks relative to the cricoid, sternocleidomastoid, clavicle, 1st rib and humerus.',
          identify: ['Axillary sheath around the plexus and artery', 'Three needle approaches', 'Clavicle and 1st rib as landmarks for the supraclavicular approach'],
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            '**Interscalene block → ipsilateral phrenic nerve block (C3–C5)** in nearly every patient → hemidiaphragm paresis, dyspnea; avoid in severe lung disease. Spread to the cervical sympathetic chain can give a transient **Horner syndrome**; spread to the recurrent laryngeal nerve can cause hoarseness.',
            '**Supraclavicular block → pneumothorax** risk, because the cupola of the pleura lies just deep to the plexus.',
            '**Axillary block** often **misses the musculocutaneous nerve**, which leaves the sheath high to pierce coracobrachialis, so it is blocked separately.',
          ],
        },
      ],
    },

    {
      id: 'injuries',
      title: 'Upper vs lower plexus injuries',
      nodes: [
        { type: 'heading', text: 'Erb–Duchenne palsy: superior part (C5, C6)' },
        {
          type: 'callout',
          variant: 'mechanism',
          text:
            'Anything that **excessively widens the angle between the neck and shoulder** stretches the upper roots. Examples: **birth injury** (the most common obstetric plexus palsy; head pulled away from a stuck shoulder) and a **fall on the shoulder** (motorcycle, football). The stretch can **avulse the C5 and C6 roots from the spinal cord**.',
        },
        {
          type: 'table',
          title: 'Why the limb ends up in "waiter\'s tip"',
          head: ['Lost action', 'Paralyzed muscles (lecture)', 'Resulting position'],
          rows: [
            ['Shoulder abduction', 'Deltoid, supraspinatus', 'Arm hangs **adducted**'],
            ['Shoulder flexion', 'Anterior deltoid, biceps brachii, coracobrachialis', 'Arm at the side'],
            ['Shoulder lateral rotation', 'Infraspinatus, teres minor', 'Arm **medially rotated** (intact medial rotators are unopposed)'],
            ['Elbow flexion', 'Biceps brachii, brachialis, brachioradialis', 'Elbow **extended**'],
            ['Forearm supination', 'Biceps brachii, supinator', 'Forearm **pronated**'],
          ],
        },
        {
          type: 'list',
          items: [
            '**Sensory:** loss or impairment over the **lateral arm, forearm and thumb** (C5–C6 dermatomes).',
            '**Deformity:** arm adducted and medially rotated, forearm extended and pronated — **"policeman\'s tip" / "waiter\'s tip" hand**.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          text:
            'Newborn after **shoulder dystocia** or a large-for-gestational-age delivery: one arm in waiter\'s tip, **asymmetric Moro** (affected arm doesn\'t abduct), **grasp reflex intact** (C8–T1 spared), **absent biceps reflex** (C5–C6). Check for a fractured clavicle as a mimic.',
        },
        {
          type: 'slide',
          n: 18,
          caption: 'Mechanism (lateral traction on the head during delivery, fall on the shoulder) and the waiter\'s-tip posture.',
          identify: ['Widening of the neck–shoulder angle', 'Adducted, medially rotated arm with extended, pronated forearm'],
        },
        { type: 'heading', text: 'Klumpke paralysis: inferior part (C8, T1)' },
        {
          type: 'callout',
          variant: 'mechanism',
          text:
            '**Undue abduction strain** on the arm, or the limb **pulled superiorly**: grabbing something to break a fall, or a baby\'s arm pulled excessively during delivery (e.g., breech). The stretch injures the **inferior trunk** or **avulses the C8 and T1 roots** from the cord.',
        },
        {
          type: 'list',
          items: [
            '**Sensory:** loss or impairment over the **medial arm, forearm, hand and little finger**.',
            '**Motor:** **intrinsic muscles of the hand** (T1 myotome) and, if C8 is involved, the **ulnar flexors of the wrist and fingers**.',
            '**Sympathetic trunk** may also be injured → **constricted pupil** and **Horner syndrome**.',
            '**Deformity: claw hand.**',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          beyondLecture: true,
          items: [
            '**Claw hand:** lumbricals and interossei normally **flex the MCP and extend the IP joints**. When they are lost, extensor digitorum hyperextends the MCPs unopposed and the long flexors flex the IPs.',
            '**Horner (ptosis, miosis, anhidrosis):** preganglionic sympathetic fibers to the head leave the cord through the **T1 ventral root/white ramus** and climb to the superior cervical ganglion. Avulsing T1 cuts them, paralyzing the dilator pupillae and superior tarsal muscle. Horner with a plexus injury suggests a **proximal root avulsion**, which has a worse prognosis.',
          ],
        },
        {
          type: 'slide',
          n: 19,
          caption: 'Mechanisms of lower plexus injury (grasping to break a fall, traction on an abducted arm at delivery) and the resulting claw hand.',
          identify: ['Arm pulled above the head', 'Claw hand posture'],
        },
        {
          type: 'table',
          title: 'Erb vs Klumpke',
          head: ['Feature', 'Erb–Duchenne', 'Klumpke'],
          rows: [
            ['Roots / trunk', 'C5–C6 / superior trunk', 'C8–T1 / inferior trunk'],
            ['Mechanism', '↑ neck–shoulder angle (birth, fall on shoulder)', 'Arm pulled up / abducted (grab to break a fall, traction at delivery)'],
            ['Posture', 'Waiter\'s tip: arm adducted + medially rotated, forearm extended + pronated', 'Claw hand'],
            ['Sensory loss', 'Lateral arm, forearm, thumb', 'Medial arm, forearm, hand, little finger'],
            ['Autonomic', '—', '± Horner syndrome (miosis)'],
            ['Newborn reflexes (beyond lecture)', 'Moro asymmetric, grasp intact, biceps reflex absent', 'Grasp absent, Moro may be preserved at shoulder'],
          ],
        },
      ],
    },

    {
      id: 'tos',
      title: 'Thoracic outlet syndrome',
      nodes: [
        {
          type: 'p',
          text:
            '**Compression of the subclavian vessels and brachial plexus at the superior aperture of the thorax.** Bony abnormalities (**cervical rib, bifid first rib**) are present in **~30%** of patients. **Vascular symptoms are less common than neurologic symptoms.**',
        },
        {
          type: 'table',
          head: ['Type', 'Symptoms (lecture)'],
          rows: [
            ['Neurogenic (more common)', 'Pain and/or paresthesia of the shoulder, arm and hand, depending on the root involved. A **cervical rib compressing the T1 root** can produce signs like **Klumpke paralysis**.'],
            ['Vascular', '**Coldness, weakness, fatigability** of the hand and arm; pain is more diffuse. With a cervical rib, the **radial pulse may be lost during abduction and external rotation** of the shoulder as the subclavian artery is compressed (**Adson sign**).'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          beyondLecture: true,
          items: [
            'The plexus and subclavian artery pass through three tight spaces: the **interscalene triangle** (anterior scalene, middle scalene, 1st rib), the **costoclavicular space** (clavicle over 1st rib) and the **subpectoral space** (under pectoralis minor).',
            'A **cervical rib** (from C7) narrows the floor of the interscalene triangle and lifts the **lower trunk and subclavian artery** so they are stretched over it. That is why TOS symptoms usually follow **C8–T1**.',
            'The **subclavian vein** runs anterior to the anterior scalene, so it is spared in interscalene compression; venous TOS (arm swelling, effort thrombosis) happens in the costoclavicular space.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            '**TOS vs ulnar neuropathy:** both give little-finger paresthesias and intrinsic weakness, but **numbness of the medial forearm** comes from the **medial cutaneous nerve of the forearm (medial cord, C8–T1)**, not the ulnar nerve. Medial forearm involvement puts the lesion at the lower trunk/medial cord.',
            'Classic patient: young woman with symptoms during **overhead work** (hair stylist, swimmer, painter), sometimes with a palpable supraclavicular fullness.',
            'Adson test is often described with **neck extension and rotation toward the affected side plus deep inspiration**; the lecture defines the sign by **abduction + external rotation** of the shoulder. Know both descriptions.',
          ],
        },
        {
          type: 'slide',
          n: 20,
          caption: 'Radiographs showing cervical ribs, and a diagram of the subclavian artery and plexus compressed by a cervical rib.',
          identify: ['Cervical rib articulating with C7', 'Subclavian artery and lower plexus draped over the extra rib'],
        },
      ],
    },

    {
      id: 'opp',
      title: 'OPP / OMT integration',
      beyondLecture: true,
      nodes: [
        {
          type: 'p',
          text:
            '**Sympathetic supply to the upper extremity comes from T2–T7** (see the viscerosomatic chart in *Somatic Dysfunction*). Preganglionic fibers climb the sympathetic chain and synapse in the **middle and inferior (stellate) cervical ganglia**, which send **gray rami** to the C5–T1 roots. That is the lecture\'s statement that the roots "receive sympathetic fibers from the middle and inferior cervical ganglia." Postganglionic fibers then ride the named nerves to the limb\'s vessels, sweat glands and arrector pili.',
        },
        {
          type: 'list',
          title: 'Structural exam targets in a plexus-type complaint',
          items: [
            '**Anterior/middle scalene hypertonicity** narrowing the interscalene triangle → treat with muscle energy, counterstrain or soft tissue.',
            '**Elevated (inhalation) first rib** on the symptomatic side narrowing the costoclavicular space → first-rib muscle energy/articulatory.',
            '**Thoracic inlet** myofascial restriction → thoracic inlet MFR. The inlet is also the first area opened in lymphatic treatment so the arm and head can drain.',
            '**Upper thoracic (T2–T7) paraspinal/rib SD** → facilitated sympathetic outflow to the arm (vasomotor symptoms). Treat with rib raising or paraspinal inhibition.',
            '**Cervical SD** at C4–C7 can mimic radicular symptoms; examine segmental motion before attributing symptoms to the plexus.',
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          text:
            'A suspected **root avulsion, acute fracture, or vascular TOS with ischemia or thrombosis** needs imaging and surgical/vascular referral before manipulation of the region.',
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'The superior trunk of the brachial plexus is formed by the union of which anterior rami?',
      choices: [
        { text: 'C4 and C5', why: 'C4 only contributes in some plexuses (pre-fixed). The superior trunk is defined as C5 + C6.' },
        { text: 'C5 and C6', why: 'Correct. The superior trunk = C5 + C6.' },
        { text: 'C6 and C7', why: 'C7 continues alone as the middle trunk.' },
        { text: 'C7 alone', why: 'That is the middle trunk.' },
        { text: 'C8 and T1', why: 'That is the inferior trunk, which lies on the 1st rib.' },
      ],
      answer: 1,
      explanation: 'Trunks: **superior = C5 + C6**, **middle = C7**, **inferior = C8 + T1**. Trunks lie in the inferior neck (supraclavicular).',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which of the following forms the medial cord of the brachial plexus?',
      choices: [
        { text: 'Anterior divisions of the superior and middle trunks', why: 'These form the lateral cord.' },
        { text: 'Posterior divisions of all three trunks', why: 'These form the posterior cord.' },
        { text: 'Anterior division of the inferior trunk', why: 'Correct. The medial cord comes from only one division.' },
        { text: 'Posterior division of the inferior trunk', why: 'This joins the other posterior divisions in the posterior cord.' },
        { text: 'Anterior divisions of the middle and inferior trunks', why: 'The middle trunk\'s anterior division goes to the lateral cord.' },
      ],
      answer: 2,
      explanation: '**Lateral cord** = anterior divisions of superior + middle trunks. **Medial cord** = anterior division of the inferior trunk only. **Posterior cord** = posterior divisions of all three trunks.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The lateral, medial and posterior cords of the brachial plexus are named according to their relationship to which structure?',
      choices: [
        { text: 'First part of the axillary artery', why: 'The cords lie around the second part, deep to pectoralis minor.' },
        { text: 'Second part of the axillary artery', why: 'Correct. The cords are named for their position around it, deep to pectoralis minor.' },
        { text: 'Third part of the axillary artery', why: 'By the third part, the cords have already given off their terminal branches.' },
        { text: 'Subclavian artery', why: 'The subclavian artery runs with the roots between the scalenes.' },
        { text: 'Axillary vein', why: 'The cords are named relative to the artery, not the vein.' },
      ],
      answer: 1,
      explanation: 'The cords are infraclavicular, lie in the axilla **deep to pectoralis minor**, and are named by their relationship to the **2nd part of the axillary artery** (which is itself defined as the part deep to pectoralis minor).',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'As they leave the cervical spine, the roots of the brachial plexus pass with the subclavian artery between which two structures?',
      choices: [
        { text: 'Anterior scalene and sternocleidomastoid', why: 'The subclavian vein, not the plexus, passes anterior to the anterior scalene.' },
        { text: 'Anterior scalene and middle scalene', why: 'Correct. This is the interscalene triangle, a key site of thoracic outlet compression.' },
        { text: 'Middle scalene and posterior scalene', why: 'The roots emerge anterior to the middle scalene.' },
        { text: 'Clavicle and first rib', why: 'This is the costoclavicular space, which the trunks and divisions cross later.' },
        { text: 'Pectoralis minor and the coracoid process', why: 'The cords, not the roots, lie deep to pectoralis minor.' },
      ],
      answer: 1,
      explanation: 'The roots and **subclavian artery** pass **between the anterior and middle scalenes**. The subclavian vein passes in front of the anterior scalene.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'A brachial plexus whose superiormost root is C6 and inferiormost root is T2 is described as which of the following, and what is its clinical risk?',
      choices: [
        { text: 'Pre-fixed; compression of the superior trunk by the clavicle', why: 'Pre-fixed means C4–C8.' },
        { text: 'Post-fixed; compression of the inferior trunk by the 1st rib', why: 'Correct. A plexus shifted down drapes its inferior trunk more steeply over the 1st rib.' },
        { text: 'Pre-fixed; compression of the inferior trunk by the 1st rib', why: 'The definition is wrong: C6–T2 is post-fixed.' },
        { text: 'Post-fixed; compression of the superior trunk by the anterior scalene', why: 'The risk in a post-fixed plexus is to the inferior trunk.' },
        { text: 'Normal variant with no clinical significance', why: 'The lecture specifically links the post-fixed plexus to inferior trunk compression.' },
      ],
      answer: 1,
      explanation: '**Pre-fixed** = C4 to C8. **Post-fixed** = C6 to T2. In a post-fixed plexus the **inferior trunk may be compressed by the 1st rib**, causing neurological symptoms.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which nerve arises directly from the roots of the brachial plexus rather than from a trunk or cord?',
      choices: [
        { text: 'Suprascapular nerve', why: 'Arises from the superior trunk.' },
        { text: 'Dorsal scapular nerve', why: 'Correct. Arises from the C5 root (the long thoracic, C5–C7, also comes from roots).' },
        { text: 'Thoracodorsal nerve', why: 'Arises from the posterior cord.' },
        { text: 'Lateral pectoral nerve', why: 'Arises from the lateral cord.' },
        { text: 'Nerve to subclavius', why: 'Arises from the superior trunk.' },
      ],
      answer: 1,
      explanation: 'Root branches: **dorsal scapular (C5)** and **long thoracic (C5, C6, C7)**. Superior trunk branches: **suprascapular (C4–C6)** and **nerve to subclavius (C5–C6)**.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Anesthetic injected into the axillary sheath blocks the cords of the brachial plexus. The axillary sheath is an extension of which fascial layer?',
      choices: [
        { text: 'Investing layer of deep cervical fascia', why: 'The investing layer surrounds SCM and trapezius; it does not form the axillary sheath.' },
        { text: 'Pretracheal layer of deep cervical fascia', why: 'The pretracheal layer surrounds the thyroid, trachea and esophagus.' },
        { text: 'Prevertebral layer of deep cervical fascia', why: 'Correct. It covers the scalenes and is carried into the axilla around the plexus and axillary artery.' },
        { text: 'Carotid sheath', why: 'The carotid sheath encloses the carotid artery, IJV and vagus nerve.' },
        { text: 'Clavipectoral fascia', why: 'This encloses subclavius and pectoralis minor; it is anterior to the sheath.' },
      ],
      answer: 2,
      explanation: 'The **axillary sheath** = sleeve-like extension of the **prevertebral layer of deep cervical fascia** enclosing the **axillary artery and brachial plexus**.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Sympathetic fibers reach the roots of the brachial plexus by which route?',
      choices: [
        { text: 'White rami communicantes from the middle and inferior cervical ganglia', why: 'White rami exist only at T1–L2 and carry preganglionic fibers into the chain, not out of cervical ganglia.' },
        { text: 'Gray rami communicantes from the middle and inferior cervical ganglia', why: 'Correct. Postganglionic fibers rejoin the C5–T1 rami via gray rami.' },
        { text: 'Gray rami from the superior cervical ganglion only', why: 'The superior cervical ganglion sends gray rami to C1–C4.' },
        { text: 'Preganglionic fibers traveling in the C5–C8 ventral roots', why: 'Cervical ventral roots carry no preganglionic sympathetic fibers. Sympathetic outflow starts at T1.' },
        { text: 'Thoracic splanchnic nerves', why: 'Splanchnic nerves go to abdominal prevertebral ganglia, not the limb.' },
      ],
      answer: 1,
      explanation: 'The roots **receive sympathetic fibers from the middle and inferior cervical ganglia via gray rami**. Preganglionics for the upper limb come from about **T2–T7**, climb the chain, synapse in these ganglia, and postganglionics join the roots.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which nerve is formed by terminal branches of both the lateral cord and the medial cord?',
      choices: [
        { text: 'Median nerve', why: 'Correct. Its lateral and medial roots form the "M" in front of the axillary artery.' },
        { text: 'Ulnar nerve', why: 'Comes from the medial cord (C8, T1, plus C7 via a communicating branch). It has no lateral-cord root.' },
        { text: 'Musculocutaneous nerve', why: 'Comes from the lateral cord only.' },
        { text: 'Radial nerve', why: 'Comes from the posterior cord.' },
        { text: 'Axillary nerve', why: 'Comes from the posterior cord.' },
      ],
      answer: 0,
      explanation: 'The **median nerve** forms from a **lateral root (lateral cord)** and a **medial root (medial cord)**.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which pair of nerves both arise from the posterior cord?',
      choices: [
        { text: 'Thoracodorsal and axillary', why: 'Correct. Posterior cord branches: upper & lower subscapular, thoracodorsal, axillary, radial.' },
        { text: 'Lateral pectoral and musculocutaneous', why: 'Both are lateral-cord branches.' },
        { text: 'Medial pectoral and ulnar', why: 'Both are medial-cord branches.' },
        { text: 'Suprascapular and radial', why: 'Suprascapular comes from the superior trunk.' },
        { text: 'Long thoracic and axillary', why: 'Long thoracic comes from the roots (C5–C7).' },
      ],
      answer: 0,
      explanation: 'Posterior cord: **upper subscapular (C5), thoracodorsal (C6–C8), lower subscapular (C6), axillary (C5–C6), radial (C5–T1)**.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which describes the deformity of Erb–Duchenne palsy?',
      choices: [
        { text: 'Arm abducted and laterally rotated; forearm flexed and supinated', why: 'This is the opposite of each component.' },
        { text: 'Arm adducted and medially rotated; forearm extended and pronated', why: 'Correct. This is the waiter\'s (policeman\'s) tip posture.' },
        { text: 'Claw hand with hyperextended MCPs and flexed IPs', why: 'This is Klumpke (C8–T1).' },
        { text: 'Wrist drop with normal shoulder and elbow', why: 'This is radial nerve injury at the midshaft humerus.' },
        { text: 'Arm adducted and laterally rotated; forearm flexed', why: 'Lateral rotators are paralyzed, so the arm is medially rotated. Elbow flexors are paralyzed, so the elbow is extended.' },
      ],
      answer: 1,
      explanation: 'C5–C6 loss paralyzes the abductors (deltoid, supraspinatus), lateral rotators (infraspinatus, teres minor), elbow flexors (biceps, brachialis, brachioradialis) and supinators (biceps, supinator). The remaining muscles pull the limb into **adduction, medial rotation, elbow extension and pronation**.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'In Klumpke paralysis from injury to the C8 and T1 roots, which muscles are characteristically paralyzed?',
      choices: [
        { text: 'Deltoid and supraspinatus', why: 'C5–C6 (Erb) muscles.' },
        { text: 'Intrinsic muscles of the hand, plus ulnar flexors of the wrist and fingers if C8 is involved', why: 'Correct, per the lecture.' },
        { text: 'Biceps brachii and brachialis', why: 'C5–C6 elbow flexors (Erb).' },
        { text: 'Infraspinatus and teres minor', why: 'Lateral rotators, C5–C6 (Erb).' },
        { text: 'Serratus anterior', why: 'Long thoracic nerve, C5–C7.' },
      ],
      answer: 1,
      explanation: 'Klumpke: **intrinsic hand muscles (T1 myotome)** ± **ulnar flexors of wrist and fingers (C8)** → **claw hand**. Sensory loss is medial arm, forearm, hand and little finger, ± Horner.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 4.6-kg male newborn is examined 2 hours after a vaginal delivery complicated by shoulder dystocia. Temperature 37.0 °C, heart rate 142/min, respiratory rate 44/min. His right arm lies adducted and internally rotated with the elbow extended and the forearm pronated. The Moro reflex is absent in the right shoulder and elbow but present on the left. Both clavicles are intact on palpation. Which additional finding is most likely on the right?',
      choices: [
        { text: 'Absent grasp reflex', why: 'Grasp depends on finger flexors and intrinsics (C8–T1), which are spared in an upper plexus injury.' },
        { text: 'Absent biceps reflex', why: 'Correct. The biceps reflex runs through C5–C6, the injured roots.' },
        { text: 'Ptosis and miosis', why: 'Horner points to T1 avulsion (lower plexus), not an upper plexus injury.' },
        { text: 'Clawing of the fingers', why: 'Claw hand comes from intrinsic paralysis (C8–T1, Klumpke).' },
        { text: 'Loss of sensation over the little finger', why: 'Little-finger sensation is C8 (lower plexus).' },
      ],
      answer: 1,
      explanation:
        'Step 1: shoulder dystocia + waiter\'s-tip posture = **Erb–Duchenne (C5–C6)**: the neck–shoulder angle was widened during delivery. Step 2: which reflexes use C5–C6? The **biceps reflex (C5–C6)** is lost, while the **grasp reflex (C8–T1) is preserved**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 24-year-old man is brought in after being thrown from a motorcycle and landing on his right shoulder with his head forced to the left. BP 128/78 mm Hg, pulse 96/min, SpO₂ 98%. His right arm hangs adducted and internally rotated with the elbow extended. He cannot abduct the shoulder or flex the elbow. Sensation is decreased over the lateral arm, lateral forearm and thumb. Grip strength is 5/5. Structural exam shows left cervical paraspinal hypertonicity and right upper trapezius tenderness. Paralysis of which muscles best explains the internally rotated position of the arm?',
      choices: [
        { text: 'Subscapularis and teres major', why: 'These are medial rotators. They are intact and unopposed, which is why the arm turns in.' },
        { text: 'Infraspinatus and teres minor', why: 'Correct. These lateral rotators (suprascapular and axillary nerves, C5–C6) are paralyzed.' },
        { text: 'Latissimus dorsi and pectoralis major', why: 'These are medial rotators and adductors with lower-root supply. They are active and pull the arm in.' },
        { text: 'Deltoid and supraspinatus', why: 'Their loss explains the adducted position, not the rotation.' },
        { text: 'Rhomboids and levator scapulae', why: 'These are scapular retractors/elevators; losing them doesn\'t rotate the humerus.' },
      ],
      answer: 1,
      explanation:
        'Step 1: a fall on the shoulder with the head forced away + lateral arm/thumb numbness + intact grip = **upper plexus (C5–C6) injury**. Step 2: the arm is medially rotated because the **lateral rotators (infraspinatus, teres minor)** are paralyzed, leaving the medial rotators unopposed.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 31-year-old woman slipped while rock climbing yesterday and caught herself by grabbing a ledge with her right hand, so her arm was yanked overhead. Temperature 36.9 °C, BP 122/76 mm Hg, pulse 80/min. She reports numbness of the medial forearm, medial hand and little finger. Her right fingers rest hyperextended at the MCP joints and flexed at the IP joints. In dim light the right pupil is 2 mm and the left 4 mm; the right upper eyelid droops slightly and the right forehead is dry. Which mechanism best explains the pupillary finding?',
      choices: [
        { text: 'Injury to parasympathetic fibers of the oculomotor nerve', why: 'Losing parasympathetics causes a dilated pupil, not a small one.' },
        { text: 'Interruption of preganglionic sympathetic fibers leaving the cord in the T1 root', why: 'Correct. T1 avulsion cuts the oculosympathetic pathway → Horner syndrome.' },
        { text: 'Compression of the superior cervical ganglion by a cervical rib', why: 'Possible in theory, but the mechanism here is traction avulsion of C8–T1. A cervical rib causes chronic symptoms, not acute ones after a fall.' },
        { text: 'Damage to postganglionic fibers in the gray ramus of C8', why: 'Gray rami to C8 carry sympathetics to the limb, not to the eye.' },
        { text: 'Direct injury to the long thoracic nerve', why: 'Long thoracic (C5–C7) supplies serratus anterior and has no role in the eye.' },
      ],
      answer: 1,
      explanation:
        'Arm pulled overhead → **Klumpke (C8–T1)**: claw hand plus medial forearm/hand numbness. The ptosis, miosis and anhidrosis are **Horner syndrome**: preganglionic sympathetics to the head leave through **T1** and climb the chain. Root avulsion cuts them, so the dilator pupillae is denervated. Horner suggests a **preganglionic (root-level) avulsion**, which has a poorer prognosis.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A newborn delivered vaginally from a breech presentation required strong traction on the left arm, which was pulled above the head to deliver the shoulders. Heart rate 150/min, respiratory rate 48/min. On day 2 the left hand is held in a claw posture and the grasp reflex is absent on the left. Shoulder and elbow movements and the Moro response at the shoulder are present. Injury to nerve fibers passing through which structure best explains these findings?',
      choices: [
        { text: 'Superior trunk', why: 'Superior trunk injury (Erb) gives waiter\'s tip with an intact grasp.' },
        { text: 'Inferior trunk', why: 'Correct. C8–T1 fibers supply the intrinsics and finger flexors.' },
        { text: 'Posterior cord', why: 'Posterior cord injury causes deltoid and extensor weakness (wrist drop), not claw hand.' },
        { text: 'Lateral cord', why: 'Lateral cord injury affects musculocutaneous and the lateral root of the median nerve (elbow flexion, pronation).' },
        { text: 'Musculocutaneous nerve', why: 'Musculocutaneous injury affects elbow flexion only.' },
      ],
      answer: 1,
      explanation:
        'Traction with the arm **pulled superiorly (abducted)** stretches the **inferior trunk (C8–T1)** → **Klumpke**: claw hand, absent grasp, with shoulder and elbow function preserved.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 27-year-old hair stylist has had 3 months of tingling in the right medial forearm and the ring and little fingers, worse after blow-drying with her arms overhead. BP 118/74 mm Hg, pulse 72/min. Exam shows mild weakness of the right hand intrinsics. Tinel sign at the cubital tunnel is negative. The right radial pulse disappears when the right shoulder is abducted and externally rotated. Structural exam: hypertonic right anterior and middle scalenes; the right first rib is elevated and does not move in exhalation. A cervical radiograph shows a right cervical rib. Which finding most reliably separates her condition from ulnar neuropathy at the elbow?',
      choices: [
        { text: 'Weakness of the hypothenar muscles', why: 'Hypothenar muscles are ulnar-innervated; both conditions weaken them.' },
        { text: 'Paresthesias of the little finger', why: 'The ulnar nerve supplies the little finger; both conditions cause this.' },
        { text: 'Numbness of the medial forearm', why: 'Correct. This is the medial cutaneous nerve of the forearm (medial cord, C8–T1), not the ulnar nerve.' },
        { text: 'Weakness of the flexor digitorum profundus to the ring and little fingers', why: 'Medial FDP is ulnar-innervated; both conditions can weaken it.' },
        { text: 'Positive Froment sign', why: 'Froment sign reflects adductor pollicis weakness (ulnar); it is present in both.' },
      ],
      answer: 2,
      explanation:
        'Cervical rib + overhead-provoked symptoms + **Adson sign** = **neurogenic TOS** compressing the **lower trunk (C8–T1)**. Ulnar-nerve findings appear in both conditions. **Medial forearm numbness** comes from the **medial cutaneous nerve of the forearm**, a medial-cord branch, so it localizes the lesion proximal to the ulnar nerve.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'The patient from the previous scenario (27-year-old stylist with a right cervical rib, positional loss of the radial pulse, hypertonic right anterior and middle scalenes, and an elevated right first rib restricted in exhalation) declines surgery and wants conservative care. She has no hand atrophy, no arm swelling, and normal capillary refill at rest. Which osteopathic approach most directly addresses the mechanism of her symptoms?',
      choices: [
        { text: 'HVLA to the upper cervical spine (OA joint)', why: 'The occipitoatlantal joint isn\'t part of the thoracic outlet.' },
        { text: 'Rib raising at T10–L2', why: 'These levels carry sympathetics to the lower extremity, kidneys and pelvis, not the arm.' },
        { text: 'Muscle energy to the elevated right first rib with treatment of the scalenes and thoracic inlet', why: 'Correct. This targets the narrowed interscalene and costoclavicular spaces.' },
        { text: 'Counterstrain to an anterior lumbar tender point', why: 'This has no relation to the thoracic outlet.' },
        { text: 'Sacral rocking for parasympathetic modulation', why: 'Sacral (S2–S4) parasympathetics serve pelvic viscera, not the arm.' },
      ],
      answer: 2,
      explanation:
        'Neurogenic TOS is compression in the **interscalene triangle** (scalenes + 1st rib) and **costoclavicular space** (clavicle over 1st rib). Reducing scalene tone and correcting the **elevated first rib** (muscle energy, MFR of the **thoracic inlet**) widens those spaces. Treating **T2–T7** (upper-extremity sympathetics) is a reasonable add-on. Progressive weakness/atrophy or vascular compromise would need referral.',
      omm: true,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 58-year-old man with COPD has arthroscopic shoulder surgery under a right interscalene brachial plexus block. In recovery he reports mild shortness of breath. Temperature 36.8 °C, BP 136/82 mm Hg, pulse 94/min, respiratory rate 22/min, SpO₂ 92% on room air (baseline 95%). Breath sounds are present bilaterally. A chest radiograph shows an elevated right hemidiaphragm and no pneumothorax. What is the most likely cause?',
      choices: [
        { text: 'Pneumothorax from needle puncture of the pleural cupola', why: 'The film shows no pneumothorax; this risk is higher with the supraclavicular approach.' },
        { text: 'Spread of anesthetic to the phrenic nerve on the anterior scalene', why: 'Correct. The interscalene approach blocks the phrenic nerve (C3–C5) in nearly all patients.' },
        { text: 'Block of the recurrent laryngeal nerve', why: 'This causes hoarseness, not diaphragm elevation.' },
        { text: 'Stellate ganglion block', why: 'This causes Horner syndrome, not diaphragm paresis.' },
        { text: 'Intravascular injection into the vertebral artery', why: 'This causes seizures or CNS toxicity within seconds.' },
      ],
      answer: 1,
      explanation:
        'The interscalene (cervical) approach puts anesthetic at the roots between the scalenes. The **phrenic nerve runs on the anterior surface of anterior scalene**, so it is almost always blocked → **ipsilateral hemidiaphragm paresis**. This is a concern in patients with limited respiratory reserve.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 45-year-old man was stabbed in the right axilla, deep to pectoralis minor. BP 110/70 mm Hg, pulse 104/min, respiratory rate 18/min. The axillary artery is repaired. On exam he cannot extend his wrist or fingers, cannot abduct the arm past a few degrees, and has weak shoulder extension and adduction. Elbow flexion and hand grip are strong. Sensation is reduced over the posterior arm, posterior forearm and lateral shoulder. Which structure was most likely injured?',
      choices: [
        { text: 'Radial nerve in the radial groove', why: 'A radial groove injury spares the deltoid and latissimus dorsi (and usually triceps).' },
        { text: 'Axillary nerve in the quadrangular space', why: 'This would not cause wrist drop or latissimus weakness.' },
        { text: 'Posterior cord', why: 'Correct. Axillary + radial + thoracodorsal (± subscapular) deficits together localize to the cord that gives off all of them.' },
        { text: 'Lateral cord', why: 'Lateral cord injury weakens elbow flexion (musculocutaneous), which is intact here.' },
        { text: 'Superior trunk', why: 'Superior trunk injury would weaken elbow flexion and supraspinatus/infraspinatus, and spare wrist extension (mostly C6–C8).' },
      ],
      answer: 2,
      explanation:
        'Deficits in **several nerves at once**: deltoid (axillary), wrist/finger extensors and posterior sensation (radial), shoulder extension/adduction (thoracodorsal). The common source is the **posterior cord**, which lies deep to pectoralis minor around the 2nd part of the axillary artery, right at the wound.',
      omm: false,
    },
    {
      id: 'c9',
      stem:
        'A 36-year-old woman has weakness after a penetrating injury to the right infraclavicular region. Vitals are normal. She has weak elbow flexion and forearm supination, weak pronation and weak flexion of the wrist toward the radial side. Sensation is decreased over the lateral forearm. Deltoid, triceps, wrist extensors and hand intrinsics are normal, and sensation over the medial forearm and little finger is normal. Which structure is injured?',
      choices: [
        { text: 'Musculocutaneous nerve', why: 'It explains the elbow flexion, supination and lateral forearm findings, but not the weak pronation and radial wrist flexion (median).' },
        { text: 'Lateral cord', why: 'Correct. Musculocutaneous plus the lateral root of the median nerve.' },
        { text: 'Superior trunk', why: 'Superior trunk injury would also weaken the deltoid and rotator cuff (suprascapular, axillary).' },
        { text: 'Median nerve at the elbow', why: 'This would not weaken the biceps or cause lateral forearm numbness.' },
        { text: 'Medial cord', why: 'Medial cord injury would weaken the intrinsics and numb the medial arm/forearm.' },
      ],
      answer: 1,
      explanation:
        'Musculocutaneous deficits (elbow flexion, supination, lateral forearm sensation) plus median-type pronation/wrist-flexion weakness with **intact hand intrinsics** = the lateral-cord contribution. The **lateral cord** gives both the **musculocutaneous nerve** and the **lateral root of the median nerve** (C5–C7).',
      omm: false,
    },
    {
      id: 'c10',
      stem:
        'A 52-year-old woman had a left modified radical mastectomy with axillary lymph node dissection 3 weeks ago. Temperature 36.7 °C, BP 124/80 mm Hg, pulse 76/min. She has trouble pushing a grocery cart. On postural/structural exam, when she pushes against a wall the medial border and inferior angle of the left scapula lift away from the thorax. She cannot raise the left arm fully overhead. Which nerve was injured, and where does it arise?',
      choices: [
        { text: 'Thoracodorsal nerve, from the posterior cord', why: 'It is also at risk in axillary dissection, but its loss weakens latissimus dorsi without winging.' },
        { text: 'Long thoracic nerve, from the C5–C7 roots', why: 'Correct. Serratus anterior paralysis → medial winging and loss of upward rotation needed for full overhead elevation.' },
        { text: 'Dorsal scapular nerve, from the C5 root', why: 'Rhomboid weakness causes only mild winging, with lateral displacement of the scapula, and isn\'t typical after axillary dissection.' },
        { text: 'Spinal accessory nerve (CN XI)', why: 'Trapezius palsy causes lateral winging with shoulder droop, usually after posterior triangle surgery.' },
        { text: 'Suprascapular nerve, from the superior trunk', why: 'This weakens supraspinatus and infraspinatus without winging.' },
      ],
      answer: 1,
      explanation:
        'The **long thoracic nerve (C5, C6, C7)** arises from the **roots** and runs on the superficial surface of serratus anterior along the medial axillary wall, where it is exposed during axillary dissection. Serratus anterior holds the scapula against the thorax and rotates it upward. Losing it gives **medial winging** and no full abduction above ~90°.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
