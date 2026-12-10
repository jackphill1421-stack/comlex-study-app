// Source: FMM2/Biochemistry.zip › Coagulation case book with clinical pearls.pdf (10 pages; 8 cases + summary matrix)
// Content marked beyondLecture is board-standard material not in the case book.
// The case book is text and tables only, so this block uses tables and a custom SVG rather than page images.

const dicSvg = `
<svg viewBox="0 0 680 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DIC loop. An underlying disorder such as sepsis, trauma or malignancy exposes tissue factor on monocytes and endothelium. Systemic thrombin generation deposits fibrin microclots in small vessels, causing ischemia and organ failure and shearing red cells into schistocytes. Making all those clots consumes platelets, fibrinogen and factors, so the patient bleeds from every site, with low platelets, long PT and aPTT and low fibrinogen. Plasmin breaks down the crosslinked microclots, releasing large amounts of D-dimer">
<style>
.dc-t{fill:var(--ink);font-size:13px;font-weight:700}
.dc-n{fill:var(--ink);font-size:12px;font-weight:700}
.dc-s{fill:var(--muted);font-size:11px}
</style>
<defs><marker id="dc-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker></defs>
<text class="dc-t" x="340" y="18" text-anchor="middle">DIC: clotting everywhere → bleeding everywhere</text>
<rect x="240" y="32" width="200" height="44" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="dc-n" x="340" y="50" text-anchor="middle">Underlying disease</text>
<text class="dc-s" x="340" y="66" text-anchor="middle">sepsis, shock, trauma, cancer</text>
<line x1="340" y1="76" x2="340" y2="98" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#dc-ar)"/>
<rect x="220" y="100" width="240" height="44" rx="8" fill="var(--fill2)" stroke="var(--line)"/>
<text class="dc-n" x="340" y="118" text-anchor="middle">Tissue factor exposed systemically</text>
<text class="dc-s" x="340" y="134" text-anchor="middle">cytokines → monocytes, endothelium</text>
<line x1="340" y1="144" x2="340" y2="166" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#dc-ar)"/>
<rect x="230" y="168" width="220" height="34" rx="8" fill="var(--fill3)" stroke="var(--line)"/>
<text class="dc-n" x="340" y="190" text-anchor="middle">Uncontrolled thrombin → microclots</text>
<line x1="230" y1="190" x2="166" y2="222" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#dc-ar)"/>
<line x1="340" y1="202" x2="340" y2="222" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#dc-ar)"/>
<line x1="450" y1="190" x2="514" y2="222" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#dc-ar)"/>
<rect x="20" y="224" width="200" height="58" rx="8" fill="var(--fill1)" stroke="var(--line)"/>
<text class="dc-n" x="120" y="242" text-anchor="middle">THROMBOSIS</text>
<text class="dc-s" x="120" y="258" text-anchor="middle">ischemia, organ failure, cyanotic</text>
<text class="dc-s" x="120" y="272" text-anchor="middle">digits; RBC shearing → schistocytes</text>
<rect x="240" y="224" width="200" height="58" rx="8" fill="var(--fill4)" stroke="var(--line)"/>
<text class="dc-n" x="340" y="242" text-anchor="middle">CONSUMPTION → BLEEDING</text>
<text class="dc-s" x="340" y="258" text-anchor="middle">↓ platelets, ↓ fibrinogen, ↑ PT/aPTT</text>
<text class="dc-s" x="340" y="272" text-anchor="middle">oozing from lines, petechiae</text>
<rect x="460" y="224" width="200" height="58" rx="8" fill="var(--fill5)" stroke="var(--line)"/>
<text class="dc-n" x="560" y="242" text-anchor="middle">FIBRINOLYSIS</text>
<text class="dc-s" x="560" y="258" text-anchor="middle">plasmin lyses crosslinked fibrin</text>
<text class="dc-s" x="560" y="272" text-anchor="middle">→ ↑↑ D-dimer</text>
</svg>`

export default {
  summary: [
    '**Eight cases, three questions each:** is the defect **primary** (platelets/vWF: mucocutaneous, immediate), **secondary** (factors: deep, delayed) or **thrombotic**? Which **lab pattern** (platelets, PT/INR, aPTT, TT, D-dimer) fits? What is the **biochemical mechanism**?',
    '**Factor deficiencies:** **hemophilia A (VIII)** and **B (IX)** are X-linked, clinically identical (hemarthrosis, muscle hematoma), **↑ aPTT only**; factor assays tell them apart, and only the right factor helps. **Vitamin K deficiency** (newborn without prophylaxis; antibiotics or malabsorption in adults) → **PT first** (VII has the shortest half-life), then aPTT; **TT normal**.',
    '**Primary hemostasis:** **vWD** (mucosal bleeding, menorrhagia, ↓ vWF antigen and **ristocetin cofactor**, ± ↓ VIII and slightly ↑ aPTT; **DDAVP** releases Weibel-Palade stores); **drug-induced thrombocytopenia** (sulfa; petechiae, gum bleeding, **normal PT/aPTT**).',
    '**Thrombosis:** **factor V Leiden** (R506Q; Va resists **APC**; DVT + pregnancy loss); **VTE/PE** from **Virchow\'s triad** after surgery (D-dimer sensitive but nonspecific → ultrasound/CTPA).',
    '**DIC** is never primary: sepsis exposes **tissue factor** → microclots (ischemia, **schistocytes**) and **consumption** (↓ platelets, ↓ fibrinogen, ↑ PT/aPTT) → bleeding, with ↑↑ **D-dimer**. Treat the cause.',
  ],
  sections: [
    {
      id: 'approach',
      title: 'How to work a coagulation case',
      nodes: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Bleeding or clotting?** Then, for bleeding, **where and when**: skin/mucosa right away (petechiae, epistaxis, gums, menorrhagia) = **primary**; joints and muscles, hours later = **secondary**.',
            '**Inheritance clues:** affected **maternal uncle** of a boy → **X-linked** (hemophilia); affected parent of either sex → **AD** (vWD, factor V Leiden).',
            '**Platelet count:** low → thrombocytopenia or DIC.',
            '**PT vs aPTT:** PT only → VII/vitamin K (early) or warfarin; aPTT only → VIII, IX, XI, heparin, vWD (mild); both → common pathway, vitamin K deficiency, liver, DIC.',
            '**Specials:** factor activity assays, ristocetin cofactor, APC resistance/genetic test, fibrinogen, **D-dimer**, smear for **schistocytes**.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'What is testable now',
          text: 'The case book marks some text in purple as material for **later courses** (not testable in this course): mostly the pharmacotherapy and management details (e.g., Hemgenix, DIC transfusion support, VTE treatment choices) and some diagnostic workups. The mechanisms and lab patterns are the core here; the management lines are still high-yield for boards later.',
        },
      ],
    },
    {
      id: 'factors',
      title: 'Cases 1, 2 and 5: factor problems (secondary hemostasis)',
      nodes: [
        {
          type: 'table',
          head: ['', '**Case 1: Hemophilia A**', '**Case 2: Hemophilia B**', '**Case 5: Vitamin K deficiency**'],
          rows: [
            ['Patient', '4-year-old boy, **hemarthrosis** of the knee after a tricycle fall; maternal uncle with "infusions"; hours-long oozing after a lip cut', '7-year-old boy, **deep calf hematoma** after bumping a table; pain on passive stretch; maternal uncle bled after dental extraction', '5-day-old home birth, **declined vitamin K**, exclusively breastfed: umbilical stump oozing, bruises, blood in diaper'],
            ['Platelets', 'Normal', 'Normal', 'Normal'],
            ['PT/INR', 'Normal', 'Normal', '**38 s / INR 3.4**'],
            ['aPTT', '**68 s**', '**74 s**', '**58 s**'],
            ['Key test', 'Factor VIII **3%**; IX 95%', 'Factor IX **4%**; VIII 110%', '**Thrombin time normal** (fibrinogen fine)'],
            ['Mechanism', 'VIII is the **cofactor** for IXa in tenase; without it the **amplification** of thrombin fails, so the plug is never reinforced with fibrin', 'IX is the **serine protease** of tenase (activated by XIa or TF:VIIa); no IXa → no tenase', 'No **γ-glutamyl carboxylase** activity → no **Gla** on II, VII, IX, X, C, S → cannot bind Ca²⁺/phospholipid. **VII** has the shortest half-life → **PT first and worst**'],
            ['Treatment', 'Recombinant VIII; **emicizumab** (bridges IXa and X)', 'Recombinant IX (VIII is useless); **Hemgenix** AAV5 gene therapy', 'Vitamin K (IM prophylaxis at birth prevents it)'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why newborns run out of vitamin K',
          items: [
            'Vitamin K **crosses the placenta poorly**.',
            '**Breast milk** contains very little.',
            'The neonatal gut is **sterile**, so no bacterial menaquinone (K₂).',
            'Adults: **broad-spectrum antibiotics** (wipe out gut flora) or **fat malabsorption** (biliary obstruction, celiac disease, pancreatic insufficiency) that impairs all fat-soluble vitamins (A, D, E, K).',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Petechiae in case 5',
          text: 'The vitamin K case describes "pinpoint petechiae." Petechiae are the signature of **platelet** problems; vitamin K deficiency bleeding (with a normal platelet count) more typically shows **ecchymoses, oozing** from the umbilicus or puncture sites, **GI bleeding** and, most dangerously, **intracranial hemorrhage**. Do not let petechiae alone steer you to a factor deficiency on an exam.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Tell A from B',
          text: 'Clinically **identical**; only a **factor activity assay** distinguishes them. Both are **X-linked recessive** (affected maternal uncle, boy patient), both have isolated ↑ aPTT that **corrects on mixing**. Hemophilia B is ~4× rarer. **Desmopressin** helps only **mild A**.',
        },
      ],
    },
    {
      id: 'primary',
      title: 'Cases 3 and 6: primary hemostasis',
      nodes: [
        {
          type: 'table',
          head: ['', '**Case 3: von Willebrand disease**', '**Case 6: Drug-induced thrombocytopenia**'],
          rows: [
            ['Patient', '22-year-old woman, **menorrhagia** since menarche (pads every 45–60 min, clots), long nosebleeds, gum bleeding, fatigue and pallor', '28-year-old woman, sudden **petechiae** on the legs, gum bleeding and bruises **after TMP-SMX** for a UTI'],
            ['Platelets', 'Normal (265,000)', '**12,000** (critical)'],
            ['PT / aPTT', 'Normal / **44 s** (slightly long)', 'Normal / normal'],
            ['Key tests', '↓ **vWF antigen** (28%), ↓ **ristocetin cofactor** (22%), ↓ **VIII** (35%); Hb 9.8 (iron deficiency from blood loss)', 'Smear: few platelets, **no schistocytes**, normal morphology; WBC and Hb normal'],
            ['Mechanism', 'vWF bridges **collagen ↔ GP Ib** (adhesion) and **stabilizes VIII**; deficiency impairs adhesion and lowers VIII', 'Sulfa drug acts as a **hapten** → antibody-mediated platelet destruction, or transient marrow suppression. Spontaneous bleeding risk climbs below **~20,000/µL**'],
            ['Treatment', '**Desmopressin** (Weibel-Palade release of vWF and VIII) for type 1; vWF/VIII concentrate for severe disease or surgery', '**Stop the drug**; steroids, IVIG or platelets if severe'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: '"Autoantibodies" in case 6',
          text: 'The case calls the sulfa-triggered antibodies "autoantibodies." In classic **drug-induced immune thrombocytopenia**, the antibodies are **drug-dependent**: they bind platelet glycoproteins (often GP IIb/IIIa or GP Ib) **only when the drug is present**, which is why counts recover within days of stopping it. True autoantibodies (as in ITP) do not need the drug.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Ristocetin in one line',
          text: 'Ristocetin makes vWF bind **GP Ib**, so platelets agglutinate. ↓ agglutination that **corrects with normal plasma** (adding vWF) = **vWD**; ↓ agglutination that **does not correct** = **Bernard-Soulier** (missing GP Ib).',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'thrombosis',
      title: 'Cases 4 and 8: thrombosis',
      nodes: [
        {
          type: 'table',
          head: ['', '**Case 4: Factor V Leiden**', '**Case 8: Postoperative VTE/PE**'],
          rows: [
            ['Patient', '31-year-old European woman, swollen warm calf 3 days after an **8-hour flight**; two first-trimester losses; mother had a thigh clot at 40', '65-year-old man 2 weeks after **total knee replacement**, sedentary, no prophylaxis: swollen calf for 3 days, then sudden pleuritic chest pain and dyspnea'],
            ['Vitals/exam', 'Calf 3.5 cm larger, popliteal tenderness', 'HR 112, RR 26, **SpO₂ 88%** (improves with O₂); calf 4.2 cm larger'],
            ['PT / aPTT / platelets', 'Normal', 'Normal'],
            ['Key tests', '**APC resistance ratio 1.4** (normal >2.0); **heterozygous G1691A** (Arg506Gln); duplex: popliteal DVT', '**D-dimer 4,850**; duplex: popliteal DVT; **CTPA**: PE in the right pulmonary artery'],
            ['Mechanism', 'Arg506 is APC\'s cleavage site on Va; mutant Va **resists inactivation** and keeps driving prothrombinase → excess thrombin; **placental microthrombi** → pregnancy loss', '**Virchow\'s triad**: endothelial injury (surgery), **stasis** (immobility), post-op **hypercoagulability** → calf/popliteal thrombus → embolizes via IVC, right heart → pulmonary artery → V/Q mismatch, hypoxia'],
            ['Treatment', 'Heparins or DOACs', 'Heparin/LMWH or a DOAC (rivaroxaban inhibits Xa) to stop growth while **endogenous plasmin** dissolves the clot'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'D-dimer in the summary matrix',
          text: 'The summary matrix lists D-dimer as **"Normal"** for factor V Leiden. That describes a carrier **at baseline**. The patient in case 4 has an **acute DVT**, so her D-dimer would be **elevated** like the VTE patient in case 8. Factor V Leiden itself does not raise D-dimer; the clot does.',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why anticoagulants "treat" a clot they cannot dissolve',
          text: 'Heparin, LMWH and DOACs **do not lyse** existing fibrin. They stop **new thrombin** generation so the clot stops growing and does not propagate or embolize further, while the body\'s own **tPA → plasmin** system slowly breaks the existing clot down. Thrombolytics (tPA) are reserved for life-threatening clots (massive PE, stroke) because they raise bleeding risk.',
        },
      ],
    },
    {
      id: 'dic',
      title: 'Case 7: disseminated intravascular coagulation',
      nodes: [
        {
          type: 'p',
          text: 'A 55-year-old man in **septic shock** from ruptured diverticulitis begins oozing dark, unclotted blood from his central line, IV sites and Foley; he has confluent petechiae, large ecchymoses and **cool, cyanotic, mottled digits**. Labs: platelets **34,000**, PT **26.4 s**, aPTT **62 s**, fibrinogen **85 mg/dL**, D-dimer **12,400 ng/mL**, **schistocytes** on smear.',
        },
        { type: 'svg', title: 'The DIC loop', svg: dicSvg },
        {
          type: 'list',
          title: 'Key points',
          items: [
            '**DIC is never a primary disease**: always secondary to sepsis/shock, trauma, malignancy (and obstetric catastrophes; beyond).',
            'Cytokines expose **tissue factor (III)** on monocytes and endothelium → systemic thrombin → **fibrin microclots** → ischemia, **multi-organ dysfunction**.',
            'Clotting **consumes** platelets, fibrinogen and factors → **consumptive coagulopathy** → bleeding from every wound and line.',
            'Plasmin lyses the crosslinked microclots → huge **D-dimer**. **Schistocytes** form as RBCs are sheared by fibrin strands in narrowed capillaries.',
            'Management: **treat the cause** (source control, antibiotics); platelets, **FFP** (factors) and **cryoprecipitate** (fibrinogen) only for active bleeding.',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'DIC vs TTP/HUS (beyond lecture)',
          text: 'Both have **thrombocytopenia + schistocytes**. **DIC**: coagulation is consumed → **↑ PT and aPTT, ↓ fibrinogen, ↑↑ D-dimer**. **TTP/HUS**: platelet microthrombi with **normal PT/aPTT and fibrinogen** (TTP = low ADAMTS13; HUS = Shiga toxin, renal failure).',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'matrix',
      title: 'Summary matrix',
      nodes: [
        {
          type: 'table',
          head: ['Disorder', 'Platelets', 'PT/INR', 'aPTT', 'D-dimer', 'Core feature'],
          rows: [
            ['**Hemophilia A**', 'Normal', 'Normal', '**↑**', 'Normal', 'X-linked VIII deficiency; delayed deep bleeding, hemarthrosis'],
            ['**Hemophilia B**', 'Normal', 'Normal', '**↑**', 'Normal', 'X-linked IX deficiency; identical to A'],
            ['**vWD**', 'Normal', 'Normal', 'Normal or ↑', 'Normal', 'AD vWF deficiency; mucosal bleeding; low VIII from lost stabilization'],
            ['**Factor V Leiden**', 'Normal', 'Normal', 'Normal', 'Normal at baseline (↑ with an active clot)', 'Va resists APC; recurrent DVT, pregnancy loss'],
            ['**Vitamin K deficiency**', 'Normal', '**↑** (first)', '**↑**', 'Normal', 'No γ-carboxylation of II, VII, IX, X'],
            ['**Thrombocytopenia**', '**↓**', 'Normal', 'Normal', 'Normal', 'Spontaneous mucocutaneous bleeding'],
            ['**DIC**', '**↓**', '**↑**', '**↑**', '**↑↑**', 'Consumptive coagulopathy: thrombosis and hemorrhage together'],
            ['**VTE/PE**', 'Normal', 'Normal', 'Normal', '**↑**', 'Virchow\'s triad; DVT can embolize to lung'],
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'A boy with hemarthrosis has an isolated prolonged aPTT. His maternal uncle had a bleeding disorder. Which test distinguishes hemophilia A from B?',
      choices: [
        { text: 'Platelet count', why: 'Normal in both.' },
        { text: 'PT/INR', why: 'Normal in both.' },
        { text: 'Factor VIII and IX activity assays', why: 'Correct.' },
        { text: 'D-dimer', why: 'Normal in both.' },
        { text: 'Ristocetin cofactor assay', why: 'vWD.' },
      ],
      answer: 2,
      explanation: 'Clinically identical; factor assays decide.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'In the intrinsic tenase complex, factor VIII acts as:',
      choices: [
        { text: 'The serine protease that cleaves factor X', why: 'That is IXa.' },
        { text: 'A non-enzymatic cofactor for factor IXa', why: 'Correct.' },
        { text: 'A transglutaminase', why: 'XIIIa.' },
        { text: 'A platelet receptor', why: 'No.' },
        { text: 'An inhibitor of thrombin', why: 'No.' },
      ],
      answer: 1,
      explanation: 'IXa + VIIIa + Ca²⁺ + PL activates X.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Giving factor VIII to a patient with hemophilia B would:',
      choices: [
        { text: 'Fully correct bleeding', why: 'He has plenty of VIII.' },
        { text: 'Provide no clinical benefit', why: 'Correct.' },
        { text: 'Cause thrombosis', why: 'Not the main issue.' },
        { text: 'Correct the PT', why: 'PT is normal.' },
        { text: 'Lower the D-dimer', why: 'Irrelevant.' },
      ],
      answer: 1,
      explanation: 'Replace the missing factor (IX).',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which hallmark bleeding pattern indicates a primary hemostasis defect?',
      choices: [
        { text: 'Hemarthrosis', why: 'Secondary.' },
        { text: 'Deep muscle hematoma', why: 'Secondary.' },
        { text: 'Spontaneous mucocutaneous bleeding (epistaxis, gums, menorrhagia, petechiae)', why: 'Correct.' },
        { text: 'Retroperitoneal bleeding', why: 'Secondary.' },
        { text: 'Delayed bleeding after surgery', why: 'Secondary.' },
      ],
      answer: 2,
      explanation: 'Platelet/vWF problems leak at capillaries immediately.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Desmopressin raises vWF and factor VIII by releasing them from:',
      choices: [
        { text: 'Hepatocyte secretory granules', why: 'No.' },
        { text: 'Platelet dense granules', why: 'ADP, serotonin, Ca²⁺.' },
        { text: 'Endothelial Weibel-Palade bodies', why: 'Correct.' },
        { text: 'Mast cell granules', why: 'No.' },
        { text: 'Bone marrow stores', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Useful for type 1 vWD and mild hemophilia A.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'In vitamin K deficiency, the PT/INR is prolonged before the aPTT because:',
      choices: [
        { text: 'Factor VII has the shortest half-life', why: 'Correct.' },
        { text: 'Factor VIII is vitamin K-dependent', why: 'It is not.' },
        { text: 'The aPTT does not measure vitamin K-dependent factors', why: 'It measures IX, X, II.' },
        { text: 'Fibrinogen falls first', why: 'Not vitamin K-dependent.' },
        { text: 'Platelets drop first', why: 'No.' },
      ],
      answer: 0,
      explanation: 'VII half-life ~6 h.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which of the following is NOT a vitamin K-dependent protein?',
      choices: [
        { text: 'Factor II', why: 'Vitamin K-dependent.' },
        { text: 'Factor X', why: 'Vitamin K-dependent.' },
        { text: 'Protein C', why: 'Vitamin K-dependent.' },
        { text: 'Factor VIII', why: 'Correct.' },
        { text: 'Protein S', why: 'Vitamin K-dependent.' },
      ],
      answer: 3,
      explanation: 'II, VII, IX, X, C, S.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'A thrombin time is normal in a vitamin K-deficient newborn because:',
      choices: [
        { text: 'Thrombin time measures only platelets', why: 'No.' },
        { text: 'Adding exogenous thrombin bypasses the missing factors; fibrinogen is normal', why: 'Correct.' },
        { text: 'Fibrinogen is vitamin K-dependent', why: 'It is not.' },
        { text: 'The newborn has excess factor VII', why: 'No.' },
        { text: 'It measures factor XIII', why: 'No routine test does.' },
      ],
      answer: 1,
      explanation: 'TT isolates fibrinogen → fibrin.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which mutation causes factor V Leiden?',
      choices: [
        { text: 'G20210A in the prothrombin 3′ UTR', why: 'Prothrombin mutation.' },
        { text: 'G1691A (Arg506Gln) in factor V', why: 'Correct.' },
        { text: 'Intron 22 inversion in factor VIII', why: 'Severe hemophilia A (beyond).' },
        { text: 'GP Ib deletion', why: 'Bernard-Soulier.' },
        { text: 'VKORC1 polymorphism', why: 'Warfarin sensitivity.' },
      ],
      answer: 1,
      explanation: 'Removes APC cleavage site.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which component is NOT part of Virchow\'s triad?',
      choices: [
        { text: 'Endothelial injury', why: 'Part of it.' },
        { text: 'Venous stasis', why: 'Part of it.' },
        { text: 'Hypercoagulability', why: 'Part of it.' },
        { text: 'Thrombocytopenia', why: 'Correct.' },
        { text: 'Immobilization after surgery', why: 'A cause of stasis, so part of the triad.' },
      ],
      answer: 3,
      explanation: 'Stasis, injury, hypercoagulability.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Schistocytes in DIC form because:',
      choices: [
        { text: 'Antibodies lyse RBCs', why: 'Not immune.' },
        { text: 'RBCs are sheared by fibrin strands in microthrombi-filled capillaries', why: 'Correct.' },
        { text: 'Vitamin K deficiency weakens RBC membranes', why: 'No.' },
        { text: 'Plasmin digests RBC membranes', why: 'No.' },
        { text: 'The spleen fragments them', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Microangiopathic hemolysis.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'In sepsis-induced DIC, coagulation is initiated mainly by:',
      choices: [
        { text: 'Factor XII contact activation', why: 'Minor.' },
        { text: 'Tissue factor expressed on monocytes and endothelium', why: 'Correct.' },
        { text: 'Loss of vWF', why: 'No.' },
        { text: 'Vitamin K excess', why: 'No.' },
        { text: 'Heparin release', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Cytokines induce TF (factor III).',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 9-year-old boy has a swollen, tense thigh after a soccer collision 12 hours earlier; passive knee flexion is very painful. His brother has the same problem and receives "factor infusions." Platelets 290,000/µL, PT 12 s, aPTT 70 s. Factor VIII 105%, factor IX 3%. Which therapy is appropriate?',
      choices: [
        { text: 'Recombinant factor VIII', why: 'VIII is normal.' },
        { text: 'Desmopressin', why: 'No benefit in hemophilia B.' },
        { text: 'Recombinant factor IX', why: 'Correct.' },
        { text: 'Platelet transfusion', why: 'Platelets normal.' },
        { text: 'Vitamin K', why: 'Not deficient.' },
      ],
      answer: 2,
      explanation: 'Hemophilia B; watch for compartment syndrome with a deep muscle bleed.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 16-year-old girl bled heavily after tonsillectomy. She has easy bruising and long nosebleeds; her mother has heavy periods. Platelets normal, PT normal, aPTT 45 s, vWF antigen 30%, ristocetin cofactor 25%, factor VIII 38%. What explains the prolonged aPTT?',
      choices: [
        { text: 'Factor VIII is degraded faster without vWF to protect it', why: 'Correct.' },
        { text: 'She also has hemophilia A', why: 'Unnecessary second diagnosis; VIII is low because vWF is low.' },
        { text: 'vWF is a contact-pathway enzyme', why: 'No.' },
        { text: 'Lupus anticoagulant', why: 'Causes clots.' },
        { text: 'Vitamin K deficiency', why: 'PT would be long.' },
      ],
      answer: 0,
      explanation: 'vWD type 1; desmopressin before procedures.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 60-year-old man in the ICU on broad-spectrum antibiotics for 3 weeks, with poor oral intake, develops oozing from his IV site. Platelets 210,000/µL, PT 24 s, aPTT 44 s, fibrinogen normal, D-dimer normal. What is the most likely cause, and the fix?',
      choices: [
        { text: 'DIC; give cryoprecipitate', why: 'Fibrinogen and D-dimer normal.' },
        { text: 'Vitamin K deficiency from loss of gut flora and poor intake; give vitamin K', why: 'Correct.' },
        { text: 'Hemophilia A; give factor VIII', why: 'Acquired picture, PT long.' },
        { text: 'Heparin contamination; give protamine', why: 'PT is the main abnormality.' },
        { text: 'Thrombocytopenia; give platelets', why: 'Platelets normal.' },
      ],
      answer: 1,
      explanation: 'PT > aPTT prolongation, normal fibrinogen → vitamin K deficiency.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'Five days into a course of TMP-SMX, a 35-year-old man notices non-blanching red dots on his ankles and bleeding gums. Platelets 15,000/µL, Hb and WBC normal, PT and aPTT normal, no schistocytes. What is the first step in management?',
      choices: [
        { text: 'Stop the sulfa drug', why: 'Correct.' },
        { text: 'Start heparin', why: 'No.' },
        { text: 'Give vitamin K', why: 'Factors normal.' },
        { text: 'Give recombinant factor VIII', why: 'No.' },
        { text: 'Plasma exchange', why: 'For TTP (schistocytes).' },
      ],
      answer: 0,
      explanation: 'Drug-dependent immune thrombocytopenia recovers after withdrawal.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 27-year-old woman taking combined oral contraceptives has a DVT after a long car trip. Her brother had a PE at 30. APC resistance ratio is low; PT and aPTT are normal. Why do OCPs add to her risk?',
      choices: [
        { text: 'Estrogen increases hepatic synthesis of clotting factors and lowers protein S, adding hypercoagulability to her APC resistance', why: 'Correct.' },
        { text: 'Estrogen destroys platelets', why: 'No.' },
        { text: 'Estrogen blocks vitamin K', why: 'No.' },
        { text: 'Estrogen activates plasmin', why: 'Would lower risk.' },
        { text: 'OCPs cause factor V Leiden', why: 'Inherited mutation.' },
      ],
      answer: 0,
      explanation: 'Factor V Leiden + estrogen multiply risk; avoid estrogen-containing contraception.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem:
        'A 26-year-old woman develops placental abruption; within an hour she bleeds from IV sites. Platelets 50,000/µL, PT and aPTT prolonged, fibrinogen 70 mg/dL, D-dimer very high, schistocytes. What triggered this process?',
      choices: [
        { text: 'Release of placental tissue factor into the maternal circulation', why: 'Correct. Obstetric DIC.' },
        { text: 'Vitamin K deficiency of pregnancy', why: 'No.' },
        { text: 'Factor V Leiden', why: 'Would not cause consumption.' },
        { text: 'Antibodies against factor VIII', why: 'Postpartum inhibitor, but no consumption.' },
        { text: 'ADAMTS13 deficiency', why: 'TTP: normal PT/aPTT.' },
      ],
      answer: 0,
      explanation: 'DIC is always secondary; deliver and support.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 40-year-old man with low pretest probability for PE (mild chest-wall pain, normal vitals, no leg swelling) has a D-dimer below the cutoff. What is the best conclusion?',
      choices: [
        { text: 'PE is effectively ruled out', why: 'Correct.' },
        { text: 'He needs CT angiography anyway', why: 'Unnecessary.' },
        { text: 'He has DIC', why: 'No.' },
        { text: 'He has factor V Leiden', why: 'No.' },
        { text: 'Repeat the D-dimer daily for a week', why: 'No.' },
      ],
      answer: 0,
      explanation: 'High sensitivity → good negative predictive value.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 65-year-old man is diagnosed with a popliteal DVT and PE after knee replacement and is started on rivaroxaban. How does the drug help resolve the existing clot?',
      choices: [
        { text: 'It directly dissolves fibrin', why: 'Plasmin does.' },
        { text: 'It inhibits factor Xa to stop new thrombin and clot growth while endogenous plasmin degrades the clot', why: 'Correct.' },
        { text: 'It activates plasminogen', why: 'tPA.' },
        { text: 'It blocks vitamin K recycling', why: 'Warfarin.' },
        { text: 'It inhibits platelet COX-1', why: 'Aspirin.' },
      ],
      answer: 1,
      explanation: 'Anticoagulants prevent extension; fibrinolysis clears the clot.',
      omm: false,
    },
  ],
}
