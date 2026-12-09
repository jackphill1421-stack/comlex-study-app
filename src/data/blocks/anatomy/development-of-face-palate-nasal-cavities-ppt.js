// Source: ANATOMY/Development of face, palate & nasal cavities_PPT.pptx — Dr. Kamal Abouzaid, MD, PhD (28 slides; voiceover not used)
// Content marked beyondLecture is board-standard material not on the slides.

const faceSvg = `
<svg viewBox="0 0 680 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Adult face colored by the embryonic prominence each region comes from: frontonasal, medial nasal, lateral nasal, maxillary and mandibular">
<style>
.fc-t{fill:var(--ink);font-size:13px;font-weight:700}
.fc-s{fill:var(--muted);font-size:11px}
.fc-b{fill:var(--ink);font-size:11.5px;font-weight:700}
.fc-o{stroke:var(--ink);stroke-width:1.2}
</style>
<text class="fc-t" x="340" y="18" text-anchor="middle">Which prominence builds which part of the face</text>
<path class="fc-o" d="M100,40 Q190,24 280,40 L276,118 L104,118 Z" fill="var(--fill2)"/>
<path class="fc-o" d="M170,118 L210,118 L214,186 L166,186 Z" fill="var(--fill2)"/>
<path class="fc-o" d="M104,118 L170,118 L166,186 L150,196 Q110,206 96,170 Z" fill="var(--fill4)"/>
<path class="fc-o" d="M210,118 L276,118 L284,170 Q270,206 230,196 L214,186 Z" fill="var(--fill4)"/>
<path class="fc-o" d="M160,178 Q150,198 166,200 L176,192 L176,180 Z" fill="var(--fill5)"/>
<path class="fc-o" d="M220,178 Q230,198 214,200 L204,192 L204,180 Z" fill="var(--fill5)"/>
<path class="fc-o" d="M176,184 L204,184 L206,218 L174,218 Z" fill="var(--fill3)"/>
<path class="fc-o" d="M96,170 Q110,206 150,196 L166,200 L174,218 L206,218 L214,200 L230,196 Q270,206 284,170 L280,214 Q190,234 100,214 Z" fill="var(--fill4)"/>
<path class="fc-o" d="M100,214 Q190,234 280,214 Q270,300 190,306 Q110,300 100,214 Z" fill="var(--fill1)"/>
<ellipse cx="140" cy="96" rx="22" ry="10" fill="var(--paper)" stroke="var(--ink)"/>
<ellipse cx="240" cy="96" rx="22" ry="10" fill="var(--paper)" stroke="var(--ink)"/>
<path d="M150,222 Q190,212 230,222" fill="none" stroke="var(--ink)" stroke-width="1.5"/>
<line x1="276" y1="70" x2="350" y2="58" stroke="var(--line)"/>
<line x1="190" y1="150" x2="350" y2="112" stroke="var(--line)"/>
<line x1="218" y1="190" x2="350" y2="160" stroke="var(--line)"/>
<line x1="198" y1="210" x2="350" y2="206" stroke="var(--line)"/>
<line x1="262" y1="160" x2="350" y2="248" stroke="var(--line)"/>
<line x1="250" y1="270" x2="350" y2="292" stroke="var(--line)"/>
<rect x="352" y="40" width="14" height="14" fill="var(--fill2)" stroke="var(--ink)"/>
<text class="fc-b" x="372" y="52">Frontonasal: forehead, bridge (dorsum) of nose</text>
<rect x="352" y="96" width="14" height="14" fill="var(--fill2)" stroke="var(--ink)"/>
<text class="fc-b" x="372" y="108">Medial nasal (from frontonasal): nose crest, tip,</text>
<text class="fc-s" x="372" y="124">nasal septum (+ intermaxillary segment below)</text>
<rect x="352" y="150" width="14" height="14" fill="var(--fill5)" stroke="var(--ink)"/>
<text class="fc-b" x="372" y="162">Lateral nasal: alae (sides) of the nose</text>
<rect x="352" y="194" width="14" height="14" fill="var(--fill3)" stroke="var(--ink)"/>
<text class="fc-b" x="372" y="206">Intermaxillary segment: philtrum, 4 incisors,</text>
<text class="fc-s" x="372" y="222">premaxilla, primary palate</text>
<rect x="352" y="240" width="14" height="14" fill="var(--fill4)" stroke="var(--ink)"/>
<text class="fc-b" x="372" y="252">Maxillary: cheeks, lateral upper lip, maxilla,</text>
<text class="fc-s" x="372" y="268">secondary palate</text>
<rect x="352" y="284" width="14" height="14" fill="var(--fill1)" stroke="var(--ink)"/>
<text class="fc-b" x="372" y="296">Mandibular: lower lip, chin, lower cheek, mandible</text>
</svg>`

const palateSvg = `
<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Palate seen from below: primary palate in front of the incisive foramen, secondary palate behind it, and the three cleft types">
<style>
.pl-t{fill:var(--ink);font-size:13px;font-weight:700}
.pl-s{fill:var(--muted);font-size:11px}
.pl-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<text class="pl-t" x="340" y="18" text-anchor="middle">Palate from below: the incisive foramen is the dividing line</text>
<path d="M60,270 L60,110 Q60,40 150,36 Q240,40 240,110 L240,270 Z" fill="var(--fill4)" stroke="var(--ink)" stroke-width="2"/>
<path d="M100,92 Q150,44 200,92 Q150,108 100,92 Z" fill="var(--fill3)" stroke="var(--c4)" stroke-width="2"/>
<circle cx="150" cy="104" r="6" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/>
<line x1="150" y1="110" x2="150" y2="268" stroke="var(--c6)" stroke-width="2" stroke-dasharray="6 4"/>
<path d="M60,200 L240,200" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="3 3"/>
<text class="pl-s" x="150" y="80" text-anchor="middle">primary</text>
<text class="pl-s" x="98" y="160" text-anchor="middle">hard</text>
<text class="pl-s" x="98" y="234" text-anchor="middle">soft</text>
<path d="M140,268 Q150,290 160,268" fill="var(--fill4)" stroke="var(--ink)" stroke-width="1.5"/>
<text class="pl-s" x="174" y="286">uvula</text>
<line x1="156" y1="104" x2="276" y2="62" stroke="var(--line)"/>
<line x1="156" y1="170" x2="276" y2="118" stroke="var(--line)"/>
<text class="pl-b" x="280" y="56">Incisive foramen (fossa)</text>
<text class="pl-s" x="280" y="72">landmark dividing anterior from posterior clefts</text>
<text class="pl-b" x="280" y="114" fill="var(--c6)">Palatine raphe</text>
<text class="pl-s" x="280" y="130">fusion line of the two lateral palatine processes</text>
<rect x="276" y="148" width="390" height="40" rx="8" fill="var(--fill3)" stroke="var(--c4)"/>
<text class="pl-b" x="288" y="166">ANTERIOR cleft (in front of incisive foramen)</text>
<text class="pl-s" x="288" y="181">maxillary prominence fails to fuse with medial nasal / primary palate</text>
<rect x="276" y="196" width="390" height="40" rx="8" fill="var(--fill4)" stroke="var(--c6)"/>
<text class="pl-b" x="288" y="214">POSTERIOR cleft (behind incisive foramen)</text>
<text class="pl-s" x="288" y="229">palatine shelves fail to fuse with each other and the septum</text>
<rect x="276" y="244" width="390" height="40" rx="8" fill="var(--fill2)" stroke="var(--c1)"/>
<text class="pl-b" x="288" y="262">COMPLETE cleft = both</text>
<text class="pl-s" x="288" y="277">mildest posterior form: bifid uvula</text>
</svg>`

export default {
  summary: [
    'Five prominences surround the **stomodeum** in **week 4**: one **frontonasal** (mesenchyme in front of the forebrain) + paired **maxillary** and **mandibular** prominences (**first arch**, mostly **neural crest**). **Nasal placodes** sink into **nasal pits** ringed by **medial and lateral nasal prominences**.',
    'The two **medial nasal prominences merge** into the **intermaxillary segment**: **philtrum**, **premaxilla with the 4 incisors**, and the **primary palate**. The **lateral nasal prominence** forms the **alae**; the **nasolacrimal groove** between it and the maxillary prominence becomes the **nasolacrimal duct**.',
    'The **secondary palate** comes from the **lateral palatine processes (shelves)** of the maxillary prominences: they rise above the tongue in **weeks 7–8** and fuse with each other, the primary palate and the **nasal septum** (fusion weeks 9–12). The **incisive foramen** separates primary (front) from secondary (back).',
    '**Cleft lip** = maxillary prominence fails to fuse with the merged medial nasal prominences (anterior cleft). **Cleft palate** = palatine shelves fail to fuse (posterior cleft; mildest = **bifid uvula**). **Median cleft lip** = medial nasal prominences fail to merge. **Oblique facial cleft** = maxillary + lateral nasal; **transverse cleft (macrostomia)** = maxillary + mandibular.',
    'Nasal cavities: nasal pits deepen into **nasal sacs**; the **oronasal membrane** ruptures at the **end of week 6** to form the **primordial choanae**. **Maxillary sinuses** (and ethmoid cells) start in late fetal life; the rest develop mostly after birth.',
  ],
  sections: [
    {
      id: 'prominences',
      title: 'Facial prominences (week 4)',
      nodes: [
        {
          type: 'p',
          text: 'The face is built around the **stomodeum**, the primitive mouth: an ectodermal pit separated from the foregut (pharynx) by the **oropharyngeal membrane**. Five swellings surround it. They are mainly **neural crest mesenchyme**, which supplies the cartilage, bone and ligaments of the face. The face forms as these prominences **grow, move toward the midline and merge**, which is why most facial defects are failures of a specific pair to meet.',
        },
        {
          type: 'table',
          title: 'The five prominences around the stomodeum',
          head: ['Prominence', 'Number', 'Origin', 'Boundary of stomodeum'],
          rows: [
            ['**Frontonasal**', '1', 'Mesenchyme ventral to the **forebrain**', '**Rostral** (its nasal part); its frontal part forms the forehead'],
            ['**Maxillary**', '2', '**First pharyngeal arch**', '**Lateral**'],
            ['**Mandibular**', '2', '**First pharyngeal arch**', '**Caudal**'],
          ],
        },
        {
          type: 'list',
          title: 'Nasal placodes → nasal pits (end of week 4)',
          items: [
            '**Nasal placodes** (ectodermal thickenings on the inferolateral frontonasal prominence) start convex, then flatten and sink.',
            'Mesenchyme around each placode rises into horseshoe-shaped **medial and lateral nasal prominences**, leaving the placode at the bottom of a **nasal pit**: the primordium of the **nostrils and nasal cavity**.',
          ],
        },
        { type: 'svg', title: 'Facial prominence map', svg: faceSvg },
        { type: 'slide', n: 5, caption: 'Medial movement of the prominences and formation of the intermaxillary segment.', identify: ['Nasal pit', 'Medial and lateral nasal prominences', 'Nasolacrimal groove', 'Maxillary prominence', 'Intermaxillary segment (philtrum, 4 incisors, primary palate)'] },
        {
          type: 'list',
          title: 'Weeks 5–7: merging',
          items: [
            'The **maxillary prominences** enlarge and grow **medially**, pushing the **medial nasal prominences** toward each other.',
            'The two medial nasal prominences merge into the **intermaxillary segment**: **philtrum** of the upper lip, **premaxillary part of the maxilla** with its gingiva and **4 incisor teeth**, and the **primary palate**.',
            'The medial nasal prominences then merge with the maxillary prominences, making the upper jaw and lip continuous and **separating the nasal pits from the stomodeum**.',
            'Each maxillary prominence merges with the lateral nasal prominence along the **nasolacrimal groove**, joining the side of the nose to the cheek.',
            'A thickening called the **labiogingival lamina** grows into the jaws, then mostly degenerates to leave the **labiogingival groove** (vestibule). Its midline remnant becomes the **frenulum** of the lip.',
            'Six **auricular hillocks** (3 on each side) around the **first pharyngeal groove** form the **auricle**; the groove becomes the **external acoustic meatus**. The ears start in the **neck** and rise to eye level as the mandible grows.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Low-set, malformed ears** are a marker of first and second arch defects and many chromosomal syndromes (trisomy 18, 21, Potter sequence): they show that the ears never rose from the neck.',
          ],
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Summary: adult derivatives',
          head: ['Prominence', 'Forms'],
          rows: [
            ['**Frontonasal (frontal part)**', '**Forehead**, **dorsum (bridge) of the nose**'],
            ['**Lateral nasal**', '**Alae** of the nose'],
            ['**Medial nasal (merged)**', '**Philtrum**, **nasal septum**, crest and tip of the nose (lecture also lists the ethmoid and cribriform plate; see note)'],
            ['**Maxillary**', '**Most of the upper lip (lateral parts)**, **maxilla**, **secondary palate**, cheeks; merges laterally with the mandibular prominence'],
            ['**Mandibular**', '**Chin, lower lip, lower cheek, mandible**'],
          ],
          caption: 'Arch 1 mesenchyme → muscles of mastication (CN V3). Arch 2 mesenchyme invades the face → muscles of facial expression (CN VII).',
        },
        {
          type: 'callout',
          variant: 'warn',
          items: [
            'The summary slide credits the medial nasal prominences with the **ethmoid bone and cribriform plate**. The bone itself comes from the **chondrocranium** (trabeculae cranii and the nasal capsule; see Development of the Cranium). The medial nasal prominences give the soft-tissue midline: **philtrum, nasal septum, crest and tip of the nose**.',
          ],
        },
      ],
    },
    {
      id: 'nasolacrimal',
      title: 'Nasolacrimal duct',
      nodes: [
        {
          type: 'list',
          title: 'Development',
          items: [
            'A rod-like **ectodermal thickening** in the floor of the **nasolacrimal groove** forms a **solid epithelial cord** that sinks into the mesenchyme.',
            'The cord **canalizes by apoptosis** to form the duct; its upper end expands into the **lacrimal sac**.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            '**Congenital nasolacrimal duct obstruction** (part of the cord fails to canalize, usually at the lower end, the valve of Hasner) affects **~5% of neonates**: **epiphora** (overflow tearing) and **crusting/discharge** from infection, with a white, quiet eye.',
            'Most resolve by 12 months with **lacrimal sac massage (Crigler)**; persistent cases need **probing**. A tense, bluish swelling at the medial canthus at birth is a **dacryocystocele**.',
          ],
        },
      ],
    },
    {
      id: 'palate',
      title: 'Development of the palate',
      nodes: [
        {
          type: 'p',
          text: 'The palate begins in **week 6** from two primordia. Why two? The front piece comes with the **intermaxillary segment** (medial nasal prominences), and the much larger back piece grows from the two **maxillary** prominences. They meet at the **incisive foramen**, the landmark that sorts all clefts into **anterior** and **posterior**.',
        },
        {
          type: 'table',
          title: 'Primary vs secondary palate',
          head: ['', 'Primary palate', 'Secondary palate'],
          rows: [
            ['**Source**', '**Merged medial nasal prominences** (median palatine process)', '**Lateral palatine processes (shelves)** from the inner maxillary prominences'],
            ['**Becomes**', '**Premaxillary part of the maxilla** (4 incisors); a small part of the hard palate **in front of the incisive foramen**', '**Hard and soft palate** behind the incisive foramen'],
            ['**Key timing**', 'Week 6', 'Shelves hang beside the tongue, then **rise horizontally above it in weeks 7–8** and fuse'],
          ],
        },
        { type: 'slide', n: 13, caption: 'Lateral palatine processes rising above the tongue.', identify: ['Lateral palatine processes (shelves)', 'Tongue', 'Nasal septum', 'Primary palate'] },
        {
          type: 'list',
          title: 'Completing the palate',
          items: [
            '**Bone** extends from the maxillae into the anterior shelves → **hard palate**; bone in the primary palate → **premaxilla**.',
            'The **posterior shelves do not ossify**: they extend past the nasal septum and fuse → **soft palate and uvula**. The **palatine raphe** marks the fusion line.',
            'A small **nasopalatine canal** persists in the midline as the **incisive fossa**. An irregular suture runs from it to the alveolar ridge **between the lateral incisor and canine** on each side (the primary/secondary boundary, where cleft lip and alveolus run).',
            '**Nasal septum**: grows down from the merged medial nasal prominences and fuses with the palatine processes **from front to back, weeks 9–12**.',
          ],
        },
        { type: 'slide', n: 14, caption: 'Primary and secondary palate after fusion.', identify: ['Incisive fossa', 'Premaxilla (4 incisors)', 'Hard palate', 'Soft palate and uvula', 'Palatine raphe'] },
        {
          type: 'callout',
          variant: 'mechanism',
          items: [
            'Why the shelves can fail: they must **rise above the tongue** at the right moment. Anything that keeps the tongue high (a **small mandible** in Pierre Robin) or slows shelf growth (teratogens such as **phenytoin, valproate, smoking**, and genetics) leaves a gap that never closes.',
            'Lip fusion happens earlier (~week 6–7) than palate fusion (weeks 7–12), and they have **different mechanisms**. Cleft lip ± palate and isolated cleft palate are **genetically distinct** conditions.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'clefts',
      title: 'Cleft lip, cleft palate and other facial clefts',
      nodes: [
        { type: 'svg', title: 'Cleft classification', svg: palateSvg },
        {
          type: 'table',
          title: 'Cleft types and their failed fusions',
          head: ['Defect', 'Failed fusion', 'Notes'],
          rows: [
            ['**Unilateral cleft lip**', '**Maxillary prominence** on one side fails to fuse with the **merged medial nasal prominences**', 'Off-midline (under one nostril)'],
            ['**Bilateral cleft lip**', 'Both maxillary prominences fail to meet the merged medial nasal prominences', 'Complete form: the **median palatal process hangs free and projects forward**'],
            ['**Median cleft lip** (rare)', '**Medial nasal prominences** fail to merge', 'True midline cleft'],
            ['**Anterior cleft (lip ± alveolus ± primary palate)**', 'Maxillary prominences and medial nasal prominence (median palatine process)', 'Complete form runs through lip and alveolus **to the incisive fossa**'],
            ['**Cleft of the anterior palate**', '**Lateral palatine processes** fail to meet the **primary palate**', 'In front of the incisive foramen'],
            ['**Cleft of the posterior palate**', 'Lateral palatine processes fail to fuse **with each other and the nasal septum**', 'Behind the incisive foramen; mildest = **bifid uvula**'],
            ['**Complete cleft palate**', 'Shelves fail to fuse with the primary palate, each other and the septum', 'Both regions'],
          ],
        },
        {
          type: 'table',
          title: 'Other facial defects',
          head: ['Defect', 'Failed fusion', 'Appearance'],
          rows: [
            ['**Oblique facial cleft**', '**Maxillary + lateral nasal** prominences', 'Often bilateral; from upper lip to the **medial orbit**; nasolacrimal duct is an **open groove**'],
            ['**Transverse (lateral) facial cleft**', '**Maxillary + mandibular** prominences', 'From the mouth toward the ear; bilateral → **macrostomia**'],
            ['**Microstomia**', '**Excessive** merging of maxillary and mandibular prominences', 'Small mouth'],
            ['**Bifid nose**', 'Medial nasal prominences merge **incompletely**', 'Mild: groove at the nasal tip'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Cleft lip ± palate is **multifactorial** and more common in **males**; isolated cleft palate is more common in **females** (the female palate fuses about a week later).',
            'Feeding is the first problem (poor suction; special bottles). Clefts also cause **middle-ear effusion**: the tensor veli palatini cannot open the auditory tube.',
            'Associations: maternal **smoking**, **phenytoin**, **valproate**, isotretinoin, folate deficiency; trisomy 13 (midline clefts with holoprosencephaly); Pierre Robin; 22q11.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'nasal',
      title: 'Nasal cavities and paranasal sinuses',
      nodes: [
        {
          type: 'list',
          title: 'Nasal cavities',
          items: [
            'Nasal pits deepen into **primordial nasal sacs** that grow **dorsally**, separated from the mouth by the **oronasal membrane**.',
            'The membrane **ruptures at the end of week 6**, joining nasal and oral cavities at the **primordial choanae**.',
            'Once the **secondary palate** forms, the choanae sit at the junction of the **nasal cavity and pharynx**.',
            'The **superior, middle and inferior conchae** rise from the lateral walls. Ectoderm in the **roof** becomes **olfactory epithelium**.',
          ],
        },
        { type: 'slide', n: 25, caption: 'Formation of the nasal sacs and primordial choanae.', identify: ['Nasal sac', 'Oronasal membrane', 'Primordial choana', 'Primary palate'] },
        {
          type: 'callout',
          variant: 'boards',
          items: [
            'Persistence of the oronasal (bucconasal) membrane, or bone at the posterior nasal aperture, → **choanal atresia**: bilateral cases cause **cyanosis that improves with crying** (neonates are obligate nose breathers) and the nasogastric tube cannot pass.',
            'Choanal atresia is part of **CHARGE** (Coloboma, Heart defects, Atresia choanae, Retarded growth, Genital and Ear anomalies; CHD7).',
          ],
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'Paranasal sinuses',
          items: [
            'Form as **diverticula** of the lateral nasal wall that invade the neighboring bones and become **air-filled extensions** of the nasal cavity. The original openings persist as the **adult ostia**.',
            '**Maxillary sinuses** and **anterior and posterior ethmoidal cells** begin in **late fetal life**. The others are rudimentary at birth or develop afterward.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          items: [
            'Because only the **maxillary and ethmoid** sinuses exist at birth, young children get **ethmoid sinusitis** (with periorbital/orbital cellulitis risk). **Frontal** sinuses do not show on x-ray until ~age 6–7 and reach full size after puberty (see the Skull overview block).',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which prominence is NOT a first-pharyngeal-arch derivative among those surrounding the stomodeum in week 4?',
      choices: [
        { text: 'Right maxillary', why: 'Arch 1.' },
        { text: 'Left maxillary', why: 'Arch 1.' },
        { text: 'Right mandibular', why: 'Arch 1.' },
        { text: 'Frontonasal', why: 'Correct: mesenchyme ventral to the forebrain.' },
        { text: 'Left mandibular', why: 'Arch 1.' },
      ],
      answer: 3,
      explanation: 'The **frontonasal** prominence is not an arch derivative; the paired maxillary and mandibular prominences are arch 1.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The intermaxillary segment, formed by merging of the two medial nasal prominences, gives rise to:',
      choices: [
        { text: 'Alae of the nose', why: 'Lateral nasal.' },
        { text: 'Philtrum, premaxilla with 4 incisors, and primary palate', why: 'Correct.' },
        { text: 'Secondary palate', why: 'Maxillary shelves.' },
        { text: 'Lower lip', why: 'Mandibular.' },
        { text: 'Forehead', why: 'Frontonasal.' },
      ],
      answer: 1,
      explanation: 'Intermaxillary segment: **philtrum, premaxilla (4 incisors), primary palate**.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The alae of the nose develop from the:',
      choices: [
        { text: 'Medial nasal prominences', why: 'Crest/tip, philtrum.' },
        { text: 'Lateral nasal prominences', why: 'Correct.' },
        { text: 'Maxillary prominences', why: 'Cheek, lateral lip.' },
        { text: 'Frontonasal (frontal part)', why: 'Forehead, bridge.' },
        { text: 'Mandibular prominences', why: 'Lower face.' },
      ],
      answer: 1,
      explanation: '**Lateral nasal** prominences → alae.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The nasolacrimal duct develops from ectoderm in the groove between which two prominences?',
      choices: [
        { text: 'Medial and lateral nasal', why: 'That is the nasal pit.' },
        { text: 'Lateral nasal and maxillary', why: 'Correct: nasolacrimal groove.' },
        { text: 'Maxillary and mandibular', why: 'Corner of the mouth.' },
        { text: 'Frontonasal and maxillary', why: 'No.' },
        { text: 'Medial nasal and maxillary', why: 'Upper lip fusion.' },
      ],
      answer: 1,
      explanation: '**Nasolacrimal groove** between the lateral nasal and maxillary prominences; the cord canalizes by apoptosis.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The secondary palate develops from:',
      choices: [
        { text: 'Merged medial nasal prominences', why: 'Primary palate.' },
        { text: 'Lateral palatine processes of the maxillary prominences', why: 'Correct.' },
        { text: 'Mandibular prominences', why: 'No.' },
        { text: 'Nasal septum', why: 'Fuses with the palate; does not form it.' },
        { text: 'Frontonasal prominence', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Palatal **shelves** from the inner maxillary prominences, horizontal by weeks 7–8.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which landmark separates the primary palate from the secondary palate?',
      choices: [
        { text: 'Palatine raphe', why: 'Midline fusion of the shelves.' },
        { text: 'Incisive foramen (fossa)', why: 'Correct.' },
        { text: 'Uvula', why: 'Posterior end.' },
        { text: 'Greater palatine foramen', why: 'Posterolateral.' },
        { text: 'Choanae', why: 'Nasal.' },
      ],
      answer: 1,
      explanation: 'The **incisive foramen** divides anterior (primary) and posterior (secondary) palate and clefts.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'A unilateral cleft lip results from failure of fusion between:',
      choices: [
        { text: 'The two medial nasal prominences', why: 'Median cleft lip.' },
        { text: 'The maxillary prominence and the merged medial nasal prominences', why: 'Correct.' },
        { text: 'The two lateral palatine processes', why: 'Cleft palate.' },
        { text: 'Maxillary and mandibular prominences', why: 'Transverse cleft.' },
        { text: 'Maxillary and lateral nasal prominences', why: 'Oblique facial cleft.' },
      ],
      answer: 1,
      explanation: 'Cleft lip = **maxillary** prominence fails to meet the **merged medial nasal** prominences.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'A bifid uvula is the mildest form of:',
      choices: [
        { text: 'Anterior cleft', why: 'In front of the incisive foramen.' },
        { text: 'Posterior cleft palate', why: 'Correct.' },
        { text: 'Median cleft lip', why: 'Lip.' },
        { text: 'Oblique facial cleft', why: 'Orbit.' },
        { text: 'Microstomia', why: 'Mouth size.' },
      ],
      answer: 1,
      explanation: 'Incomplete fusion of the posterior shelves → **bifid uvula**.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Failure of the maxillary and mandibular prominences to merge produces:',
      choices: [
        { text: 'Microstomia', why: 'Excessive merging.' },
        { text: 'Macrostomia (transverse facial cleft)', why: 'Correct.' },
        { text: 'Oblique facial cleft', why: 'Maxillary + lateral nasal.' },
        { text: 'Bifid nose', why: 'Medial nasal.' },
        { text: 'Cleft palate', why: 'Shelves.' },
      ],
      answer: 1,
      explanation: 'Too little merging → **macrostomia**; too much → **microstomia**.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The nasal septum develops from:',
      choices: [
        { text: 'Lateral nasal prominences', why: 'Alae.' },
        { text: 'A downgrowth from the merged medial nasal prominences', why: 'Correct (per lecture).' },
        { text: 'Lateral palatine processes', why: 'Palate.' },
        { text: 'Mandibular prominence', why: 'No.' },
        { text: 'Oronasal membrane', why: 'Ruptures.' },
      ],
      answer: 1,
      explanation: 'Septum grows down from the merged medial nasal prominences and fuses with the palate (weeks 9–12).',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'The primordial choanae form when which membrane ruptures at the end of week 6?',
      choices: [
        { text: 'Oropharyngeal membrane', why: 'Week 4; mouth to pharynx.' },
        { text: 'Oronasal membrane', why: 'Correct.' },
        { text: 'Cloacal membrane', why: 'Anus.' },
        { text: 'First pharyngeal membrane', why: 'Tympanic membrane.' },
        { text: 'Bucco-pharyngeal fascia', why: 'Adult fascia.' },
      ],
      answer: 1,
      explanation: '**Oronasal membrane** rupture → primordial choanae.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which paranasal sinuses begin developing before birth?',
      choices: [
        { text: 'Frontal and sphenoid', why: 'Mostly postnatal.' },
        { text: 'Maxillary and ethmoidal cells', why: 'Correct.' },
        { text: 'Sphenoid only', why: 'No.' },
        { text: 'Frontal only', why: 'No.' },
        { text: 'None; all are postnatal', why: 'Maxillary and ethmoid start late fetal.' },
      ],
      answer: 1,
      explanation: '**Maxillary + ethmoid** begin in late fetal life.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A newborn has a gap in the upper lip below the left nostril that extends into the alveolar ridge between the left lateral incisor and canine. The palate behind the incisive foramen is intact. Which structures failed to fuse?',
      choices: [
        { text: 'The two lateral palatine processes', why: 'Posterior palate is intact.' },
        { text: 'Left maxillary prominence and the merged medial nasal prominences (primary palate)', why: 'Correct: anterior cleft.' },
        { text: 'The two medial nasal prominences', why: 'Would be midline.' },
        { text: 'Left maxillary and lateral nasal prominences', why: 'Oblique facial cleft toward the orbit.' },
        { text: 'Palatine shelves and nasal septum', why: 'Posterior.' },
      ],
      answer: 1,
      explanation: 'Unilateral **anterior cleft** (lip + alveolus): the cleft runs between lateral incisor and canine along the primary/secondary boundary.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 3-week-old has constant tearing from the right eye with mucoid crusting on the lashes each morning. The conjunctiva is white and the cornea clear. Pressing over the medial canthus expresses mucopus. What is the cause and first-line management?',
      choices: [
        { text: 'Congenital glaucoma; urgent surgery', why: 'Would show photophobia, corneal clouding.' },
        { text: 'Incomplete canalization of the nasolacrimal duct; lacrimal sac massage and observation', why: 'Correct.' },
        { text: 'Chlamydial conjunctivitis; oral erythromycin', why: 'Red conjunctiva.' },
        { text: 'Oblique facial cleft; reconstruction', why: 'Visible cleft.' },
        { text: 'Choanal atresia; stenting', why: 'Breathing problem.' },
      ],
      answer: 1,
      explanation: '**Nasolacrimal duct obstruction** (~5% of neonates): the epithelial cord did not fully canalize. Most resolve; Crigler massage, probing if persistent.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A newborn has a small, receding mandible, a tongue that falls back and obstructs the airway when supine, and a U-shaped cleft of the soft and hard palate behind the incisive foramen. Why did the palate fail to close?',
      choices: [
        { text: 'The medial nasal prominences failed to merge', why: 'Median cleft lip.' },
        { text: 'The tongue stayed high and blocked the palatal shelves from rising and fusing', why: 'Correct: Pierre Robin sequence.' },
        { text: 'The oronasal membrane persisted', why: 'Choanal atresia.' },
        { text: 'Maxillary and lateral nasal prominences failed to fuse', why: 'Oblique cleft.' },
        { text: 'Excessive apoptosis of the palate', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Micrognathia → glossoptosis** keeps the tongue between the shelves → **posterior cleft palate**. One primary defect cascading = a **sequence**.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A cyanotic newborn turns pink whenever he cries and becomes cyanotic again when calm and feeding. A catheter cannot be passed through either nostril into the pharynx. Which structure most likely persisted?',
      choices: [
        { text: 'Oropharyngeal membrane', why: 'Would block the mouth.' },
        { text: 'Oronasal membrane (bucconasal) / bony posterior choanae', why: 'Correct: choanal atresia.' },
        { text: 'Thyroglossal duct', why: 'Neck cyst.' },
        { text: 'Nasolacrimal cord', why: 'Tearing.' },
        { text: 'Cloacal membrane', why: 'Anus.' },
      ],
      answer: 1,
      explanation: 'Neonates are **obligate nose breathers**; crying opens the mouth. **Bilateral choanal atresia** (associated with CHARGE) needs an oral airway.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem:
        'A child has a cleft running from the upper lip up the side of the nose to the medial corner of the eye, with the nasolacrimal duct exposed as an open groove. Which embryologic failure explains this?',
      choices: [
        { text: 'Maxillary and mandibular prominences', why: 'Transverse cleft to the ear.' },
        { text: 'Maxillary and lateral nasal prominences', why: 'Correct: oblique facial cleft.' },
        { text: 'The two medial nasal prominences', why: 'Median cleft.' },
        { text: 'Palatal shelves', why: 'Intraoral.' },
        { text: 'Frontonasal and mandibular', why: 'Not adjacent.' },
      ],
      answer: 1,
      explanation: 'The **nasolacrimal groove** lies between the maxillary and lateral nasal prominences; failure to merge = **oblique facial cleft**.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 2-month-old with a repaired cleft palate has recurrent middle-ear effusions. Which muscle\'s poor function best explains this?',
      choices: [
        { text: 'Levator veli palatini (CN X)', why: 'Elevates the palate; the main tube opener is the tensor.' },
        { text: 'Tensor veli palatini (CN V3), which opens the auditory tube', why: 'Correct.' },
        { text: 'Stapedius (CN VII)', why: 'Dampens the stapes.' },
        { text: 'Stylopharyngeus (CN IX)', why: 'Elevates the pharynx.' },
        { text: 'Buccinator (CN VII)', why: 'Cheek.' },
      ],
      answer: 1,
      explanation: 'In a cleft palate the **tensor veli palatini** (arch 1, V3) lacks a stable midline insertion, so it cannot open the **pharyngotympanic tube** → effusions.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A newborn has an extremely wide mouth extending toward both ears. Which statement about the mechanism is correct?',
      choices: [
        { text: 'Excessive merging of maxillary and mandibular prominences', why: 'That gives microstomia.' },
        { text: 'Failure of the maxillary and mandibular prominences to merge (bilateral transverse cleft)', why: 'Correct.' },
        { text: 'Failure of the lateral palatine processes', why: 'Palate.' },
        { text: 'Failure of the medial nasal prominences', why: 'Median cleft.' },
        { text: 'Persistence of the labiogingival lamina', why: 'No.' },
      ],
      answer: 1,
      explanation: '**Macrostomia**: maxillary + mandibular fail to merge laterally. Look for first-arch syndromes (Goldenhar).',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 7-year-old has fever and a swollen, red upper eyelid with pain on eye movement after a week of rhinorrhea. CT shows opacified ethmoid air cells and a subperiosteal collection along the medial orbit. Why is the ethmoid sinus the culprit at this age?',
      choices: [
        { text: 'The ethmoid cells develop prenatally and are separated from the orbit only by the thin lamina papyracea', why: 'Correct.' },
        { text: 'The frontal sinus is the largest sinus in children', why: 'Rudimentary until later childhood.' },
        { text: 'The sphenoid sinus drains into the orbit', why: 'No.' },
        { text: 'The maxillary sinus does not exist until puberty', why: 'Present from late fetal life.' },
        { text: 'The nasolacrimal duct carries infection from the orbit', why: 'Drains tears to the nose.' },
      ],
      answer: 0,
      explanation: '**Ethmoid** (and maxillary) sinuses exist from late fetal life; the thin **lamina papyracea** lets ethmoiditis spread → **orbital cellulitis**.',
      omm: false,
      beyondLecture: true,
    },
  ],
}
