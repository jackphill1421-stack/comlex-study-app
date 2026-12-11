// Source: POP HEALTH › Module 9 - Health Care Payors - slide deck.pptx — Kelsey Keel, PhD, MPH (31 slides)
// Stock photos of people are not reproduced; their text is covered below.
// Content marked beyondLecture is board-standard material not on the slides.

const mkSvg = `<svg viewBox="0 0 680 430" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Medicare, a federal program for people 65 and older, people on Social Security disability for 24 months, and people with end-stage renal disease or ALS. Part A, hospital insurance: inpatient hospital, skilled nursing facility after a qualifying stay, home health and hospice; funded by payroll taxes and premium-free for most with 40 quarters of work. Part B, medical insurance: physician visits, outpatient and emergency care, preventive services, durable medical equipment and outpatient therapies; funded by monthly premiums and general revenue; deductible then 20 percent coinsurance with no out-of-pocket maximum in traditional Medicare. Medigap, private standardized supplemental plans that fill A and B gaps, only with original Medicare. Part C, Medicare Advantage: private plans that provide all Part A and B benefits, usually with Part D, extras, networks, prior authorization and an out-of-pocket maximum; now over half of enrollees. Part D: outpatient prescription drugs through private plans since 2006, with tiered formularies. Not covered: long-term custodial care, most dental, vision and hearing. Medicaid: joint federal-state program for low-income people, the main payer for long-term care; expansion to 138 percent of the federal poverty level is optional for states. CHIP: children in families above Medicaid limits. Bottom: cost sharing for a plan year. The patient pays the premium regardless of use; pays the full allowed amount until the deductible is met; then shares costs through coinsurance or copays; once the out-of-pocket maximum is reached the plan pays 100 percent of allowed amounts.">
<style>.mk-t{fill:var(--ink);font-size:13px;font-weight:700}.mk-h{fill:var(--ink);font-size:10.5px;font-weight:700}.mk-v{fill:var(--ink);font-size:9.5px}.mk-s{fill:var(--muted);font-size:9.3px}</style>
<defs><marker id="mk-ar" viewBox="0 0 8 8" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker><marker id="mk-bar" viewBox="0 0 8 8" markerWidth="9" markerHeight="9" refX="4" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M4,0 L4,8" stroke="var(--c1)" stroke-width="2.4"/></marker></defs>
<text class="mk-t" x="340" y="18" text-anchor="middle">Medicare: "care" for ≥65 · Medicaid: "aid" for low income</text>
<text class="mk-s" x="340" y="34" text-anchor="middle">Medicare eligibility: ≥65, SSDI for 24 months, ESRD (any age), ALS</text>
<rect x="14" y="44" width="122" height="118" rx="8" fill="var(--fill1)" stroke="var(--line)" stroke-width="1"/>
<text class="mk-h" x="75" y="62" text-anchor="middle">A: Hospital</text>
<text class="mk-v" x="22" y="82" text-anchor="start">Inpatient, SNF (after</text>
<text class="mk-v" x="22" y="98" text-anchor="start">qualifying stay), home</text>
<text class="mk-v" x="22" y="114" text-anchor="start">health, hospice</text>
<text class="mk-v" x="22" y="130" text-anchor="start">Payroll tax (FICA);</text>
<text class="mk-v" x="22" y="146" text-anchor="start">free with 40 quarters</text>
<rect x="144" y="44" width="122" height="118" rx="8" fill="var(--fill2)" stroke="var(--line)" stroke-width="1"/>
<text class="mk-h" x="205" y="62" text-anchor="middle">B: Bills (doctor)</text>
<text class="mk-v" x="152" y="82" text-anchor="start">Office/outpatient/ED,</text>
<text class="mk-v" x="152" y="98" text-anchor="start">preventive, DME,</text>
<text class="mk-v" x="152" y="114" text-anchor="start">PT/OT/speech, dialysis</text>
<text class="mk-v" x="152" y="130" text-anchor="start">Premium + gen. revenue</text>
<text class="mk-v" x="152" y="146" text-anchor="start">deductible, 20%, no cap</text>
<rect x="274" y="44" width="122" height="118" rx="8" fill="var(--fill4)" stroke="var(--line)" stroke-width="1"/>
<text class="mk-h" x="335" y="62" text-anchor="middle">C: Combo (MA)</text>
<text class="mk-v" x="282" y="82" text-anchor="start">Private plan gives all</text>
<text class="mk-v" x="282" y="98" text-anchor="start">A + B (± D, extras)</text>
<text class="mk-v" x="282" y="114" text-anchor="start">Networks, prior auth,</text>
<text class="mk-v" x="282" y="130" text-anchor="start">OOP maximum</text>
<text class="mk-v" x="282" y="146" text-anchor="start">>50% of enrollees</text>
<rect x="404" y="44" width="122" height="118" rx="8" fill="var(--fill3)" stroke="var(--line)" stroke-width="1"/>
<text class="mk-h" x="465" y="62" text-anchor="middle">D: Drugs</text>
<text class="mk-v" x="412" y="82" text-anchor="start">Outpatient Rx via</text>
<text class="mk-v" x="412" y="98" text-anchor="start">private plans (2006)</text>
<text class="mk-v" x="412" y="114" text-anchor="start">Tiered formulary:</text>
<text class="mk-v" x="412" y="130" text-anchor="start">generic → preferred</text>
<text class="mk-v" x="412" y="146" text-anchor="start">→ specialty</text>
<rect x="538" y="44" width="128" height="118" rx="8" fill="var(--fill5)" stroke="var(--line)" stroke-width="1"/>
<text class="mk-h" x="602" y="62" text-anchor="middle">Medigap</text>
<text class="mk-v" x="546" y="82" text-anchor="start">Private, standardized</text>
<text class="mk-v" x="546" y="98" text-anchor="start">fills A/B gaps (20%</text>
<text class="mk-v" x="546" y="114" text-anchor="start">coinsurance, Part A</text>
<text class="mk-v" x="546" y="130" text-anchor="start">deductible)</text>
<text class="mk-v" x="546" y="146" text-anchor="start">Original Medicare only</text>
<text class="mk-s" x="340" y="178" text-anchor="middle">Medicare does NOT cover: long-term custodial care, most dental/vision/hearing, routine physicals (wellness visit yes)</text>
<rect x="14" y="190" width="320" height="92" rx="8" fill="var(--paper)" stroke="var(--c3)" stroke-width="1.3"/>
<text class="mk-h" x="24" y="208" text-anchor="start">Medicaid (1965) · federal + state</text>
<text class="mk-v" x="24" y="226" text-anchor="start">Low-income children, pregnant, disabled, elderly, adults</text>
<text class="mk-v" x="24" y="241" text-anchor="start">#1 payer for long-term care (nursing homes)</text>
<text class="mk-v" x="24" y="256" text-anchor="start">ACA expansion to ≤138% FPL: optional (NFIB v Sebelius)</text>
<text class="mk-v" x="24" y="271" text-anchor="start">Low reimbursement → fewer accepting providers</text>
<rect x="346" y="190" width="320" height="92" rx="8" fill="var(--paper)" stroke="var(--c2)" stroke-width="1.3"/>
<text class="mk-h" x="356" y="208" text-anchor="start">Others</text>
<text class="mk-v" x="356" y="226" text-anchor="start">CHIP (1997): kids above Medicaid limit, to age 19</text>
<text class="mk-v" x="356" y="241" text-anchor="start">TRICARE: DoD insurance (military + families)</text>
<text class="mk-v" x="356" y="256" text-anchor="start">VA, IHS, prison care: direct delivery, not insurance</text>
<text class="mk-v" x="356" y="271" text-anchor="start">Workers’ comp: state, employer-funded, no-fault</text>
<text class="mk-h" x="14" y="304" text-anchor="start">One plan year of cost sharing (patient’s share of allowed amounts)</text>
<rect x="14" y="316" width="190" height="34" rx="4" fill="var(--fill1)" stroke="var(--line)" stroke-width="1"/>
<text class="mk-h" x="109" y="331" text-anchor="middle">Deductible</text>
<text class="mk-s" x="109" y="344" text-anchor="middle">patient pays 100%</text>
<rect x="204" y="316" width="280" height="34" rx="4" fill="var(--fill5)" stroke="var(--line)" stroke-width="1"/>
<text class="mk-h" x="344" y="331" text-anchor="middle">Coinsurance (e.g., 20%) / copays</text>
<text class="mk-s" x="344" y="344" text-anchor="middle">shared with plan</text>
<rect x="484" y="316" width="182" height="34" rx="4" fill="var(--fill3)" stroke="var(--line)" stroke-width="1"/>
<text class="mk-h" x="575" y="331" text-anchor="middle">After OOP maximum</text>
<text class="mk-s" x="575" y="344" text-anchor="middle">plan pays 100%</text>
<line x1="14" y1="362" x2="662" y2="362" stroke="var(--ink)" stroke-width="1.4" marker-end="url(#mk-ar)"/>
<text class="mk-s" x="340" y="377" text-anchor="middle">spending over the year →</text>
<text class="mk-v" x="14" y="396" text-anchor="start">Premium: paid monthly whether or not care is used (not part of the OOP max). Copays usually don’t count toward the</text>
<text class="mk-v" x="14" y="411" text-anchor="start">deductible but do count toward the OOP max. HDHP: lower premium, higher deductible, pairs with an HSA.</text>
<text class="mk-s" x="14" y="426" text-anchor="start">Traditional Medicare Part B has NO out-of-pocket maximum; Medicare Advantage plans do.</text>
</svg>`

export default {
  summary: [
    '**Private financing:** without insurance most people can afford only basic care. US per-person spending is **>$15,474** (2024) against a median household income of ~**$88,730**. **Over half of Americans** have private insurance, mostly **employer-sponsored (ESI)**. **Public financing:** Medicare, Medicaid, CHIP, TRICARE, VA, prison health care, workers’ compensation, Indian Health Service.',
    '**ACA (2010; main coverage provisions 2014):** marketplaces with **income-based subsidies** and metal tiers; **Medicaid expansion to ≤138% FPL** (made **optional** by the Supreme Court); individual mandate (penalty **$0 since 2019**); employer mandate; **no denial for pre-existing conditions**, no lifetime/annual limits, **essential health benefits**; dependents **to age 26**. ~20 million gained coverage; the adult uninsured rate fell from ~20% to ~12%.',
    '**Terms:** **deductible** (you pay first), **copay** (flat fee per visit; usually not toward the deductible but counts toward the OOP max), **coinsurance** (a % after the deductible, e.g., 20%), **out-of-pocket maximum** (then the plan pays 100%), **HDHP** + **HSA**, coverage limits, **prior authorization**, **formulary** and **tiers**.',
    '**Medicare** (federal; **≥65**, **SSDI after 24 months**, **ESRD** or **ALS**; ~65–67 million people; ~20% of US health spending): **A** = hospital, SNF, home health, hospice (payroll tax; premium-free with 40 quarters). **B** = physician/outpatient/ED, preventive, DME, therapies (premium; deductible + **20% coinsurance, no OOP max**). **C** = **Medicare Advantage** (private, all A+B, >50% of enrollees, prior auths). **D** = drugs (2006). **Medigap** fills A/B gaps (original Medicare only). Medicare does **not** cover **long-term custodial care**, most dental/vision/hearing.',
    '**Medicaid** (1965, **joint federal–state**, ~80 million people): low-income people; the **main payer for long-term care**; mandatory vs optional services; low reimbursement limits access. **CHIP** (1997): children up to 19 above Medicaid limits. **VA** and **IHS** (574+ tribes, treaty-based) are **delivery systems, not insurance**. **TRICARE** = DoD hybrid. **Prison care** is constitutionally required (**Estelle v. Gamble**). **Workers’ comp** = state, employer-funded, **no-fault**.',
  ],
  sections: [
    {
      id: 'financing',
      title: 'Private vs public financing and the ACA',
      nodes: [
        {
          type: 'list',
          items: [
            'Without insurance, most people cannot afford more than very basic services; some hospitals won’t admit without proof of payment (emergency screening and stabilization are still required by **EMTALA**).',
            '**Cost scale:** per-person US medical spending **>$15,474 (2024)**; median household income **~$88,730**. Uncomplicated vaginal birth ~**$15,712–18,865** with ESI (patients pay $2,500–3,000 out of pocket); C-section ~**$29,000** (>$3,000 OOP); CABG **$30,000 to >$200,000**.',
            '**Private financing** includes ESI, individual insurance, out-of-pocket payments and charity care. **Public financing:** Medicare, Medicaid, CHIP, TRICARE, VHA, prison health care, workers’ compensation, IHS.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Out-of-pocket and charity care aren’t insurance',
          text: 'Slide 3 lists out-of-pocket payments and charity care under "private health insurance includes". They are forms of **private financing**, not insurance: no risk pooling or premiums. Private **insurance** is employer-sponsored or individually purchased (including ACA marketplace plans).',
        },
        {
          type: 'table',
          title: 'Affordable Care Act (2010): key provisions',
          head: ['Provision', 'Details'],
          rows: [
            ['**Marketplaces (exchanges)**', 'Buy private plans; **income-based premium tax credits**; standardized tiers (**Bronze, Silver, Gold, Platinum**)'],
            ['**Medicaid expansion**', 'Eligibility to **≤138% FPL** (133% + 5% disregard); **optional for states** after *NFIB v. Sebelius* (2012); major driver of coverage gains'],
            ['**Individual mandate**', 'Originally a penalty for no coverage; federal penalty **$0 from 2019**'],
            ['**Employer mandate**', 'Large employers (≥50 FTE) must offer coverage or pay penalties'],
            ['**Consumer protections**', '**No denial for pre-existing conditions**; no lifetime or annual limits; **essential health benefits** (preventive services, maternity care, mental health)'],
            ['**Dependent coverage**', 'Young adults stay on a parent’s plan **until age 26**'],
            ['**Impact**', 'Largest coverage expansion since Medicare/Medicaid (1965); ~**20 million** gained coverage; adult (19–64) uninsured ~**20% (2012) → ~12% (2018)**; better access to preventive and primary care'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'ACA preventive services',
          text: 'Non-grandfathered plans must cover, **without cost-sharing**: USPSTF **A and B** recommendations, ACIP vaccines, HRSA women’s and children’s preventive services (including contraception). This is why a screening colonoscopy has no copay but a diagnostic one may.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'terms',
      title: 'Insurance terms',
      nodes: [
        { type: 'svg', title: 'Medicare parts, Medicaid and other payers, and the cost-sharing year', svg: mkSvg },
        {
          type: 'table',
          title: 'Insurance terms',
          head: ['Term', 'Definition', 'Notes'],
          rows: [
            ['**Premium**', 'Regular payment to keep coverage', 'Owed whether or not care is used'],
            ['**Deductible**', 'Amount paid for covered services **before insurance begins paying**', 'Resets each plan year'],
            ['**Copayment**', '**Flat fee** per visit or prescription, set by the plan; a fraction of actual cost', '**Usually not** toward the deductible; **does count** toward the OOP maximum'],
            ['**Coinsurance**', '**Percentage** of a covered service’s cost you pay **after the deductible** (e.g., 20%)', 'Medicare Part B = 20%'],
            ['**Out-of-pocket maximum**', 'Most you pay in a plan year; then the plan pays **100% of allowed amounts**', 'Deductible, coinsurance and copays all count'],
            ['**HDHP**', 'Higher deductible, **lower premium**; often paired with a **Health Savings Account (HSA)**', 'Best for patients expecting **low** routine use'],
            ['**Coverage limits**', 'Dollar or per-day ceilings: annual, lifetime, service-specific', 'ACA banned annual/lifetime dollar limits on essential benefits'],
            ['**Prior authorization**', 'Insurer must approve before the service (MRI, procedures, specialty drugs)', 'Not obtained → **denied coverage**'],
            ['**Formulary / tiers**', 'Plan-specific list of covered drugs, grouped into tiers with different cost-sharing', 'Generic < preferred brand < non-preferred/specialty'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Working through a bill',
          text: 'Plan: $1,500 deductible, 20% coinsurance, $5,000 OOP max. A $10,000 (allowed) admission in January: the patient pays the first **$1,500** (deductible), then 20% of the remaining $8,500 = **$1,700** → total **$3,200**. A later $20,000 surgery: 20% would be $4,000, but only **$1,800** remains before the $5,000 max, so the patient pays **$1,800** and the plan covers the rest. Premiums are paid on top and don’t count toward the max.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'medicare',
      title: 'Medicare',
      nodes: [
        {
          type: 'list',
          items: [
            '**Federal** health insurance for **all adults ≥65**, people with certain **disabilities (after 24 months of SSDI)**, and patients with **ESRD or ALS**. Care regardless of ability to pay.',
            '~**65–67 million** beneficiaries; ~**90%** of adults ≥65 enrolled; ~**20% of total US health spending**; the average beneficiary has **2+ chronic conditions**.',
            '**Not covered:** **long-term custodial care**, most **dental, vision and hearing**, **routine physicals** (but the "Welcome to Medicare" visit and **annual wellness visits** are covered).',
          ],
        },
        {
          type: 'table',
          title: 'Medicare parts',
          head: ['Part', 'Covers', 'Financing / cost-sharing', 'Enrollment'],
          rows: [
            ['**A: Hospital**', 'Inpatient hospital; **skilled nursing facility** (after a qualifying stay); home health; **hospice**; inpatient dialysis', '**Payroll taxes (FICA)**; premium-free with **≥40 quarters** of Medicare taxes (self or spouse)', '~99% of beneficiaries; hospital care ~30–40% of Medicare spending'],
            ['**B: Medical**', 'Office/specialty visits, outpatient hospital, **ED**, **preventive** (wellness visits, flu/pneumococcal vaccines, colonoscopy, mammography), **DME** (wheelchairs, walkers, home O₂), PT/OT/speech, some home health, outpatient/home **dialysis**', '**Monthly premium** (higher for high income) + general federal revenue; **annual deductible, then 20% coinsurance**, **no OOP maximum** in traditional Medicare', '~90–95%; 20–30% of spending'],
            ['**C: Medicare Advantage**', 'All A + B benefits via **private insurers**; usually D and extras (wellness, hearing, vision)', 'Still pay the **Part B premium** ± plan premium; deductibles/copays; **has an OOP max**; networks and **prior authorization**', '>30 million, **>50%** of enrollees and rising'],
            ['**D: Prescription drugs**', 'Outpatient drugs on a plan-specific **tiered formulary** (generic → preferred brand → specialty)', 'Private plans; standalone (with original Medicare) or within MA. **Medicare Modernization Act, 2006**', '>50 million'],
            ['**Medigap**', 'Fills original Medicare gaps: Part A deductible/coinsurance, Part B 20% coinsurance; some cover SNF coinsurance, foreign travel', 'Private, federally **standardized**; beneficiary pays premium; **only with original Medicare (not MA)**; can’t cover the Part B deductible for those newly eligible after 2020', '~12–14 million (~40–45% of traditional Medicare)'],
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Medicare vs Medicaid; Parts A–D',
          items: [
            'Medi**care** = **care** for the elderly (≥65; federal). Medic**aid** = **aid** for the poor (federal + state).',
            'Part **A** = **A**dmission (hospital) · **B** = **B**ills from doctors · **C** = **C**ombo (Advantage) · **D** = **D**rugs.',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'High-yield Medicare details',
          items: [
            '**SNF benefit** requires a **3-day inpatient admission** (observation stays don’t count) and covers up to **100 days** of skilled care. It is **not** custodial nursing home care, which Medicaid or private pay covers.',
            '**Hospice** (Part A): prognosis **≤6 months** certified by two physicians; patient gives up curative treatment for the terminal diagnosis.',
            '**ALS** qualifies **immediately** (no 24-month SSDI wait); **ESRD** coverage starts in the 4th month of dialysis.',
            'The **Inflation Reduction Act** caps Part D annual out-of-pocket drug spending (~$2,000, indexed, from 2025) and caps insulin at $35/month.',
            '**Dual eligibles** (Medicare + Medicaid): Medicare pays first; Medicaid covers premiums, cost-sharing and long-term care.',
          ],
          beyondLecture: true,
        },
        { type: 'slide', n: 15, caption: 'ESRD and dialysis: ESRD qualifies for Medicare at any age; coverage generally begins in the 4th month of dialysis (1st month with qualifying home-dialysis training). Part A covers inpatient dialysis; Part B covers outpatient facility dialysis, home dialysis, equipment, supplies, training and certain related drugs.', identify: ['ESRD: any age', '4th month of dialysis', 'Part A: inpatient', 'Part B: outpatient & home'] },
        {
          type: 'list',
          items: [
            '**Initial enrollment period:** starts **3 months before** the 65th-birthday month and ends **3 months after** it (7 months total).',
            '**Late enrollment penalties:** added to monthly premiums when enrollment is delayed **without qualifying coverage**; mainly **Part B and Part D**; often **permanent**.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: '"Medicare Supplemental: G, H"',
          text: 'Slide 16’s title names plans G and H. Medigap plans are lettered **A–N** (standardized benefits by letter). **Plan G** is the most popular for new enrollees because Plans C and F, which covered the Part B deductible, closed to people newly eligible after Jan 1, 2020. Plan H is no longer sold to new enrollees. The board-relevant point is just **Medigap = standardized private supplement to original Medicare**.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'medicaid',
      title: 'Medicaid and CHIP',
      nodes: [
        {
          type: 'table',
          title: 'Medicaid',
          head: ['Aspect', 'Details'],
          rows: [
            ['**Structure**', '**Joint federal–state** program, Social Security Amendments of **1965**; financed and administered jointly; rules vary by state'],
            ['**Who**', 'Eligible low-income adults, children, pregnant women, elderly, people with disabilities; ~**80+ million**; **largest source of coverage for low-income people**'],
            ['**Long-term care**', 'The **only public insurance that pays for long-term (custodial) care** → largest payer for nursing homes'],
            ['**Mandatory services**', 'Inpatient and outpatient hospital, physician services, lab and X-ray, **nursing facility** services (plus EPSDT for children)'],
            ['**Optional services**', 'Prescription drugs, dental and vision, physical therapy, long-term services and supports (home- and community-based)'],
            ['**Challenges**', '**Lower reimbursement → fewer providers accept it**; access varies by state; administrative complexity; **coverage gap** in non-expansion states (e.g., Mississippi)'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'The coverage gap in non-expansion states',
          text: 'ACA marketplace subsidies start at **100% FPL** because Congress assumed every state would expand Medicaid to cover adults below 138%. After the Supreme Court made expansion optional, adults in **non-expansion states** with income **above their state’s Medicaid limit but below 100% FPL** qualify for **neither** Medicaid nor subsidies. Mississippi has not expanded Medicaid, so many working poor adults there are uninsured.',
          beyondLecture: true,
        },
        {
          type: 'table',
          title: 'Children’s Health Insurance Program (CHIP)',
          head: ['Aspect', 'Details'],
          rows: [
            ['**Who**', 'Children in families with incomes **too high for Medicaid but too low for private insurance**; covers **up to age 19**; in some states, pregnant women'],
            ['**History**', '**1997, Balanced Budget Act**; ~9–10 million children; closes the "coverage gap" between Medicaid and private insurance'],
            ['**Funding**', 'Joint federal–state (enhanced federal match)'],
            ['**Benefits**', 'Check-ups and preventive care, **immunizations**, physician and hospital services, **dental and vision** (commonly), prescriptions; strong preventive/developmental focus'],
          ],
        },
      ],
    },
    {
      id: 'other',
      title: 'Other public systems',
      nodes: [
        {
          type: 'table',
          title: 'Other public programs',
          head: ['Program', 'Who', 'Key features'],
          rows: [
            ['**Veterans Health Administration (VA)**', '~9 million enrolled veterans; eligibility by service history and discharge status, **service-connected disability**, income/priority group', '**Largest integrated health system** in the US; federal appropriations; VA medical centers, CBOCs, telehealth; **direct delivery, not insurance**'],
            ['**TRICARE**', 'Active duty, Guard/Reserve, **military retirees and families**', '**DoD** program; **hybrid**: military treatment facilities + insurance for civilian care; enrollment fees (retirees) and cost-sharing'],
            ['**Prison health care**', 'Incarcerated individuals', '***Estelle v. Gamble* (1976)**: deliberate indifference to serious medical needs = **cruel and unusual punishment** (8th Amendment) → **only group with a constitutional right to health care**; not insurance; government, private contractors or academic partners; intake screening (TB, mental health), chronic care, SUD treatment; no free elective procedures; small copays in some systems'],
            ['**Workers’ compensation**', 'Employees with **work-related injury or occupational illness**', '**State-based** (all 50 states), **employer-funded premiums**, **no-fault**; medical care + **wage replacement**'],
            ['**Indian Health Service (IHS)**', 'Members of federally recognized **AI/AN** tribes (~2.5 million, 574+ tribes)', 'In **HHS**; based on the federal **trust responsibility** (treaties); **tribes administer >60%** of IHS funds (self-determination); delivery system, not insurance'],
          ],
          caption: 'Estelle v. Gamble year and the "only constitutional right" point are board-standard additions.',
        },
        { type: 'slide', n: 30, caption: 'Financing health care, key systems comparison: Medicare, Medicaid, CHIP, workers’ comp and TRICARE are insurance; IHS, VA and prison health care are delivery systems; funding ranges from payroll taxes to employer premiums to federal appropriations.', identify: ['Insurance vs delivery system', 'Who it covers', 'Funding', 'Key feature'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Who pays? Quick vignette sorting',
          items: [
            '68-year-old admitted for pneumonia → **Medicare Part A**; her follow-up office visit → **Part B**; her new inhaler → **Part D** (or MA plan).',
            '80-year-old needing indefinite custodial nursing home care after spending down assets → **Medicaid**.',
            '45-year-old on dialysis for ESRD → **Medicare** (regardless of age).',
            'Roofer who falls at work → **workers’ compensation** (no-fault).',
            'Child in a family earning too much for Medicaid → **CHIP**.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Medicare Part A primarily covers:',
      choices: [
        { text: 'Inpatient hospital care, SNF, home health and hospice', why: 'Correct.' },
        { text: 'Physician office visits', why: 'Part B.' },
        { text: 'Outpatient prescription drugs', why: 'Part D.' },
        { text: 'Long-term custodial care', why: 'Not covered.' },
        { text: 'Dental care', why: 'Not covered.' },
      ],
      answer: 0,
      explanation: 'Funded by payroll taxes.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Traditional Medicare Part B cost-sharing consists of:',
      choices: [
        { text: 'Annual deductible, then 20% coinsurance with no out-of-pocket maximum', why: 'Correct.' },
        { text: 'No cost-sharing', why: 'No.' },
        { text: '50% coinsurance with an OOP max', why: 'No.' },
        { text: 'Flat copays only', why: 'No.' },
        { text: 'Premium-free with 40 quarters', why: 'Part A.' },
      ],
      answer: 0,
      explanation: 'Why many buy Medigap.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which program is the largest payer of long-term custodial nursing home care?',
      choices: [
        { text: 'Medicaid', why: 'Correct.' },
        { text: 'Medicare Part A', why: 'Short-term skilled only.' },
        { text: 'Medicare Part B', why: 'No.' },
        { text: 'Medigap', why: 'No.' },
        { text: 'CHIP', why: 'Children.' },
      ],
      answer: 0,
      explanation: 'Lecture: only public insurance paying LTC.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which condition qualifies a 40-year-old for Medicare regardless of age?',
      choices: [
        { text: 'End-stage renal disease', why: 'Correct.' },
        { text: 'Type 2 diabetes', why: 'No.' },
        { text: 'Hypertension', why: 'No.' },
        { text: 'Pregnancy', why: 'Medicaid.' },
        { text: 'Low income', why: 'Medicaid.' },
      ],
      answer: 0,
      explanation: 'Also ALS, SSDI 24 months.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'A flat fee paid at each visit, usually not counted toward the deductible, is a:',
      choices: [
        { text: 'Copayment', why: 'Correct.' },
        { text: 'Coinsurance', why: 'Percentage.' },
        { text: 'Premium', why: 'Monthly.' },
        { text: 'Deductible', why: 'Paid first.' },
        { text: 'OOP maximum', why: 'Cap.' },
      ],
      answer: 0,
      explanation: 'Counts toward the OOP max.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Medigap policies can be used with:',
      choices: [
        { text: 'Original Medicare (Parts A and B) only', why: 'Correct.' },
        { text: 'Medicare Advantage', why: 'Not compatible.' },
        { text: 'Medicaid only', why: 'No.' },
        { text: 'CHIP', why: 'No.' },
        { text: 'TRICARE', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Fills gaps like the 20% coinsurance.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Under the ACA, Medicaid expansion raised eligibility to:',
      choices: [
        { text: '≤138% of the federal poverty level, optional for states', why: 'Correct.' },
        { text: '≤400% FPL, mandatory', why: 'Subsidy range originally.' },
        { text: '≤100% FPL, mandatory', why: 'No.' },
        { text: 'All adults regardless of income', why: 'No.' },
        { text: '≤200% FPL for children only', why: 'No.' },
      ],
      answer: 0,
      explanation: 'NFIB v. Sebelius made it optional.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'CHIP covers:',
      choices: [
        { text: 'Children in families with incomes too high for Medicaid but too low for private insurance', why: 'Correct.' },
        { text: 'All children regardless of income', why: 'No.' },
        { text: 'Adults over 65', why: 'Medicare.' },
        { text: 'Veterans’ children only', why: 'No.' },
        { text: 'Incarcerated youth', why: 'No.' },
      ],
      answer: 0,
      explanation: '1997, Balanced Budget Act.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which Supreme Court case established that failing to provide adequate medical care to prisoners is cruel and unusual punishment?',
      choices: [
        { text: 'Estelle v. Gamble', why: 'Correct.' },
        { text: 'NFIB v. Sebelius', why: 'ACA Medicaid expansion.' },
        { text: 'Roe v. Wade', why: 'No.' },
        { text: 'Tarasoff', why: 'Duty to warn.' },
        { text: 'Cruzan', why: 'Right to refuse treatment.' },
      ],
      answer: 0,
      explanation: '8th Amendment.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which is a direct health care delivery system rather than an insurance program?',
      choices: [
        { text: 'Indian Health Service', why: 'Correct.' },
        { text: 'Medicare', why: 'Insurance.' },
        { text: 'Medicaid', why: 'Insurance.' },
        { text: 'CHIP', why: 'Insurance.' },
        { text: 'Workers’ compensation', why: 'Insurance.' },
      ],
      answer: 0,
      explanation: 'Also VA and prison care.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Workers’ compensation is best described as:',
      choices: [
        { text: 'A state-based, employer-funded, no-fault insurance for work injuries', why: 'Correct.' },
        { text: 'A federal program funded by payroll taxes', why: 'No.' },
        { text: 'Employee-funded fault-based insurance', why: 'No.' },
        { text: 'Part of Medicare', why: 'No.' },
        { text: 'Only for federal employees', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Medical care + wage replacement.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Under the ACA, young adults may stay on a parent’s health plan until age:',
      choices: [
        { text: '26', why: 'Correct.' },
        { text: '18', why: 'No.' },
        { text: '21', why: 'No.' },
        { text: '24', why: 'No.' },
        { text: '30', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Dependent coverage provision.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 78-year-old woman on traditional Medicare is hospitalized 4 days for a hip fracture, then needs 3 weeks of skilled rehab. Which part pays for the rehab?',
      choices: [
        { text: 'Part A (skilled nursing facility after a qualifying stay)', why: 'Correct.' },
        { text: 'Part B', why: 'Outpatient.' },
        { text: 'Part D', why: 'Drugs.' },
        { text: 'Medicaid only', why: 'Not needed.' },
        { text: 'Not covered', why: 'SNF covered.' },
      ],
      answer: 0,
      explanation: '3-day inpatient stay required.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem: 'An 84-year-old with advanced dementia needs permanent help with bathing, dressing and eating in a nursing home. She has exhausted her savings. Who pays?',
      choices: [
        { text: 'Medicaid', why: 'Correct. Custodial long-term care.' },
        { text: 'Medicare Part A', why: 'Skilled, short-term only.' },
        { text: 'Medicare Part B', why: 'No.' },
        { text: 'Medigap', why: 'No.' },
        { text: 'Workers’ comp', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Medicare doesn’t cover custodial care.',
      omm: false,
    },
    {
      id: 'c3',
      stem: 'A 67-year-old with Medicare Advantage is told his MRI for back pain was denied because it was not approved in advance. What happened?',
      choices: [
        { text: 'Failure to obtain prior authorization', why: 'Correct.' },
        { text: 'He has reached his OOP max', why: 'Would be covered.' },
        { text: 'MRIs are never covered', why: 'No.' },
        { text: 'Medigap should have paid', why: 'Not with MA.' },
        { text: 'Part D denied it', why: 'Drugs.' },
      ],
      answer: 0,
      explanation: 'MA plans use prior auths heavily.',
      omm: false,
    },
    {
      id: 'c4',
      stem: 'A patient has a $1,000 deductible, 20% coinsurance and a $4,000 OOP max. In January he has a $6,000 (allowed) procedure. What does he pay?',
      choices: [
        { text: '$2,000', why: 'Correct. $1,000 + 20% of $5,000.' },
        { text: '$1,200', why: '20% of total only.' },
        { text: '$1,000', why: 'Deductible only.' },
        { text: '$4,000', why: 'OOP max not reached.' },
        { text: '$6,000', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Deductible first, then coinsurance.',
      omm: false,
    },
    {
      id: 'c5',
      stem: 'A 35-year-old working adult in Mississippi earns 80% of the FPL, too much for the state’s Medicaid limit for adults. She finds she doesn’t qualify for marketplace subsidies either. Why?',
      choices: [
        { text: 'She falls into the coverage gap of a non-expansion state', why: 'Correct.' },
        { text: 'She earns too much for subsidies', why: 'Too little.' },
        { text: 'The ACA was repealed', why: 'No.' },
        { text: 'Mississippi expanded Medicaid', why: 'It hasn’t.' },
        { text: 'She must enroll in CHIP', why: 'Children.' },
      ],
      answer: 0,
      explanation: 'Subsidies start at 100% FPL.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem: 'A 52-year-old with ALS is newly approved for Social Security disability. When does his Medicare begin?',
      choices: [
        { text: 'Immediately upon SSDI entitlement (no 24-month wait)', why: 'Correct.' },
        { text: 'After 24 months', why: 'Other disabilities.' },
        { text: 'At age 65', why: 'No.' },
        { text: '4th month of dialysis', why: 'ESRD.' },
        { text: 'Never', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Lecture lists ALS with ESRD.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem: 'A 66-year-old retiree who had no employer coverage skipped Part B enrollment and signs up 3 years later. What happens?',
      choices: [
        { text: 'A late enrollment penalty is added to his Part B premium, usually for life', why: 'Correct.' },
        { text: 'No consequence', why: 'Penalty applies.' },
        { text: 'He loses Part A', why: 'No.' },
        { text: 'He must enroll in Medicaid', why: 'No.' },
        { text: 'One-time fine', why: 'Ongoing.' },
      ],
      answer: 0,
      explanation: '10% per 12 months late.',
      omm: false,
    },
    {
      id: 'c8',
      stem: 'A 59-year-old warehouse worker strains his back lifting at work. Exam: L5 FRS(L), left SI restriction, paraspinal spasm, no neurologic deficit. He wants OMT and asks who pays. Best answer?',
      choices: [
        { text: 'Workers’ compensation covers work-related injury care, including appropriate OMT, under a no-fault system', why: 'Correct.' },
        { text: 'Medicare Part B', why: 'He is 59 without disability.' },
        { text: 'Only he can pay out of pocket', why: 'No.' },
        { text: 'He must prove employer fault first', why: 'No-fault.' },
        { text: 'CHIP', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Document the work relationship.',
      omm: true,
    },
  ],
}
