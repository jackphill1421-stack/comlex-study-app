// Source: FMM1/Genetics.zip › Pedigree Practice Problems.pptx — Everett Roark, PhD (31 slides: 11 pedigrees + 4 sample questions, with answers)
// Content marked beyondLecture is board-standard material not on the slides.

const flowSvg = `
<svg viewBox="0 0 680 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Decision path for pedigree mode of inheritance. First: are only males affected with every son of an affected father affected? Then Y-linked. Is the trait passed only by affected mothers to all their children? Mitochondrial. Next: does an affected child have two unaffected parents (skipping)? If yes, recessive: if affected mostly males linked through unaffected females and never father to son, X-linked recessive; otherwise autosomal recessive, especially with consanguinity. If no, the trait appears every generation, dominant: if an affected father passes it to all daughters and no sons, X-linked dominant; if father-to-son transmission or an affected father with an unaffected daughter, autosomal dominant">
<style>
.fl-t{fill:var(--ink);font-size:13px;font-weight:700}
.fl-s{fill:var(--muted);font-size:11px}
.fl-b{fill:var(--ink);font-size:11.5px;font-weight:700}
</style>
<defs><marker id="fl-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="fl-t" x="340" y="18" text-anchor="middle">Reading a pedigree in four questions</text>
<rect x="20" y="34" width="300" height="56" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="fl-b" x="34" y="54">1. Only males, every son of an affected</text>
<text class="fl-b" x="34" y="70">father affected, never females?</text>
<rect x="360" y="34" width="300" height="56" rx="8" fill="var(--fill4)" stroke="var(--line)"/>
<text class="fl-b" x="374" y="54">→ Y-linked</text>
<text class="fl-s" x="374" y="72">(rare; e.g., some male infertility)</text>
<line x1="320" y1="62" x2="358" y2="62" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#fl-ar)"/>
<rect x="20" y="104" width="300" height="56" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="fl-b" x="34" y="124">2. Only affected MOTHERS transmit,</text>
<text class="fl-b" x="34" y="140">to ALL (or nearly all) children?</text>
<rect x="360" y="104" width="300" height="56" rx="8" fill="var(--fill4)" stroke="var(--line)"/>
<text class="fl-b" x="374" y="124">→ Mitochondrial</text>
<text class="fl-s" x="374" y="142">affected fathers never pass it; variable severity</text>
<line x1="320" y1="132" x2="358" y2="132" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#fl-ar)"/>
<rect x="20" y="174" width="300" height="56" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="fl-b" x="34" y="194">3. Does any affected child have TWO</text>
<text class="fl-b" x="34" y="210">unaffected parents (trait skips)?</text>
<line x1="90" y1="230" x2="90" y2="262" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#fl-ar)"/>
<text class="fl-s" x="96" y="250">YES → recessive</text>
<line x1="250" y1="230" x2="420" y2="262" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#fl-ar)"/>
<text class="fl-s" x="340" y="240">NO (every generation) → dominant</text>
<rect x="20" y="264" width="300" height="122" rx="8" fill="var(--fill2)" stroke="var(--line)"/>
<text class="fl-b" x="34" y="284">4a. Mostly males, linked through</text>
<text class="fl-b" x="34" y="300">unaffected females, never father→son?</text>
<text class="fl-s" x="34" y="320">YES → X-linked recessive</text>
<text class="fl-s" x="34" y="336">(look for affected maternal uncles)</text>
<text class="fl-s" x="34" y="356">NO (females ≈ males, affected daughter of</text>
<text class="fl-s" x="34" y="372">an unaffected father) → autosomal recessive</text>
<rect x="360" y="264" width="300" height="122" rx="8" fill="var(--fill1)" stroke="var(--line)"/>
<text class="fl-b" x="374" y="284">4b. Affected father → ALL daughters</text>
<text class="fl-b" x="374" y="300">and NO sons?</text>
<text class="fl-s" x="374" y="320">YES → X-linked dominant</text>
<text class="fl-s" x="374" y="336">(affected mothers → 50% of each sex)</text>
<text class="fl-s" x="374" y="356">NO (father → son, or affected father with</text>
<text class="fl-s" x="374" y="372">an unaffected daughter) → autosomal dominant</text>
</svg>`

export default {
  summary: [
    'Work every pedigree with the same questions: **Y-linked?** (affected father → every son, no females) **Mitochondrial?** (only mothers transmit, to all children) **Skipping?** (affected child of two unaffected parents → **recessive**; otherwise **dominant**). Then decide **X-linked vs autosomal** using the father.',
    '**The father is the key witness.** **Father → son** transmission rules out X-linkage. An **affected father with ALL daughters and NO sons affected** = **X-linked dominant**; an affected father with an **unaffected daughter** rules out XLD. An **affected father whose daughters are all carriers** and whose grandsons through those daughters are affected = **X-linked recessive**.',
    'Recessive clues: **consanguinity** (double line), affected sibs of unaffected parents, equal sex ratio (AR) vs affected **maternal uncles** and male predominance (XLR).',
    '**Probability problems:** an unaffected sibling of an AR-affected person is a carrier with probability **2/3** (remove the aa box). For a couple\'s risk, multiply carrier probabilities × ¼.',
    '**Exceptions inside dominant pedigrees:** an **unaffected link** between affected relatives = **reduced penetrance**; an affected child of unaffected parents with no family history = **de novo mutation** (two such sibs → **germline mosaicism**).',
  ],
  sections: [
    {
      id: 'method',
      title: 'A method that works on every pedigree',
      nodes: [
        { type: 'svg', title: 'Decision path', svg: flowSvg },
        {
          type: 'table',
          title: 'Fingerprints of each mode',
          head: ['Mode', 'Generations', 'Sex ratio', 'Signature', 'Excluded by'],
          rows: [
            ['**Autosomal dominant**', 'Every generation (vertical)', 'Equal', '**Father → son**; ~50% of children of an affected parent', 'Affected child with two unaffected parents (unless de novo/penetrance)'],
            ['**Autosomal recessive**', 'Skips (horizontal: sibs)', 'Equal', 'Unaffected carrier parents; **consanguinity**', 'Affected parent with all children affected repeatedly'],
            ['**X-linked recessive**', 'Skips', '**Males ≫ females**', 'Affected males related through **carrier females**; affected maternal uncles; "knight\'s move"', '**Father → son**; affected daughter of an unaffected father'],
            ['**X-linked dominant**', 'Every generation', 'Females ≈ 2× males', '**Affected father → all daughters, no sons**', 'Father → son; affected father with unaffected daughter'],
            ['**Y-linked**', 'Every generation', '**Males only**', 'Affected father → **all sons**', 'Any affected female'],
            ['**Mitochondrial**', 'Every generation (variable)', 'Equal', 'Affected **mother → all children**; affected father → none', 'Transmission through a father'],
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Look at the affected fathers first',
          items: [
            'Affected father → **affected son**: autosomal (or Y if every son and no daughters).',
            'Affected father → **all daughters affected, no sons**: X-linked dominant.',
            'Affected father → **all daughters carriers**, grandsons affected: X-linked recessive.',
            'Affected father → **no children affected**, but an affected mother → **all**: mitochondrial.',
          ],
        },
      ],
    },
    {
      id: 'mode',
      title: 'Lecture pedigrees: what is the mode of inheritance?',
      nodes: [
        { type: 'slide', n: 3, caption: 'Pedigree 1 → autosomal dominant: every generation, affected father with affected sons and daughters, and an affected son passes it to his daughter.', identify: ['Affected in all three generations', 'Both sexes affected', 'About half of each affected person\'s children affected'] },
        { type: 'slide', n: 5, caption: 'Pedigree 2 → X-linked recessive: an affected grandfather\'s daughters are unaffected carriers whose sons are affected.', identify: ['Affected male I-2', 'Carrier daughter II-3', 'Affected grandsons', 'No father-to-son transmission'] },
        { type: 'slide', n: 7, caption: 'Pedigree 3 → autosomal recessive: affected children of unaffected parents, both sexes.', identify: ['Unaffected parents', 'Affected female and male offspring'] },
        { type: 'slide', n: 9, caption: 'Pedigree 4 → X-linked recessive: an affected boy (arrow) whose unaffected mother had an affected brother (deceased).', identify: ['Proband (arrow)', 'Affected maternal uncle (deceased)', 'Unaffected carrier mother'] },
        { type: 'slide', n: 11, caption: 'Pedigree 5 → X-linked dominant: the affected father has affected daughters and unaffected sons; affected mothers pass it to sons and daughters.', identify: ['Affected father → daughters only', 'Affected mother → sons and daughters', 'Affected son → his daughters'] },
        { type: 'slide', n: 13, caption: 'Pedigree 6 → autosomal dominant: affected II-5 has an unaffected daughter (III-5, excludes XLD) and an affected son (III-7, father → son).', identify: ['II-5 → III-7: male-to-male', 'II-5 → III-5 unaffected daughter', 'Every generation'] },
        { type: 'slide', n: 15, caption: 'Pedigree 7 → mitochondrial: an affected mother has all affected children; the affected son\'s children are unaffected, the affected daughter\'s are affected.', identify: ['Affected mother → all 5 children', 'Affected son → no affected children', 'Affected daughter → affected children'] },
        { type: 'slide', n: 17, caption: 'Pedigree 8 → autosomal recessive: affected people scattered across sibships of unaffected parents, both sexes.', identify: ['Affected children of unaffected parents', 'Both sexes'] },
        { type: 'slide', n: 19, caption: 'Pedigree 9 → Y-linked: an affected father passes it to every son, and through them to their sons; no females affected.', identify: ['I-1 → sons II-4, II-8', 'II-4 → sons 10, 11', 'II-8 → son 15; daughter 14 unaffected'] },
        { type: 'slide', n: 21, caption: 'Pedigree 10 → autosomal recessive: a consanguineous mating (double line) in generation III produces an affected boy.', identify: ['Consanguineous marriage (double line)', 'Affected proband IV'] },
        { type: 'slide', n: 23, caption: 'Pedigree 11 → autosomal dominant: an affected mother → affected sons and daughter; an affected son → affected son (male-to-male).', identify: ['Every generation', 'Father → son transmission', 'Both sexes'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Two of these could, strictly, fit another mode',
          items: [
            '**Pedigree 4** (one affected boy and an affected maternal uncle) is most likely XLR, but AR can\'t be fully excluded from so few people; "most likely" is the key phrase.',
            '**Pedigree 9** (male-only, father → all sons) is the textbook Y-linked picture. A sex-limited autosomal dominant trait could look similar, but with no female ever affected and every son of an affected man affected, Y-linked is the intended answer.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'samples',
      title: 'Sample board questions from the lecture',
      nodes: [
        { type: 'slide', n: 25, caption: 'USMLE sample: an unaffected woman whose brother has CF → carrier probability 2/3.', identify: ['III-5 (arrow)', 'Affected brother III-6', 'aa box removed → 2/3'] },
        { type: 'slide', n: 27, caption: 'AD family: the unaffected woman (arrow) between an affected mother and an affected son → reduced penetrance.', identify: ['Affected I-2', 'Unaffected obligate carrier II-2 (arrow)', 'Affected son III-3'] },
        { type: 'slide', n: 29, caption: 'AD proband with no family history → de novo mutation.', identify: ['Unaffected parents and relatives', 'Affected proband (arrow)'] },
        { type: 'slide', n: 31, caption: 'Which pedigree shows X-linked dominant transmission? Pedigree D: affected father → both daughters affected, both sons unaffected.', identify: ['Pedigree D (answer)', 'Pedigree E: father → sons (not XLD)'] },
        {
          type: 'table',
          title: 'How to tell the "explanation" choices apart',
          head: ['Choice', 'Pedigree clue'],
          rows: [
            ['**De novo mutation**', 'Single affected person, **no family history**, parents unaffected; sibs not at increased risk'],
            ['**Germline mosaicism**', '**Two or more** affected children of unaffected parents with a dominant or X-linked disorder'],
            ['**Reduced penetrance**', 'An **unaffected person connecting two affected relatives** (obligate carrier)'],
            ['**Variable expressivity**', 'Everyone with the allele is affected, but **severity differs**'],
            ['**Pleiotropy**', 'One mutation causing **several different organ findings** in the same person'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Why pedigree B in the last question isn\'t the best answer',
          text: 'In pedigree B both parents are affected; their daughters are affected and their sons are not. That is **consistent** with XLD (the sons got their mother\'s normal X), but it doesn\'t exclude other modes, since an affected mother could also explain affected children under autosomal inheritance. Pedigree **D** is the diagnostic one: an affected father with an unaffected mother, **all daughters affected, all sons unaffected**.',
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'In a three-generation pedigree, an affected man has an affected son. Which mode is excluded?',
      choices: [
        { text: 'Autosomal dominant', why: 'Father → son is typical of AD.' },
        { text: 'Autosomal recessive', why: 'Possible if the mother is a carrier.' },
        { text: 'X-linked (recessive or dominant)', why: 'Correct. A father gives his son a Y.' },
        { text: 'Y-linked', why: 'Father → son is the Y-linked pattern.' },
        { text: 'Multifactorial', why: 'Not excluded.' },
      ],
      answer: 2,
      explanation: 'Male-to-male transmission excludes X-linkage.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'An affected man and an unaffected woman have three daughters, all affected, and two sons, both unaffected. The pattern repeats in the next generation. The most likely mode is:',
      choices: [
        { text: 'Autosomal dominant', why: 'Would expect ~50% of each sex.' },
        { text: 'X-linked recessive', why: 'Daughters would be carriers, not affected.' },
        { text: 'X-linked dominant', why: 'Correct.' },
        { text: 'Mitochondrial', why: 'Fathers don\'t transmit.' },
        { text: 'Y-linked', why: 'Would affect sons.' },
      ],
      answer: 2,
      explanation: 'Affected father → all daughters, no sons.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'An affected woman has six children, all affected with variable severity. Her affected brother has four unaffected children. The most likely mode is:',
      choices: [
        { text: 'Autosomal dominant', why: 'Brother would transmit to ~50%.' },
        { text: 'X-linked dominant', why: 'Brother would transmit to all daughters.' },
        { text: 'Mitochondrial', why: 'Correct.' },
        { text: 'Autosomal recessive', why: 'All six children affected is unlikely.' },
        { text: 'Y-linked', why: 'Women affected.' },
      ],
      answer: 2,
      explanation: 'Only mothers transmit, to all children; heteroplasmy → variable severity.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Two unaffected first cousins have a child with a rare disorder; both sexes are affected elsewhere in the extended family, always with unaffected parents. Most likely mode?',
      choices: [
        { text: 'Autosomal dominant', why: 'Affected people have unaffected parents.' },
        { text: 'Autosomal recessive', why: 'Correct.' },
        { text: 'X-linked dominant', why: 'Would show in parents.' },
        { text: 'Y-linked', why: 'Females affected.' },
        { text: 'Mitochondrial', why: 'Mother would be affected.' },
      ],
      answer: 1,
      explanation: 'Consanguinity + skipped generations + both sexes = AR.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'A boy has a disorder that also affected his mother\'s brother; his parents and sisters are unaffected. Most likely mode?',
      choices: [
        { text: 'X-linked recessive', why: 'Correct.' },
        { text: 'X-linked dominant', why: 'His mother would be affected.' },
        { text: 'Autosomal dominant', why: 'Would expect an affected parent.' },
        { text: 'Y-linked', why: 'His father would be affected.' },
        { text: 'Mitochondrial', why: 'His mother would be affected.' },
      ],
      answer: 0,
      explanation: 'Affected males linked through an unaffected (carrier) female.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'An affected man\'s daughter is UNAFFECTED, and his son is affected. Which mode is consistent?',
      choices: [
        { text: 'X-linked dominant', why: 'Excluded: all his daughters would be affected.' },
        { text: 'X-linked recessive', why: 'Excluded: father → son.' },
        { text: 'Autosomal dominant', why: 'Correct.' },
        { text: 'Mitochondrial', why: 'Excluded: fathers don\'t transmit.' },
        { text: 'Y-linked only if the daughter is affected', why: 'Y-linked never affects daughters, but needs every son affected; AD fits best.' },
      ],
      answer: 2,
      explanation: 'Both clues (unaffected daughter, affected son) point away from X-linkage → AD.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'In an autosomal dominant pedigree, an unaffected woman has an affected mother and an affected son. The best explanation is:',
      choices: [
        { text: 'De novo mutation in the son', why: 'Wouldn\'t explain the affected grandmother.' },
        { text: 'Germline mosaicism', why: 'Not the pattern.' },
        { text: 'Reduced penetrance', why: 'Correct.' },
        { text: 'Variable expressivity', why: 'She shows no phenotype at all.' },
        { text: 'Pleiotropy', why: 'Not relevant.' },
      ],
      answer: 2,
      explanation: 'She must carry the allele (obligate carrier) but doesn\'t express it.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'A child has an autosomal dominant disorder; both parents and all four grandparents are unaffected and testing of both parents\' blood is negative. Most likely explanation?',
      choices: [
        { text: 'De novo mutation', why: 'Correct.' },
        { text: 'Reduced penetrance in a parent', why: 'Parental blood testing is negative.' },
        { text: 'Autosomal recessive inheritance', why: 'The disorder is dominant.' },
        { text: 'Variable expressivity', why: 'Parents would carry the allele.' },
        { text: 'Pleiotropy', why: 'Not relevant.' },
      ],
      answer: 0,
      explanation: 'Single affected person with no family history → new mutation (germline mosaicism if a sib is also affected).',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'A woman\'s sister has PKU; both parents are unaffected. What is the chance the woman is a carrier?',
      choices: [
        { text: '1/4', why: 'Chance of being affected.' },
        { text: '1/2', why: 'Forgets to exclude aa.' },
        { text: '2/3', why: 'Correct.' },
        { text: '3/4', why: 'Chance of being unaffected.' },
        { text: '1', why: 'Not obligate.' },
      ],
      answer: 2,
      explanation: 'Exclude the aa box: 2 of 3 remaining are carriers.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'A trait occurs only in males; every son of an affected father is affected, and no daughter or grandchild through a daughter is affected. Most likely mode?',
      choices: [
        { text: 'X-linked recessive', why: 'Would not pass father → son.' },
        { text: 'Y-linked', why: 'Correct.' },
        { text: 'Mitochondrial', why: 'Fathers don\'t transmit.' },
        { text: 'X-linked dominant', why: 'Would affect daughters.' },
        { text: 'Autosomal recessive', why: 'Every son affected is unlikely.' },
      ],
      answer: 1,
      explanation: 'Holandric: father → all sons.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which finding most strongly suggests X-linked recessive rather than autosomal recessive inheritance?',
      choices: [
        { text: 'Consanguinity', why: 'Favors AR.' },
        { text: 'Affected males related through unaffected females, with no affected females', why: 'Correct.' },
        { text: 'Equal numbers of affected males and females', why: 'Favors AR.' },
        { text: 'Affected child of two unaffected parents', why: 'Both recessive modes.' },
        { text: 'Father-to-son transmission', why: 'Excludes X-linkage.' },
      ],
      answer: 1,
      explanation: 'The "knight\'s move" through carrier females.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Two unaffected parents have two children with osteogenesis imperfecta type II (a dominant disorder); no relatives are affected. Best explanation?',
      choices: [
        { text: 'De novo mutation in each child', why: 'Two independent events is very unlikely.' },
        { text: 'Germline mosaicism in a parent', why: 'Correct.' },
        { text: 'Reduced penetrance in a grandparent', why: 'Doesn\'t fit with no affected relatives.' },
        { text: 'Pleiotropy', why: 'Not relevant.' },
        { text: 'Variable expressivity', why: 'Parents would be mildly affected.' },
      ],
      answer: 1,
      explanation: 'Recurrence in sibs with clean parental blood = gonadal mosaicism.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 27-year-old woman planning pregnancy has a brother with Duchenne muscular dystrophy. Her parents are unaffected and there is no other family history. She is unaffected and her CK is unknown. Assuming her mother is a carrier, what is her chance of being a carrier, and her risk of having an affected son?',
      choices: [
        { text: '1/2 carrier; 1/4 risk per son', why: 'Correct: ½ × ½ = ¼ for each son.' },
        { text: '2/3 carrier; 1/6 risk per son', why: '2/3 applies to AR siblings, not XLR.' },
        { text: '1 (obligate); 1/2 per son', why: 'She isn\'t an obligate carrier.' },
        { text: '1/4 carrier; 1/16 per son', why: 'Wrong starting probability.' },
        { text: '0; sisters can\'t be carriers', why: 'They can.' },
      ],
      answer: 0,
      explanation: 'Daughter of a carrier mother: ½ carrier. If she is a carrier, each son has ½ risk → ½ × ½ = **¼ per son**. (Bayesian adjustment with her CK and unaffected sons refines it.)',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A family has hearing loss affecting a grandmother, her two daughters, her son, and every child of those two daughters, with severity ranging from mild to profound. None of the son\'s children are affected. What is the most likely mode, and why do severities differ?',
      choices: [
        { text: 'X-linked dominant; skewed X inactivation', why: 'The son would pass it to all daughters.' },
        { text: 'Mitochondrial; heteroplasmy', why: 'Correct.' },
        { text: 'Autosomal dominant; reduced penetrance', why: 'The son would pass it to ~50%.' },
        { text: 'Autosomal recessive; consanguinity', why: 'Every child of affected women is too many.' },
        { text: 'Y-linked', why: 'Females affected.' },
      ],
      answer: 1,
      explanation: 'Maternal transmission to all children; fathers don\'t transmit; variable mutant load (e.g., MT-RNR1/MELAS-type hearing loss).',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 9-year-old boy has a bleeding disorder. His father is unaffected; his mother is unaffected; his maternal grandfather had the same disorder. His mother asks about her daughter (his sister). What is the sister\'s chance of being a carrier?',
      choices: [
        { text: '1/4', why: 'Not correct for a daughter of an obligate carrier.' },
        { text: '1/2', why: 'Correct.' },
        { text: '2/3', why: 'AR sibling reasoning.' },
        { text: '1', why: 'Not obligate.' },
        { text: '0', why: 'Daughters can be carriers.' },
      ],
      answer: 1,
      explanation: 'Mother is an **obligate carrier** (affected father + affected son); each daughter receives her mutant X with ½ probability.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A man with a disorder marries an unaffected woman. Of their children, two daughters are affected and one son is affected; one daughter is unaffected. Which mode is consistent?',
      choices: [
        { text: 'X-linked dominant', why: 'The unaffected daughter and affected son exclude it.' },
        { text: 'X-linked recessive', why: 'Daughters would be carriers; son wouldn\'t get it from his father.' },
        { text: 'Autosomal dominant', why: 'Correct.' },
        { text: 'Mitochondrial', why: 'Fathers don\'t transmit.' },
        { text: 'Y-linked', why: 'Daughters affected.' },
      ],
      answer: 2,
      explanation: 'About half of each sex affected, father → son: AD.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A couple who are second cousins have a daughter with an enzyme deficiency. Neither parent nor any relative is affected. They ask the recurrence risk for their next child.',
      choices: [
        { text: '0%', why: 'Both are obligate carriers.' },
        { text: '25%', why: 'Correct.' },
        { text: '50%', why: 'AD reasoning.' },
        { text: '2/3', why: 'Carrier risk for an unaffected sib.' },
        { text: '100%', why: 'No.' },
      ],
      answer: 1,
      explanation: 'An affected child proves both parents are carriers → 25% per pregnancy, independent of previous outcomes.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 3-year-old girl has an X-linked dominant disorder. Her father is affected; her mother is not. Her parents ask about their unborn son.',
      choices: [
        { text: 'The son\'s risk is about 0 from the father', why: 'Correct.' },
        { text: '50%', why: 'That would be from an affected mother.' },
        { text: '100%', why: 'Sons don\'t get the father\'s X.' },
        { text: '25%', why: 'No.' },
        { text: 'Depends on X inactivation in the son', why: 'Sons have one X, from the mother.' },
      ],
      answer: 0,
      explanation: 'Affected fathers → all daughters, no sons (barring new mutation).',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 40-year-old woman with Marfan syndrome (lens dislocation, aortic root dilation) has a son who is tall with long fingers and mild aortic root dilation but normal lenses, and a daughter with lens dislocation only. All three carry the same FBN1 mutation. Which concepts are illustrated?',
      choices: [
        { text: 'Pleiotropy and variable expressivity', why: 'Correct.' },
        { text: 'Locus heterogeneity and reduced penetrance', why: 'Same gene; all affected.' },
        { text: 'Germline mosaicism and de novo mutation', why: 'Inherited from an affected mother.' },
        { text: 'Anticipation', why: 'Not a repeat disorder.' },
        { text: 'Mitochondrial heteroplasmy', why: 'Not mitochondrial.' },
      ],
      answer: 0,
      explanation: 'One gene, many organs (pleiotropy); same allele, different severity and organ mix (variable expressivity).',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'An unaffected man\'s brother has cystic fibrosis; his parents are unaffected. He marries an unaffected woman whose sister also has CF. What is the risk that their first child has CF?',
      choices: [
        { text: '1/4', why: 'Only if both are known carriers.' },
        { text: '1/9', why: 'Correct.' },
        { text: '1/16', why: 'Uses ½ for each.' },
        { text: '4/9', why: 'Forgets the ¼.' },
        { text: '1/6', why: 'Mixes up values.' },
      ],
      answer: 1,
      explanation: '2/3 × 2/3 × 1/4 = **1/9**.',
      omm: false,
    },
  ],
}
