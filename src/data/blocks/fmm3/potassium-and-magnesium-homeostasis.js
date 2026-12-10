// Source: FMM3/Physiology_export (1).zip › L#37 - Potassium and magnesium homeostasis.pptx — Robert A. Johnson, PhD (45 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const kSvg = `
<svg viewBox="0 0 680 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Internal potassium balance. About 98 percent of body potassium is inside cells (about 140 to 150 mEq/L) held there by the Na/K-ATPase; ECF potassium is about 4 mEq/L. Factors shifting potassium into cells (lowering plasma potassium): insulin, beta-2 agonists and epinephrine, alkalosis, aldosterone (minor), and in treatment insulin with glucose, albuterol and bicarbonate. Factors shifting potassium out of cells (raising plasma potassium): insulin deficiency, beta blockers, metabolic acidosis (hydrogen in, potassium out), hyperosmolality (solvent drag), cell lysis (hemolysis, rhabdomyolysis, tumor lysis), strenuous exercise, digoxin toxicity (pump block), succinylcholine. Calcium gluconate does not move potassium but stabilizes the cardiac membrane.">
<style>.kk-t{fill:var(--ink);font-size:13px;font-weight:700}.kk-h{fill:var(--ink);font-size:11.5px;font-weight:700}.kk-v{fill:var(--ink);font-size:10.5px}.kk-s{fill:var(--muted);font-size:10px}</style>
<defs><marker id="kk-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
<text class="kk-t" x="340" y="18" text-anchor="middle">Internal K⁺ balance: what moves K⁺ across the cell membrane</text>
<ellipse cx="340" cy="160" rx="110" ry="92" fill="var(--fill2)" stroke="var(--c2)" stroke-width="2"/>
<text class="kk-h" x="340" y="146" text-anchor="middle">ICF  K⁺ ≈ 140–150</text>
<text class="kk-s" x="340" y="162" text-anchor="middle">~98% of body K⁺</text>
<circle cx="340" cy="206" r="18" fill="var(--c4)"/>
<text class="kk-s" x="340" y="210" text-anchor="middle" style="fill:var(--paper)">ATPase</text>
<text class="kk-s" x="340" y="236" text-anchor="middle">3 Na⁺ out / 2 K⁺ in</text>
<text class="kk-h" x="340" y="290" text-anchor="middle">ECF  K⁺ ≈ 3.5–5.0 mEq/L</text>
<line x1="200" y1="160" x2="236" y2="160" stroke="var(--c3)" stroke-width="3" marker-end="url(#kk-ar)"/>
<line x1="444" y1="160" x2="480" y2="160" stroke="var(--c1)" stroke-width="3" marker-end="url(#kk-ar)"/>
<rect x="14" y="48" width="184" height="220" rx="8" fill="var(--fill3)" stroke="var(--line)"/>
<text class="kk-h" x="24" y="68" text-anchor="start">INTO cells (↓ plasma K⁺)</text>
<text class="kk-v" x="24" y="90" text-anchor="start">Insulin (main meal-time</text>
<text class="kk-v" x="24" y="108" text-anchor="start">route)</text>
<text class="kk-v" x="24" y="126" text-anchor="start">β2 agonists / epinephrine</text>
<text class="kk-v" x="24" y="144" text-anchor="start">Alkalosis (H⁺ out, K⁺ in)</text>
<text class="kk-v" x="24" y="162" text-anchor="start">Aldosterone (minor)</text>
<text class="kk-v" x="24" y="180" text-anchor="start"></text>
<text class="kk-s" x="24" y="198" text-anchor="start">Treatment of ↑K⁺:</text>
<text class="kk-s" x="24" y="216" text-anchor="start">insulin + glucose,</text>
<text class="kk-s" x="24" y="234" text-anchor="start">albuterol, NaHCO₃</text>
<rect x="482" y="48" width="184" height="220" rx="8" fill="var(--fill1)" stroke="var(--line)"/>
<text class="kk-h" x="492" y="68" text-anchor="start">OUT of cells (↑ plasma K⁺)</text>
<text class="kk-v" x="492" y="90" text-anchor="start">Insulin deficiency (DKA)</text>
<text class="kk-v" x="492" y="108" text-anchor="start">β-blockers</text>
<text class="kk-v" x="492" y="126" text-anchor="start">Metabolic acidosis</text>
<text class="kk-v" x="492" y="144" text-anchor="start">Hyperosmolality (drag)</text>
<text class="kk-v" x="492" y="162" text-anchor="start">Cell lysis: hemolysis,</text>
<text class="kk-v" x="492" y="180" text-anchor="start">rhabdo, tumor lysis</text>
<text class="kk-v" x="492" y="198" text-anchor="start">Strenuous exercise</text>
<text class="kk-v" x="492" y="216" text-anchor="start">Digoxin toxicity</text>
<text class="kk-v" x="492" y="234" text-anchor="start">Succinylcholine</text>
<text class="kk-s" x="340" y="312" text-anchor="middle">Ca²⁺ gluconate moves no K⁺: it stabilizes the cardiac membrane first.</text>
</svg>
`

export default {
  summary: [
    'About **98% of body K⁺ is intracellular**, held there by the **Na⁺/K⁺-ATPase**. Plasma K⁺ is small (3.5–5.0 mEq/L) and tightly regulated. **Internal balance** (shifts) is set by **insulin** (the main hormone after a meal), **epinephrine (β2)** and **aldosterone**, and disturbed by **acid–base changes, hyperosmolality, cell lysis and exercise**. **External balance** is set by the **kidney**: urinary K⁺ excretion matches intake.',
    'K⁺ is **freely filtered** and mostly **reabsorbed** in the PT (~67%) and TAL (~20%). **Excretion is determined by the distal tubule and collecting duct**, which **secrete** K⁺ when intake is high (urinary K⁺ can exceed the filtered load) and **reabsorb** it when intake is low.',
    'Distal K⁺ secretion depends on three things: **Na⁺/K⁺-ATPase activity**, the **electrochemical driving force** across the apical membrane (lumen negativity from ENaC Na⁺ entry), and **apical K⁺ permeability** via **ROMK** and flow-activated **BK** channels. **Aldosterone** raises all three. So do **high plasma K⁺** and **high distal flow/Na⁺ delivery**.',
    '**Low intracellular Mg²⁺ unblocks ROMK → K⁺ wasting**, so hypokalemia will not correct until **Mg²⁺ is repleted**. **Acidosis** shifts K⁺ (and Mg²⁺) out of cells; **alkalosis** shifts them in.',
    '**Thiazides and loop diuretics waste K⁺**: more Na⁺ and flow reach the collecting duct. **K⁺-sparing diuretics** (amiloride, triamterene block **ENaC**; spironolactone/eplerenone block the **mineralocorticoid receptor**), plus **ACE inhibitors/ARBs**, **heparin**, **NSAIDs** and **β-blockers**, can cause **hyperkalemia**. Emergency care: **calcium** (stabilize the membrane), **insulin + glucose** and **β2 agonists** (shift K⁺ into cells), then **remove** K⁺.',
  ],
  sections: [
    {
      id: 'internal',
      title: 'Internal K⁺ balance: shifts between cells and ECF',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why tiny plasma changes matter',
          text: 'The **resting membrane potential** of nerve and muscle is set mainly by the **K⁺ gradient** (ICF ~140 / ECF ~4). Because the ECF pool is so small (~65 mEq in total), shifting just **1–2% of cell K⁺** out can **double** plasma K⁺. The body therefore has fast **internal** buffers (insulin, catecholamines) that park a K⁺ load inside cells within minutes. The slower **renal** system then excretes it over hours.',
        },
        { type: 'svg', title: 'Shifts into and out of cells', svg: kSvg },
        {
          type: 'list',
          items: [
            '**Physiologic regulators** that keep plasma K⁺ constant: **epinephrine** (β2 → Na⁺/K⁺-ATPase), **insulin** and **aldosterone**.',
            '**Pathophysiologic** influences that push plasma K⁺ away from normal: **acid–base balance**, **plasma osmolality** (hyperosmolality drags K⁺ out of cells with water), **cell lysis**, and **exercise**.',
            '**Drugs that induce hyperkalemia**: dietary **K⁺ supplements**, **ACE inhibitors**, **K⁺-sparing diuretics**, **heparin**.',
          ],
        },
        { type: 'slide', n: 4, caption: 'K⁺ balance: diet ~100 mEq/day, ~90 absorbed; ECF holds only ~65 mEq; tissue stores ~3,435 mEq (shifts set by insulin, epinephrine, aldosterone); urine 90–95 mEq/day (set by plasma K⁺, aldosterone), feces 5–10.', identify: ['Dietary intake', 'ECF K⁺ pool', 'Intracellular stores', 'Urinary excretion'] },
        { type: 'slide', n: 6, caption: '98% of K⁺ is intracellular, maintained by the Na⁺/K⁺-ATPase. Pump block (e.g., digitalis toxicity, β-blockers) raises plasma K⁺; pump stimulation (insulin, β2) lowers it.', identify: ['Na⁺/K⁺-ATPase', '98% intracellular', 'Pump block', 'Pump stimulation'] },
        { type: 'slide', n: 7, caption: 'pH-induced shifts: in acidosis H⁺ enters cells in exchange for K⁺ and Mg²⁺; in alkalosis H⁺ leaves and K⁺/Mg²⁺ enter.', identify: ['Acidosis: K⁺ out', 'Alkalosis: K⁺ in'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Which acidosis shifts K⁺',
          text: 'The classic rule (about **0.6 mEq/L K⁺ change per 0.1 pH unit**) applies mainly to **mineral (non-anion-gap) metabolic acidosis**, e.g., HCl or NH₄Cl. **Organic acidoses** (lactic, ketoacidosis) shift much less K⁺, because the anion enters cells with the H⁺. The hyperkalemia of **DKA** is driven mostly by **insulin deficiency and hyperosmolality**. Respiratory changes shift K⁺ little (beyond lecture).',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Insulin and K⁺',
          items: [
            'Insulin stimulates **Na⁺/K⁺-ATPase** → K⁺ uptake into cells. It is the most important hormone for shifting a **meal’s K⁺** into cells.',
            'In a **hyperkalemic crisis**, **IV insulin (with glucose)** rapidly drives K⁺ into cells.',
            '**DKA**: total-body K⁺ is **depleted** (osmotic diuresis) even when serum K⁺ is high. Insulin will drop K⁺ sharply, so **give K⁺ before or with insulin** if K⁺ < 3.3 mEq/L (beyond lecture).',
          ],
        },
      ],
    },
    {
      id: 'renal',
      title: 'Renal K⁺ handling by segment',
      nodes: [
        {
          type: 'list',
          items: [
            'K⁺ is **not bound to plasma proteins**, so it is **freely filtered**.',
            'On an average diet, urinary K⁺ excretion is about **15% of the filtered load**, so most K⁺ must be **reabsorbed**.',
            'With **high K⁺ intake**, excretion can **exceed the filtered load**, which proves **secretion**.',
            'The overall rate of urinary K⁺ excretion is determined by the **distal tubule and collecting duct**.',
          ],
        },
        {
          type: 'table',
          title: 'K⁺ along the nephron (low vs high intake, slide 13)',
          head: ['Segment', 'Low K⁺ intake', 'High K⁺ intake', 'Mechanism'],
          rows: [
            ['**Proximal tubule**', 'Reabsorbs **~67%**', 'Same', 'Passive: solvent drag, paracellular'],
            ['**Thick ascending limb**', 'Reabsorbs **~20%**', 'Same', 'NKCC2 (with ROMK recycling)'],
            ['**Distal tubule**', '~3% remaining', 'Secretes: **10–50%** of filtered load', 'Principal cells (ROMK, BK)'],
            ['**Cortical collecting duct**', 'Reabsorbs (net ~9% left)', 'Secretes: **5–30%**', 'Principal cells secrete; **α-intercalated cells reabsorb** via H⁺/K⁺-ATPase'],
            ['**Urine**', '**~1%** of filtered load', '**15–80%** (can exceed 100%)', 'Set distally'],
          ],
        },
        { type: 'slide', n: 13, caption: 'Renal K⁺ handling during low and high K⁺ intake: PT (67%) and TAL (20%) reabsorption are fixed; distal tubule and CCD switch from reabsorption (urine 1%) to secretion (urine 15–80%).', identify: ['PT 67%', 'TAL 20%', 'DT / CCD secretion', 'Urine 1% vs 15–80%'] },
        {
          type: 'list',
          ordered: true,
          title: 'The three determinants of distal K⁺ secretion (slide 14)',
          items: [
            '**Activity of the basolateral Na⁺/K⁺-ATPase**, which pumps K⁺ from blood into the cell.',
            '**Driving force** (electrochemical gradient) for K⁺ across the **apical** membrane: high cell [K⁺] and a **lumen-negative voltage** created by ENaC Na⁺ entry.',
            '**Permeability** of the apical membrane to K⁺ (number of open **ROMK and BK** channels).',
          ],
        },
        {
          type: 'p',
          text: '"Every change in K⁺ secretion results from an alteration in one or more of these factors." Run any drug or hormone through this checklist.',
        },
      ],
    },
    {
      id: 'romk',
      title: 'ROMK and BK channels',
      nodes: [
        {
          type: 'list',
          items: [
            '**ROMK** (renal outer medullary K⁺ channel; **Kir1.1**) moves K⁺ **out of cells** into the lumen.',
            'In the **TAL** it supports **K⁺ recycling**, which feeds NKCC2 and makes the lumen positive.',
            'In the **distal tubule and CCD** it is the **key K⁺ secretory channel** under baseline conditions.',
            'Principal-cell K⁺ exits through **ROMK**, apical **KCC1** (K⁺–Cl⁻ cotransport), **basolateral K⁺ channels** (back to blood), and apical **BK** ("big potassium", **flow/stretch-activated**) channels.',
          ],
        },
        { type: 'slide', n: 17, caption: 'ROMK in the TAL (K⁺ recycling for NKCC2) and CCD (K⁺ secretion); ROMK1 has two transmembrane segments with PKA, PKC and PTK phosphorylation sites (Lin et al., Physiology 2005).', identify: ['TAL: NKCC2 + ROMK recycling', 'CCD principal cell: ENaC + ROMK', 'ROMK structure'] },
        { type: 'slide', n: 19, caption: 'K⁺ exit in distal and collecting segments: Na⁺/K⁺-ATPase loads the cell; low cell Na⁺ drives apical Na⁺ entry; K⁺ leaves via ROMK, KCC1, BK, and basolateral K⁺ channels.', identify: ['Na⁺/K⁺-ATPase', 'Apical ENaC', 'ROMK', 'BK channel', 'KCC1'] },
        { type: 'slide', n: 22, caption: 'Regulation of ROMK and BK: low K⁺ excretion with ROMK sequestered and BK closed; normal with ROMK open; high K⁺ excretion with ROMK and BK both open.', identify: ['Low: ROMK sequestered, BK closed', 'Normal: ROMK open', 'High: ROMK + BK open'] },
        {
          type: 'callout',
          variant: 'note',
          title: '"ATP-dependent potassium channel"',
          text: 'Slide 16 calls ROMK an "ATP-dependent potassium channel". ROMK is an **inward-rectifier K⁺ channel** that moves K⁺ **passively** down its electrochemical gradient. It needs **PIP₂** to stay open and is **modulated** by ATP/ADP and by kinases (PKA opens it; WNK and Src-family kinases pull it off the membrane). It is not a pump. The **energy** for K⁺ secretion comes from the **basolateral Na⁺/K⁺-ATPase**.',
        },
      ],
    },
    {
      id: 'regulators',
      title: 'What turns distal K⁺ secretion up or down',
      nodes: [
        {
          type: 'table',
          title: 'Regulators of distal K⁺ secretion',
          head: ['Factor', 'Effect on secretion', 'Mechanism (three-factor checklist)'],
          rows: [
            ['**Aldosterone**', '**↑**', '↑ Na⁺/K⁺-ATPase (1), ↑ ENaC → lumen more negative (2), surfaces ROMK (3)'],
            ['**High plasma K⁺**', '**↑** (within minutes)', 'Stimulates Na⁺/K⁺-ATPase (1) → ↑ cell K⁺ (2); ↑ apical K⁺ permeability (3); ↑ tubular flow → BK (3); also stimulates **aldosterone** directly'],
            ['**High distal flow / Na⁺ delivery** (loop/thiazide diuretics, osmotic diuresis)', '**↑**', 'More ENaC Na⁺ entry → lumen-negative (2); flow opens **BK** and washes away secreted K⁺, keeping the gradient steep'],
            ['**Low intracellular Mg²⁺**', '**↑** (K⁺ wasting)', 'Mg²⁺ normally **blocks the ROMK pore** from inside; less block → more efflux (3)'],
            ['**Alkalosis**', '↑', 'K⁺ enters cells, including principal cells (2) (beyond lecture)'],
            ['**Acute acidosis**', '↓', 'Lower cell K⁺ and ROMK inhibition (beyond lecture)'],
            ['**ENaC block** (amiloride, triamterene), **MR block** (spironolactone)', '**↓**', 'Less lumen negativity (2); less pump and ROMK'],
            ['**ACE inhibitors/ARBs, heparin, NSAIDs**', '**↓**', 'Less aldosterone (heparin inhibits aldosterone synthesis; NSAIDs lower renin)'],
          ],
        },
        { type: 'slide', n: 23, caption: 'Aldosterone on tubular K⁺: (1) more Na⁺ uptake into principal cells, (2) the Na⁺/K⁺ antiporter raises cell K⁺, (3) more K⁺ driven into the lumen. Net: Na⁺ reabsorption with K⁺ loss.', identify: ['Aldosterone → MR', 'ENaC', 'Na⁺/K⁺-ATPase', 'ROMK', 'Principal cell vs intercalated cell'] },
        { type: 'slide', n: 24, caption: 'Aldosterone induces the Na⁺/K⁺-ATPase and apical Na⁺ channels and opens (surfaces) ROMK, promoting Na⁺ retention AND K⁺ excretion.', identify: ['↑ ROMK', '↑ ENaC', '↑ Na⁺/K⁺-ATPase'] },
        { type: 'slide', n: 28, caption: 'High tubular flow: K⁺ leaves the tubule before it can be reabsorbed, and BK channels open, raising distal K⁺ secretion.', identify: ['High flow', 'BK open', 'Increased urinary K⁺'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why Na⁺ and K⁺ excretion stay independent',
          text: 'Two opposite signals normally cancel out. **Volume depletion** raises **aldosterone** (↑ K⁺ secretion) but **lowers distal flow/Na⁺ delivery** (↓ K⁺ secretion), so K⁺ excretion stays stable. **Volume expansion** does the reverse. They **add together** (and cause K⁺ wasting) only when **both rise**: **diuretics** (high flow + volume loss → high aldosterone), **vomiting** (alkalosis + aldosterone + bicarbonaturia), or **primary hyperaldosteronism** (beyond lecture).',
        },
      ],
    },
    {
      id: 'magnesium',
      title: 'Magnesium',
      nodes: [
        {
          type: 'list',
          items: [
            'Like K⁺, Mg²⁺ is mainly **intracellular**, and **acidosis shifts Mg²⁺ out** of cells while **alkalosis shifts it in** (slide 7).',
            '**High intracellular Mg²⁺ blocks the ROMK pore** and prevents K⁺ efflux and loss. **Low intracellular Mg²⁺** enhances ROMK efflux → **K⁺ wasting**.',
            'When you treat chronic K⁺ problems or supplement K⁺, **check serum Mg²⁺**.',
          ],
        },
        {
          type: 'table',
          title: 'Renal Mg²⁺ handling (beyond lecture)',
          head: ['Segment', '% of filtered Mg²⁺ reabsorbed', 'Route'],
          rows: [
            ['Proximal tubule', '**10–20%** (less than for most ions)', 'Paracellular'],
            ['**Thick ascending limb**', '**60–70%** (major site)', '**Paracellular**, driven by the lumen-positive voltage; **claudin-16/19**'],
            ['**Distal convoluted tubule**', '**5–10%** (fine-tuning)', 'Transcellular via **TRPM6**; regulated by EGF and insulin'],
          ],
          caption: 'About 80% of plasma Mg²⁺ is filterable; FE_Mg is normally 2–4%.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Hypomagnesemia causes and consequences',
          items: [
            '**Causes:** **loop and thiazide diuretics**, **PPIs** (impaired gut TRPM6 absorption), **alcohol use disorder**, diarrhea or malabsorption, **aminoglycosides, cisplatin, amphotericin B**, **Gitelman/Bartter**.',
            '**Consequences:** **refractory hypokalemia** (ROMK unblocked), **hypocalcemia** (low Mg²⁺ impairs **PTH secretion** and action), **QT prolongation and torsades** (treat with IV Mg²⁺), tremor and tetany.',
            '**Rule:** in hypokalemia that does not correct, **replete Mg²⁺ first**.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'disorders',
      title: 'Hyperkalemia and hypokalemia',
      nodes: [
        {
          type: 'table',
          title: 'Causes (slides 31–32)',
          head: ['Mechanism', 'Hyperkalemia', 'Hypokalemia'],
          rows: [
            ['**Renal excretion**', '↓ **GFR** (renal failure); **low mineralocorticoid**; defective tubular secretion (**type 4 RTA**); **NSAIDs, K⁺-sparing diuretics** (ACE inhibitors/ARBs, trimethoprim, heparin)', '↑ **mineralocorticoid**; **diuretics** (loop, thiazide); high distal flow; vomiting (via alkalosis + aldosterone)'],
            ['**Load**', '**Endogenous**: hemolysis, rhabdomyolysis, tumor lysis. **Exogenous**: parenteral K⁺, dietary excess, **salt substitutes** (KCl)', '**Dietary restriction** (rarely alone); hemodilution'],
            ['**Transcellular shift**', '**Metabolic acidosis**, **insulin deficiency**, **β-blockers**, digoxin, hyperosmolality', '**Metabolic alkalosis**, **insulin excess**, **β2 agonists**'],
            ['**GI loss**', '—', '**Diarrhea**, laxatives'],
          ],
        },
        { type: 'slide', n: 31, caption: 'Causes of hyperkalemia: decreased excretion (renal failure, low mineralocorticoid, renal acidosis, NSAIDs, K⁺-sparing diuretics), excess load (hemolysis, rhabdomyolysis, parenteral, diet, salt substitutes), and shifts (acidosis, insulin deficiency, β-blockers).', identify: ['Decreased excretion', 'Endogenous load', 'Exogenous load', 'Transmembrane shifts'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Two misplaced items on slide 32',
          items: [
            '**Hydrochlorothiazide** is listed under "transmembrane shifts". Thiazides cause hypokalemia by **renal K⁺ wasting** (more Na⁺ and flow to the collecting duct, plus secondary aldosterone), as slides 33–37 show. **Shift-causing drugs** are **insulin, β2 agonists (albuterol), theophylline/caffeine**.',
            '**"Increased GFR"** is not a recognized cause of hypokalemia. The relevant variable is **distal flow and Na⁺ delivery**. **Diarrhea** is GI loss, not "increased potassium excretion" by the kidney (it is listed under that heading).',
          ],
        },
        {
          type: 'table',
          title: 'Clinical effects',
          head: ['', 'Hyperkalemia', 'Hypokalemia'],
          rows: [
            ['Membrane', 'Resting potential **less negative** (depolarized) → fast Na⁺ channels **inactivate** → ↓ excitability', 'Resting potential **more negative** (hyperpolarized) → ↓ excitability; ↑ automaticity in the heart'],
            ['ECG (beyond lecture)', '**Peaked T** → PR prolongation, P loss → **wide QRS** → sine wave → VF/asystole', '**Flat T, U waves**, ST depression, QT(U) prolongation, arrhythmias (esp. with digoxin)'],
            ['Muscle', 'Weakness, paralysis', 'Weakness, cramps, **paralysis**, **rhabdomyolysis**, ileus'],
            ['Kidney', '—', '**Impaired urine concentration** (nephrogenic DI-like) and ↑ **NH₄⁺ production** (can precipitate hepatic encephalopathy)'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Emergency treatment of hyperkalemia',
          items: [
            '**1. Stabilize:** **IV calcium gluconate** (or chloride) when there are ECG changes. It raises the threshold potential; it does not lower K⁺. Works in minutes and lasts 30–60 min.',
            '**2. Shift:** **insulin + glucose** (the lecture’s emergency treatment), **nebulized albuterol** (β2), and **sodium bicarbonate** only if there is metabolic acidosis.',
            '**3. Remove:** **loop diuretic** (if making urine), **K⁺ binders** (patiromer, sodium zirconium cyclosilicate), or **hemodialysis** (definitive in renal failure).',
            '**4. Stop** the culprits: K⁺ supplements, salt substitutes, ACE inhibitors/ARBs, MRAs, NSAIDs, trimethoprim, heparin.',
            'Rule out **pseudohyperkalemia** (hemolyzed sample, tight tourniquet, fist clenching, very high platelets or WBCs).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'drugs',
      title: 'Diuretics and K⁺',
      nodes: [
        {
          type: 'list',
          items: [
            '**Thiazides** (block the Na⁺/Cl⁻ symporter in the DCT) are commonly used for **hypertension**. They are minimal-to-moderate diuretics with few adverse effects.',
            'Thiazide adverse effects: **K⁺ wasting** (may need gentle dietary K⁺ supplements), **Mg²⁺ wasting**, **Ca²⁺ retention**, and hyperglycemia, hyperlipidemia, hyperuricemia/**gout**.',
            'Why thiazides waste K⁺: less Cl⁻ reabsorbed distally, **more Na⁺ delivered** to the collecting duct → more ENaC Na⁺ entry → more K⁺ secreted. Volume contraction also raises **aldosterone**.',
          ],
        },
        { type: 'slide', n: 35, caption: 'Thiazides block the DCT Na⁺–Cl⁻ cotransporter; Ca²⁺ reabsorption via the apical channel and basolateral Na⁺/Ca²⁺ exchange increases.', identify: ['Blocked NCC', 'Apical Ca²⁺ channel', 'Basolateral Na⁺/Ca²⁺ exchange'] },
        { type: 'slide', n: 36, caption: 'Potassium wasting: more Na⁺ delivered from the distal segment drives ENaC entry and K⁺ secretion in the collecting duct.', identify: ['↑ Distal Na⁺ delivery', '↑ ENaC Na⁺ entry', '↑ K⁺ secretion'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Thiazide metabolic effects',
          text: 'Slide 37 says K⁺ wasting is "thought to contribute to" elevated cholesterol, glucose and gout. **Hyperglycemia** is partly K⁺-related: hypokalemia impairs insulin secretion, and keeping K⁺ normal blunts it. **Hyperuricemia** has a different mechanism: thiazides **compete with urate for proximal organic anion secretion**, and volume contraction **increases proximal urate reabsorption**. **Lipid** rises are small and mostly transient.',
        },
        {
          type: 'table',
          title: 'K⁺-sparing drugs (slides 38–41, corrected)',
          head: ['Drug', 'Target', 'Class'],
          rows: [
            ['**Amiloride**, **triamterene**', 'Block apical **ENaC** in principal cells', 'K⁺-sparing **diuretics**'],
            ['**Spironolactone**, **eplerenone**', 'Block the **mineralocorticoid receptor** (aldosterone antagonists)', 'K⁺-sparing **diuretics**'],
            ['**ACE inhibitors (lisinopril), ARBs (losartan)**', '↓ Ang II → ↓ **aldosterone**', '**Not diuretics**: K⁺-**retaining** antihypertensives'],
            ['**Heparin** (even low dose)', 'Inhibits adrenal **aldosterone synthesis**', 'Rare, but adds risk with ACE inhibitors/ARBs/spironolactone'],
            ['**Trimethoprim**, **pentamidine**', 'Block ENaC (amiloride-like)', 'Antimicrobials (beyond lecture)'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Fixing two lines on slides 38 and 41',
          text: 'Slide 38 lists "ACE and ARB inhibitors (lisinopril, losartan)" as K⁺-sparing **diuretics**. They spare K⁺ by lowering aldosterone, but they are **not diuretics**. Slide 41 says amiloride, **spironolactone** and triamterene all "block sodium entry". Amiloride and triamterene block **ENaC** directly. **Spironolactone blocks the aldosterone receptor**, which **indirectly** reduces ENaC, Na⁺/K⁺-ATPase and ROMK. The distinction matters for **Liddle syndrome**: amiloride works and spironolactone does not.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Combining wasting and sparing',
          text: 'Pairing a **thiazide or loop** (K⁺-wasting) with a **K⁺-sparing** agent (fixed combos: HCTZ/triamterene, HCTZ/amiloride, HCTZ/spironolactone) balances K⁺. Combining an **ACE inhibitor/ARB + spironolactone + K⁺ supplement or salt substitute**, especially with CKD or NSAIDs, is the classic route to **life-threatening hyperkalemia** (beyond lecture).',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'omm',
      title: 'OMM integration',
      nodes: [
        {
          type: 'callout',
          variant: 'omm',
          title: 'K⁺, muscle and the somatic exam (beyond lecture)',
          items: [
            '**Hypokalemia** and **hypomagnesemia** cause **muscle cramps, weakness and fasciculations**. Before attributing diffuse muscle hypertonicity or cramping to somatic dysfunction, check **K⁺ and Mg²⁺**, especially in patients on diuretics or PPIs.',
            '**Hyperkalemia** can present as **ascending weakness**. OMT is irrelevant until the electrolyte emergency is treated.',
            'Strenuous exercise transiently raises plasma K⁺ (muscle release), and β2 activity partly buffers it. Post-exercise cramps are multifactorial.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'After a K⁺-rich meal, the most important hormone shifting K⁺ into cells is:',
      choices: [
        { text: 'Aldosterone', why: 'Mainly renal excretion over hours.' },
        { text: 'Insulin', why: 'Correct.' },
        { text: 'Glucagon', why: 'No.' },
        { text: 'ADH', why: 'No.' },
        { text: 'ANP', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Insulin → Na⁺/K⁺-ATPase → K⁺ into cells within minutes.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Metabolic acidosis (mineral acid) tends to:',
      choices: [
        { text: 'Shift K⁺ into cells → hypokalemia', why: 'That is alkalosis.' },
        { text: 'Shift K⁺ (and Mg²⁺) out of cells → hyperkalemia', why: 'Correct.' },
        { text: 'Have no effect on K⁺', why: 'It does.' },
        { text: 'Increase renal K⁺ secretion acutely', why: 'Acute acidosis decreases it.' },
        { text: 'Increase insulin', why: 'No.' },
      ],
      answer: 1,
      explanation: 'H⁺ enters cells in exchange for K⁺ and Mg²⁺.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Urinary K⁺ excretion is mainly determined by:',
      choices: [
        { text: 'Glomerular filtration', why: 'Filtered K⁺ is mostly reabsorbed proximally.' },
        { text: 'The proximal tubule', why: 'Fixed ~67% reabsorption.' },
        { text: 'The distal tubule and collecting duct', why: 'Correct.' },
        { text: 'The thin descending limb', why: 'No.' },
        { text: 'The renal pelvis', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Distal secretion (or reabsorption) sets excretion.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Urinary K⁺ excretion exceeds the filtered load. This proves:',
      choices: [
        { text: 'Laboratory error', why: 'It is physiologically possible.' },
        { text: 'Net tubular secretion of K⁺', why: 'Correct.' },
        { text: 'Increased GFR', why: 'That raises the filtered load, not excretion above it.' },
        { text: 'Proximal reabsorption failure only', why: 'That cannot exceed 100%.' },
        { text: 'K⁺ binding to plasma proteins', why: 'K⁺ is not protein-bound.' },
      ],
      answer: 1,
      explanation: 'With high intake, distal secretion can drive excretion above 100% of filtered K⁺.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Which is NOT one of the three determinants of distal K⁺ secretion?',
      choices: [
        { text: 'Basolateral Na⁺/K⁺-ATPase activity', why: 'One of the three.' },
        { text: 'Apical electrochemical driving force', why: 'One of the three.' },
        { text: 'Apical K⁺ permeability', why: 'One of the three.' },
        { text: 'Plasma albumin concentration', why: 'Correct. K⁺ is not protein-bound.' },
        { text: 'None; all are determinants', why: 'Albumin is not.' },
      ],
      answer: 3,
      explanation: 'Pump, gradient, permeability.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'BK channels in the distal nephron are primarily activated by:',
      choices: [
        { text: 'High tubular flow / stretch', why: 'Correct.' },
        { text: 'Low plasma K⁺', why: 'Low K⁺ closes them.' },
        { text: 'ADH via cAMP alone', why: 'Not the main stimulus.' },
        { text: 'Spironolactone', why: 'No.' },
        { text: 'High intracellular Mg²⁺', why: 'Mg²⁺ blocks ROMK.' },
      ],
      answer: 0,
      explanation: 'Flow-dependent K⁺ secretion explains diuretic K⁺ wasting.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Low intracellular Mg²⁺ causes K⁺ wasting by:',
      choices: [
        { text: 'Inhibiting the Na⁺/K⁺-ATPase', why: 'Not the lecture mechanism.' },
        { text: 'Relieving Mg²⁺ block of the ROMK pore, increasing K⁺ efflux', why: 'Correct.' },
        { text: 'Increasing aldosterone', why: 'No.' },
        { text: 'Blocking ENaC', why: 'That would spare K⁺.' },
        { text: 'Increasing PT reabsorption', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Replete Mg²⁺ to fix refractory hypokalemia.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Aldosterone increases K⁺ secretion by all of the following EXCEPT:',
      choices: [
        { text: 'Inducing the basolateral Na⁺/K⁺-ATPase', why: 'It does.' },
        { text: 'Increasing apical ENaC', why: 'It does.' },
        { text: 'Surfacing ROMK channels', why: 'It does.' },
        { text: 'Blocking apical K⁺ channels', why: 'Correct. That would reduce secretion.' },
        { text: 'Making the lumen more negative', why: 'It does, via ENaC.' },
      ],
      answer: 3,
      explanation: 'Aldosterone: Na⁺ in, K⁺ out.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Hyperkalemia affects excitable cells mainly by:',
      choices: [
        { text: 'Hyperpolarizing the membrane', why: 'That is hypokalemia.' },
        { text: 'Depolarizing the resting membrane and inactivating fast Na⁺ channels', why: 'Correct.' },
        { text: 'Increasing Na⁺ channel availability', why: 'Opposite.' },
        { text: 'Blocking Ca²⁺ channels', why: 'No.' },
        { text: 'Increasing the K⁺ equilibrium potential magnitude', why: 'It decreases it.' },
      ],
      answer: 1,
      explanation: 'Less negative RMP → Na⁺ channel inactivation → ↓ excitability, conduction block.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which drug lowers K⁺ secretion by directly blocking apical ENaC?',
      choices: [
        { text: 'Spironolactone', why: 'MR antagonist (indirect).' },
        { text: 'Amiloride', why: 'Correct.' },
        { text: 'Lisinopril', why: 'Lowers aldosterone.' },
        { text: 'Hydrochlorothiazide', why: 'K⁺-wasting.' },
        { text: 'Furosemide', why: 'K⁺-wasting.' },
      ],
      answer: 1,
      explanation: 'Amiloride and triamterene block ENaC; spironolactone and eplerenone block MR.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Thiazides cause hypokalemia mainly through:',
      choices: [
        { text: 'Shifting K⁺ into cells', why: 'Not the main mechanism.' },
        { text: 'Increased Na⁺ and flow delivery to the collecting duct plus secondary aldosterone', why: 'Correct.' },
        { text: 'Blocking ROMK', why: 'That would spare K⁺.' },
        { text: 'Decreasing GFR', why: 'No.' },
        { text: 'GI K⁺ loss', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Renal wasting, not a shift.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Heparin can contribute to hyperkalemia by:',
      choices: [
        { text: 'Inhibiting adrenal aldosterone synthesis', why: 'Correct.' },
        { text: 'Causing hemolysis', why: 'No.' },
        { text: 'Blocking insulin', why: 'No.' },
        { text: 'Stimulating renin', why: 'No.' },
        { text: 'Increasing GFR', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Even low-dose heparin can cause hypoaldosteronism; watch with ACE inhibitors/ARBs/MRAs.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 68-year-old man on dialysis misses two sessions. K⁺ is 7.4 mEq/L; ECG shows peaked T waves and a widened QRS. What is the FIRST medication to give?',
      choices: [
        { text: 'IV calcium gluconate', why: 'Correct. It stabilizes the cardiac membrane within minutes.' },
        { text: 'IV insulin with glucose', why: 'Second step (shift).' },
        { text: 'Oral patiromer', why: 'Slow removal.' },
        { text: 'IV furosemide', why: 'Anuric patient; ineffective.' },
        { text: 'Sodium bicarbonate', why: 'Only helps with acidosis; not first.' },
      ],
      answer: 0,
      explanation: 'Stabilize → shift (insulin/glucose, albuterol) → remove (dialysis).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem: 'A 55-year-old woman with alcohol use disorder has K⁺ 2.8 mEq/L that stays below 3.0 despite 120 mEq of KCl over 2 days. Which test should be checked next?',
      choices: [
        { text: 'Serum magnesium', why: 'Correct. Low Mg²⁺ unblocks ROMK → ongoing K⁺ wasting.' },
        { text: 'Serum lipase', why: 'Not relevant to refractory hypokalemia.' },
        { text: 'Serum calcium only', why: 'Mg²⁺ is the key.' },
        { text: 'Thyroid antibodies', why: 'No.' },
        { text: 'Urine glucose', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Replete Mg²⁺ and K⁺ together.',
      omm: false,
    },
    {
      id: 'c3',
      stem: 'A 72-year-old man with heart failure on lisinopril and spironolactone uses a "salt substitute" for flavor. K⁺ is 6.8 mEq/L. What is the main contributing mechanism?',
      choices: [
        { text: 'High exogenous K⁺ (KCl) plus reduced aldosterone effect, impairing distal secretion', why: 'Correct.' },
        { text: 'Increased distal flow', why: 'That would raise secretion.' },
        { text: 'Metabolic alkalosis', why: 'That lowers K⁺.' },
        { text: 'Insulin excess', why: 'That lowers K⁺.' },
        { text: 'Increased ROMK', why: 'Opposite.' },
      ],
      answer: 0,
      explanation: 'Salt substitutes are KCl. Counsel patients on RAAS blockers.',
      omm: false,
    },
    {
      id: 'c4',
      stem: 'A 19-year-old with type 1 diabetes arrives in DKA: glucose 610, pH 7.12, K⁺ 5.6 mEq/L. Which statement is correct?',
      choices: [
        { text: 'Total-body K⁺ is depleted; insulin will shift K⁺ into cells and can cause dangerous hypokalemia', why: 'Correct.' },
        { text: 'Total-body K⁺ is high; no K⁺ will be needed', why: 'Osmotic diuresis depletes K⁺.' },
        { text: 'Insulin will raise K⁺', why: 'It lowers K⁺.' },
        { text: 'The hyperkalemia is mainly from cell lysis', why: 'Mainly insulin deficiency and hyperosmolality.' },
        { text: 'Give bicarbonate first to lower K⁺', why: 'Not standard in DKA unless pH < 6.9.' },
      ],
      answer: 0,
      explanation: 'Start K⁺ replacement once K⁺ < 5.0–5.3, and hold insulin if K⁺ < 3.3.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem: 'A 26-year-old woman with bulimia has K⁺ 2.6 mEq/L, HCO₃⁻ 36 mEq/L and urine Cl⁻ 8 mEq/L. Her K⁺ is lost mainly:',
      choices: [
        { text: 'In vomitus', why: 'Gastric fluid has little K⁺ (~10 mEq/L).' },
        { text: 'In the urine, from alkalosis, bicarbonaturia and volume-driven aldosterone', why: 'Correct.' },
        { text: 'In stool', why: 'No diarrhea.' },
        { text: 'Via cell lysis', why: 'No.' },
        { text: 'In sweat', why: 'Minor.' },
      ],
      answer: 1,
      explanation: 'Vomiting → saline-responsive alkalosis (low urine Cl⁻); renal K⁺ wasting. Replace NaCl and KCl.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem: 'A 34-year-old man with HIV develops K⁺ 6.1 mEq/L on high-dose trimethoprim-sulfamethoxazole for Pneumocystis. What is the mechanism?',
      choices: [
        { text: 'Trimethoprim blocks ENaC like amiloride, reducing the lumen-negative drive for K⁺ secretion', why: 'Correct.' },
        { text: 'Trimethoprim stimulates aldosterone', why: 'Opposite effect.' },
        { text: 'Sulfamethoxazole causes hemolysis in everyone', why: 'Only with G6PD deficiency, and not the main mechanism.' },
        { text: 'Trimethoprim increases BK channel opening', why: 'No.' },
        { text: 'Trimethoprim causes alkalosis', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Trimethoprim: ENaC block (hyperkalemia) + creatinine secretion block (creatinine rise).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem: 'A 63-year-old man on hydrochlorothiazide 50 mg/day for 2 years has K⁺ 3.0 mEq/L, glucose 138 (previously normal) and a recent gout flare. Which change best addresses both the K⁺ and the metabolic effects?',
      choices: [
        { text: 'Reduce the thiazide dose and add a K⁺-sparing agent (e.g., amiloride) or an ACE inhibitor/ARB', why: 'Correct.' },
        { text: 'Add furosemide', why: 'More K⁺ wasting.' },
        { text: 'Add a second thiazide', why: 'Worse.' },
        { text: 'Start insulin', why: 'Treats glucose only.' },
        { text: 'Stop all antihypertensives', why: 'Unnecessary.' },
      ],
      answer: 0,
      explanation: 'Lower thiazide doses have fewer metabolic effects; keeping K⁺ normal limits hyperglycemia.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 41-year-old marathon runner on a thiazide and omeprazole has diffuse calf and paraspinal cramping with tissue texture changes but no focal dysfunction. What is the best next step?',
      choices: [
        { text: 'Check K⁺ and Mg²⁺ before attributing the findings to somatic dysfunction', why: 'Correct. Thiazide and PPI both lower Mg²⁺; thiazide lowers K⁺.' },
        { text: 'High-velocity thrust to every restricted segment', why: 'Treat the electrolyte cause first.' },
        { text: 'Increase the thiazide dose', why: 'Worsens it.' },
        { text: 'Lymphatic pump only', why: 'Does not address the cause.' },
        { text: 'Reassure: cramps are always benign', why: 'Electrolyte disturbances can cause arrhythmias.' },
      ],
      answer: 0,
      explanation: 'Hypokalemia and hypomagnesemia cause cramps and arrhythmias; replete them, then reassess.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
