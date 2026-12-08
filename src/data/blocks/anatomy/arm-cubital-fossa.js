// Source: ANATOMY/UE 07_ArmCubitalFossa (with voiceover).pptx — Kamal Abouzaid, MD, PhD (31 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const fossaSvg = `
<svg viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cubital fossa boundaries and contents">
<style>
.cf-t{fill:var(--ink);font-size:13px}
.cf-b{fill:var(--ink);font-size:13px;font-weight:700}
.cf-s{fill:var(--muted);font-size:11px}
</style>
<polygon points="90,80 550,80 320,350" fill="var(--fill2)" stroke="var(--line)" stroke-width="2"/>
<line x1="90" y1="80" x2="550" y2="80" stroke="var(--ink)" stroke-width="2" stroke-dasharray="6 5"/>
<text class="cf-b" x="70" y="70" text-anchor="middle">Lateral epicondyle</text>
<text class="cf-b" x="570" y="70" text-anchor="middle">Medial epicondyle</text>
<line x1="90" y1="80" x2="320" y2="350" stroke="var(--c5)" stroke-width="8" stroke-linecap="round" opacity=".8"/>
<line x1="550" y1="80" x2="320" y2="350" stroke="var(--c4)" stroke-width="8" stroke-linecap="round" opacity=".8"/>
<text class="cf-b" x="120" y="250" fill="var(--c5)">Brachioradialis</text>
<text class="cf-s" x="120" y="266">lateral boundary</text>
<text class="cf-b" x="420" y="250" fill="var(--c4)">Pronator teres</text>
<text class="cf-s" x="420" y="266">medial boundary</text>

<!-- contents, lateral to medial -->
<line x1="190" y1="40" x2="215" y2="230" stroke="var(--c6)" stroke-width="4" stroke-linecap="round"/>
<text class="cf-t" x="190" y="28" text-anchor="middle">Radial n.</text>
<rect x="250" y="40" width="22" height="160" rx="8" fill="var(--muted)" opacity=".7"/>
<text class="cf-t" x="261" y="14" text-anchor="middle">Biceps tendon</text>
<line x1="320" y1="40" x2="320" y2="255" stroke="var(--c1)" stroke-width="7" stroke-linecap="round"/>
<line x1="320" y1="255" x2="282" y2="318" stroke="var(--c1)" stroke-width="5" stroke-linecap="round"/>
<line x1="320" y1="255" x2="350" y2="318" stroke="var(--c1)" stroke-width="5" stroke-linecap="round"/>
<text class="cf-t" x="320" y="28" text-anchor="middle">Brachial a.</text>
<text class="cf-s" x="240" y="336">radial a.</text><text class="cf-s" x="352" y="336">ulnar a.</text>
<text class="cf-s" x="232" y="304" text-anchor="end">splits at neck of radius</text>
<line x1="375" y1="40" x2="380" y2="270" stroke="var(--c3)" stroke-width="4" stroke-linecap="round"/>
<text class="cf-t" x="380" y="14" text-anchor="middle">Median n.</text>
<path d="M265 150 Q 360 135 480 180" stroke="var(--c5)" stroke-width="5" fill="none" stroke-dasharray="2 6" stroke-linecap="round"/>
<text class="cf-s" x="20" y="378">Dashed = base (epicondylar line) · dotted = bicipital aponeurosis (roof over artery + median n.)</text>
<text class="cf-s" x="20" y="400">Lateral → medial: Radial nerve · Biceps tendon · Brachial artery · Median nerve ("Really Need Beer To Be At My Nicest")</text>
</svg>`

export default {
  summary: [
    '**Medial and lateral intermuscular septa** split the arm into an **anterior (flexor) compartment** (coracobrachialis, biceps, brachialis; **musculocutaneous n.**; brachial vessels) and a **posterior (extensor) compartment** (triceps; **radial n.**; profunda brachii vessels).',
    '**Biceps:** short head from the **coracoid**, long head from the **supraglenoid tubercle** (intracapsular but extrasynovial, in the bicipital groove under the transverse ligament). Inserts on the **radial tuberosity + bicipital aponeurosis**. It is the **main supinator** and a powerful elbow flexor when the forearm is supine. Long-head rupture → **Popeye sign**; distal rupture → unexpected heavy load.',
    'Nerve courses: **musculocutaneous pierces coracobrachialis** → lateral cutaneous n. of the forearm. **Median and ulnar give no branches in the arm.** The median crosses the brachial artery lateral → medial. The ulnar pierces the medial septum and runs **behind the medial epicondyle**. The radial runs in the **spiral groove** with the profunda brachii.',
    '**Humerus fracture → nerve:** **midshaft → radial** (wrist drop, triceps spared); **supracondylar → median ± brachial artery** (Volkmann ischemic contracture); **medial epicondyle → ulnar** (ulnar claw).',
    '**Cubital fossa:** base = epicondylar line, lateral = **brachioradialis**, medial = **pronator teres**; roof = **bicipital aponeurosis** with the **median cubital vein** above it; floor = brachialis/supinator. Contents lateral → medial: **radial n., biceps tendon, brachial a., median n.** Reflexes: **biceps C5–C6**, **triceps C7–C8** (lecture).',
  ],

  sections: [
    {
      id: 'cutaneous',
      title: 'Cutaneous innervation of the arm',
      nodes: [
        {
          type: 'table',
          head: ['Nerve', 'Branch of', 'Skin supplied'],
          rows: [
            ['**Superior lateral cutaneous n. of arm**', 'Axillary n.', 'Over the **lower half of deltoid** ("regimental badge" area)'],
            ['**Inferior lateral cutaneous n. of arm**', 'Radial n.', 'Lateral arm **below** the deltoid'],
            ['**Medial cutaneous n. of arm**', '**Medial cord**', 'Medial arm below the axilla'],
            ['**Posterior cutaneous n. of arm**', 'Radial n.', 'Posteromedial arm'],
            ['**Intercostobrachial n.**', 'Lateral cutaneous branch of the **2nd intercostal n.** (**not** the plexus)', 'Axilla and upper medial arm. Pierces the medial axillary wall, crosses the axilla, and is joined by a branch of the medial cutaneous n. of arm'],
          ],
        },
        {
          type: 'slide',
          n: 3,
          caption: 'Cutaneous nerves of the upper limb (anterior and posterior views).',
          identify: ['Superior and inferior lateral cutaneous nerves of the arm', 'Medial cutaneous nerve of arm and intercostobrachial nerve', 'Posterior cutaneous nerve of arm'],
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          text:
            'The **intercostobrachial (T2)** nerve explains why **cardiac pain can be felt in the medial arm**: T1–T2 visceral afferents from the heart share the cord segments with T2 somatic afferents from the medial arm (referred pain).',
        },
      ],
    },

    {
      id: 'compartments',
      title: 'Compartments and muscles',
      nodes: [
        {
          type: 'p',
          text:
            'Deep fascia sends **medial and lateral intermuscular septa** to the medial and lateral supracondylar ridges, making **anterior and posterior compartments**. The septa are well defined only in the **lower half** of the arm. Two extra septa exist in the anterior compartment: a **transverse septum** (biceps vs brachialis) and an **anteroposterior septum** (brachialis vs brachioradialis and ECRL).',
        },
        {
          type: 'table',
          title: 'Functional compartments',
          head: ['', 'Anterior (flexor)', 'Posterior (extensor)'],
          rows: [
            ['Muscles', 'Coracobrachialis, biceps brachii, brachialis', 'Triceps (+ anconeus at the elbow)'],
            ['Nerve', '**Musculocutaneous**', '**Radial**'],
            ['Blood supply', '**Brachial** vessels', '**Profunda brachii** vessels'],
            ['Passing through', 'Musculocutaneous, median, ulnar and radial nerves; brachial vessels; basilic vein', 'Radial and ulnar nerves'],
          ],
        },
        {
          type: 'table',
          title: 'Muscles of the arm',
          head: ['Muscle', 'Origin', 'Insertion', 'Nerve', 'Action'],
          rows: [
            ['**Coracobrachialis**', 'Tip of the **coracoid** (with short head of biceps)', 'Medial surface of **middle third of humerus**, a landmark for other structures', 'Musculocutaneous (which pierces it)', 'Assists flexion and adduction of the arm'],
            ['**Biceps brachii**', 'Short head: coracoid tip. Long head: **supraglenoid tubercle**. The long-head tendon is **intracapsular but extrasynovial**, then lies in the bicipital groove held by the **transverse ligament**', '**Posterior border of the radial tuberosity** (bursa in front) + **bicipital aponeurosis** to deep fascia over the upper ulna', 'Musculocutaneous', '**Supinator** of the forearm; powerful elbow flexor **when the forearm is supine**'],
            ['**Brachialis**', 'Front of the **lower half of the humerus** + medial intermuscular septum', '**Coronoid process and tuberosity of the ulna**', 'Musculocutaneous; **small lateral part by the radial n.**', '**Flexes the elbow** (in any forearm position)'],
            ['**Triceps brachii**', 'Long head: **infraglenoid tubercle** (stabilizes the shoulder against inferior displacement). Lateral head: posterior humerus **above** the spiral groove. Medial head (deepest): posterior humerus **below** the spiral groove + both septa', 'Upper surface of the **olecranon** (olecranon bursa in between)', 'Radial', '**Chief extensor** of the forearm'],
            ['**Anconeus**', '**Lateral epicondyle**', 'Lateral olecranon and upper posterior ulna', 'Radial', 'Assists elbow extension; pulls the capsule so it isn\'t pinched'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          beyondLecture: true,
          text:
            'Why biceps supinates best with the elbow flexed: its tendon wraps around the radius onto the **back of the radial tuberosity**. Contracting it **unwinds** the radius from pronation, and the lever is longest at 90° of flexion. Brachialis inserts on the ulna, which doesn\'t rotate, so it flexes equally in any forearm position. It is the "workhorse" flexor.',
        },
        {
          type: 'slide',
          n: 5,
          caption: 'Cross-section of the arm showing the septa, the two compartments, and the neurovascular bundle.',
          identify: ['Medial and lateral intermuscular septa', 'Musculocutaneous territory (anterior) vs radial territory (posterior)', 'Neurovascular bundle on the medial side'],
        },
      ],
    },

    {
      id: 'biceps-clinical',
      title: 'Biceps tendon problems',
      nodes: [
        {
          type: 'table',
          head: ['Condition', 'Mechanism / cause', 'Findings'],
          rows: [
            ['**Proximal biceps tendinitis**', 'Repetitive microtrauma: **throwing** (baseball) and **racquet** sports', 'Tenderness in the **bicipital groove**. Pain reproduced by resisted elbow flexion, resisted shoulder flexion (forearm extended and supinated), and resisted supination with the elbow at 90°'],
            ['**Rupture of the long-head tendon**', 'Biceps tendinitis; **erosion by osteophytes** in advanced shoulder OA. Tendon torn from the **supraglenoid tubercle**', 'Severe pain with a **snap**; the muscle belly balls up in the mid-arm = **Popeye sign**'],
            ['**Distal biceps tendon rupture**', '**Unanticipated loading** (catching a heavy falling object)', 'Avulsion from the **radial tuberosity** ± rupture of the bicipital aponeurosis; partial or complete'],
            ['**Long-head tendon dislocation**', 'Tear of the **transverse ligament**', 'Tendon slips **anteriorly/medially over subscapularis** (seen on MRI)'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            'After **long-head rupture**, flexion and supination are mostly preserved (the short head + brachialis are intact), so older patients often aren\'t repaired.',
            'After **distal rupture**, **supination is weakened more than flexion** (brachialis still flexes). The **hook test** is positive: you can\'t hook a finger under the tendon in the antecubital fossa. There is a "reverse Popeye" (belly retracts upward). Repair is usually early surgery.',
          ],
        },
        { type: 'slide', n: 10, caption: 'Popeye sign: distally displaced belly of the long head after proximal rupture.' },
        {
          type: 'slide',
          n: 11,
          caption: 'Long-head tendon dislocated medially over subscapularis after a transverse ligament tear (MRI).',
          identify: ['Empty bicipital groove', 'Biceps tendon displaced medially'],
        },
      ],
    },

    {
      id: 'mc-median',
      title: 'Musculocutaneous and median nerves',
      nodes: [
        { type: 'heading', text: 'Musculocutaneous nerve (C5, C6, C7)' },
        {
          type: 'list',
          items: [
            'One of the **two terminal branches of the lateral cord**.',
            'Gives a branch to, then **pierces coracobrachialis**; runs **between biceps and brachialis**.',
            'Emerges lateral to biceps as the **lateral cutaneous nerve of the forearm**. This pierces the deep fascia **just above the cubital fossa**, runs with the **cephalic vein**, then down the lateral forearm.',
            'It is the nerve of the flexor compartment of the arm and also supplies the elbow joint.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Musculocutaneous injury',
          items: [
            'Cause: **stab wound in the upper anterior axillary wall**.',
            'Paralysis of **coracobrachialis, biceps and brachialis**.',
            '**Elbow flexion and supination are greatly weakened but not lost**: brachioradialis (radial n.) and the lateral part of brachialis (radial n.) still flex, and supinator (radial n.) still supinates.',
            '**Sensory loss over the lateral forearm**.',
          ],
        },
        {
          type: 'p',
          text:
            '**Biceps reflex (musculocutaneous): reflex center C5–C6.** Flex the elbow to 90° with the forearm slightly pronated, press your thumb on the biceps tendon and strike your thumb. Normal response = elbow flexion.',
        },
        { type: 'heading', text: 'Median nerve (C5 to T1) in the arm' },
        {
          type: 'list',
          items: [
            'Formed by its **lateral and medial roots** from the corresponding cords.',
            'Runs **lateral to the brachial artery**; at mid-arm it **crosses anterior** to the artery and descends on its **medial** side into the cubital fossa.',
            '**No branches in the axilla or arm.**',
          ],
        },
        {
          type: 'table',
          title: 'Median nerve injury in the arm (lecture)',
          head: ['Paralyzed', 'Effect'],
          rows: [
            ['Pronator teres and quadratus', '**Loss of pronation**'],
            ['Flexor carpi radialis', '**Weak wrist flexion, with ulnar deviation** (FCU still works)'],
            ['FPL, FDS, lateral half of FDP', '**Loss of flexion of the thumb, index and middle finger joints**'],
            ['Thenar muscles', '**Loss of opposition**; thumb **laterally rotated and adducted**; **wasting of the thenar eminence**'],
            ['Lateral two lumbricals', 'Contributes to index/middle finger posture'],
          ],
        },
        {
          type: 'list',
          items: [
            '**Deformity:** **ape thumb** and **hand of benediction**.',
            '**Sensory loss:** radial side of the palm, palmar side of the **lateral 3½ fingers**, and the distal dorsal surface of the lateral 3½ fingers.',
            'Classic cause in the arm: **supracondylar fracture** of the humerus.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          beyondLecture: true,
          items: [
            '**Hand of benediction** appears when the patient **tries to make a fist**: index and middle fingers stay extended (no FDS, no lateral FDP), while the ring and little fingers flex (medial FDP is ulnar). Compare the **ulnar claw**, which is a **resting** posture.',
            '**Ape hand:** without the thenar muscles, the unopposed **extensors and adductor pollicis (ulnar)** pull the thumb back into the plane of the palm, beside the index finger, like an ape\'s.',
          ],
        },
        {
          type: 'slide',
          n: 16,
          caption: 'Median nerve injury: hand of benediction, sensory map, and a supracondylar fracture radiograph.',
          identify: ['Index and middle fingers extended on attempted fist', 'Median sensory territory', 'Displaced supracondylar fracture'],
        },
      ],
    },

    {
      id: 'ulnar-radial',
      title: 'Ulnar and radial nerves',
      nodes: [
        { type: 'heading', text: 'Ulnar nerve (C7, C8, T1)' },
        {
          type: 'list',
          items: [
            'Terminal branch of the **medial cord**; descends **medial to the brachial artery**.',
            'At **mid-arm** it **pierces the medial intermuscular septum** with the **superior ulnar collateral artery** and descends between the septum and the medial head of triceps.',
            'Passes **posterior to the medial epicondyle**, where it is easily palpable ("funny bone").',
            'Like the median nerve, it has **no branches in the axilla or arm**.',
          ],
        },
        {
          type: 'table',
          title: 'Ulnar nerve injury (lecture)',
          head: ['', 'Details'],
          rows: [
            ['Causes', '**Fracture of the medial epicondyle**; **cubital tunnel syndrome**; compression by the **arcade of Struthers**'],
            ['Paralyzed', '**FCU**, medial half of **FDP**; **all interossei**, **adductor pollicis**, medial two lumbricals; **hypothenar** muscles'],
            ['Effects', 'Weak wrist flexion and adduction; loss of DIP flexion of ring and little fingers; **loss of finger abduction and adduction**; loss of thumb adduction; flat hypothenar eminence and hollow interosseous spaces; **ulnar claw hand**'],
            ['Sensory', 'Front and back of the **medial ⅓ of the hand and medial 1½ fingers**'],
            ['Autonomic', 'Loss of sympathetic control → **warmer, drier skin** in its territory'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          text:
            'Why the skin is **warm and dry**: sympathetic postganglionic fibers ride in the ulnar nerve to that skin. Cutting them removes **vasoconstrictor tone** (arterioles dilate, so the skin is warm) and **sudomotor drive** (no sweating, so it is dry).',
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            '**Ulnar paradox:** a lesion **at the elbow** causes **less clawing** than one at the wrist. With a proximal lesion the medial FDP is also paralyzed, so the ring and little fingers can\'t be pulled into flexion at the IP joints.',
            '**Froment sign** (flexing the thumb IP to pinch paper = FPL substituting for adductor pollicis) and **Wartenberg sign** (little finger drifts into abduction) point to the ulnar nerve.',
            '**Cubital tunnel syndrome** worsens with **prolonged elbow flexion** (phone use, sleeping with arms bent) and leaning on the elbows.',
          ],
        },
        {
          type: 'slide',
          n: 18,
          caption: 'Ulnar nerve injury: medial epicondyle fracture, the course behind the epicondyle, claw hand and sensory map.',
          identify: ['Ulnar nerve in the groove behind the medial epicondyle', 'Ulnar claw of ring and little fingers', 'Ulnar sensory territory'],
        },
        { type: 'heading', text: 'Radial nerve (C5 to T1)' },
        {
          type: 'list',
          items: [
            'The **larger terminal branch of the posterior cord**; starts **behind the axillary artery**.',
            'Goes posteriorly through the **triangular interval**, then down and laterally in the **spiral groove** between the lateral and medial heads of triceps.',
            'At the lateral border of the humerus it **pierces the lateral intermuscular septum** into the anterior compartment, between **brachialis and brachioradialis**.',
            '**In front of the lateral epicondyle** it divides into **superficial (sensory)** and **deep (posterior interosseous)** branches.',
          ],
        },
        {
          type: 'table',
          title: 'Radial nerve branches by location (lecture)',
          head: ['Where', 'Branches'],
          rows: [
            ['**Axilla**', 'Posterior cutaneous n. of arm; muscular branches to the **long and medial heads of triceps**'],
            ['**Spiral groove**', 'Muscular branches to the lateral and medial heads of triceps and to anconeus; inferior lateral cutaneous n. of arm; posterior cutaneous n. of forearm'],
            ['**Anterior compartment above the elbow**', 'Muscular branches to **brachialis (lateral ⅓)**, **brachioradialis**, **ECRL**; articular branch to the elbow'],
            ['**Terminal**', 'Superficial branch (radial) and deep branch (posterior interosseous)'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Radial nerve injury in the arm (midshaft fracture, contusion)',
          items: [
            'Paralysis of **brachioradialis, the wrist and finger extensors, supinator, APL, EPL and EPB**.',
            '**Triceps is spared** (long and medial heads): their branches leave **in the axilla**, above the spiral groove, so **elbow extension is almost normal**.',
            '**Wrist drop**: loss of extension at the wrist and MCP joints. These are easy to test because the wrist and digits are far from the painful fracture.',
            '**Sensory loss:** a narrow strip on the back of the forearm and the **dorsal lateral hand**.',
            { text: 'Supination still works through **biceps** (musculocutaneous), especially with the elbow flexed.', beyondLecture: true },
          ],
        },
        {
          type: 'p',
          text:
            '**Triceps reflex (radial nerve): reflex center C7–C8** (lecture). Hold the arm abducted at 90° with the forearm hanging at 90° of flexion, then tap the triceps tendon just above the olecranon. Normal response = elbow extension.',
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Lecture vs common board shorthand',
          text:
            'The lecture gives the triceps reflex as **C7–C8**. Many board resources simplify it to **C7** (biceps C5–C6, brachioradialis C6, triceps C7). If an answer offers "C7" alone, that\'s the board answer; "C7–C8" matches the lecture.',
        },
        {
          type: 'slide',
          n: 24,
          caption: 'Course of the radial nerve: triangular interval, spiral groove with profunda brachii, then between brachialis and brachioradialis.',
          identify: ['Radial nerve in the spiral groove between the lateral and medial heads of triceps', 'Profunda brachii artery beside it', 'Division into superficial and deep branches near the lateral epicondyle'],
        },
        { type: 'slide', n: 26, caption: 'Midshaft humerus fracture with wrist drop and radial sensory loss.', identify: ['Midshaft fracture at the spiral groove', 'Wrist drop posture', 'Dorsal lateral hand sensory patch'] },
        {
          type: 'table',
          title: 'Fracture site → nerve at risk',
          head: ['Fracture', 'Nerve (± vessel)', 'Result'],
          rows: [
            ['Surgical neck', 'Axillary n. + posterior circumflex humeral a.', 'Flat deltoid, weak abduction, numb lower deltoid skin'],
            ['**Midshaft (spiral groove)**', '**Radial n.** + profunda brachii a.', '**Wrist drop**, triceps spared'],
            ['**Supracondylar**', '**Median n.** + **brachial a.**', 'Hand of benediction, ape hand; **Volkmann contracture**'],
            ['**Medial epicondyle**', '**Ulnar n.**', '**Ulnar claw**, lost finger abduction/adduction'],
          ],
          caption: 'The surgical-neck row is from the Axilla and Brachial Plexus lectures.',
        },
      ],
    },

    {
      id: 'brachial-artery',
      title: 'Brachial artery and Volkmann ischemic contracture',
      nodes: [
        {
          type: 'list',
          items: [
            'Continuation of the axillary artery at the **lower border of teres major**.',
            '**Superficial** in the arm, just deep to the deep fascia on the **anteromedial** side, where it can be compressed against the humerus.',
            'Passes deep into the cubital fossa and divides into **radial and ulnar arteries at the level of the neck of the radius**.',
          ],
        },
        {
          type: 'table',
          title: 'Branches of the brachial artery',
          head: ['Branch', 'Notes'],
          rows: [
            ['**Profunda brachii**', '**Largest** branch in the arm. Leaves through the **triangular interval** to run in the **spiral groove with the radial nerve**; supplies triceps; ends as the **radial collateral and middle collateral** arteries; its ascending branch anastomoses with the posterior circumflex humeral'],
            ['**Superior ulnar collateral**', 'Accompanies the **ulnar nerve**'],
            ['**Inferior ulnar collateral**', 'Arises in the lower arm'],
            ['Nutrient artery to the humerus', '—'],
            ['Muscular branches', 'To flexor-compartment muscles'],
            ['**Terminal: radial and ulnar arteries**', 'In the cubital fossa'],
          ],
        },
        {
          type: 'slide',
          n: 20,
          caption: 'Brachial artery, its branches, and the anastomosis around the elbow.',
          identify: ['Profunda brachii into the spiral groove', 'Superior and inferior ulnar collateral arteries', 'Radial and ulnar recurrent arteries joining the collaterals'],
        },
        { type: 'heading', text: 'Volkmann ischemic contracture' },
        {
          type: 'callout',
          variant: 'mechanism',
          text:
            'After fractures of the **distal humerus** (or radius and ulna), a segment of the **brachial artery goes into spasm**. Blood flow to the forearm flexors and extensors drops, and the muscles undergo **ischemic necrosis**. They are replaced by **fibrous tissue that contracts**, producing the deformity. **Flexors are most often affected.** The anastomosis around the elbow is usually **not enough** to make up for it.',
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            'Classic case: a **child with a supracondylar fracture** (fall on an outstretched hand) and pain out of proportion, **pain on passive finger extension**, pallor, paresthesia, a weak or absent radial pulse. This is **acute forearm compartment syndrome**, which needs urgent fasciotomy or vascular repair.',
            'End result if missed: **flexed wrist and fingers** (claw-like) from fibrotic, shortened flexors.',
            'Pain on passive stretch is the **earliest and most sensitive** sign. Pulselessness is **late** (compartment pressure rarely exceeds arterial pressure).',
          ],
        },
        {
          type: 'slide',
          n: 21,
          caption: 'Volkmann contracture: brachial artery spasm at a supracondylar fracture and the resulting flexion deformity.',
          identify: ['Brachial artery kinked or spastic at the fracture', 'Flexed wrist and fingers'],
        },
      ],
    },

    {
      id: 'cubital-fossa',
      title: 'Cubital fossa and venipuncture',
      nodes: [
        {
          type: 'table',
          head: ['Part', 'Structure'],
          rows: [
            ['**Base**', 'Line between the **epicondyles** of the humerus'],
            ['**Lateral boundary**', '**Brachioradialis**'],
            ['**Medial boundary**', '**Pronator teres**'],
            ['**Apex**', 'Where the lateral and medial boundaries meet'],
            ['**Roof**', 'Skin; superficial fascia with the **median cubital vein** joining **cephalic and basilic** veins (**lateral cutaneous n. of forearm** runs with the cephalic, **medial cutaneous n. of forearm** with the basilic); deep fascia; **bicipital aponeurosis**'],
            ['**Floor**', '**Supinator** laterally, **brachialis** medially'],
            ['**Contents**', '**Median nerve**, **brachial artery** and its terminal radial and ulnar branches, **biceps tendon**, **radial nerve**'],
          ],
        },
        { type: 'svg', title: 'Cubital fossa (anterior view, right elbow)', svg: fossaSvg, caption: 'Schematic. The radial nerve lies at the lateral edge, deep between brachioradialis and brachialis.' },
        {
          type: 'list',
          title: 'Venipuncture',
          items: [
            'The **median cubital vein** is usually the vein of choice for IV access and blood draws.',
            'The **bicipital aponeurosis separates the median cubital vein from the brachial artery and median nerve**, protecting them during a needle stick.',
            'In **shock**, superficial veins may not be visible, so knowing their course and landmarks matters.',
            '**Blood pressure** is measured by **auscultating the brachial artery** at the front of the elbow (medial to the biceps tendon).',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Nerves at risk during venipuncture: **cephalic vein → lateral cutaneous n. of forearm**; **basilic vein → medial cutaneous n. of forearm**. Either gives burning or numbness along that forearm border afterward.',
            { text: 'Sticking **deep and medial** to the median cubital vein risks the **brachial artery** (bright red, pulsatile return) and **median nerve** (electric shock to the lateral fingers).', beyondLecture: true },
          ],
        },
        { type: 'slide', n: 28, caption: 'Boundaries of the cubital fossa with the superficial veins and underlying muscles.', identify: ['Brachioradialis and pronator teres', 'Median cubital vein crossing between cephalic and basilic'] },
        { type: 'slide', n: 29, caption: 'Roof of the cubital fossa: superficial veins and cutaneous nerves.', identify: ['Lateral cutaneous n. of forearm with the cephalic vein', 'Medial cutaneous n. of forearm with the basilic vein', 'Bicipital aponeurosis'] },
        { type: 'slide', n: 30, caption: 'Contents of the cubital fossa after removing the aponeurosis.', identify: ['Biceps tendon', 'Brachial artery dividing into radial and ulnar arteries', 'Median nerve medial to the artery', 'Radial nerve laterally'] },
      ],
    },

    {
      id: 'opp',
      title: 'OPP / OMT integration',
      beyondLecture: true,
      nodes: [
        {
          type: 'list',
          items: [
            '**Radial head somatic dysfunction:** **pronation** of the forearm is coupled with a **posterior radial head**; **supination** with an **anterior radial head**. A FOOSH typically produces a **posterior radial head** (restricted supination). Treat with muscle energy/articulatory before attributing weak supination to a nerve.',
            '**Upper-extremity sympathetics T2–T7:** vasomotor and sudomotor changes in the arm (cool, sweaty, mottled) suggest upper thoracic facilitation; treat with rib raising or paraspinal inhibition.',
            'The **interosseous membrane** and forearm fascia are treated with MFR in chronic elbow and forearm complaints (lateral epicondylitis, post-fracture stiffness).',
            'Volkmann / compartment syndrome and acute fractures are **contraindications** to local OMT; they need urgent orthopedic care.',
          ],
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Which nerve pierces the coracobrachialis muscle?',
      choices: [
        { text: 'Median nerve', why: 'Runs alongside the brachial artery; no branches in the arm.' },
        { text: 'Musculocutaneous nerve', why: 'Correct. It gives a branch to coracobrachialis, then pierces it.' },
        { text: 'Ulnar nerve', why: 'Pierces the medial intermuscular septum.' },
        { text: 'Radial nerve', why: 'Pierces the lateral intermuscular septum.' },
        { text: 'Axillary nerve', why: 'Exits through the quadrangular space.' },
      ],
      answer: 1,
      explanation: 'The **musculocutaneous nerve** (C5–C7) **pierces coracobrachialis**, runs between biceps and brachialis, and becomes the **lateral cutaneous nerve of the forearm**.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The tendon of the long head of biceps brachii arises from which structure, and what is its relationship to the shoulder joint?',
      choices: [
        { text: 'Coracoid process; extracapsular', why: 'That is the short head.' },
        { text: 'Infraglenoid tubercle; intracapsular and intrasynovial', why: 'The infraglenoid tubercle is the long head of triceps.' },
        { text: 'Supraglenoid tubercle; intracapsular but extrasynovial', why: 'Correct.' },
        { text: 'Greater tubercle; extracapsular', why: 'The greater tubercle receives rotator cuff tendons.' },
        { text: 'Supraglenoid tubercle; extracapsular in the bicipital groove only', why: 'It does lie in the groove, but first runs inside the capsule.' },
      ],
      answer: 2,
      explanation: 'Long head: **supraglenoid tubercle**, **intracapsular but extrasynovial**, then in the **bicipital groove** under the **transverse ligament**. Short head: coracoid process.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Biceps brachii inserts into which structures?',
      choices: [
        { text: 'Coronoid process and tuberosity of the ulna', why: 'Brachialis insertion.' },
        { text: 'Radial tuberosity and, via the bicipital aponeurosis, deep fascia over the upper ulna', why: 'Correct.' },
        { text: 'Olecranon process', why: 'Triceps insertion.' },
        { text: 'Lateral epicondyle', why: 'Origin of anconeus and the forearm extensors.' },
        { text: 'Medial surface of the middle third of the humerus', why: 'Coracobrachialis insertion.' },
      ],
      answer: 1,
      explanation: 'Biceps → **posterior border of the radial tuberosity** (bursa in front) + **bicipital aponeurosis** → deep fascia → subcutaneous border of the upper ulna.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Brachialis is innervated by which nerve(s)?',
      choices: [
        { text: 'Musculocutaneous only', why: 'Mostly, but the lecture notes a second source.' },
        { text: 'Radial only', why: 'The radial supplies only a small lateral part.' },
        { text: 'Musculocutaneous, with a small lateral part supplied by the radial nerve', why: 'Correct.' },
        { text: 'Median and musculocutaneous', why: 'The median has no branches in the arm.' },
        { text: 'Ulnar and radial', why: 'The ulnar has no branches in the arm.' },
      ],
      answer: 2,
      explanation: 'Brachialis = **musculocutaneous** + **small lateral part by the radial nerve**. This dual supply helps explain why elbow flexion is weakened but not lost after musculocutaneous injury.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which statement about the median nerve in the arm is correct?',
      choices: [
        { text: 'It supplies coracobrachialis', why: 'Musculocutaneous supplies it.' },
        { text: 'It runs medial to the brachial artery throughout the arm', why: 'It starts lateral and crosses at mid-arm.' },
        { text: 'It gives no branches in the axilla or arm', why: 'Correct.' },
        { text: 'It passes posterior to the medial epicondyle', why: 'That is the ulnar nerve.' },
        { text: 'It pierces the lateral intermuscular septum', why: 'That is the radial nerve.' },
      ],
      answer: 2,
      explanation: 'Median nerve: lateral to the brachial artery → **crosses anterior to it at mid-arm** → medial side → cubital fossa. **No branches in the axilla or arm** (same for the ulnar).',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'At mid-arm, the ulnar nerve pierces the medial intermuscular septum together with which artery?',
      choices: [
        { text: 'Profunda brachii', why: 'Runs with the radial nerve in the spiral groove.' },
        { text: 'Inferior ulnar collateral', why: 'Arises lower in the arm.' },
        { text: 'Superior ulnar collateral', why: 'Correct.' },
        { text: 'Radial collateral', why: 'A terminal branch of profunda brachii on the lateral side.' },
        { text: 'Posterior circumflex humeral', why: 'Runs with the axillary nerve.' },
      ],
      answer: 2,
      explanation: 'The ulnar nerve pierces the **medial intermuscular septum** with the **superior ulnar collateral artery**, then runs between the septum and the medial head of triceps to pass **behind the medial epicondyle**.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which artery runs with the radial nerve in the spiral groove?',
      choices: [
        { text: 'Brachial artery', why: 'Stays in the anterior compartment.' },
        { text: 'Profunda brachii artery', why: 'Correct. It reaches the groove through the triangular interval.' },
        { text: 'Superior ulnar collateral artery', why: 'Runs with the ulnar nerve.' },
        { text: 'Posterior circumflex humeral artery', why: 'Runs with the axillary nerve.' },
        { text: 'Radial recurrent artery', why: 'A forearm branch at the elbow.' },
      ],
      answer: 1,
      explanation: '**Profunda brachii** = largest brachial branch; leaves via the **triangular interval** with the radial nerve to run in the **spiral groove**; ends as the radial and middle collateral arteries.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'The brachial artery terminates by dividing into the radial and ulnar arteries at what level?',
      choices: [
        { text: 'Inferior border of teres major', why: 'That is where it begins.' },
        { text: 'Mid-arm, where the median nerve crosses it', why: 'The artery continues to the elbow.' },
        { text: 'Neck of the radius in the cubital fossa', why: 'Correct.' },
        { text: 'Proximal border of pronator quadratus', why: 'That is far distal in the forearm.' },
        { text: 'Level of the medial epicondyle', why: 'Close, but the lecture specifies the neck of the radius.' },
      ],
      answer: 2,
      explanation: 'The brachial artery passes deep into the **cubital fossa** and divides **at the level of the neck of the radius**.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The long head of triceps arises from which structure?',
      choices: [
        { text: 'Supraglenoid tubercle', why: 'Long head of biceps.' },
        { text: 'Infraglenoid tubercle', why: 'Correct. It helps stabilize the shoulder against inferior displacement.' },
        { text: 'Posterior humerus above the spiral groove', why: 'Lateral head.' },
        { text: 'Posterior humerus below the spiral groove', why: 'Medial head.' },
        { text: 'Lateral epicondyle', why: 'Anconeus.' },
      ],
      answer: 1,
      explanation: 'Triceps: **long head = infraglenoid tubercle**; lateral head = above the spiral groove; medial (deepest) head = below the spiral groove and both septa. Insertion = olecranon.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'What forms the lateral boundary of the cubital fossa?',
      choices: [
        { text: 'Pronator teres', why: 'Medial boundary.' },
        { text: 'Brachioradialis', why: 'Correct.' },
        { text: 'Biceps tendon', why: 'A content of the fossa.' },
        { text: 'Supinator', why: 'Part of the floor (laterally).' },
        { text: 'Brachialis', why: 'Part of the floor (medially).' },
      ],
      answer: 1,
      explanation: 'Cubital fossa: base = epicondylar line; **lateral = brachioradialis**; **medial = pronator teres**; floor = supinator (lateral) and brachialis (medial).',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'During venipuncture of the median cubital vein, which structure protects the brachial artery and median nerve?',
      choices: [
        { text: 'Deep fascia of the forearm', why: 'Doesn\'t specifically separate the vein from these structures.' },
        { text: 'Bicipital aponeurosis', why: 'Correct.' },
        { text: 'Pronator teres', why: 'Forms the medial boundary; lies deeper and medial.' },
        { text: 'Medial intermuscular septum', why: 'Found in the arm, not the fossa roof.' },
        { text: 'Brachialis muscle', why: 'Forms the floor, deep to the artery.' },
      ],
      answer: 1,
      explanation: 'The **bicipital aponeurosis** lies between the superficial **median cubital vein** and the deeper **brachial artery and median nerve**.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'According to the lecture, the triceps reflex tests which nerve and which reflex center?',
      choices: [
        { text: 'Musculocutaneous; C5–C6', why: 'That is the biceps reflex.' },
        { text: 'Radial; C7–C8', why: 'Correct (many board sources shorten this to C7).' },
        { text: 'Radial; C5–C6', why: 'C5–C6 is the biceps reflex (C6 also brachioradialis).' },
        { text: 'Median; C6–C7', why: 'The median nerve isn\'t tested by a stretch reflex at the elbow.' },
        { text: 'Ulnar; C8–T1', why: 'No standard ulnar stretch reflex at the elbow.' },
      ],
      answer: 1,
      explanation: 'Lecture: **biceps reflex = musculocutaneous, C5–C6**; **triceps reflex = radial, C7–C8**.',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 28-year-old man fell off a ladder onto his left arm. BP 134/82 mm Hg, pulse 102/min. Radiographs show a displaced midshaft humerus fracture. He can\'t extend his wrist or fingers at the MCP joints, but elbow extension against gravity is nearly normal. Sensation is decreased over the dorsal lateral hand. Why is elbow extension preserved?',
      choices: [
        { text: 'Anconeus alone can extend the elbow fully', why: 'Anconeus only assists, and it is supplied in the groove anyway.' },
        { text: 'The radial nerve branches to the long and medial heads of triceps arise in the axilla, above the fracture', why: 'Correct.' },
        { text: 'The triceps is supplied by the axillary nerve', why: 'Triceps is radial-innervated.' },
        { text: 'The musculocutaneous nerve supplies the medial head of triceps', why: 'Musculocutaneous supplies only the anterior compartment.' },
        { text: 'Gravity, not the triceps, extends the elbow', why: 'Extension against gravity needs triceps.' },
      ],
      answer: 1,
      explanation:
        'Step 1: midshaft fracture + wrist drop + dorsal lateral hand numbness = **radial nerve in the spiral groove**. Step 2: the branches to the **long and medial heads of triceps leave in the axilla**, proximal to the groove, so **elbow extension is spared**.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 7-year-old boy fell on his outstretched right hand at the playground. Temperature 37.0 °C, pulse 128/min, BP 104/62 mm Hg. Radiographs show a displaced supracondylar fracture. Two hours after casting he has severe forearm pain out of proportion to the injury, worse when his fingers are passively extended; the hand is pale and the radial pulse is weak. If this goes unrecognized, which long-term deformity is most likely?',
      choices: [
        { text: 'Wrist drop', why: 'This comes from radial nerve injury, not muscle ischemia.' },
        { text: 'Fixed flexion of the wrist and fingers from fibrotic forearm flexors', why: 'Correct. Volkmann ischemic contracture.' },
        { text: 'Waiter\'s tip posture', why: 'This comes from upper brachial plexus (C5–C6) injury.' },
        { text: 'Cubitus valgus with tardy ulnar palsy', why: 'A late result of lateral condyle nonunion, not ischemia.' },
        { text: 'Isolated ulnar claw of the ring and little fingers', why: 'This comes from an ulnar nerve lesion.' },
      ],
      answer: 1,
      explanation:
        'Lecture: after distal humerus fractures, **brachial artery spasm** → **ischemic necrosis** of forearm muscles → replacement by **fibrous tissue that contracts**, mostly in the **flexors** = **Volkmann ischemic contracture**. Pain on passive stretch + pallor = acute compartment syndrome, which needs emergency decompression.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 9-year-old girl has a supracondylar humerus fracture after a fall. Vitals: pulse 110/min, BP 100/64 mm Hg. The radial pulse is normal. When asked to make a fist, her ring and little fingers flex but her index and middle fingers stay extended. She can\'t oppose the thumb, and sensation is reduced over the lateral palm. Which nerve is injured, and which finding fits?',
      choices: [
        { text: 'Ulnar nerve; loss of finger abduction', why: 'The ulnar nerve would weaken the ring/little fingers and the interossei, not index/middle flexion.' },
        { text: 'Median nerve; weak wrist flexion with ulnar deviation', why: 'Correct. FCR is lost, so FCU pulls the wrist ulnarward.' },
        { text: 'Radial nerve; wrist drop', why: 'Finger flexion would be preserved, and opposition is median.' },
        { text: 'Musculocutaneous nerve; lateral forearm numbness', why: 'Wouldn\'t explain hand findings.' },
        { text: 'Median nerve; loss of thumb adduction', why: 'Thumb adduction is adductor pollicis (ulnar). Median loss leaves the thumb adducted.' },
      ],
      answer: 1,
      explanation:
        'Supracondylar fracture + **hand of benediction on attempted fist** + no opposition + lateral palm numbness = **median nerve** in the arm. Lecture effects: loss of pronation, **weak wrist flexion (ulnar deviation)**, loss of flexion of thumb/index/middle, loss of opposition, thenar wasting.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 16-year-old pitcher feels a pop at his elbow while throwing; radiographs show an avulsion fracture of the medial epicondyle. Vitals are normal. Two weeks later he can\'t hold a sheet of paper between his extended ring and little fingers and drops objects. Which additional finding is most consistent with the injured nerve?',
      choices: [
        { text: 'Numbness of the palmar thumb and index finger', why: 'Median territory.' },
        { text: 'Flattening of the hypothenar eminence and hollowing between the metacarpals', why: 'Correct. Ulnar: hypothenar and interosseous wasting.' },
        { text: 'Inability to extend the wrist', why: 'Radial nerve.' },
        { text: 'Weak supination with the elbow flexed', why: 'Biceps (musculocutaneous).' },
        { text: 'Cool, sweaty skin over the medial hand', why: 'Ulnar lesions make the skin warmer and drier, not cool and sweaty.' },
      ],
      answer: 1,
      explanation:
        'Medial epicondyle fracture → **ulnar nerve** behind the epicondyle. Loss of finger adduction/abduction (interossei) → can\'t grip paper. Lecture: flat **hypothenar eminence**, **depressed interosseous spaces**, ulnar claw, numb medial 1½ fingers, and **warm, dry skin** from loss of sympathetic control.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 45-year-old man felt a sudden pop at the front of his right elbow while catching a 40-kg box that slipped from a truck. BP 138/86 mm Hg, pulse 88/min. There is bruising in the antecubital fossa, and the biceps belly bunches up proximally when he flexes. You can\'t hook a finger under the biceps tendon. Which movement is most weakened?',
      choices: [
        { text: 'Elbow flexion with the forearm pronated', why: 'Brachialis flexes in any forearm position and is intact.' },
        { text: 'Forearm supination with the elbow flexed', why: 'Correct. Biceps is the chief supinator.' },
        { text: 'Shoulder abduction', why: 'Deltoid/supraspinatus.' },
        { text: 'Elbow extension', why: 'Triceps.' },
        { text: 'Wrist extension', why: 'Radial-nerve extensors.' },
      ],
      answer: 1,
      explanation:
        'Unexpected heavy load = classic **distal biceps rupture** (avulsion from the radial tuberosity), confirmed by a positive hook test. Biceps is the main **supinator**, strongest with the elbow flexed. Flexion is partly kept by **brachialis** and brachioradialis.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 66-year-old man with advanced shoulder osteoarthritis felt a painful snap in his right shoulder while lifting a suitcase. BP 142/84 mm Hg, pulse 76/min. There is a ball-shaped bulge in the lower mid-arm when he flexes the elbow; elbow flexion and supination are only mildly weak. Where did the injured tendon tear from?',
      choices: [
        { text: 'Radial tuberosity', why: 'A distal rupture; the belly would retract upward and supination would be clearly weak.' },
        { text: 'Coracoid process', why: 'The short head rarely ruptures.' },
        { text: 'Supraglenoid tubercle', why: 'Correct. Long-head rupture → Popeye sign.' },
        { text: 'Infraglenoid tubercle', why: 'Long head of triceps.' },
        { text: 'Greater tubercle', why: 'Supraspinatus insertion (rotator cuff tear).' },
      ],
      answer: 2,
      explanation:
        'Lecture: long-head rupture can follow **erosion of the tendon by osteophytes** in advanced shoulder OA. The tendon tears from the **supraglenoid tubercle** with a snap, and the belly balls up in the mid-arm (**Popeye sign**). The short head and brachialis keep most of the function.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 52-year-old woman has a blood draw from a vein on the lateral side of her left antecubital fossa. Vitals are normal. Within minutes she reports burning pain and then numbness along the lateral forearm down to the wrist. Hand strength and the radial pulse are normal. Which nerve was most likely injured?',
      choices: [
        { text: 'Medial cutaneous nerve of the forearm', why: 'Runs with the basilic vein on the medial side.' },
        { text: 'Lateral cutaneous nerve of the forearm', why: 'Correct. The musculocutaneous nerve\'s terminal branch runs with the cephalic vein.' },
        { text: 'Superficial branch of the radial nerve', why: 'Supplies the dorsal lateral hand; it emerges more distally in the forearm.' },
        { text: 'Median nerve', why: 'Deep and medial under the bicipital aponeurosis; injury would give hand symptoms.' },
        { text: 'Posterior cutaneous nerve of the forearm', why: 'Supplies the back of the forearm and runs posteriorly.' },
      ],
      answer: 1,
      explanation:
        'Lecture: the **lateral cutaneous nerve of the forearm** (end of the musculocutaneous) pierces the deep fascia just above the cubital fossa and **runs with the cephalic vein**. The medial cutaneous nerve of the forearm runs with the **basilic** vein.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 30-year-old man was stabbed in the upper part of the anterior wall of the right axilla. BP 120/76 mm Hg, pulse 94/min. Elbow flexion is weak but present, supination is weak, and sensation is lost over the lateral forearm. The biceps reflex is absent. Shoulder abduction and wrist extension are normal. The residual elbow flexion is mainly produced by muscles supplied by which nerve?',
      choices: [
        { text: 'Median nerve', why: 'It has no branches in the arm, though pronator teres is a weak flexor.' },
        { text: 'Radial nerve (brachioradialis and the lateral part of brachialis)', why: 'Correct.' },
        { text: 'Ulnar nerve', why: 'Its forearm muscles barely flex the elbow.' },
        { text: 'Axillary nerve', why: 'Supplies deltoid and teres minor; shoulder only.' },
        { text: 'Musculocutaneous nerve', why: 'This is the injured nerve.' },
      ],
      answer: 1,
      explanation:
        'Step 1: weak flexion and supination + lateral forearm numbness + absent biceps reflex = **musculocutaneous injury** (lecture: stab wound in the upper anterior axillary wall). Step 2: flexion is "**greatly weakened but not lost**" because **brachioradialis** and the **lateral part of brachialis** are supplied by the **radial nerve**.',
      omm: false,
    },
    {
      id: 'c9',
      stem:
        'A 40-year-old programmer has 2 months of numbness in the left ring and little fingers, worse at night and when talking on the phone with his elbow bent. Vitals are normal. Tinel sign is positive behind the medial epicondyle. There is mild interosseous wasting. The ring and little fingers show only slight clawing. Compared with an ulnar nerve lesion at the wrist, why is clawing milder here?',
      choices: [
        { text: 'The lumbricals to the ring and little fingers are median-innervated', why: 'The medial two lumbricals are ulnar.' },
        { text: 'The proximal lesion also paralyzes the medial half of FDP, so there is less pull flexing the IP joints', why: 'Correct. The "ulnar paradox."' },
        { text: 'The radial nerve supplies the interossei', why: 'All interossei are ulnar.' },
        { text: 'Elbow lesions spare the hypothenar muscles', why: 'All ulnar hand muscles are affected.' },
        { text: 'Clawing comes from median nerve compression at the elbow', why: 'Clawing of the ring/little fingers is an ulnar finding.' },
      ],
      answer: 1,
      explanation:
        'Clawing needs an intact long flexor (FDP) pulling the IP joints into flexion while the intrinsics are lost. With an **elbow-level** ulnar lesion (cubital tunnel), the **medial FDP is also paralyzed**, so clawing is **less** than with a wrist lesion. Prolonged elbow flexion stretches and compresses the nerve.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c10',
      stem:
        'A nursing student is learning to take a manual blood pressure on a 60-year-old man (estimated BP ~150/90 mm Hg). She palpates the biceps tendon in the cubital fossa with the elbow slightly flexed. Where should she place the stethoscope?',
      choices: [
        { text: 'Lateral to the biceps tendon, over brachioradialis', why: 'This is the radial nerve region.' },
        { text: 'Directly over the median cubital vein in the superficial fascia', why: 'Veins aren\'t auscultated for BP.' },
        { text: 'Just medial to the biceps tendon, over the brachial artery', why: 'Correct.' },
        { text: 'Over the medial epicondyle', why: 'The ulnar nerve is here, not the artery.' },
        { text: 'Over the pronator teres, medial to the median nerve', why: 'Too medial. The median nerve lies medial to the artery.' },
      ],
      answer: 2,
      explanation:
        'Contents lateral → medial: **radial nerve, biceps tendon, brachial artery, median nerve**. The **brachial artery lies just medial to the biceps tendon**. Lecture: BP is recorded by auscultating the brachial artery at the front of the elbow.',
      omm: false,
    },
  ],
}
