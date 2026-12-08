// Source: ANATOMY/UE 02_Muscles of The Shoulder (with voiceover).pptx — Kamal Abouzaid, MD, PhD (24 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const cuffSvg = `
<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rotator cuff around the humeral head, lateral view">
<style>
.rc-t{font-size:14px;font-weight:700}
.rc-s{fill:var(--muted);font-size:11px}
</style>
<circle cx="250" cy="180" r="95" fill="var(--fill2)" stroke="var(--line)" stroke-width="2"/>
<text class="rc-s" x="250" y="176" text-anchor="middle">humeral head</text>
<text class="rc-s" x="250" y="192" text-anchor="middle">(glenoid face, lateral view)</text>
<path d="M175 110 A 105 105 0 0 1 325 110" stroke="var(--c1)" stroke-width="18" fill="none" stroke-linecap="round"/>
<path d="M335 120 A 105 105 0 0 1 352 205" stroke="var(--c3)" stroke-width="18" fill="none" stroke-linecap="round"/>
<path d="M348 222 A 105 105 0 0 1 315 262" stroke="var(--c6)" stroke-width="18" fill="none" stroke-linecap="round"/>
<path d="M168 117 A 105 105 0 0 0 152 230" stroke="var(--c5)" stroke-width="18" fill="none" stroke-linecap="round"/>
<path d="M175 262 A 105 105 0 0 0 300 278" stroke="var(--c1)" stroke-width="3" fill="none" stroke-dasharray="6 6"/>
<text class="rc-t" x="250" y="40" text-anchor="middle" fill="var(--c1)">Supraspinatus (superior)</text>
<text class="rc-s" x="250" y="56" text-anchor="middle">initiates abduction 0–15°; suprascapular n.</text>
<text class="rc-t" x="372" y="160" fill="var(--c3)">Infraspinatus</text>
<text class="rc-s" x="372" y="176">lateral rotation; suprascapular n.</text>
<text class="rc-t" x="356" y="262" fill="var(--c6)">Teres minor</text>
<text class="rc-s" x="356" y="278">lateral rotation + adduction; axillary n.</text>
<text class="rc-t" x="20" y="160" fill="var(--c5)">Subscapularis</text>
<text class="rc-s" x="20" y="176">anterior;</text>
<text class="rc-s" x="20" y="190">medial rotation;</text>
<text class="rc-s" x="20" y="204">upper + lower</text>
<text class="rc-s" x="20" y="218">subscapular nn.</text>
<text class="rc-t" x="238" y="310" text-anchor="middle" fill="var(--c1)">NO cuff inferiorly</text>
<text class="rc-s" x="238" y="326" text-anchor="middle">weakest part of the capsule → dislocations go antero-inferiorly</text>
<text class="rc-s" x="440" y="40">Greater tubercle: S, I, T</text>
<text class="rc-s" x="440" y="56">(upper, middle, lower facets)</text>
<text class="rc-s" x="440" y="72">Lesser tubercle: subscapularis</text>
</svg>`

export default {
  summary: [
    '**Deltoid** (axillary n., C5–C6): anterior fibers from the lateral ⅓ of the clavicle (flex, medially rotate), lateral fibers from the acromion (**abduct 15–90°**), posterior fibers from the scapular spine (extend, laterally rotate). All three together abduct. Insertion: deltoid tuberosity.',
    '**Rotator cuff (SITS):** supraspinatus, infraspinatus, teres minor → **greater tubercle** (upper, middle, lower facets); subscapularis → **lesser tubercle**. The tendons blend with the capsule and **reinforce it everywhere except inferiorly**. Their tone holds the big humeral head in the small glenoid. **All except supraspinatus are rotators**; supraspinatus **initiates abduction (0–15°)**.',
    '**Supraspinatus canal** (spine/acromion behind, coracoid in front, **coracoacromial ligament** above) → **impingement** from overhead use, a hooked acromion or spurs. **Painful arc 60–120°**. **Supraspinatus is the most commonly ruptured tendon** → can\'t initiate abduction. The **subacromial (subdeltoid) bursa** is the largest bursa in the body.',
    '**Axillary nerve** (C5–C6; posterior cord) passes through the **quadrangular space** (teres minor/subscapularis above, teres major below, long head of triceps medially, surgical neck laterally) with the **posterior circumflex humeral artery**. It is injured by **surgical neck fractures, dislocation and crutches** → can\'t abduct 15–90°, flat shoulder, numb lateral upper arm.',
    '**Suprascapular nerve** (C4–C6, superior trunk) passes **under** the superior transverse scapular ligament (the artery goes over: "Army over the bridge, Navy under"). A lesion at the **notch** weakens supra- and infraspinatus; at the **spinoglenoid notch** (more common), infraspinatus only. The **scapular anastomosis** (suprascapular + dorsal scapular ↔ circumflex scapular) bypasses blocks between the 1st part of the subclavian and the 3rd part of the axillary artery.',
  ],

  sections: [
    {
      id: 'deltoid',
      title: 'Deltoid',
      nodes: [
        {
          type: 'table',
          head: ['Part', 'Origin', 'Action'],
          rows: [
            ['Anterior (clavicular)', 'Lateral ⅓ of the clavicle', '**Flexion + medial rotation**'],
            ['Lateral (acromial)', 'Lateral border of the acromion', '**Abduction 15–90°** (most powerful abductor once past 15°)'],
            ['Posterior (spinal)', 'Lower lip of the crest of the scapular spine', '**Extension + lateral rotation**'],
          ],
          caption: 'Insertion: **deltoid tuberosity**. Nerve: **axillary (C5, C6)**.',
        },
        {
          type: 'list',
          items: [
            'The deltoid becomes fully effective as an abductor **after the first 15°**; **supraspinatus** starts the movement.',
            'The lowest anterior and posterior fibers acting together **adduct** the arm.',
            'Parts can act separately or together, as **antagonists or synergists** depending on the arm\'s position. All three together **abduct**.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          beyondLecture: true,
          text:
            'Why the deltoid can\'t start abduction: with the arm at the side, the deltoid pulls almost **parallel to the humeral shaft**, so most of its force drives the head **upward** into the acromion rather than rotating it. **Supraspinatus**, pulling from above at a better angle, both starts the rotation and **compresses the head into the glenoid**, setting up a stable pivot for the deltoid.',
        },
        { type: 'slide', n: 4, caption: 'Deltoid origins and insertion.', identify: ['Clavicular, acromial and spinal parts', 'Deltoid tuberosity'] },
      ],
    },

    {
      id: 'cuff',
      title: 'Rotator cuff (SITS)',
      nodes: [
        {
          type: 'table',
          head: ['Muscle', 'Origin', 'Insertion', 'Nerve', 'Action'],
          rows: [
            ['**Supraspinatus**', 'Medial ⅔ of the supraspinous fossa', '**Upper** facet of the greater tubercle', 'Suprascapular', '**Initiates abduction (0–15°)**; holds the head in the glenoid'],
            ['**Infraspinatus**', 'Medial ⅔ of the infraspinous fossa', '**Middle** facet of the greater tubercle', 'Suprascapular', '**Powerful lateral rotator**; at 90° abduction pulls the arm back (horizontal extension)'],
            ['**Teres minor**', 'Upper ⅔ of the lateral border of the scapula', '**Lowest** facet of the greater tubercle', '**Axillary**', 'Lateral rotation + adduction'],
            ['**Subscapularis**', 'Medial ⅔ of the subscapular fossa', '**Lesser tubercle**', 'Upper + lower subscapular', '**Medial rotation** + adduction'],
          ],
        },
        { type: 'svg', title: 'The cuff around the humeral head', svg: cuffSvg, caption: 'Schematic lateral view. The inferior gap explains why dislocations go antero-inferiorly.' },
        {
          type: 'list',
          items: [
            'The flattened tendons **blend with each other and with the capsule**.',
            'The glenohumeral ligaments are **lax**, so the cuff\'s role as **fixator/stabilizer** is crucial. It strengthens the capsule **all around except inferiorly**.',
            'Their **tonic/isometric** contraction holds the large head in the small, shallow glenoid during arm movements.',
          ],
        },
        { type: 'slide', n: 8, caption: 'Rotator cuff attachments to the greater and lesser tubercles.', identify: ['Supraspinatus, infraspinatus, teres minor on the greater tubercle facets', 'Subscapularis on the lesser tubercle'] },
        {
          type: 'table',
          title: 'Teres major (NOT a cuff muscle)',
          head: ['Origin', 'Insertion', 'Nerve', 'Action'],
          rows: [['Oval area on the dorsal surface of the **inferior angle** of the scapula', '**Medial lip** of the intertubercular sulcus', '**Lower subscapular (C5, C6)**', 'Adducts and medially rotates the arm']],
        },
        {
          type: 'callout',
          variant: 'boards',
          beyondLecture: true,
          items: [
            'Isolating cuff muscles: **empty can test** (supraspinatus), **resisted external rotation** at the side (infraspinatus/teres minor), **lift-off / belly-press** (subscapularis), **drop-arm test** (full-thickness supraspinatus tear).',
            '"Teres **minor** is a cuff muscle with a **minor** role; teres **major** is not in the cuff." Minor laterally rotates (axillary); major medially rotates (lower subscapular).',
          ],
        },
      ],
    },

    {
      id: 'impingement',
      title: 'Supraspinatus canal, subacromial bursa and rotator cuff syndrome',
      nodes: [
        {
          type: 'table',
          title: 'Supraspinatus canal (fibro-osseous, rigid)',
          head: ['Boundary', 'Structure'],
          rows: [
            ['Posterior', 'Spine of the scapula and the acromion'],
            ['Anterior', 'Coracoid process'],
            ['Superior', '**Coracoacromial ligament**, continuous with the acromion to form the **coracoacromial arch**'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Impingement',
          items: [
            'Narrowing factors: **repetitive overhead use**, a **deformed (hooked) acromion**, **acromial bone spurs**.',
            'A tendon **thickened** by inflammation or degeneration has trouble sliding through the canal.',
            'A **nodular swelling** on the tendon can catch in the canal until it is forced through.',
          ],
        },
        {
          type: 'list',
          title: 'Subacromial (subdeltoid) bursa',
          items: [
            '**Largest bursa in the body**, deep to the coracoacromial arch and the deltoid.',
            'Deep to it: supraspinatus, its tendon, and the greater tubercle.',
            'Lets the supraspinatus tendon glide under the arch and the deltoid glide over the capsule and tubercle.',
            'When the cuff is torn, the capsule is breached and the **joint cavity can communicate with the bursa**.',
            '**Bursitis:** usually repetitive minor injury (sport); **over 40** is a factor.',
          ],
        },
        { type: 'slide', n: 10, caption: 'The supraspinatus canal under the coracoacromial arch.', identify: ['Coracoacromial ligament', 'Supraspinatus tendon passing under the arch', 'Acromial spur narrowing the space'] },
        { type: 'slide', n: 11, caption: 'Subacromial (subdeltoid) bursa between the arch/deltoid and the supraspinatus tendon.', identify: ['Bursa above the supraspinatus tendon', 'Deltoid overlying it'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Rotator cuff syndrome (tendinitis/bursitis)',
          items: [
            'Pain comes from the **humeral head pressing the inflamed cuff against the acromion/coracoacromial arch**. Patients often wake at night. Irritation of the overlying bursa → **subacromial bursitis**; inflammation and **calcification** → pain, tenderness, limited glenohumeral motion, and excruciating pain on abduction.',
            '**Chronic:** repetitive use above the horizontal ("**pitcher\'s sore shoulder**"). Microtears can progress to rupture.',
            '**Acute:** direct trauma → partial or complete tear. **Supraspinatus is the most commonly ruptured tendon** → **loss of initiation of abduction (0–15°)**.',
            '**Pain cycle:** pain overhead → patient stops using the arm → stiffness → stiff shoulder is painful to move.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Painful arc',
          text:
            'Pain-free with the arm adducted; pain appears between **60° and 120° of abduction**, when the supraspinatus tendon contacts the acromion and coracoacromial arch. Past ~120° the tendon clears the acromion and the pain eases.',
        },
        { type: 'slide', n: 12, caption: 'Rotator cuff syndrome: the humeral head compresses the inflamed cuff against the acromion and coracoacromial arch.', identify: ['Supraspinatus tendon under the acromion', 'Subacromial bursa'] },
        { type: 'slide', n: 13, caption: 'Painful arc between 60° and 120° of abduction.', identify: ['Pain-free start and end ranges', 'Painful middle arc'] },
        {
          type: 'list',
          title: 'Subscapular and subcoracoid bursae',
          items: [
            'Between the capsule, the subscapularis tendon and the coracoid process; merged into one wide bursa in **30%**.',
            'The **subscapular bursa usually communicates with the glenohumeral joint** ("subscapularis recess").',
            'Subscapular bursitis is a not-uncommon cause of shoulder pain.',
          ],
        },
      ],
    },

    {
      id: 'spaces',
      title: 'Intermuscular spaces and the axillary nerve',
      nodes: [
        {
          type: 'p',
          text:
            'Potential spaces form between the lateral border of the scapula, the humerus, the **long head of triceps**, teres minor (and subscapularis) and teres major. **The key landmark is the upper long head of triceps**, which lies medial to the humerus.',
        },
        {
          type: 'table',
          head: ['Space', 'Boundaries', 'Contents'],
          rows: [
            ['**Quadrangular space**', 'Superior: teres minor (behind) and subscapularis (in front), roofed by the capsule. Inferior: teres major. Medial: long head of triceps. Lateral: surgical neck of the humerus', '**Axillary nerve + posterior circumflex humeral artery**'],
            ['**Triangular space**', 'Superomedial: teres minor. Inferior: teres major. Lateral: long head of triceps', '**Circumflex scapular artery**'],
            ['**Triangular interval**', 'Superior: teres major. Medial: long head of triceps. Lateral: shaft of the humerus', '**Radial nerve + profunda brachii artery**'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Quadrangular space syndrome (axillary nerve entrapment)',
          items: [
            'Uncommon; overhead athletes at risk because **abduction shrinks the space**.',
            'Poorly localized shoulder and upper-arm pain, **fatigue with overhead activity or throwing**, paresthesia of the lateral and posterior upper arm.',
          ],
        },
        { type: 'slide', n: 17, caption: 'Quadrangular space and its contents.', identify: ['Teres minor, teres major, long head of triceps, surgical neck', 'Axillary nerve and posterior circumflex humeral artery'] },
        {
          type: 'list',
          title: 'Axillary nerve (C5, C6)',
          items: [
            'The **smaller** terminal branch of the **posterior cord**; lies on subscapularis, winds around its lower border, and exits through the **quadrangular space**.',
            'With the posterior circumflex humeral artery it runs deep to the deltoid **directly on the back of the surgical neck**.',
            'Branches: **deltoid, teres minor**, and the **superior lateral cutaneous nerve of the arm**.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Axillary nerve injury',
          items: [
            'Causes: **surgical neck fracture** (most common), **glenohumeral dislocation**, **improper crutch use**.',
            '**Can\'t abduct the arm 15–90°** (supraspinatus still starts it).',
            'Numbness over the **lateral upper arm** ("regimental badge").',
            '**Deltoid atrophy** → flattened shoulder with a hollow below the acromion.',
          ],
        },
        { type: 'slide', n: 21, caption: 'Axillary nerve injury: surgical neck fracture and deltoid atrophy.', identify: ['Fracture at the surgical neck', 'Flattened shoulder contour'] },
      ],
    },

    {
      id: 'suprascapular',
      title: 'Suprascapular nerve and the scapular anastomosis',
      nodes: [
        {
          type: 'list',
          title: 'Suprascapular nerve (C4, C5, C6)',
          items: [
            'From the **superior trunk**. Passes through the **suprascapular foramen** (the notch closed by the superior transverse scapular ligament) into the supraspinous fossa, then down through the **spinoglenoid (greater scapular) notch** into the infraspinous fossa.',
            'The **suprascapular artery** (thyrocervical trunk) runs with it but passes **over** the ligament. **Army (artery) over the bridge, Navy (nerve) under.**',
            'Supplies **supraspinatus and infraspinatus**; **no cutaneous branches**.',
          ],
        },
        {
          type: 'table',
          title: 'Suprascapular neuropathy',
          head: ['Site', 'Muscles affected', 'Deficit'],
          rows: [
            ['**Suprascapular notch**', 'Supraspinatus + infraspinatus', 'Weak initiation of abduction **and** weak lateral rotation'],
            ['**Spinoglenoid notch** (more common)', '**Infraspinatus only**', 'Weak lateral rotation; arm rests **medially rotated** (loss of infraspinatus tone)'],
          ],
          caption: 'Mechanisms: **traction** (repetitive overhead sports such as volleyball, or direct trauma) or **compression** (a ganglion cyst next to the glenoid; the lecture calls it a supraglenoid cyst).',
        },
        { type: 'slide', n: 22, caption: 'Suprascapular nerve under and artery over the superior transverse scapular ligament.', identify: ['Suprascapular notch and ligament', 'Spinoglenoid notch'] },
        { type: 'slide', n: 23, caption: 'Suprascapular nerve palsy with infraspinatus wasting.', identify: ['Hollow below the scapular spine'] },
        {
          type: 'table',
          title: 'Anastomosis around the scapula',
          head: ['Artery', 'Source'],
          rows: [
            ['Suprascapular', 'Thyrocervical trunk (**1st part of subclavian**)'],
            ['Dorsal scapular', 'Transverse cervical (thyrocervical trunk, 1st part of subclavian)'],
            ['Circumflex scapular', 'Subscapular (**3rd part of axillary**)'],
          ],
          caption: 'It lies in all three scapular fossae. If the vessel is blocked anywhere **between the 1st part of the subclavian and the 3rd part of the axillary artery**, this network carries collateral flow to the limb.',
        },
        { type: 'slide', n: 24, caption: 'Scapular anastomosis linking the subclavian and axillary systems.', identify: ['Suprascapular and dorsal scapular arteries', 'Circumflex scapular from the subscapular artery'] },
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
            '**Spencer technique** (seven-stage articulatory/muscle energy sequence for the glenohumeral joint) is used for adhesive capsulitis and post-impingement stiffness. It has its own OPP lecture.',
            'Rotator cuff tender points (supraspinatus, infraspinatus, subscapularis) respond to **counterstrain**. Treat **scapulothoracic** motion and **upper thoracic/rib** SD that alters scapular mechanics and narrows the subacromial space.',
            '**Cervical C4–C6** SD can mimic cuff weakness (C5 myotome) or refer pain to the shoulder.',
            'Avoid aggressive articulatory treatment in an **acute full-thickness tear**, fracture, or unreduced dislocation.',
          ],
        },
      ],
    },
  ],

  foundation: [
    {
      id: 'f1',
      stem: 'Which part of the deltoid is the main abductor of the shoulder from 15° to 90°?',
      choices: [
        { text: 'Anterior (clavicular) fibers', why: 'Flex and medially rotate.' },
        { text: 'Lateral (acromial) fibers', why: 'Correct.' },
        { text: 'Posterior (spinal) fibers', why: 'Extend and laterally rotate.' },
        { text: 'The lowest anterior and posterior fibers together', why: 'These adduct.' },
        { text: 'None; supraspinatus does all abduction', why: 'Supraspinatus initiates only the first 15°.' },
      ],
      answer: 1,
      explanation: 'Lateral (acromial) deltoid = **powerful abductor 15–90°**, after supraspinatus initiates the first 15°.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which rotator cuff muscle inserts on the lesser tubercle of the humerus?',
      choices: [
        { text: 'Supraspinatus', why: 'Upper facet of the greater tubercle.' },
        { text: 'Infraspinatus', why: 'Middle facet of the greater tubercle.' },
        { text: 'Teres minor', why: 'Lowest facet of the greater tubercle.' },
        { text: 'Subscapularis', why: 'Correct.' },
        { text: 'Teres major', why: 'Not a cuff muscle; medial lip of the intertubercular sulcus.' },
      ],
      answer: 3,
      explanation: 'S, I, T → greater tubercle (upper, middle, lower facets); **subscapularis → lesser tubercle**.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which rotator cuff muscle is supplied by the axillary nerve?',
      choices: [
        { text: 'Supraspinatus', why: 'Suprascapular.' },
        { text: 'Infraspinatus', why: 'Suprascapular.' },
        { text: 'Teres minor', why: 'Correct.' },
        { text: 'Subscapularis', why: 'Upper and lower subscapular nerves.' },
        { text: 'None', why: 'Teres minor is axillary.' },
      ],
      answer: 2,
      explanation: '**Teres minor = axillary nerve**, with deltoid.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The rotator cuff reinforces the shoulder capsule on all sides except:',
      choices: [
        { text: 'Superiorly', why: 'Supraspinatus is there.' },
        { text: 'Anteriorly', why: 'Subscapularis is there.' },
        { text: 'Posteriorly', why: 'Infraspinatus and teres minor are there.' },
        { text: 'Inferiorly', why: 'Correct. That is why dislocations go antero-inferiorly.' },
        { text: 'None; it covers all sides', why: 'There is an inferior gap.' },
      ],
      answer: 3,
      explanation: 'The cuff strengthens the capsule **all around except inferiorly**, the weakest part.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'What forms the roof of the supraspinatus canal?',
      choices: [
        { text: 'Superior transverse scapular ligament', why: 'Bridges the suprascapular notch.' },
        { text: 'Coracoacromial ligament', why: 'Correct. With the acromion it forms the coracoacromial arch.' },
        { text: 'Coracoclavicular ligament', why: 'Stabilizes the AC joint.' },
        { text: 'Transverse humeral ligament', why: 'Holds the biceps tendon in its groove.' },
        { text: 'Deltoid', why: 'Lies over the bursa, outside the rigid canal.' },
      ],
      answer: 1,
      explanation: 'Canal: spine/acromion posteriorly, coracoid anteriorly, **coracoacromial ligament** above.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which tendon is most commonly ruptured in the rotator cuff?',
      choices: [
        { text: 'Subscapularis', why: 'Less common.' },
        { text: 'Teres minor', why: 'Rarely torn alone.' },
        { text: 'Supraspinatus', why: 'Correct.' },
        { text: 'Infraspinatus', why: 'Less common.' },
        { text: 'Long head of biceps', why: 'Not a cuff tendon.' },
      ],
      answer: 2,
      explanation: '**Supraspinatus** is the most commonly ruptured → **loss of initiation of abduction (0–15°)**.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'In subacromial painful arc syndrome, pain occurs during which range of abduction?',
      choices: [
        { text: '0–15°', why: 'Supraspinatus initiation range.' },
        { text: '15–45°', why: 'Not the arc.' },
        { text: '60–120°', why: 'Correct.' },
        { text: '120–180°', why: 'The tendon has cleared the acromion.' },
        { text: 'Only at full adduction', why: 'Pain-free there.' },
      ],
      answer: 2,
      explanation: 'Painful arc = **60–120°**, when the supraspinatus tendon contacts the acromion and arch.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'What are the contents of the quadrangular space?',
      choices: [
        { text: 'Radial nerve and profunda brachii', why: 'Triangular interval.' },
        { text: 'Circumflex scapular artery', why: 'Triangular space.' },
        { text: 'Axillary nerve and posterior circumflex humeral artery', why: 'Correct.' },
        { text: 'Suprascapular nerve and artery', why: 'Suprascapular notch.' },
        { text: 'Thoracodorsal nerve and artery', why: 'Posterior axillary wall.' },
      ],
      answer: 2,
      explanation: 'Quadrangular space: **axillary n. + posterior circumflex humeral a.** Triangular space: circumflex scapular a. Triangular interval: radial n. + profunda brachii.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'What is the lateral boundary of the quadrangular space?',
      choices: [
        { text: 'Long head of triceps', why: 'Medial boundary.' },
        { text: 'Teres major', why: 'Inferior boundary.' },
        { text: 'Surgical neck of the humerus', why: 'Correct.' },
        { text: 'Lateral border of the scapula', why: 'Medial region, not this space\'s boundary.' },
        { text: 'Shaft of the humerus', why: 'Lateral boundary of the triangular interval.' },
      ],
      answer: 2,
      explanation: 'Quadrangular space: teres minor/subscapularis above, teres major below, **long head of triceps medial**, **surgical neck lateral**.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'How does the suprascapular nerve relate to the superior transverse scapular ligament?',
      choices: [
        { text: 'It passes over the ligament with the artery', why: 'The artery goes over; the nerve goes under.' },
        { text: 'It passes under the ligament through the suprascapular foramen', why: 'Correct.' },
        { text: 'It pierces the ligament', why: 'No.' },
        { text: 'It runs through the quadrangular space', why: 'Axillary nerve.' },
        { text: 'It has no relation to the ligament', why: 'It runs directly beneath it.' },
      ],
      answer: 1,
      explanation: '"**Army** (artery) over the bridge, **Navy** (nerve) under."',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Teres major is innervated by which nerve, and what does it do?',
      choices: [
        { text: 'Axillary; lateral rotation', why: 'That is teres minor.' },
        { text: 'Lower subscapular; adduction and medial rotation', why: 'Correct.' },
        { text: 'Thoracodorsal; abduction', why: 'Thoracodorsal supplies latissimus.' },
        { text: 'Suprascapular; abduction', why: 'No.' },
        { text: 'Upper subscapular; lateral rotation', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Teres major (not a cuff muscle): **lower subscapular n. (C5–C6)**; **adducts and medially rotates**; inserts on the medial lip of the intertubercular sulcus.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'The scapular anastomosis connects branches of which arteries?',
      choices: [
        { text: '1st part of subclavian and 3rd part of axillary', why: 'Correct.' },
        { text: 'Brachial and radial', why: 'Elbow anastomosis.' },
        { text: 'Internal thoracic and inferior epigastric', why: 'Trunk wall collateral.' },
        { text: '2nd part of axillary and profunda brachii', why: 'Not the scapular network.' },
        { text: 'Vertebral and carotid', why: 'Circle of Willis region.' },
      ],
      answer: 0,
      explanation: 'Suprascapular + dorsal scapular (thyrocervical, **1st part of subclavian**) ↔ circumflex scapular (subscapular, **3rd part of axillary**).',
      omm: false,
    },
  ],

  clinical: [
    {
      id: 'c1',
      stem:
        'A 74-year-old woman fell onto her right side. BP 148/84 mm Hg, pulse 96/min. Radiographs show a fracture of the surgical neck of the humerus. After treatment she can\'t abduct the arm beyond about 15°, and the shoulder looks flat with a hollow below the acromion. Which other finding is expected?',
      choices: [
        { text: 'Numbness of the lateral upper arm over the lower deltoid', why: 'Correct. Superior lateral cutaneous nerve of the arm (axillary).' },
        { text: 'Wrist drop', why: 'Radial nerve (midshaft).' },
        { text: 'Medial winging of the scapula', why: 'Long thoracic.' },
        { text: 'Loss of initiation of abduction', why: 'Supraspinatus (suprascapular n.) is intact; she can reach 15°.' },
        { text: 'Numbness of the medial arm', why: 'Medial cutaneous n. of arm or intercostobrachial.' },
      ],
      answer: 0,
      explanation:
        'Lecture: the **axillary nerve** is usually injured with a **surgical neck fracture** → can\'t abduct **15–90°**, **deltoid atrophy** (flat shoulder), and **numbness of the lateral proximal arm**.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 58-year-old house painter has 4 months of right shoulder pain that wakes him at night. Vitals are normal. Abduction is pain-free until about 60°, painful from 60° to 120°, then painless again above that. Strength is preserved. What causes the pain in that arc?',
      choices: [
        { text: 'Compression of the supraspinatus tendon and subacromial bursa under the acromion and coracoacromial arch', why: 'Correct.' },
        { text: 'Axillary nerve compression in the quadrangular space', why: 'Causes poorly localized pain and paresthesia, not a painful arc.' },
        { text: 'Acromioclavicular arthritis', why: 'Pain at the top of the arc (>150°).' },
        { text: 'Adhesive capsulitis', why: 'Active and passive motion would be globally limited.' },
        { text: 'Long thoracic nerve palsy', why: 'Causes winging, not a painful arc.' },
      ],
      answer: 0,
      explanation:
        'Lecture: **subacromial painful arc (60–120°)**: the supraspinatus tendon and overlying bursa contact the **acromion and coracoacromial arch**. Repetitive overhead work is a classic cause.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 63-year-old man fell onto his outstretched arm. BP 136/82 mm Hg. He can\'t start lifting his arm away from his side, but if the examiner passively lifts it to 30°, he can continue abducting it on his own. When the arm is lowered from 90°, it drops suddenly. Which tendon is torn?',
      choices: [
        { text: 'Infraspinatus', why: 'Lateral rotation.' },
        { text: 'Supraspinatus', why: 'Correct. Initiates abduction 0–15°.' },
        { text: 'Subscapularis', why: 'Medial rotation.' },
        { text: 'Deltoid', why: 'Would prevent abduction above 15°.' },
        { text: 'Teres major', why: 'Adducts and medially rotates.' },
      ],
      answer: 1,
      explanation:
        'Lecture: **supraspinatus is the most commonly ruptured** cuff tendon → **loss of initiation of abduction (0–15°)**. Once the arm is lifted past 15°, the deltoid takes over. A positive **drop-arm test** suggests a full-thickness tear.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 25-year-old volleyball player has 6 months of vague posterior shoulder pain and weakness of external rotation. Vitals are normal. The arm rests slightly medially rotated. There is wasting below the scapular spine, but abduction initiation is normal. MRI shows a paralabral cyst at the posterior glenoid neck. Where is the nerve lesion?',
      choices: [
        { text: 'Suprascapular notch', why: 'Would also weaken supraspinatus (initiation of abduction).' },
        { text: 'Spinoglenoid notch', why: 'Correct. Infraspinatus only.' },
        { text: 'Quadrangular space', why: 'Axillary nerve: deltoid and teres minor; lateral arm paresthesia.' },
        { text: 'Superior trunk', why: 'Would cause widespread C5–C6 deficits.' },
        { text: 'Triangular interval', why: 'Radial nerve.' },
      ],
      answer: 1,
      explanation:
        'Lecture: the **spinoglenoid notch** lesion is the **more common** site and affects **infraspinatus only** (weak lateral rotation; arm rests medially rotated). Overhead traction or a cyst compresses it.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 22-year-old baseball pitcher has poorly localized posterior shoulder and upper-arm pain, early fatigue when throwing, and tingling over the lateral and posterior upper arm. Vitals are normal. Symptoms worsen with the arm abducted and externally rotated. There is point tenderness posteriorly below the glenoid. Which nerve is entrapped, and where?',
      choices: [
        { text: 'Radial nerve in the triangular interval', why: 'Would cause triceps and wrist extension weakness.' },
        { text: 'Axillary nerve in the quadrangular space', why: 'Correct. Quadrangular space syndrome.' },
        { text: 'Suprascapular nerve at the notch', why: 'No cutaneous branches, so no paresthesia.' },
        { text: 'Long thoracic nerve on serratus', why: 'Motor only; causes winging.' },
        { text: 'Musculocutaneous nerve in coracobrachialis', why: 'Lateral forearm.' },
      ],
      answer: 1,
      explanation:
        'Lecture: **quadrangular space syndrome** is uncommon. Overhead athletes are at risk because **abduction narrows the space**. It causes poorly localized shoulder pain, **fatigue with throwing**, and **lateral/posterior upper-arm paresthesia**.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 55-year-old man has tenderness just below the anterior acromion, and an ultrasound shows fluid continuous between the glenohumeral joint and the subacromial bursa. BP 130/80 mm Hg. Which underlying injury best explains this communication?',
      choices: [
        { text: 'Full-thickness rotator cuff tear', why: 'Correct. The cuff and capsule are breached.' },
        { text: 'Isolated subscapular bursitis', why: 'The subscapular bursa normally communicates with the joint, but the subacromial doesn\'t.' },
        { text: 'AC joint separation', why: 'Different structure.' },
        { text: 'Axillary nerve injury', why: 'Neural, not capsular.' },
        { text: 'Biceps tendinitis', why: 'Wouldn\'t connect these spaces.' },
      ],
      answer: 0,
      explanation:
        'Lecture: the subacromial bursa lies **on** the cuff. When the cuff is injured, the **fibrous capsule is compromised** and the **joint cavity can communicate with the subacromial bursa**. This is the basis of arthrographic diagnosis of cuff tears.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 60-year-old man with gradually worsening atherosclerotic narrowing of the proximal right axillary artery has only mild exertional arm fatigue. BP 132/78 mm Hg right arm, 154/86 left arm. Angiography shows enlarged vessels around the scapula filling the distal axillary artery. Which collateral pathway is this?',
      choices: [
        { text: 'Elbow anastomosis (collaterals ↔ recurrents)', why: 'Too distal.' },
        { text: 'Suprascapular and dorsal scapular arteries ↔ circumflex scapular → subscapular → 3rd part of axillary', why: 'Correct.' },
        { text: 'Internal thoracic ↔ superior epigastric', why: 'Trunk collateral.' },
        { text: 'Thoracoacromial ↔ lateral thoracic', why: 'Both are 2nd-part branches.' },
        { text: 'Vertebral ↔ basilar', why: 'Cerebral.' },
      ],
      answer: 1,
      explanation:
        'Lecture: the **scapular anastomosis** (suprascapular + dorsal scapular from the **1st part of the subclavian** ↔ circumflex scapular from the **subscapular/3rd part of the axillary**) provides collateral flow for blocks between those points. **Gradual** occlusion lets it enlarge.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 19-year-old wrestler has a shoulder dislocation reduced in the ED. Vitals are normal. Afterward the deltoid contracts but external rotation with the elbow at the side is weak, and the posterior shoulder contour is normal. Which muscle shares a nerve with the deltoid and should also be tested?',
      choices: [
        { text: 'Supraspinatus', why: 'Suprascapular nerve.' },
        { text: 'Teres minor', why: 'Correct. Axillary nerve, external rotation and adduction.' },
        { text: 'Teres major', why: 'Lower subscapular.' },
        { text: 'Subscapularis', why: 'Subscapular nerves.' },
        { text: 'Latissimus dorsi', why: 'Thoracodorsal.' },
      ],
      answer: 1,
      explanation:
        'The **axillary nerve** supplies **deltoid and teres minor** (plus the superior lateral cutaneous n. of the arm). Teres minor assists lateral rotation. Infraspinatus (suprascapular) does most of it, so check both.',
      omm: false,
    },
    {
      id: 'c9',
      stem:
        'A 52-year-old woman has right shoulder impingement (painful arc 60–120°) with no full-thickness tear on ultrasound. Vitals are normal. Structural exam: protracted, elevated right scapula, restricted scapulothoracic motion, an elevated right first rib, and T2–T4 SD. Which osteopathic rationale is most appropriate?',
      choices: [
        { text: 'Treat only the glenohumeral joint with HVLA', why: 'HVLA to the GH joint isn\'t standard and ignores the scapular contributors.' },
        { text: 'Restoring scapular rotation (scapulothoracic/rib/upper thoracic) widens the subacromial space; add Spencer technique and counterstrain to the cuff', why: 'Correct.' },
        { text: 'Immobilize the shoulder in a sling for 6 weeks', why: 'Promotes stiffness (pain cycle → frozen shoulder).' },
        { text: 'OMT is contraindicated in impingement', why: 'Not contraindicated.' },
        { text: 'Treat T10–L2 sympathetics', why: 'Wrong segmental level.' },
      ],
      answer: 1,
      explanation:
        'Impingement narrows the **supraspinatus canal**. Upward **scapular rotation** (serratus anterior, trapezius) lifts the acromion clear during abduction. Restricted scapulothoracic, rib and upper thoracic mechanics make impingement worse. Restore them, then use **Spencer** and **counterstrain** to the cuff. Immobilization feeds the **pain cycle → stiffness** described in the lecture.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
