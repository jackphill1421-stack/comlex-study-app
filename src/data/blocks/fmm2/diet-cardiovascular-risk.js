// Source: FMM2/Biochemistry.zip › Diet & Cardiovascular Risk DSR (Wednesday, 9-2 8AM).pptx — Amanda Parker (10 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const dietSvg = `
<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="How diet changes cardiovascular risk. Saturated and trans fat raise hepatocyte cholesterol and lower LDL-receptor expression, raising LDL; trans fat also lowers HDL. Soluble fiber binds bile acids in the gut so the liver uses cholesterol to make new bile acids and raises LDL receptors. Plant stanols and sterols compete with cholesterol for absorption. Monounsaturated and omega-3 fats replace saturated fat and lower triglycerides and inflammation. Sodium expands extracellular volume and raises blood pressure, while potassium promotes natriuresis and vasodilation and magnesium relaxes vascular smooth muscle. Excess calories and refined carbohydrates drive visceral obesity, insulin resistance and high triglycerides">
<style>
.dt-t{fill:var(--ink);font-size:13px;font-weight:700}
.dt-n{fill:var(--ink);font-size:12px;font-weight:700}
.dt-s{fill:var(--ink);font-size:11px}
.dt-m{fill:var(--muted);font-size:11px}
</style>
<defs><marker id="dt-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="dt-t" x="340" y="18" text-anchor="middle">From the plate to the plaque: what each dietary factor changes</text>
<rect x="20" y="34" width="200" height="62" rx="6" fill="var(--fill1)" stroke="var(--line)"/>
<text class="dt-n" x="30" y="52">Saturated + trans fat</text>
<text class="dt-s" x="30" y="68">↑ hepatocyte cholesterol</text>
<text class="dt-s" x="30" y="84">→ ↓ LDL-R → ↑ LDL (trans ↓ HDL)</text>
<rect x="20" y="104" width="200" height="62" rx="6" fill="var(--fill3)" stroke="var(--line)"/>
<text class="dt-n" x="30" y="122">Soluble fiber</text>
<text class="dt-s" x="30" y="138">binds bile acids in gut → liver</text>
<text class="dt-s" x="30" y="154">uses cholesterol → ↑ LDL-R → ↓ LDL</text>
<rect x="20" y="174" width="200" height="62" rx="6" fill="var(--fill3)" stroke="var(--line)"/>
<text class="dt-n" x="30" y="192">Plant stanols/sterols</text>
<text class="dt-s" x="30" y="208">compete with cholesterol for</text>
<text class="dt-s" x="30" y="224">intestinal absorption → ↓ LDL</text>
<rect x="20" y="244" width="200" height="62" rx="6" fill="var(--fill3)" stroke="var(--line)"/>
<text class="dt-n" x="30" y="262">MUFA, omega-3 PUFA</text>
<text class="dt-s" x="30" y="278">replace saturated fat; omega-3</text>
<text class="dt-s" x="30" y="294">↓ VLDL/TAG, ↓ inflammation</text>
<rect x="460" y="34" width="200" height="62" rx="6" fill="var(--fill1)" stroke="var(--line)"/>
<text class="dt-n" x="470" y="52">Sodium (excess)</text>
<text class="dt-s" x="470" y="68">↑ ECF volume, vascular</text>
<text class="dt-s" x="470" y="84">stiffness → ↑ BP, stroke</text>
<rect x="460" y="104" width="200" height="62" rx="6" fill="var(--fill3)" stroke="var(--line)"/>
<text class="dt-n" x="470" y="122">Potassium, magnesium</text>
<text class="dt-s" x="470" y="138">natriuresis, vasodilation,</text>
<text class="dt-s" x="470" y="154">smooth muscle relaxation → ↓ BP</text>
<rect x="460" y="174" width="200" height="62" rx="6" fill="var(--fill1)" stroke="var(--line)"/>
<text class="dt-n" x="470" y="192">Excess calories, sugars,</text>
<text class="dt-n" x="470" y="208">refined carbohydrates</text>
<text class="dt-s" x="470" y="224">visceral fat → insulin resistance</text>
<rect x="460" y="244" width="200" height="62" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="dt-n" x="470" y="262">Dietary cholesterol</text>
<text class="dt-s" x="470" y="278">smaller effect than saturated</text>
<text class="dt-s" x="470" y="294">and trans fat</text>
<ellipse cx="340" cy="170" rx="96" ry="72" fill="var(--fill2)" stroke="var(--ink)"/>
<text class="dt-n" x="340" y="140" text-anchor="middle">ASCVD risk</text>
<text class="dt-s" x="340" y="160" text-anchor="middle">LDL · blood pressure</text>
<text class="dt-s" x="340" y="176" text-anchor="middle">obesity · insulin resistance</text>
<text class="dt-s" x="340" y="192" text-anchor="middle">inflammation</text>
<text class="dt-s" x="340" y="208" text-anchor="middle">endothelial function</text>
<line x1="220" y1="65" x2="270" y2="118" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#dt-ar)"/>
<line x1="220" y1="135" x2="244" y2="150" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#dt-ar)"/>
<line x1="220" y1="205" x2="246" y2="192" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#dt-ar)"/>
<line x1="220" y1="275" x2="272" y2="222" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#dt-ar)"/>
<line x1="460" y1="65" x2="410" y2="118" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#dt-ar)"/>
<line x1="460" y1="135" x2="436" y2="150" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#dt-ar)"/>
<line x1="460" y1="205" x2="434" y2="192" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#dt-ar)"/>
<line x1="460" y1="275" x2="408" y2="222" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#dt-ar)"/>
<text class="dt-m" x="340" y="322" text-anchor="middle">Red boxes raise risk; green boxes lower it. Overall dietary pattern matters most.</text>
</svg>`

export default {
  summary: [
    '**Diet changes ASCVD risk through six levers:** **LDL cholesterol, blood pressure, obesity, insulin resistance, inflammation and endothelial function**; dietary change alone can lower LDL meaningfully.',
    '**Heart-healthy lifestyle for all patients of all ages** (diet, activity, healthy weight, stress management, **no smoking**); **statins are first-line drugs**: **high-intensity ≥50%** LDL reduction, **moderate 30–49%**; recheck lipids **4–12 weeks** after starting or changing a dose, then every **3–12 months**.',
    '**Fats:** **trans fat** harmful; **saturated fat raises LDL**; **MUFA** (olive oil, avocado, nuts) cardioprotective; **omega-3 PUFA** (fish, flax) anti-inflammatory and TAG-lowering; **excess omega-6** may promote inflammation. Replacing fat with **sugar and refined carbohydrates** (old "low-fat" diets) worsened risk via insulin resistance. **Dietary cholesterol** matters less than saturated/trans fat; eggs and shellfish are fine in moderation.',
    '**Cardioprotective patterns:** **Mediterranean**, **plant-based** and **Therapeutic Lifestyle Changes (TLC)**: saturated fat **<7%** of calories, total fat 25–35%, cholesterol **<200 mg/day**, **soluble fiber 10–25 g/day**, **plant stanols/sterols 2 g/day**. **Soluble fiber** (oats, beans, lentils, apples, berries) lowers LDL.',
    '**Obesity:** **central/visceral** fat drives dyslipidemia, hypertension and insulin resistance (adipokine imbalance, endothelial dysfunction); NHLBI target **5–10% weight loss over 6 months**. **DASH micronutrients:** **↓ sodium** (volume, stiffness, stroke), **↑ potassium** (natriuresis, vasodilation), **magnesium** (smooth muscle relaxation, conduction).',
  ],
  sections: [
    {
      id: 'levers',
      title: 'How diet affects ASCVD risk',
      nodes: [
        { type: 'svg', title: 'Dietary factors and the mechanisms they act through', svg: dietSvg },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why saturated fat raises LDL more than dietary cholesterol does',
          text: 'Saturated fatty acids (and **trans** fats) raise the cholesterol content of hepatocyte membranes and ER, which suppresses **SREBP-2** and therefore **LDL-receptor** expression, so plasma LDL is cleared more slowly. Dietary cholesterol also suppresses SREBP, but the liver compensates by **cutting its own synthesis** (HMG-CoA reductase) and absorption is only partial, so the net LDL change is smaller and varies between people. Trans fats additionally **lower HDL** (beyond). Unsaturated fats (MUFA, PUFA) used **in place of** saturated fat lower LDL.',
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'Prevention and control of hyperlipidemia',
          items: [
            'In **all patients of all ages**: heart-healthy diet, active lifestyle, healthy weight, stress management, **no smoking**.',
            '**Statins are first-line therapy**: the most effective and best-studied LDL-lowering drugs. **High-intensity** target **≥50%** LDL reduction; **moderate-intensity** target **30–49%**.',
            'Add medication to lifestyle for **established ASCVD**, **elevated LDL-C**, or **precipitating factors** that raise LDL.',
            '**Follow-up lipids 4–12 weeks** after starting a statin or changing the dose: check **adherence** (drug and lifestyle) and **% LDL reduction** (goal ≥50% from baseline on high intensity).',
            'Once the dose is set, repeat the lipid profile every **3–12 months** depending on adherence and safety.',
          ],
        },
        {
          type: 'table',
          title: 'Commonly prescribed lipid medications',
          head: ['Class', 'Mechanism', 'Main effect'],
          rows: [
            ['**Statins**', 'Inhibit **HMG-CoA reductase**', '↓↓ LDL'],
            ['**Cholesterol absorption inhibitors** (ezetimibe; beyond name)', 'Block intestinal cholesterol absorption (NPC1L1)', '↓ LDL'],
            ['**PCSK9 inhibitors**', 'Prevent **LDL-receptor degradation**', '↓↓ LDL'],
            ['**Bile acid sequestrants**', 'Trap bile acids → liver uses cholesterol to make more', '↓ LDL (may ↑ TAG)'],
            ['**Niacin**', 'Inhibits **VLDL synthesis**', '↓ TAG, ↓ LDL, ↑ HDL'],
            ['**Omega-3 fatty acids**', '↓ **VLDL synthesis**', '↓ TAG'],
          ],
        },
      ],
    },
    {
      id: 'obesity',
      title: 'Obesity and cardiovascular disease',
      nodes: [
        { type: 'slide', n: 5, caption: 'Not all obesity is equal: high BMI with a high waist-to-hip ratio (central fat) carries the highest risk; many genetic loci influence fat accumulation and fat distribution.', identify: ['Normal BMI, normal WHR: low risk', 'High BMI, low WHR (gluteofemoral)', 'High BMI, high WHR (visceral): high risk'] },
        {
          type: 'list',
          items: [
            '**Weight loss** clearly benefits overweight and obese patients: lowers **hypertension, diabetes** and other features of metabolic syndrome.',
            'NHLBI recommends losing roughly **5–10% of body weight over 6 months** to reduce CV risk.',
            '**Central, visceral adiposity** (not just high BMI) increases **dyslipidemia, hypertension and insulin resistance**.',
            'Visceral fat disturbs **adipokine** balance (↑ leptin resistance, TNF-α, IL-6; ↓ **adiponectin**; beyond detail), causing **insulin resistance, endothelial dysfunction** and a **pro-atherogenic** state.',
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why visceral fat is worse than subcutaneous fat',
          text: 'Visceral adipocytes are **lipolytically active** and drain straight into the **portal vein**, delivering free fatty acids directly to the liver. The liver responds by making more **VLDL** (↑ TAG), the TAG-rich VLDL exchanges lipid with HDL and LDL via **CETP** (→ **↓ HDL** and **small, dense LDL**), and fatty acids in liver and muscle impair insulin signaling (**insulin resistance**). This "atherogenic triad" (↑ TAG, ↓ HDL, small dense LDL) is the lipid signature of **metabolic syndrome**.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'patterns',
      title: 'Cardioprotective dietary patterns',
      nodes: [
        {
          type: 'table',
          head: ['Pattern', 'Core features'],
          rows: [
            ['**Mediterranean**', 'Vegetables, fruits, whole grains, legumes, nuts, seeds; **extra-virgin olive oil** as the main fat; fish and seafood; little poultry, dairy, red meat; minimal processed food and added sugar; meals eaten slowly with others'],
            ['**Plant-based**', 'Built on vegetables, fruits, whole grains, legumes, nuts, seeds and plant oils; limits or avoids animal foods (vegan vs vegetarian); minimally processed; watch **B12, iron, omega-3** intake'],
            ['**Therapeutic Lifestyle Changes (TLC)**', 'Saturated fat **<7%** of calories; total fat **25–35%**; cholesterol **<200 mg/day**; **soluble fiber 10–25 g/day**; **plant stanols/sterols 2 g/day**; skinless poultry, fish, low-fat dairy; permanent change with weight management and **~30 min walking daily**'],
            ['**DASH** (beyond as a named diet)', 'Fruits, vegetables, low-fat dairy, whole grains; **low sodium**, high potassium/magnesium/calcium; lowers BP'],
          ],
        },
        { type: 'callout', variant: 'boards', title: 'Common thread', text: 'Every cardioprotective pattern emphasizes **fruits, vegetables, whole grains, legumes, nuts, fiber and unsaturated fats**, and limits saturated/trans fat, refined carbohydrates, added sugar and processed food. **The overall dietary pattern matters most.**' },
      ],
    },
    {
      id: 'nutrients',
      title: 'Fats, fiber, cholesterol and micronutrients',
      nodes: [
        {
          type: 'table',
          title: 'Dietary fats and ASCVD',
          head: ['Fat type', 'Effect', 'Common sources'],
          rows: [
            ['**Trans fat**', '**Harmful** (↑ LDL, ↓ HDL, inflammation)', 'Processed foods, fried fast food (partially hydrogenated oils)'],
            ['**Saturated fat**', '**Raises LDL**', 'Butter, cheese, fatty meats'],
            ['**MUFA**', '**Cardioprotective**', 'Olive oil, avocado, nuts'],
            ['**Omega-3 PUFA**', '**Anti-inflammatory**; ↓ TAG', 'Salmon, tuna, flax seeds'],
            ['**Excess omega-6 PUFA**', 'May promote inflammation', 'Corn oil, sunflower oil'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Context and a small correction',
          items: [
            'The Mediterranean diet\'s benefit comes in context: it is high in MUFA/PUFA but also **low in caloric density, high in nutrient density**, and paired culturally with a lot of **walking**. Simply **adding** MUFAs and PUFAs to a Western diet can cause **weight gain**.',
            'The old **"low-fat"** diets raised risk because fat was replaced with **sugar and refined carbohydrates** → insulin resistance.',
            'The slide lists **almonds** under excess omega-6. Almonds are mostly **monounsaturated** fat (they belong with olive oil and avocado); corn and sunflower oils are the classic omega-6-rich sources.',
          ],
          beyondLecture: true,
        },
        { type: 'slide', n: 8, caption: 'Soluble vs insoluble fiber and their food sources; soluble fiber lowers LDL.', identify: ['Soluble fiber: oats, beans, lentils, apples, berries', 'Insoluble fiber: whole-grain bran, vegetables'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'How soluble fiber lowers LDL',
          text: 'Soluble fiber (β-glucans, pectins) forms a **gel** that **binds bile acids** and cholesterol in the intestine, so fewer bile acids return to the liver by **enterohepatic circulation**. The liver must convert more cholesterol into new bile acids (CYP7A1), lowering hepatocyte cholesterol → **SREBP-2 ↑ → more LDL receptors** → lower plasma LDL: the same logic as a bile acid sequestrant drug. Fiber also blunts postprandial glucose and insulin, and gut fermentation to short-chain fatty acids may lower BP (beyond).',
        },
        {
          type: 'list',
          title: 'Dietary cholesterol',
          items: [
            '**Less important than once believed**.',
            '**Saturated and trans fats** have a larger impact on LDL.',
            '**Eggs and shellfish** are generally acceptable in moderation.',
            '**Overall dietary pattern matters most**.',
          ],
        },
        {
          type: 'table',
          title: 'Micronutrients: the DASH connection',
          head: ['Mineral', 'Effect', 'Sources'],
          rows: [
            ['**Sodium** (excess)', '↑ **extracellular fluid volume** and BP; promotes **vascular stiffness**; ↑ stroke/CVD risk', '**Processed and restaurant foods** (most dietary sodium)'],
            ['**Potassium**', 'Promotes **natriuresis** and **vasodilation**; ↓ BP and stroke risk', 'Fruits, vegetables, legumes'],
            ['**Magnesium**', '**Vascular smooth muscle relaxation**; BP regulation; normal **cardiac conduction**', 'Leafy greens, nuts, seeds, whole grains'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Potassium caution (beyond lecture)',
          text: 'High-potassium diets and salt substitutes (KCl) are great for most patients but dangerous with **CKD, ACE inhibitors/ARBs, spironolactone** or other potassium-sparing drugs → **hyperkalemia** (peaked T waves, arrhythmia).',
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'A high-intensity statin is expected to lower LDL-C by at least:',
      choices: [
        { text: '10%', why: 'Too low.' },
        { text: '20%', why: 'Low-intensity.' },
        { text: '30%', why: 'Lower end of moderate.' },
        { text: '50%', why: 'Correct.' },
        { text: '90%', why: 'Too high.' },
      ],
      answer: 3,
      explanation: 'Moderate intensity = 30–49%.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'After starting a statin, a repeat lipid panel should be checked within:',
      choices: [
        { text: '1 week', why: 'Too early.' },
        { text: '4–12 weeks', why: 'Correct.' },
        { text: '6 months only', why: 'Too late for the first check.' },
        { text: '1 year', why: 'Too late.' },
        { text: 'Never; no monitoring is needed', why: 'Adherence and response must be checked.' },
      ],
      answer: 1,
      explanation: 'Then every 3–12 months once dose is set.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which dietary fat most directly raises LDL cholesterol in the lecture\'s table?',
      choices: [
        { text: 'MUFA', why: 'Cardioprotective.' },
        { text: 'Omega-3 PUFA', why: 'Anti-inflammatory.' },
        { text: 'Saturated fat', why: 'Correct. (Trans fat is labeled "harmful.")' },
        { text: 'Soluble fiber', why: 'Not a fat; lowers LDL.' },
        { text: 'Plant sterols', why: 'Lower LDL.' },
      ],
      answer: 2,
      explanation: 'Butter, cheese, fatty meats.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The TLC diet limits saturated fat to less than what percentage of daily calories?',
      choices: [
        { text: '3%', why: 'No.' },
        { text: '7%', why: 'Correct.' },
        { text: '15%', why: 'No.' },
        { text: '25%', why: 'That is the low end of total fat.' },
        { text: '35%', why: 'Upper total fat.' },
      ],
      answer: 1,
      explanation: 'Total fat 25–35%; cholesterol <200 mg/day.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The TLC diet recommends how much plant stanols/sterols daily?',
      choices: [
        { text: '0.2 g', why: 'Too little.' },
        { text: '2 g', why: 'Correct.' },
        { text: '20 g', why: 'Too much.' },
        { text: '10–25 g', why: 'That is soluble fiber.' },
        { text: 'None', why: 'They are recommended.' },
      ],
      answer: 1,
      explanation: 'Block cholesterol absorption.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Soluble fiber lowers LDL mainly by:',
      choices: [
        { text: 'Inhibiting HMG-CoA reductase', why: 'Statin.' },
        { text: 'Binding bile acids so the liver uses more cholesterol and up-regulates LDL receptors', why: 'Correct.' },
        { text: 'Activating LPL', why: 'Fibrate.' },
        { text: 'Inhibiting PCSK9', why: 'No.' },
        { text: 'Raising insulin', why: 'Lowers postprandial insulin.' },
      ],
      answer: 1,
      explanation: 'Like a natural bile acid sequestrant.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which food is a good source of soluble fiber?',
      choices: [
        { text: 'Oats', why: 'Correct.' },
        { text: 'Butter', why: 'Saturated fat.' },
        { text: 'Salmon', why: 'Omega-3.' },
        { text: 'Olive oil', why: 'MUFA.' },
        { text: 'Eggs', why: 'Cholesterol.' },
      ],
      answer: 0,
      explanation: 'Also beans, lentils, apples, berries.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'The NHLBI recommends what weight loss to reduce cardiovascular risk in obese patients?',
      choices: [
        { text: '1–2% over 1 year', why: 'Too little.' },
        { text: '5–10% over 6 months', why: 'Correct.' },
        { text: '25% over 3 months', why: 'Unrealistic.' },
        { text: 'Reach a BMI of 18', why: 'No.' },
        { text: 'Any weight loss is harmful', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Modest loss yields meaningful benefit.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which fat distribution carries the greatest cardiometabolic risk?',
      choices: [
        { text: 'Gluteofemoral subcutaneous fat', why: 'Lower risk.' },
        { text: 'Central visceral fat', why: 'Correct.' },
        { text: 'Brown fat', why: 'Thermogenic.' },
        { text: 'Bone marrow fat', why: 'No.' },
        { text: 'Fat distribution does not matter', why: 'It does.' },
      ],
      answer: 1,
      explanation: 'High waist-to-hip ratio.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Why did many "low-fat" diets fail to lower cardiovascular risk?',
      choices: [
        { text: 'Fat was replaced with sugars and refined carbohydrates, worsening insulin resistance', why: 'Correct.' },
        { text: 'They contained too much omega-3', why: 'No.' },
        { text: 'They raised HDL too much', why: 'No.' },
        { text: 'They contained too much fiber', why: 'No.' },
        { text: 'They lacked sodium', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Quality of replacement calories matters.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Potassium lowers blood pressure by:',
      choices: [
        { text: 'Increasing extracellular volume', why: 'Sodium does.' },
        { text: 'Promoting natriuresis and vasodilation', why: 'Correct.' },
        { text: 'Raising renin', why: 'No.' },
        { text: 'Increasing vascular stiffness', why: 'Sodium.' },
        { text: 'Blocking LDL receptors', why: 'No.' },
      ],
      answer: 1,
      explanation: 'DASH principle.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which statement about dietary cholesterol matches the lecture?',
      choices: [
        { text: 'It is the single most important dietary driver of LDL', why: 'Saturated/trans fat matter more.' },
        { text: 'Eggs must be eliminated completely', why: 'Fine in moderation.' },
        { text: 'It is less important than once believed; overall pattern matters most', why: 'Correct.' },
        { text: 'It lowers LDL', why: 'No.' },
        { text: 'It only affects HDL', why: 'No.' },
      ],
      answer: 2,
      explanation: 'TLC still limits to <200 mg/day.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 52-year-old man with LDL 178 mg/dL starts a high-intensity statin. At 8 weeks his LDL is 140 mg/dL. What is the most appropriate first step?',
      choices: [
        { text: 'Assess adherence to the statin and lifestyle changes', why: 'Correct. Only 21% reduction.' },
        { text: 'Stop the statin', why: 'No.' },
        { text: 'Wait 2 years', why: 'No.' },
        { text: 'Switch to niacin alone', why: 'No.' },
        { text: 'Recheck only after 1 year', why: 'Too long.' },
      ],
      answer: 0,
      explanation: 'Goal ≥50% reduction; check adherence before adding drugs (e.g., ezetimibe).',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 45-year-old woman with BMI 31 and waist circumference 98 cm has TAG 260 mg/dL, HDL 38 mg/dL, BP 138/88 and fasting glucose 108. Which intervention will most broadly improve her risk?',
      choices: [
        { text: 'Adding coconut oil', why: 'Saturated fat.' },
        { text: '5–10% weight loss with a Mediterranean-style diet and regular activity', why: 'Correct.' },
        { text: 'A very low-fat, high-sugar diet', why: 'Worsens TAG and insulin resistance.' },
        { text: 'Eliminating eggs only', why: 'Too narrow.' },
        { text: 'Increasing sodium', why: 'Raises BP.' },
      ],
      answer: 1,
      explanation: 'Metabolic syndrome responds to weight loss and dietary pattern.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 60-year-old man asks whether eating two eggs daily or the fried fast food he eats at lunch is the bigger problem for his LDL. What is the best answer?',
      choices: [
        { text: 'The eggs, because dietary cholesterol is the main LDL driver', why: 'Outdated.' },
        { text: 'The fried fast food, because trans and saturated fats raise LDL more than dietary cholesterol', why: 'Correct.' },
        { text: 'Neither affects LDL', why: 'Fast food does.' },
        { text: 'Both lower LDL', why: 'No.' },
        { text: 'Only total calories matter', why: 'Fat quality matters.' },
      ],
      answer: 1,
      explanation: 'Eggs in moderation are acceptable.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 58-year-old man with hypertension eats canned soups, deli meats and restaurant meals daily. Which change most directly addresses the mechanism raising his BP?',
      choices: [
        { text: 'Reduce sodium from processed and restaurant foods', why: 'Correct.' },
        { text: 'Increase saturated fat', why: 'No.' },
        { text: 'Add plant sterols', why: 'LDL, not BP.' },
        { text: 'Stop eating fruit', why: 'Fruit supplies potassium.' },
        { text: 'Increase alcohol', why: 'Raises BP.' },
      ],
      answer: 0,
      explanation: 'Sodium expands ECF volume and stiffens vessels.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 70-year-old with CKD stage 4 on lisinopril and spironolactone wants to follow a DASH diet and use a salt substitute. What is the main concern?',
      choices: [
        { text: 'Hyperkalemia from potassium-rich foods and KCl salt substitute', why: 'Correct.' },
        { text: 'Hypernatremia', why: 'No.' },
        { text: 'Vitamin B12 deficiency', why: 'No.' },
        { text: 'Hypercholesterolemia', why: 'No.' },
        { text: 'There is no concern', why: 'There is.' },
      ],
      answer: 0,
      explanation: 'Reduced K⁺ excretion plus ACEi/MRA.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 35-year-old vegan with excellent lipids reports fatigue and paresthesias in her feet. Which nutrient should be checked first given her diet?',
      choices: [
        { text: 'Vitamin B12', why: 'Correct. Found almost only in animal foods.' },
        { text: 'Vitamin K', why: 'Abundant in plants.' },
        { text: 'Sodium', why: 'No.' },
        { text: 'Fiber', why: 'Abundant.' },
        { text: 'Vitamin C', why: 'Abundant.' },
      ],
      answer: 0,
      explanation: 'Plant-based diets must plan B12, iron and omega-3.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 48-year-old man adds two tablespoons of olive oil and a handful of nuts daily to his usual fast-food diet, expecting Mediterranean benefits. Six months later he has gained 4 kg. What explains this?',
      choices: [
        { text: 'Olive oil raises LDL', why: 'It does not.' },
        { text: 'Adding MUFA calories without changing the overall pattern increases energy intake', why: 'Correct.' },
        { text: 'Nuts contain trans fat', why: 'No.' },
        { text: 'MUFAs block LPL', why: 'No.' },
        { text: 'Mediterranean diets cause weight gain', why: 'The pattern is low in caloric density.' },
      ],
      answer: 1,
      explanation: 'Replace, don\'t add; pattern matters.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 55-year-old man\'s LDL falls 10% after he starts eating oatmeal and beans daily, without other changes. Which molecular sequence explains this?',
      choices: [
        { text: 'Fiber binds bile acids → hepatic cholesterol falls → SREBP-2 activated → LDL receptors ↑', why: 'Correct.' },
        { text: 'Fiber inhibits HMG-CoA reductase directly', why: 'No.' },
        { text: 'Fiber activates PCSK9', why: 'Would raise LDL.' },
        { text: 'Fiber raises insulin', why: 'Lowers postprandial insulin.' },
        { text: 'Fiber activates CETP', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Same pathway as bile acid sequestrants.',
      omm: false,
    },
  ],
}
