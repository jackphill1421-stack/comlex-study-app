// Source: POP HEALTH › Week 3, Module 4, Injury and Violence Prevention, Dr Hall.pptx — David Hall, EdD, CHP, NRP (45 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const zvSvg = `<svg viewBox="0 0 680 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Haddon matrix for injury prevention, using a motor vehicle crash. Rows are phases: pre-event, event and post-event. Columns are the host (person), the agent or vehicle, the physical environment and the social environment. Pre-event: sober, rested, licensed driver with graduated licensing; brakes, lights, crash-avoidance technology; road design, lighting, signage; drunk-driving laws (0.08 BAC), ignition interlocks, speed enforcement. Event: seat belt and child seat use; airbags, crumple zones; guardrails, breakaway poles; primary-enforcement seat belt laws, helmet laws. Post-event: the person’s health and age; fuel-system integrity, crash notification; EMS access and trauma systems; trauma system funding and rehabilitation. On the right, the social-ecological model as nested rings: individual, relationship, community and societal levels, the framework CDC uses for violence prevention; prevention works best when strategies act at several levels at once and make the safe choice the default.">
<style>.zv-t{fill:var(--ink);font-size:13px;font-weight:700}.zv-h{fill:var(--ink);font-size:10.2px;font-weight:700}.zv-v{fill:var(--ink);font-size:9.2px}.zv-s{fill:var(--muted);font-size:9.2px}</style>
<defs><marker id="zv-ar" viewBox="0 0 8 8" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker><marker id="zv-bar" viewBox="0 0 8 8" markerWidth="9" markerHeight="9" refX="4" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M4,0 L4,8" stroke="var(--c1)" stroke-width="2.4"/></marker></defs>
<text class="zv-t" x="340" y="18" text-anchor="middle">Injury is predictable: the Haddon matrix (MVC) and the social-ecological model</text>
<rect x="14" y="32" width="68" height="22" rx="4" fill="var(--paper)" stroke="var(--line)" stroke-width="1"/>
<text class="zv-h" x="48.0" y="47" text-anchor="middle">Phase</text>
<rect x="84" y="32" width="92" height="22" rx="4" fill="var(--fill2)" stroke="var(--line)" stroke-width="1"/>
<text class="zv-h" x="130.0" y="47" text-anchor="middle">Host (person)</text>
<rect x="178" y="32" width="92" height="22" rx="4" fill="var(--fill2)" stroke="var(--line)" stroke-width="1"/>
<text class="zv-h" x="224.0" y="47" text-anchor="middle">Agent/vehicle</text>
<rect x="272" y="32" width="92" height="22" rx="4" fill="var(--fill2)" stroke="var(--line)" stroke-width="1"/>
<text class="zv-h" x="318.0" y="47" text-anchor="middle">Physical env.</text>
<rect x="366" y="32" width="92" height="22" rx="4" fill="var(--fill2)" stroke="var(--line)" stroke-width="1"/>
<text class="zv-h" x="412.0" y="47" text-anchor="middle">Social env.</text>
<rect x="14" y="58" width="68" height="42" rx="4" fill="var(--fill5)" stroke="var(--line)" stroke-width="1"/>
<text class="zv-h" x="48" y="83" text-anchor="middle">Pre-event</text>
<rect x="84" y="58" width="92" height="42" rx="4" fill="var(--paper)" stroke="var(--line)" stroke-width="1"/>
<text class="zv-v" x="130" y="76" text-anchor="middle">Sober, rested</text>
<text class="zv-v" x="130" y="90" text-anchor="middle">teen GDL</text>
<rect x="178" y="58" width="92" height="42" rx="4" fill="var(--paper)" stroke="var(--line)" stroke-width="1"/>
<text class="zv-v" x="224" y="76" text-anchor="middle">Brakes, lights,</text>
<text class="zv-v" x="224" y="90" text-anchor="middle">crash avoid.</text>
<rect x="272" y="58" width="92" height="42" rx="4" fill="var(--paper)" stroke="var(--line)" stroke-width="1"/>
<text class="zv-v" x="318" y="76" text-anchor="middle">Road design,</text>
<text class="zv-v" x="318" y="90" text-anchor="middle">lighting</text>
<rect x="366" y="58" width="92" height="42" rx="4" fill="var(--paper)" stroke="var(--line)" stroke-width="1"/>
<text class="zv-v" x="412" y="76" text-anchor="middle">0.08 BAC,</text>
<text class="zv-v" x="412" y="90" text-anchor="middle">interlocks</text>
<rect x="14" y="104" width="68" height="42" rx="4" fill="var(--fill1)" stroke="var(--line)" stroke-width="1"/>
<text class="zv-h" x="48" y="129" text-anchor="middle">Event</text>
<rect x="84" y="104" width="92" height="42" rx="4" fill="var(--paper)" stroke="var(--line)" stroke-width="1"/>
<text class="zv-v" x="130" y="122" text-anchor="middle">Seat belt,</text>
<text class="zv-v" x="130" y="136" text-anchor="middle">car seat use</text>
<rect x="178" y="104" width="92" height="42" rx="4" fill="var(--paper)" stroke="var(--line)" stroke-width="1"/>
<text class="zv-v" x="224" y="122" text-anchor="middle">Airbags,</text>
<text class="zv-v" x="224" y="136" text-anchor="middle">crumple zones</text>
<rect x="272" y="104" width="92" height="42" rx="4" fill="var(--paper)" stroke="var(--line)" stroke-width="1"/>
<text class="zv-v" x="318" y="122" text-anchor="middle">Guardrails,</text>
<text class="zv-v" x="318" y="136" text-anchor="middle">breakaway</text>
<rect x="366" y="104" width="92" height="42" rx="4" fill="var(--paper)" stroke="var(--line)" stroke-width="1"/>
<text class="zv-v" x="412" y="122" text-anchor="middle">Primary belt,</text>
<text class="zv-v" x="412" y="136" text-anchor="middle">helmet laws</text>
<rect x="14" y="150" width="68" height="42" rx="4" fill="var(--fill3)" stroke="var(--line)" stroke-width="1"/>
<text class="zv-h" x="48" y="175" text-anchor="middle">Post-event</text>
<rect x="84" y="150" width="92" height="42" rx="4" fill="var(--paper)" stroke="var(--line)" stroke-width="1"/>
<text class="zv-v" x="130" y="168" text-anchor="middle">Age, health,</text>
<text class="zv-v" x="130" y="182" text-anchor="middle">comorbidity</text>
<rect x="178" y="150" width="92" height="42" rx="4" fill="var(--paper)" stroke="var(--line)" stroke-width="1"/>
<text class="zv-v" x="224" y="168" text-anchor="middle">Fuel system,</text>
<text class="zv-v" x="224" y="182" text-anchor="middle">auto-notify</text>
<rect x="272" y="150" width="92" height="42" rx="4" fill="var(--paper)" stroke="var(--line)" stroke-width="1"/>
<text class="zv-v" x="318" y="168" text-anchor="middle">EMS access,</text>
<text class="zv-v" x="318" y="182" text-anchor="middle">trauma center</text>
<rect x="366" y="150" width="92" height="42" rx="4" fill="var(--paper)" stroke="var(--line)" stroke-width="1"/>
<text class="zv-v" x="412" y="168" text-anchor="middle">Trauma system</text>
<text class="zv-v" x="412" y="182" text-anchor="middle">funding, rehab</text>
<text class="zv-s" x="14" y="216" text-anchor="start">Haddon: injury = energy transfer to a host; intervene in any cell. Passive (automatic)</text>
<text class="zv-s" x="14" y="229" text-anchor="start">protections like airbags beat ones that need repeated behavior change.</text>
<circle cx="568" cy="140" r="98" fill="var(--fill4)" stroke="var(--line)"/>
<circle cx="568" cy="140" r="76" fill="var(--fill2)" stroke="var(--line)"/>
<circle cx="568" cy="140" r="54" fill="var(--fill5)" stroke="var(--line)"/>
<circle cx="568" cy="140" r="30" fill="var(--fill1)" stroke="var(--line)"/>
<text class="zv-v" x="568" y="144" text-anchor="middle">Individual</text>
<text class="zv-v" x="568" y="102" text-anchor="middle">Relationship</text>
<text class="zv-v" x="568" y="80" text-anchor="middle">Community</text>
<text class="zv-v" x="568" y="58" text-anchor="middle">Societal</text>
<text class="zv-h" x="568" y="254" text-anchor="middle">Social-ecological model (CDC)</text>
<rect x="14" y="246" width="446" height="166" rx="8" fill="var(--paper)" stroke="var(--line)" stroke-width="1"/>
<text class="zv-h" x="24" y="264" text-anchor="start">Evidence-based strategies (lecture)</text>
<text class="zv-h" x="24" y="284" text-anchor="start">MVC</text>
<text class="zv-v" x="90" y="284" text-anchor="start">belts, primary enforcement, 0.08 BAC, GDL, interlocks</text>
<text class="zv-h" x="24" y="302" text-anchor="start">Falls</text>
<text class="zv-v" x="90" y="302" text-anchor="start">strength/gait/balance (−13%), OT home mods (−36%), med review</text>
<text class="zv-h" x="24" y="320" text-anchor="start">Drowning</text>
<text class="zv-v" x="90" y="320" text-anchor="start">4-sided pool fence (−70–80%), swim lessons ≥1 y, touch supervision</text>
<text class="zv-h" x="24" y="338" text-anchor="start">Overdose</text>
<text class="zv-v" x="90" y="338" text-anchor="start">PDMP, safe prescribing, naloxone, MOUD, harm reduction</text>
<text class="zv-h" x="24" y="356" text-anchor="start">Suicide</text>
<text class="zv-v" x="90" y="356" text-anchor="start">lethal means counseling, PHQ-9/C-SSRS, safety plan, 988</text>
<text class="zv-h" x="24" y="374" text-anchor="start">Violence</text>
<text class="zv-v" x="90" y="374" text-anchor="start">home visiting (−39% maltreatment), SEL, greening lots</text>
<text class="zv-h" x="24" y="392" text-anchor="start">Alcohol</text>
<text class="zv-v" x="90" y="392" text-anchor="start">SBIRT: screen → brief intervention → referral</text>
<rect x="470" y="270" width="196" height="142" rx="8" fill="var(--fill3)" stroke="var(--line)" stroke-width="1"/>
<text class="zv-h" x="480" y="288" text-anchor="start">In the visit</text>
<text class="zv-v" x="480" y="306" text-anchor="start">Say "injury," not "accident"</text>
<text class="zv-v" x="480" y="321" text-anchor="start">EHR prompts for screening</text>
<text class="zv-v" x="480" y="336" text-anchor="start">Brief counseling + MI</text>
<text class="zv-v" x="480" y="351" text-anchor="start">Concrete, actionable steps</text>
<text class="zv-v" x="480" y="366" text-anchor="start">Refer: community programs</text>
<text class="zv-v" x="480" y="381" text-anchor="start">(Tai Chi, Stepping On), OT,</text>
<text class="zv-v" x="480" y="396" text-anchor="start">behavioral health, IPV services</text>
</svg>`

export default {
  summary: [
    'Injuries and violence are **preventable, not "accidents."** **Unintentional injury is the #1 cause of death at ages 1–44**. There are ~224,000 unintentional injury deaths/yr, >28 million injury ED visits, and **>$4.2 trillion/yr** in medical costs and lost productivity. Yet only **1 in 5 adults** gets injury-prevention counseling at visits, so clinical encounters are an underused opportunity.',
    'Major categories: **motor vehicle crashes** (speeding, alcohol, no restraints, teen and older drivers; AI/AN highest rates; males 2×), **falls** (leading nonfatal injury; **1 in 4 adults ≥65** fall each year; gait, meds, vision, home hazards), **drowning** (#1 injury death at **ages 1–4**; supervision, alcohol, epilepsy), **poisoning/overdose** (93% drug overdoses; **fentanyl**), **suicide** (#2 cause at 10–34), **youth violence** (homicide is the leading cause of death for Black youth 10–24), **IPV**.',
    'Framework: the **social-ecological model** (individual, relationship, community, societal), **primary/secondary/tertiary prevention**, and **changing the context to make healthy choices the default**. Routinely assess: substance use, mental health, fall risk, IPV, **access to lethal means**, driving, home hazards, child supervision.',
    'Evidence-based strategies: **MVC** (seat belt laws, primary enforcement, **0.08 BAC**, **graduated licensing**, ignition interlocks); **falls** (strength/gait/balance exercise −13%, **OT home modification −36%**, medication review, vision, footwear); **drowning** (**4-sided pool fencing −70–80%**, swim lessons ≥1 yr, touch supervision, CPR); **overdose** (PDMP, safe prescribing, **naloxone**, **MOUD**, harm reduction); **suicide** (lethal means counseling, PHQ-9/C-SSRS, safety planning); **violence** (home visiting −39% maltreatment, SEL, greening vacant lots).',
    'In practice: embed screening (**EHR prompts**), brief counseling with **motivational interviewing**, concrete steps, referral to community programs; **SBIRT** for alcohol (reduces violence, injuries and readmissions). Partner with public health, schools, social services, behavioral health. Barriers: time, training, reimbursement, community resources. Prevention is cost-effective (**QALYs**), and the **ACA** covers recommended preventive services.',
  ],
  sections: [
    {
      id: 'burden',
      title: 'The burden of injury and violence',
      nodes: [
        {
          type: 'list',
          items: [
            'Injuries and violence **are preventable, not "accidents"** (the word implies chance and discourages prevention). They are a **leading cause of death for ages 1–44** and generate massive health care, social and economic costs.',
            '**Clinical settings are underused for prevention:** Haegerich et al. (Lancet 2014) found only **1 in 5 adults** receives injury-prevention counseling during visits.',
            '**Mortality (CDC WISQARS):** ~224,000 deaths/yr; **unintentional injury is #1 for ages 1–44**. Leading mechanisms: falls, motor vehicle crashes, struck by/against, poisoning/overdose, firearms. **Economic burden >$4.2 trillion/yr**.',
            '**Nonfatal burden:** >**28 million ED visits/yr**; leads to chronic pain, disability, behavioral health sequelae and more health care use. Drowning, falls and violence have high hospitalization rates relative to other mechanisms.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Reading the mortality numbers',
          items: [
            '~224,000 matches **unintentional** injury deaths. Counting **all intents** (adding suicide and homicide), US injury deaths exceed ~300,000/yr.',
            'Among **fatal** unintentional injuries, **poisoning (drug overdose) is now the #1 mechanism**, followed by motor vehicle crashes and falls (falls lead among adults ≥65). Falls are the **#1 cause of nonfatal** injury.',
          ],
          beyondLecture: true,
        },
        { type: 'svg', title: 'Haddon matrix, social-ecological model, and prevention strategies', svg: zvSvg },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why injury is predictable: Haddon’s energy model',
          text: 'William Haddon reframed injury as **damage from a transfer of energy** (mechanical, thermal, chemical, electrical) that exceeds tissue tolerance. That makes injury a **disease with an agent**, like infection, so it can be analyzed by **host, agent/vehicle and environment** across **pre-event, event and post-event** phases (the Haddon matrix). Each cell is a place to intervene. **Passive** measures that protect people automatically (airbags, pool fences, child-resistant caps) work better than those requiring repeated individual behavior.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'categories',
      title: 'Major injury and violence categories',
      nodes: [
        {
          type: 'table',
          title: 'Motor vehicle crashes',
          head: ['Aspect', 'Details'],
          rows: [
            ['**Burden**', '**36,560 deaths (2018)**; rates high compared with peer nations'],
            ['**Risk factors**', '**Speeding**, **alcohol-impaired driving**, **non-use of restraints**, **teen drivers**, **older adult fragility**'],
            ['**Disparities**', '**Highest death rates in American Indian/Alaska Native** populations; **males ~2×** female mortality; rural states highest'],
          ],
        },
        { type: 'slide', n: 10, caption: 'Age-adjusted motor vehicle death rates by race/ethnicity and sex, US 2018: American Indian/Alaska Native males have by far the highest rates; male rates exceed female rates in every group (CDC WISQARS; Maxcy-Rosenau-Last ch. 170).', identify: ['AI/AN highest', 'Male > female', 'Race/ethnicity groups'] },
        { type: 'slide', n: 11, caption: 'Age-adjusted motor vehicle death rates by state, 2018: highest across the rural South and Mountain West, including Mississippi (CDC WISQARS).', identify: ['Mississippi', 'Rural South', 'Mountain West', 'Northeast lower'] },
        {
          type: 'table',
          title: 'Falls across the lifespan',
          head: ['Aspect', 'Details'],
          rows: [
            ['**Burden**', '**Leading cause of nonfatal injury** for nearly all age groups; adults ≥65: **1 in 4 fall each year**, **>31,000 deaths (2017)**, **~$50 billion** medical costs/yr'],
            ['**Risk factors**', '**Gait/balance impairment**; **medications** (psychoactive, opioids; also sedatives, antihypertensives causing orthostasis, anticholinergics); **vision impairment**; **home hazards**'],
          ],
        },
        { type: 'slide', n: 13, caption: 'Fall deaths and death rates by age group, US 2001–2017: deaths among adults ≥65 rose steadily (blue bars) and account for most fall deaths; rates rise sharply with age (CDC WISQARS).', identify: ['Fatal falls ≥65', 'Fatal falls <65', 'Rising trend'] },
        {
          type: 'table',
          title: 'Drowning, poisoning and burns',
          head: ['Category', 'Burden', 'Risk factors'],
          rows: [
            ['**Drowning**', '~372,000 deaths/yr globally (older WHO estimate; recent ~236,000); **#1 cause of injury death at ages 1–4**', 'Lack of supervision, inability to swim, **alcohol**, natural water hazards, **epilepsy** (strong association)'],
            ['**Poisoning/overdose**', 'Rate rose **9.19 → 23.13/100k (2002–2017)**; **93% are drug overdoses**; **synthetic opioids (illicit fentanyl)** drive recent increases', '**Polysubstance use**, **high-dose opioid prescribing**, mental health comorbidity, socioeconomic stressors'],
            ['**Fire/burns**', 'Highest death rates in the Southeast, including Mississippi (slide 20 map)', 'Smoking, no working smoke alarm, older adults and young children, poverty and older housing'],
          ],
        },
        { type: 'slide', n: 16, caption: 'Risk factors for unintentional poisoning among adolescents and adults, organized by social-ecological level (individual, relationship, community, societal) (Maxcy-Rosenau-Last ch. 174).', identify: ['Individual factors', 'Relationship factors', 'Community factors', 'Societal factors'] },
        { type: 'slide', n: 20, caption: 'Fire/flame death rates per 100,000 (age adjusted), US 2017: highest across the Southeast and Plains, including Mississippi (CDC WISQARS; Maxcy-Rosenau-Last ch. 172).', identify: ['Southeast highest', 'Mississippi'] },
        {
          type: 'table',
          title: 'Violence',
          head: ['Type', 'Burden', 'Risk factors', 'Protective factors'],
          rows: [
            ['**Self-directed (suicide)**', '**48,000+ suicides (2018)**; **#2 cause of death at ages 10–34**; >1.4 million nonfatal attempts/yr', 'Mental illness, substance use, **access to lethal means**, social isolation, **adverse childhood experiences (ACEs)**', 'Connectedness, effective mental health care'],
            ['**Youth violence**', '**Homicide is the leading cause of death for Black youth 10–24**', 'Community disadvantage, peer violence, family conflict, substance use', '**Connectedness**, **school engagement**, prosocial peers'],
            ['**Intimate partner violence (IPV)**', 'Common across the lifespan; consequences: **PTSD, depression, chronic pain, reproductive complications**', 'Prior trauma, substance use, economic stress, gender-inequitable norms', 'Healthy relationship skills, economic supports'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'IPV prevalence on slide 19',
          text: 'Slide 19 says "1 in 3 women and 1 in 3 men" experience IPV in their lifetime. CDC NISVS estimates about **2 in 5 women (~41%) and 1 in 4 men (~26%)** experience physical or sexual violence or stalking by an intimate partner. The burden is substantial for both but **higher and more severe for women**: they are more likely to be injured or killed.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'prevention',
      title: 'Evidence-based prevention strategies',
      nodes: [
        { type: 'slide', n: 25, caption: 'Public health framework: the social-ecological model (individual, relationship, community, societal), primary/secondary/tertiary prevention, and changing the context to make healthy choices the default (CDC).', identify: ['Individual', 'Relationship', 'Community', 'Societal'] },
        {
          type: 'table',
          title: 'Strategies by category (lecture)',
          head: ['Category', 'Evidence-based strategies'],
          rows: [
            ['**Motor vehicle**', 'Seat belt laws (reduce fatalities ~35% in children); **primary enforcement** belt laws (~8% fewer injuries); **0.08 BAC** laws (~7% fewer fatalities); **graduated driver licensing**; **ignition interlock** devices'],
            ['**Falls**', '**Exercise** (strength, gait, balance) → **13%** fewer falls; **OT-led home modifications** → **36%** fewer; **medication review** (reduce psychoactive meds); vision correction; footwear'],
            ['**Drowning**', '**4-sided pool fencing** (risk ↓ 70–80%); **swim lessons for children ≥1 yr**; life jackets; **"touch supervision"** for toddlers; caregiver **CPR** training'],
            ['**Overdose**', '**Prescription Drug Monitoring Program (PDMP)**; safe opioid prescribing; **naloxone** distribution; **MOUD** (buprenorphine, methadone); **harm reduction** (syringe services, fentanyl test strips); linkage to behavioral health'],
            ['**Suicide**', '**Lethal means counseling**; screening (**PHQ-9, C-SSRS**); **safety planning**; treat underlying mental illness; crisis resources (**988**); community connectedness programs'],
            ['**Violence**', '**Early childhood home visitation** (maltreatment ↓ 39%); **school-based social-emotional learning** (violence ↓ 15–29%); **therapeutic foster care** (violent crime ↓ 72%); community: business improvement districts, **greening vacant lots**, youth employment'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'High-yield prevention facts',
          items: [
            '**Falls:** CDC **STEADI** (screen, assess, intervene); "Stepping On," **Tai Chi**; **vitamin D is not recommended** to prevent falls in community-dwelling older adults (USPSTF 2024); stop or reduce benzodiazepines, sedative-hypnotics, anticholinergics.',
            '**Children:** rear-facing car seat as long as possible (at least to age 2), booster until the belt fits (~4′9″, 8–12 yr), back seat until 13; water heater ≤120 °F; smoke alarms; safe firearm storage (locked, unloaded, ammunition separate).',
            '**Naloxone** reverses opioid respiratory depression; **buprenorphine** can be prescribed by any DEA-registered prescriber (X-waiver eliminated in 2023).',
            '**IPV**: USPSTF recommends screening **women of reproductive age**; interview the patient **alone**, document, and refer to advocacy services; mandatory reporting rules vary by state (child and elder abuse must be reported).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'clinical',
      title: 'Integrating prevention into clinical care',
      nodes: [
        {
          type: 'table',
          title: 'Clinical risk identification and workflow',
          head: ['Step', 'Details'],
          rows: [
            ['**Assess routinely**', 'Substance use; mental health symptoms; fall risk; **IPV indicators**; **access to lethal means**; driving behaviors; home safety hazards; child supervision patterns'],
            ['**Embed screening**', 'Use **EHR prompts**'],
            ['**Brief counseling**', 'Frame injuries as preventable, not "accidents"; use **motivational interviewing**; give **concrete, actionable** recommendations; address barriers and provide resources'],
            ['**Refer**', 'Community programs; partner with public health departments, community organizations, schools, social services, **law enforcement (when appropriate)**, injury prevention coalitions, **behavioral health**'],
          ],
        },
        {
          type: 'table',
          title: 'SBIRT (Screening, Brief Intervention, Referral to Treatment)',
          head: ['Component', 'Purpose'],
          rows: [
            ['**Screening (S)**', 'Identify unhealthy alcohol use (e.g., **AUDIT-C**, single-question screen)'],
            ['**Brief intervention (BI)**', 'A short **MI-style conversation** with risky drinkers: feedback, advice, goal setting'],
            ['**Referral to treatment (RT)**', 'Refer those with **dependence (alcohol use disorder)** to specialty treatment'],
            ['**Outcome**', '**Reduces violence, injuries and readmissions**; especially valuable in trauma centers and EDs'],
          ],
        },
        {
          type: 'list',
          items: [
            '**Implementation barriers:** time constraints; lack of training in injury prevention; limited reimbursement for counseling; insufficient community resources for referral.',
            '**Prevention is cost-effective:** program value measured in **QALYs** (life-years saved weighted for quality); strong return on investment.',
            '**ACA opportunities:** coverage of recommended preventive services; support for health IT; meaningful-use incentives for screening; emphasis on health promotion and wellness.',
            '**Future directions:** **trauma-informed care**; address SDOH; strengthen surveillance for rapid response; scale up community prevention programs.',
          ],
        },
        {
          type: 'table',
          title: 'Case scenario: a 72-year-old woman presents after a fall',
          head: ['Action', 'Details'],
          rows: [
            ['**Assess fall risk factors**', 'Medications, vision, gait (Timed Up and Go, orthostatic vitals)'],
            ['**Brief counseling**', 'Falls are preventable; set concrete goals'],
            ['**Refer**', 'Community fall-prevention program (**Tai Chi**, **Stepping On**)'],
            ['**Coordinate**', '**OT home safety assessment**'],
            ['**Follow up**', '4–6 weeks'],
          ],
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'OMM in fall and injury prevention',
          items: [
            'Older adults with gait and balance problems often have **somatic dysfunction** (restricted hips, sacrum, lumbar spine, ankles) that limits mobility; OMT plus balance training can improve gait mechanics and confidence.',
            'Always **rule out fracture and osteoporosis** before treatment after a fall; avoid **HVLA** in osteoporosis and use **indirect, gentle** techniques (counterstrain, myofascial release, muscle energy) instead.',
            'Chronic pain after injury (e.g., whiplash) responds to OMT as part of **tertiary prevention** of disability.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'What is the leading cause of death for Americans aged 1–44?',
      choices: [
        { text: 'Unintentional injury', why: 'Correct.' },
        { text: 'Cancer', why: 'Leads in older adults.' },
        { text: 'Heart disease', why: 'Older adults.' },
        { text: 'Homicide', why: 'Lower overall.' },
        { text: 'Infection', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Lecture: #1 at 1–44.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Why does the lecture avoid the term "accident"?',
      choices: [
        { text: 'Injuries are predictable and preventable', why: 'Correct.' },
        { text: 'It is a legal term', why: 'No.' },
        { text: 'It overstates severity', why: 'No.' },
        { text: 'Insurance requires it', why: 'No.' },
        { text: 'It only applies to MVCs', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Implies chance.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which intervention produced the largest reduction in falls in the lecture?',
      choices: [
        { text: 'OT-led home modifications (~36%)', why: 'Correct.' },
        { text: 'Exercise programs (~13%)', why: 'Smaller.' },
        { text: 'Vitamin D supplementation', why: 'Not effective in community adults.' },
        { text: 'Hip protectors', why: 'Not discussed.' },
        { text: 'Bed rest', why: 'Harmful.' },
      ],
      answer: 0,
      explanation: 'Home modification.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'What is the leading cause of injury death for children aged 1–4?',
      choices: [
        { text: 'Drowning', why: 'Correct.' },
        { text: 'Motor vehicle crash', why: 'Older children.' },
        { text: 'Falls', why: 'Nonfatal mostly.' },
        { text: 'Burns', why: 'Lower.' },
        { text: 'Poisoning', why: 'Lower.' },
      ],
      answer: 0,
      explanation: 'Pool fencing, supervision.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Four-sided pool fencing reduces drowning risk by about:',
      choices: [
        { text: '70–80%', why: 'Correct.' },
        { text: '5%', why: 'No.' },
        { text: '20%', why: 'No.' },
        { text: '100%', why: 'No.' },
        { text: '36%', why: 'Home mods for falls.' },
      ],
      answer: 0,
      explanation: 'Isolates the pool from the house.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'What fraction of poisoning deaths are drug overdoses?',
      choices: [
        { text: '93%', why: 'Correct.' },
        { text: '25%', why: 'No.' },
        { text: '50%', why: 'No.' },
        { text: '10%', why: 'No.' },
        { text: '75%', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Synthetic opioids drive increases.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which is NOT an evidence-based motor vehicle injury strategy in the lecture?',
      choices: [
        { text: 'Raising the speed limit', why: 'Correct. Speed is a risk factor.' },
        { text: 'Graduated driver licensing', why: 'Strategy.' },
        { text: 'Ignition interlocks', why: 'Strategy.' },
        { text: '0.08 BAC laws', why: 'Strategy.' },
        { text: 'Primary enforcement seat belt laws', why: 'Strategy.' },
      ],
      answer: 0,
      explanation: 'Speeding increases crashes.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'SBIRT is used primarily to address:',
      choices: [
        { text: 'Unhealthy alcohol use', why: 'Correct.' },
        { text: 'Falls', why: 'STEADI.' },
        { text: 'Drowning', why: 'No.' },
        { text: 'Burns', why: 'No.' },
        { text: 'Hypertension', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Reduces violence, injuries, readmissions.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The four levels of the social-ecological model are:',
      choices: [
        { text: 'Individual, relationship, community, societal', why: 'Correct.' },
        { text: 'Host, agent, environment, vector', why: 'Epidemiologic triad.' },
        { text: 'Pre-event, event, post-event, recovery', why: 'Haddon phases.' },
        { text: 'Primary, secondary, tertiary, quaternary', why: 'Prevention.' },
        { text: 'Federal, state, county, city', why: 'Government.' },
      ],
      answer: 0,
      explanation: 'CDC violence prevention framework.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Homicide is the leading cause of death for which group?',
      choices: [
        { text: 'Black youth aged 10–24', why: 'Correct.' },
        { text: 'Adults ≥65', why: 'No.' },
        { text: 'Children 1–4', why: 'Drowning.' },
        { text: 'All adults 25–44', why: 'Unintentional injury.' },
        { text: 'Women of reproductive age', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Youth violence slide.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Early childhood home visitation programs reduce child maltreatment by about:',
      choices: [
        { text: '39%', why: 'Correct.' },
        { text: '5%', why: 'No.' },
        { text: '72%', why: 'Therapeutic foster care (violent crime).' },
        { text: '13%', why: 'Exercise (falls).' },
        { text: '90%', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Violence prevention.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which is an overdose prevention strategy listed in the lecture?',
      choices: [
        { text: 'Naloxone distribution', why: 'Correct.' },
        { text: 'Pool fencing', why: 'Drowning.' },
        { text: 'Graduated licensing', why: 'MVC.' },
        { text: 'Greening vacant lots', why: 'Violence.' },
        { text: 'Footwear optimization', why: 'Falls.' },
      ],
      answer: 0,
      explanation: 'Also PDMP, MOUD, harm reduction.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 72-year-old woman presents after a fall at home. She takes zolpidem nightly, has cataracts, and uses throw rugs. Timed Up and Go 15 s. X-ray negative. Best comprehensive plan?',
      choices: [
        { text: 'Taper zolpidem, refer for cataract evaluation, OT home safety assessment, community balance program (e.g., Tai Chi), follow up in 4–6 weeks', why: 'Correct.' },
        { text: 'Reassure and discharge', why: 'Misses risk factors.' },
        { text: 'Add a second sleep aid', why: 'Worsens risk.' },
        { text: 'Restrict her to bed rest', why: 'Deconditioning.' },
        { text: 'Start vitamin D alone', why: 'Not sufficient.' },
      ],
      answer: 0,
      explanation: 'Lecture case scenario.',
      omm: false,
    },
    {
      id: 'c2',
      stem: 'A 34-year-old woman has recurrent ED visits for "falls," with bruises in various stages on her upper arms. Her partner answers questions for her. Best next step?',
      choices: [
        { text: 'Interview her alone, screen for IPV, assess safety, and offer resources', why: 'Correct.' },
        { text: 'Ask the partner to explain', why: 'Unsafe.' },
        { text: 'Report to police without her consent in all states', why: 'Rules vary for adults.' },
        { text: 'Order a bleeding workup only', why: 'Misses pattern.' },
        { text: 'Discharge with ice packs', why: 'No.' },
      ],
      answer: 0,
      explanation: 'IPV indicators.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem: 'A 45-year-old with chronic back pain on high-dose oxycodone was found unresponsive last month. Which prevention measures fit the lecture?',
      choices: [
        { text: 'Check the PDMP, prescribe naloxone, taper safely, and offer MOUD if OUD is present', why: 'Correct.' },
        { text: 'Abruptly stop opioids', why: 'Risk of overdose/withdrawal.' },
        { text: 'Increase the dose', why: 'No.' },
        { text: 'Add a benzodiazepine', why: 'Dangerous combination.' },
        { text: 'No changes', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Overdose prevention.',
      omm: false,
    },
    {
      id: 'c4',
      stem: 'Parents of a 2-year-old are installing a backyard pool. Which counseling is most effective?',
      choices: [
        { text: 'Install 4-sided fencing isolating the pool, plus touch supervision and caregiver CPR', why: 'Correct.' },
        { text: 'Rely on floaties', why: 'Not protective.' },
        { text: 'Teach the child to swim instead of fencing', why: 'Adjunct only.' },
        { text: 'Three-sided fence using the house as the fourth side', why: 'Less effective.' },
        { text: 'Watch from inside the house', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Fencing ↓ 70–80%.',
      omm: false,
    },
    {
      id: 'c5',
      stem: 'A 19-year-old is treated for injuries after a fight in which he had been drinking heavily. AUDIT-C is positive. What intervention reduces future violence and injury?',
      choices: [
        { text: 'SBIRT: brief motivational intervention and referral if dependence', why: 'Correct.' },
        { text: 'Discharge without discussion', why: 'Missed opportunity.' },
        { text: 'Lecture him about consequences', why: 'Less effective.' },
        { text: 'Report to police', why: 'Not indicated.' },
        { text: 'Prescribe disulfiram in the ED', why: 'No.' },
      ],
      answer: 0,
      explanation: 'SBIRT reduces readmissions.',
      omm: false,
    },
    {
      id: 'c6',
      stem: 'A 16-year-old just got his learner’s permit. His father asks how to reduce his crash risk. Best evidence-based advice?',
      choices: [
        { text: 'Follow graduated licensing rules (night and passenger limits), always wear seat belts, no alcohol or phone use', why: 'Correct.' },
        { text: 'Buy a faster car', why: 'No.' },
        { text: 'Let him drive with many friends for practice', why: 'Passengers ↑ risk.' },
        { text: 'Skip supervised hours', why: 'No.' },
        { text: 'Nothing can be done', why: 'No.' },
      ],
      answer: 0,
      explanation: 'GDL reduces teen crashes.',
      omm: false,
    },
    {
      id: 'c7',
      stem: 'A 15-year-old with depression tells his doctor that his father keeps an unlocked handgun in the house. Best prevention step?',
      choices: [
        { text: 'Lethal means counseling with the family: remove or securely lock firearms (unloaded, ammunition separate), plus safety planning', why: 'Correct.' },
        { text: 'Ignore the firearm question', why: 'Missed.' },
        { text: 'Tell the patient to avoid the room', why: 'Insufficient.' },
        { text: 'Report to police', why: 'Not first step.' },
        { text: 'Start an SSRI only', why: 'Incomplete.' },
      ],
      answer: 0,
      explanation: 'Access to lethal means is a key risk factor.',
      omm: false,
    },
    {
      id: 'c8',
      stem: 'An 80-year-old woman with osteoporosis presents 3 weeks after a minor fall with low back stiffness, shuffling gait and fear of falling. Imaging shows no fracture. Exam: restricted lumbar and sacral motion, bilateral hip flexor tightness. Best OMM approach?',
      choices: [
        { text: 'Gentle indirect techniques (counterstrain, myofascial release, muscle energy) plus balance training and fall-risk assessment; avoid HVLA', why: 'Correct.' },
        { text: 'HVLA to the lumbar spine', why: 'Contraindicated in osteoporosis.' },
        { text: 'No treatment; recommend bed rest', why: 'Deconditioning.' },
        { text: 'Lumbar fusion referral', why: 'Not indicated.' },
        { text: 'High-velocity sacral thrust', why: 'Avoid.' },
      ],
      answer: 0,
      explanation: 'Tertiary prevention plus fall prevention.',
      omm: true,
    },
  ],
}
