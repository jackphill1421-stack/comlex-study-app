// Source: FMM3/Physiology_export (1).zip › L#34 (2) - Tubular functions 2 (1).pptx — Robert A. Johnson, PhD (25 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const glucoseSvg = `
<svg viewBox="0 0 680 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Glucose titration curve with GFR 125 mL/min. Filtered load rises linearly with plasma glucose (1.25 mg/min per mg/dL). Reabsorption equals filtered load at low glucose, then bends and plateaus at the transport maximum of about 375 mg/min, reached near a plasma glucose of 300 to 350 mg/dL. Excretion begins at the renal threshold of about 180 to 200 mg/dL, before Tm, because nephrons differ in capacity (splay), then rises parallel to the filtered load. Normal plasma glucose of about 100 mg/dL is far below threshold.">
<style>.tm-t{fill:var(--ink);font-size:13px;font-weight:700}.tm-h{fill:var(--ink);font-size:11px;font-weight:700}.tm-v{fill:var(--ink);font-size:10.5px}.tm-s{fill:var(--muted);font-size:10px}</style>
<text class="tm-t" x="340" y="18" text-anchor="middle">Glucose titration: filtered, reabsorbed, excreted (GFR 125 mL/min)</text>
<line x1="70" y1="300" x2="490" y2="300" stroke="var(--ink)"/><line x1="70" y1="300" x2="70" y2="50" stroke="var(--ink)"/>
<line x1="70.0" y1="300" x2="70.0" y2="304" stroke="var(--ink)"/>
<text class="tm-s" x="70.0" y="316" text-anchor="middle">0</text>
<line x1="140.0" y1="300" x2="140.0" y2="304" stroke="var(--ink)"/>
<text class="tm-s" x="140.0" y="316" text-anchor="middle">100</text>
<line x1="210.0" y1="300" x2="210.0" y2="304" stroke="var(--ink)"/>
<text class="tm-s" x="210.0" y="316" text-anchor="middle">200</text>
<line x1="280.0" y1="300" x2="280.0" y2="304" stroke="var(--ink)"/>
<text class="tm-s" x="280.0" y="316" text-anchor="middle">300</text>
<line x1="350.0" y1="300" x2="350.0" y2="304" stroke="var(--ink)"/>
<text class="tm-s" x="350.0" y="316" text-anchor="middle">400</text>
<line x1="420.0" y1="300" x2="420.0" y2="304" stroke="var(--ink)"/>
<text class="tm-s" x="420.0" y="316" text-anchor="middle">500</text>
<line x1="490.0" y1="300" x2="490.0" y2="304" stroke="var(--ink)"/>
<text class="tm-s" x="490.0" y="316" text-anchor="middle">600</text>
<text class="tm-s" x="64" y="304.0" text-anchor="end">0</text>
<text class="tm-s" x="64" y="220.7" text-anchor="end">250</text>
<text class="tm-s" x="64" y="137.3" text-anchor="end">500</text>
<text class="tm-s" x="64" y="54.0" text-anchor="end">750</text>
<text class="tm-v" x="280.0" y="332" text-anchor="middle">Plasma glucose (mg/dL)</text>
<text class="tm-v" x="18" y="175.0" text-anchor="middle" style="writing-mode:vertical-rl">mg/min</text>
<polyline points="70.0,300.0 77.0,295.8 84.0,291.7 91.0,287.5 98.0,283.3 105.0,279.2 112.0,275.0 119.0,270.8 126.0,266.7 133.0,262.5 140.0,258.3 147.0,254.2 154.0,250.0 161.0,245.8 168.0,241.7 175.0,237.5 182.0,233.3 189.0,229.2 196.0,225.0 203.0,220.8 210.0,216.7 217.0,212.5 224.0,208.3 231.0,204.2 238.0,200.0 245.0,195.8 252.0,191.7 259.0,187.5 266.0,183.3 273.0,179.2 280.0,175.0 287.0,170.8 294.0,166.7 301.0,162.5 308.0,158.3 315.0,154.2 322.0,150.0 329.0,145.8 336.0,141.7 343.0,137.5 350.0,133.3 357.0,129.2 364.0,125.0 371.0,120.8 378.0,116.7 385.0,112.5 392.0,108.3 399.0,104.2 406.0,100.0 413.0,95.8 420.0,91.7 427.0,87.5 434.0,83.3 441.0,79.2 448.0,75.0 455.0,70.8 462.0,66.7 469.0,62.5 476.0,58.3 483.0,54.2 490.0,50.0" fill="none" stroke="var(--c5)" stroke-width="2.5"/>
<polyline points="70.0,300.0 73.5,298.0 77.0,295.9 80.5,293.8 84.0,291.7 87.5,289.6 91.0,287.6 94.5,285.5 98.0,283.4 101.5,281.3 105.0,279.3 108.5,277.2 112.0,275.1 115.5,273.0 119.0,271.0 122.5,268.9 126.0,266.8 129.5,264.8 133.0,262.7 136.5,260.6 140.0,258.6 143.5,256.5 147.0,254.5 150.5,252.4 154.0,250.4 157.5,248.4 161.0,246.3 164.5,244.3 168.0,242.3 171.5,240.3 175.0,238.2 178.5,236.2 182.0,234.3 185.5,232.3 189.0,230.3 192.5,228.3 196.0,226.4 199.5,224.5 203.0,222.6 206.5,220.7 210.0,218.8 213.5,216.9 217.0,215.1 220.5,213.3 224.0,211.5 227.5,209.8 231.0,208.0 234.5,206.3 238.0,204.7 241.5,203.1 245.0,201.5 248.5,200.0 252.0,198.5 255.5,197.0 259.0,195.6 262.5,194.3 266.0,193.0 269.5,191.8 273.0,190.6 276.5,189.5 280.0,188.4 283.5,187.4 287.0,186.4 290.5,185.5 294.0,184.7 297.5,183.9 301.0,183.1 304.5,182.5 308.0,181.8 311.5,181.2 315.0,180.7 318.5,180.2 322.0,179.7 325.5,179.3 329.0,178.9 332.5,178.5 336.0,178.2 339.5,177.9 343.0,177.6 346.5,177.3 350.0,177.1 353.5,176.9 357.0,176.7 360.5,176.6 364.0,176.4 367.5,176.3 371.0,176.1 374.5,176.0 378.0,175.9 381.5,175.8 385.0,175.7 388.5,175.7 392.0,175.6 395.5,175.5 399.0,175.5 402.5,175.4 406.0,175.4 409.5,175.4 413.0,175.3 416.5,175.3 420.0,175.3 423.5,175.2 427.0,175.2 430.5,175.2 434.0,175.2 437.5,175.2 441.0,175.1 444.5,175.1 448.0,175.1 451.5,175.1 455.0,175.1 458.5,175.1 462.0,175.1 465.5,175.1 469.0,175.1 472.5,175.1 476.0,175.0 479.5,175.0 483.0,175.0 486.5,175.0 490.0,175.0" fill="none" stroke="var(--c1)" stroke-width="2.5"/>
<polyline points="70.0,300.0 73.5,300.0 77.0,300.0 80.5,300.0 84.0,300.0 87.5,299.9 91.0,299.9 94.5,299.9 98.0,299.9 101.5,299.9 105.0,299.9 108.5,299.9 112.0,299.9 115.5,299.9 119.0,299.9 122.5,299.8 126.0,299.8 129.5,299.8 133.0,299.8 136.5,299.8 140.0,299.7 143.5,299.7 147.0,299.7 150.5,299.6 154.0,299.6 157.5,299.6 161.0,299.5 164.5,299.5 168.0,299.4 171.5,299.3 175.0,299.3 178.5,299.2 182.0,299.1 185.5,299.0 189.0,298.9 192.5,298.7 196.0,298.6 199.5,298.4 203.0,298.3 206.5,298.1 210.0,297.9 213.5,297.7 217.0,297.4 220.5,297.1 224.0,296.8 227.5,296.5 231.0,296.1 234.5,295.7 238.0,295.3 241.5,294.8 245.0,294.3 248.5,293.8 252.0,293.2 255.5,292.5 259.0,291.9 262.5,291.1 266.0,290.3 269.5,289.5 273.0,288.6 276.5,287.6 280.0,286.6 283.5,285.5 287.0,284.4 290.5,283.2 294.0,282.0 297.5,280.7 301.0,279.4 304.5,278.0 308.0,276.5 311.5,275.0 315.0,273.5 318.5,271.9 322.0,270.3 325.5,268.7 329.0,267.0 332.5,265.2 336.0,263.5 339.5,261.7 343.0,259.9 346.5,258.1 350.0,256.2 353.5,254.3 357.0,252.4 360.5,250.5 364.0,248.6 367.5,246.7 371.0,244.7 374.5,242.7 378.0,240.7 381.5,238.8 385.0,236.8 388.5,234.7 392.0,232.7 395.5,230.7 399.0,228.7 402.5,226.6 406.0,224.6 409.5,222.6 413.0,220.5 416.5,218.5 420.0,216.4 423.5,214.4 427.0,212.3 430.5,210.2 434.0,208.2 437.5,206.1 441.0,204.0 444.5,202.0 448.0,199.9 451.5,197.8 455.0,195.7 458.5,193.7 462.0,191.6 465.5,189.5 469.0,187.4 472.5,185.4 476.0,183.3 479.5,181.2 483.0,179.1 486.5,177.0 490.0,175.0" fill="none" stroke="var(--c3)" stroke-width="2.5"/>
<line x1="140.0" y1="300" x2="140.0" y2="50" stroke="var(--muted)" stroke-dasharray="4 4"/>
<line x1="203.0" y1="300" x2="203.0" y2="50" stroke="var(--c3)" stroke-dasharray="4 4"/>
<line x1="308.0" y1="300" x2="308.0" y2="50" stroke="var(--c1)" stroke-dasharray="4 4"/>
<text class="tm-s" x="136.0" y="62" text-anchor="end">normal</text>
<text class="tm-s" x="207.0" y="62" text-anchor="start" style="fill:var(--c3)">threshold</text>
<text class="tm-s" x="312.0" y="76" text-anchor="start" style="fill:var(--c1)">Tm reached</text>
<line x1="70" y1="175.0" x2="490" y2="175.0" stroke="var(--c1)" stroke-dasharray="2 3" stroke-width="0.8"/>
<text class="tm-s" x="488" y="169.0" text-anchor="end" style="fill:var(--c1)">Tm ≈ 375 mg/min</text>
<line x1="510" y1="60" x2="532" y2="60" stroke="var(--c5)" stroke-width="3"/>
<text class="tm-h" x="538" y="64" text-anchor="start">Filtered load</text>
<text class="tm-s" x="538" y="78" text-anchor="start">= GFR × P_glucose</text>
<line x1="510" y1="100" x2="532" y2="100" stroke="var(--c1)" stroke-width="3"/>
<text class="tm-h" x="538" y="104" text-anchor="start">Reabsorbed</text>
<text class="tm-s" x="538" y="118" text-anchor="start">plateaus at Tm</text>
<line x1="510" y1="140" x2="532" y2="140" stroke="var(--c3)" stroke-width="3"/>
<text class="tm-h" x="538" y="144" text-anchor="start">Excreted</text>
<text class="tm-s" x="538" y="158" text-anchor="start">= filtered − reabsorbed</text>
<rect x="504" y="184" width="170" height="116" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="tm-h" x="512" y="202" text-anchor="start">Splay: glucose spills</text>
<text class="tm-s" x="512" y="216" text-anchor="start">before Tm because some</text>
<text class="tm-s" x="512" y="230" text-anchor="start">nephrons saturate first</text>
<text class="tm-s" x="512" y="244" text-anchor="start">(and SGLT affinity).</text>
<text class="tm-h" x="512" y="264" text-anchor="start">Pregnancy and SGLT2</text>
<text class="tm-s" x="512" y="278" text-anchor="start">inhibitors lower the</text>
<text class="tm-s" x="512" y="292" text-anchor="start">threshold → glycosuria.</text>
</svg>
`

export default {
  summary: [
    '**Urea** is made in the **liver** from amino acid nitrogen and is excreted mainly by the kidney. It is freely filtered, then **reabsorbed** (proximal tubule, inner medullary collecting duct) and **secreted** (thin limbs, via **UT-A2**), with **net reabsorption**. Urea clearance is roughly half of GFR. **Urea recycling** into the inner medulla supplies about half of the papillary osmolality.',
    '**ADH** increases water reabsorption, which would dilute the medulla. But it also **induces urea transporters (UT-A1/A3)** in the inner medullary collecting duct, so urea floods the medulla and **prevents washout**. This is why low-protein diets impair maximal urine concentration.',
    '**Glucose** is freely filtered and essentially **all reabsorbed in the proximal tubule**: apical **SGLT2** (early PT, high capacity/low affinity, 1 Na⁺:1 glucose) and **SGLT1** (late PT, low capacity/high affinity, 2 Na⁺:1 glucose), then basolateral **GLUT2/GLUT1**. Above the **renal threshold (~180–200 mg/dL)**, glucose spills; reabsorption plateaus at **Tm ≈ 375 mg/min**. Unreabsorbed glucose causes **osmotic diuresis**.',
    '**Amino acids** are reabsorbed in the proximal tubule by Na⁺-coupled (and some Na⁺-independent) transporters with a **Tm**. Similar amino acids **compete** for the same carrier. **Oligopeptides** are either co-transported or broken down at the brush border; filtered **proteins** are taken up by **receptor-mediated endocytosis** (megalin–cubilin).',
    'The proximal tubule also conserves **lactate and pyruvate**, **secretes organic anions and cations**, and reabsorbs most filtered **phosphate** (~80–90%; PTH inhibits it). Aminoaciduria points to a transport or metabolic disorder: **cystinuria** (COLA transporter; stones), **Hartnup** (neutral amino acids), and **Fanconi syndrome** (generalized PT failure; e.g., **cystinosis**).',
  ],
  sections: [
    {
      id: 'urea',
      title: 'Urea handling and urea recycling',
      nodes: [
        {
          type: 'list',
          items: [
            'Urea is produced mainly in the **liver** (urea cycle) as a by-product of amino acid metabolism. The **kidney** is the main route for eliminating it.',
            'It is **freely filtered**, then both **reabsorbed and secreted**. Overall there is **net reabsorption**, so **urea clearance is less than GFR**.',
            '**Reabsorption sites:** the **proximal tubule** (~50%, passive, linked to water) and the **inner medullary collecting duct** (via urea transporters).',
            '**Secretion site:** the **thin limbs** of the loop of Henle (urea transporter UT-A2, facilitated diffusion).',
          ],
        },
        { type: 'slide', n: 6, caption: 'Urea handling along the nephron: ~50% reabsorbed proximally, secreted in the thin limbs (110% of the filtered load at the end of the loop), reabsorbed in the inner medullary collecting duct; ~40% of the filtered load is excreted.', identify: ['Proximal reabsorption', 'Thin-limb secretion', 'Medullary collecting duct reabsorption', 'Percent remaining'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why proximal urea reabsorption tracks flow',
          text: 'In the proximal tubule, water leaves the lumen faster than urea, partly dragging urea with it (solvent drag). Because urea does not leave as efficiently as Na⁺, the **luminal urea concentration rises**, creating a **diffusion gradient** out of the tubule. The **slower the tubular flow** (volume depletion), the more time water has to leave, and the **more urea is reabsorbed**. That is why **BUN rises out of proportion to creatinine (BUN:Cr > 20) in prerenal states**.',
        },
        {
          type: 'list',
          ordered: true,
          title: 'The urea recycling loop',
          items: [
            'The **medullary interstitium** has a **high urea concentration**.',
            '**Thin limbs** contain the urea transporter **UT-A2** (the slide calls it UT2), which lets urea **diffuse into the lumen**. By the end of the loop, luminal urea is about **110% of the filtered load**.',
            'Urea then flows through the TAL, DCT and cortical/outer medullary collecting duct, which are **impermeable to urea**. Meanwhile water is reabsorbed (with ADH), so luminal urea becomes **very concentrated**.',
            'In the **inner medullary collecting duct**, apical **UT-A1** and basolateral **UT-A3** let urea **leave down its gradient** into the deep medulla.',
            'This keeps **interstitial urea high** for the countercurrent system. Urea supplies roughly **half of the inner medullary osmolality** (beyond lecture: the fraction).',
          ],
        },
        { type: 'slide', n: 8, caption: 'Urea transporters (gold dots) normally support the medullary osmotic gradient.', identify: ['Thin-limb urea transporters', 'Inner medullary collecting duct urea transporters', 'Interstitial osmolality'] },
        { type: 'slide', n: 10, caption: 'With high vasopressin, water reabsorption could dilute the medulla, but vasopressin also induces urea transporters that move urea into the medulla and reduce osmolar washout.', identify: ['ADH-driven water reabsorption', 'ADH-induced urea transport', 'Inner medulla'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Urea on exams',
          items: [
            '**BUN:Cr > 20** → prerenal azotemia (enhanced proximal urea reabsorption), **GI bleeding** (blood protein digested to urea), high-protein feeding, steroids or catabolic states.',
            '**Low BUN**: liver failure (no urea synthesis), malnutrition/low protein, SIADH (dilution and increased urea excretion).',
            '**Low-protein diets** and very high water intake ("medullary washout") impair maximal urine concentration.',
            '**FEurea < 35%** suggests a prerenal state even in patients on diuretics.',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'note',
          title: '"Clearance of urea is 60% less than GFR"',
          text: 'Slide 5 says urea clearance is "60% less than the GFR". The slide 6 diagram shows **~40%** of the filtered load excreted, which makes urea clearance about **40% of GFR**, i.e., 60% **less** than GFR. That matches. The Guyton table (L#31) and most texts quote **~50%** reabsorbed (clearance ~50–60 mL/min), and the true number swings with urine flow (higher flow → higher urea clearance). Learn "**urea clearance ≈ half of GFR, and rises with urine flow**".',
        },
      ],
    },
    {
      id: 'glucose',
      title: 'Glucose reabsorption',
      nodes: [
        {
          type: 'list',
          items: [
            'Plasma glucose is held around **100 mg/dL** by insulin. Glucose is **freely filtered**.',
            'The slide says **98% of filtered glucose is reabsorbed by the proximal tubule**. In practice, essentially **all** of it is (~90% by SGLT2, ~10% by SGLT1; beyond lecture: the split). **Normally no glucose appears in the urine.**',
            '**Apical step:** secondary active **Na⁺–glucose cotransport (SGLT)**, driven by the Na⁺ gradient made by the basolateral Na⁺/K⁺-ATPase.',
            '**Basolateral step:** **facilitated diffusion** via **GLUT2** (early PT) and **GLUT1** (late PT).',
            '**Early PT:** **SGLT2**, **high capacity, low affinity** (1 Na⁺ : 1 glucose). **Late PT:** **SGLT1**, **low capacity, high affinity** (2 Na⁺ : 1 glucose), which scavenges what is left (stoichiometries beyond lecture).',
          ],
        },
        { type: 'slide', n: 15, caption: 'Glucose handling: early proximal tubule SGLT2 + GLUT2 (most of the load) and late proximal tubule SGLT1 + GLUT1 (the remainder).', identify: ['SGLT2 (early PT)', 'GLUT2', 'SGLT1 (late PT)', 'GLUT1', 'Na⁺/K⁺-ATPase'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why two SGLTs in series',
          text: 'Early in the PT, luminal glucose is high, so a **high-capacity** carrier (SGLT2) can move a lot of glucose with **one Na⁺ each**. Further along, luminal glucose is low. Pulling the last molecules **uphill** needs a **high-affinity** carrier with **two Na⁺** per glucose (SGLT1), which gives a steeper driving force. The pairing makes glucose reabsorption both **efficient and complete**. SGLT1 is also the **intestinal** glucose/galactose transporter (beyond lecture).',
        },
        { type: 'svg', title: 'Glucose titration curve', svg: glucoseSvg },
        {
          type: 'list',
          title: 'Transport maximum (Tm)',
          items: [
            'At high plasma glucose, the filtered load exceeds the transporters’ capacity. The **transport maximum (Tm)** is the point where the transporters are **saturated**.',
            'Glucose **beyond Tm appears in the urine**. Above Tm, excretion rises in parallel with filtered load.',
            'Unreabsorbed glucose stays in the tubule as an **osmole**, holding water and causing **osmotic diuresis** (polyuria, then polydipsia).',
            '**Glucose clearance is normally 0**. Once capacity is exceeded, it rises as a growing share of the filtered load spills into the urine.',
          ],
        },
        { type: 'slide', n: 17, caption: 'Glucose filtration (yellow), reabsorption (red) and excretion (green) versus plasma glucose; glucose clearance is 0 until capacity is exceeded, then rises.', identify: ['Filtered load', 'Reabsorption plateau (Tm)', 'Excretion', 'Threshold and splay'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Threshold vs Tm',
          text: 'Slide 17 says the transport maximum is "reached at around 250 mg/dL". Two different numbers are being merged. The **renal threshold**, where glucose **first appears** in the urine, is about **180–200 mg/dL**. The **Tm**, where **all nephrons are saturated** and reabsorption plateaus at **~375 mg/min**, is reached at about **300–350 mg/dL** (with GFR 125 mL/min). Glucose spills **before** Tm because of **splay**: nephrons differ in capacity, and the SGLT affinity is finite. A board question giving "glucosuria at 190 mg/dL" is describing the threshold.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Glucosuria without diabetes, and SGLT2 inhibitors',
          items: [
            '**Pregnancy**: higher GFR raises the filtered load, and the threshold falls → glucosuria with normal blood glucose.',
            '**Familial renal glucosuria** (SGLT2 / *SLC5A2* mutation): benign.',
            '**Fanconi syndrome**: generalized PT dysfunction (glucose, amino acids, phosphate, HCO₃⁻, urate). Causes include multiple myeloma light chains, tenofovir, ifosfamide, expired tetracycline, Wilson disease and cystinosis.',
            '**SGLT2 inhibitors** (-gliflozins): glycosuria, mild osmotic diuresis and natriuresis. Benefits in **HF and CKD** (restored TGF). Risks: **genital mycotic infections, UTIs, euglycemic DKA**, volume depletion.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'amino-acids',
      title: 'Amino acids, oligopeptides and proteins',
      nodes: [
        {
          type: 'list',
          items: [
            'Amino acids are **freely filtered** and **maximally reabsorbed in the proximal tubule**, so they are retained as nutrients.',
            '**Apical:** mostly **Na⁺-dependent cotransporters**; some **Na⁺-independent facilitated diffusion** (often exchangers).',
            '**Basolateral:** most amino acids exit by **facilitated diffusion**.',
            'Amino acids with **similar structures compete** for the same transporter. For example, cystine, ornithine, lysine and arginine share one carrier.',
            'Kinetics resemble glucose: a **transport maximum**, and **saturation** if plasma levels are excessive.',
          ],
        },
        { type: 'slide', n: 21, caption: 'Amino acid reabsorption along the nephron (mostly early PT) and the apical Na⁺-coupled and Na⁺-independent transporters, with basolateral facilitated exit.', identify: ['Early proximal reabsorption', 'Na⁺–amino acid cotransport', 'Basolateral facilitated diffusion', 'Percent remaining'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Slide 22 describes two different diseases with the same sentence',
          text: 'Slide 22 calls both cystinosis and homocystinuria "lysosomal storage disease characterized by abnormal accumulation of the amino acid cysteine". Only part of that is right. **Cystinosis** is a **lysosomal storage disease**: a defect in the lysosomal **cystine** exporter (cystinosin, *CTNS*) traps **cystine** (the disulfide dimer, not cysteine) in lysosomes. In the kidney this causes **Fanconi syndrome**, the most common inherited cause in children. **Homocystinuria** is **not** a lysosomal storage disease. It is a defect in **methionine metabolism**, most often **cystathionine β-synthase** deficiency (B6-responsive in some patients). **Homocysteine** accumulates, causing lens dislocation (downward), marfanoid habitus, intellectual disability and thrombosis. The classic **renal amino acid transport** disease is a third one, **cystinuria** (below).',
        },
        {
          type: 'table',
          title: 'Aminoacidurias you need to separate',
          head: ['Disorder', 'Defect', 'Urine', 'Key features'],
          rows: [
            ['**Cystinuria**', 'PT and gut transporter for **C**ystine, **O**rnithine, **L**ysine, **A**rginine (**COLA**; *SLC3A1/SLC7A9*)', 'COLA; **hexagonal cystine crystals**; + cyanide–nitroprusside test', '**Cystine kidney stones**. Treat with hydration, urine alkalinization, chelators (tiopronin, penicillamine)'],
            ['**Hartnup disease**', 'Neutral amino acid transporter (*SLC6A19*) in PT and gut', 'Neutral amino acids (e.g., **tryptophan**)', '**Niacin deficiency → pellagra-like** rash, ataxia; treat with niacin and high-protein diet'],
            ['**Cystinosis**', 'Lysosomal **cystine** exporter (cystinosin)', 'Generalized aminoaciduria (**Fanconi**)', 'Corneal crystals, growth failure, ESRD; treat with cysteamine'],
            ['**Homocystinuria**', '**Cystathionine β-synthase** (methionine pathway)', 'Homocystine', 'Lens dislocation **down/in**, thrombosis, marfanoid; not a transport defect'],
          ],
          beyondLecture: true,
        },
        {
          type: 'list',
          title: 'Other molecules reclaimed or secreted by the proximal tubule',
          items: [
            '**Oligopeptides** are **totally reabsorbed** in the PT. **Small** ones (e.g., carnosine) are co-transported with Na⁺ (via H⁺-coupled PEPT carriers; beyond lecture). **Longer** ones (e.g., angiotensin) are **degraded by brush-border peptidases** and reabsorbed as amino acids.',
            '**Proteins** are mostly not filtered. Those that are (albumin traces, β2-microglobulin, light chains, hormones) are taken up by **receptor-mediated endocytosis** (megalin–cubilin; beyond lecture), digested in lysosomes, and returned as amino acids. Only trace amounts reach the urine.',
            'Heavy filtered protein loads (**renal failure, nephrotic syndrome**) appear to **damage the tubules**, which is one reason **proteinuria predicts CKD progression**.',
            '**Carboxylates** (pyruvate, lactate) are TCA intermediates and are **totally conserved** by reabsorption.',
            '**Organic anions and cations** (metabolic products and drugs) are **secreted by the late proximal tubule**. Examples: PAH, penicillin, urate and diuretics (anions); creatinine, metformin and cimetidine (cations).',
            '**Phosphate:** about **90%** of filtered free phosphate is reabsorbed, mostly in the PT (NaPi-IIa/IIc). **PTH and FGF23** reduce it (beyond lecture: NaPi and FGF23); covered with Ca²⁺ in endocrine.',
          ],
        },
        { type: 'slide', n: 14, caption: 'Glucose handling along the nephron: nearly all reabsorbed in the proximal tubule, with no glucose remaining in the final urine.', identify: ['Proximal glucose reabsorption', 'Percent of filtered glucose remaining'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Organic anion/cation secretion and drug interactions',
          items: [
            '**Probenecid** blocks organic anion secretion (OAT1/3) → raises **penicillin** and **methotrexate** levels; is **uricosuric** (blocks URAT1 reabsorption).',
            '**Loop and thiazide diuretics** must be **secreted** into the lumen to reach their targets. In CKD or with competing anions, higher doses are needed. They also **compete with urate** → **hyperuricemia/gout**.',
            '**Cimetidine, trimethoprim, dolutegravir** block organic cation secretion → creatinine rises without a GFR change; metformin levels rise.',
          ],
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
          title: 'Kidney stones and the somatic picture (beyond lecture)',
          items: [
            'A stone (cystine, calcium oxalate, uric acid) moving down the ureter gives **colicky flank pain radiating to the groin** (T11–L2) and **hematuria**. Expect **T10–L2 paraspinal facilitation**, **psoas** spasm (patient flexed), and the renal **Chapman point** (1 inch superior and 1 inch lateral to the umbilicus).',
            'OMT is **not** a treatment for an obstructing stone. Rule out obstruction with infection (an emergency). Once the stone has passed or been treated, residual **psoas** and **thoracolumbar** dysfunction can be addressed (counterstrain for psoas, muscle energy for T12–L2).',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Where is urea secreted into the tubular lumen?',
      choices: [
        { text: 'Proximal convoluted tubule', why: 'Net reabsorption (~50%).' },
        { text: 'Thin limbs of the loop of Henle', why: 'Correct. Via UT-A2, from the urea-rich medullary interstitium.' },
        { text: 'Thick ascending limb', why: 'Urea-impermeable.' },
        { text: 'Cortical collecting duct', why: 'Urea-impermeable.' },
        { text: 'Inner medullary collecting duct', why: 'That is the reabsorption site.' },
      ],
      answer: 1,
      explanation: 'Urea recycling: IMCD out → interstitium → thin limbs in.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'ADH increases urea permeability in which segment?',
      choices: [
        { text: 'Proximal tubule', why: 'Not ADH-regulated.' },
        { text: 'Thick ascending limb', why: 'Impermeable.' },
        { text: 'Inner medullary collecting duct', why: 'Correct. UT-A1/A3.' },
        { text: 'Cortical collecting duct', why: 'Stays urea-impermeable, concentrating urea in the lumen.' },
        { text: 'Thin descending limb', why: 'Not the main ADH target for urea.' },
      ],
      answer: 2,
      explanation: 'ADH: AQP2 (water) + UT-A1/A3 (urea) in the IMCD.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Why does ADH increase urea transport into the medulla?',
      choices: [
        { text: 'To increase urea excretion', why: 'The opposite; urea is retained in the medulla.' },
        { text: 'To prevent the medullary gradient from being diluted by the extra water reabsorbed', why: 'Correct.' },
        { text: 'To lower BUN', why: 'Not its purpose.' },
        { text: 'To promote osmotic diuresis', why: 'No.' },
        { text: 'To stimulate renin', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Water reabsorption would wash out the medulla; urea keeps the osmolality up.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Proximal tubular urea reabsorption increases when:',
      choices: [
        { text: 'Tubular flow is slow (e.g., volume depletion)', why: 'Correct. More water leaves → steeper urea gradient, more time.' },
        { text: 'Urine flow is high', why: 'Less reabsorption.' },
        { text: 'GFR is high and flow is fast', why: 'Less time.' },
        { text: 'Protein intake is low', why: 'Lowers the urea load.' },
        { text: 'ADH is absent', why: 'Not the main proximal driver.' },
      ],
      answer: 0,
      explanation: 'That is why BUN:Cr > 20 in prerenal azotemia.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The high-capacity, low-affinity Na⁺–glucose cotransporter in the early proximal tubule is:',
      choices: [
        { text: 'SGLT1', why: 'Late PT; high affinity, low capacity.' },
        { text: 'SGLT2', why: 'Correct.' },
        { text: 'GLUT2', why: 'Basolateral facilitated exit.' },
        { text: 'GLUT4', why: 'Insulin-responsive; muscle and fat.' },
        { text: 'NKCC2', why: 'TAL.' },
      ],
      answer: 1,
      explanation: 'Early PT: SGLT2 (1 Na⁺). Late PT: SGLT1 (2 Na⁺).',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Glucose leaves proximal tubule cells across the basolateral membrane by:',
      choices: [
        { text: 'Primary active transport', why: 'No.' },
        { text: 'Facilitated diffusion via GLUT2 and GLUT1', why: 'Correct.' },
        { text: 'Na⁺–glucose cotransport', why: 'That is the apical step.' },
        { text: 'Endocytosis', why: 'Proteins, not glucose.' },
        { text: 'Paracellular diffusion', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Apical secondary active (SGLT) → basolateral facilitated (GLUT).',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'With GFR 125 mL/min and plasma glucose 200 mg/dL, the filtered load of glucose is:',
      choices: [
        { text: '125 mg/min', why: 'That is at 100 mg/dL.' },
        { text: '200 mg/min', why: 'Forgot GFR.' },
        { text: '250 mg/min', why: 'Correct. 125 mL/min × 2 mg/mL.' },
        { text: '375 mg/min', why: 'That is the Tm.' },
        { text: '2,500 mg/min', why: 'Unit error (mg/dL vs mg/mL).' },
      ],
      answer: 2,
      explanation: 'Filtered load = GFR × P. 200 mg/dL = 2 mg/mL.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Glucose begins to appear in the urine before the transport maximum is reached because of:',
      choices: [
        { text: 'Splay: nephrons vary in their reabsorptive capacity', why: 'Correct.' },
        { text: 'Glucose secretion', why: 'Glucose is not secreted.' },
        { text: 'A fall in GFR', why: 'Not the reason.' },
        { text: 'Insulin deficiency in the tubule', why: 'SGLTs are not insulin-dependent.' },
        { text: 'Glucose binding to albumin', why: 'Not bound.' },
      ],
      answer: 0,
      explanation: 'Threshold (~180–200 mg/dL) < Tm plasma level (~300–350 mg/dL).',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Glucose clearance in a healthy fasting adult is:',
      choices: [
        { text: '0 mL/min', why: 'Correct.' },
        { text: '60 mL/min', why: 'That is roughly urea.' },
        { text: '120 mL/min', why: 'GFR.' },
        { text: '600 mL/min', why: 'RPF.' },
        { text: 'Equal to creatinine clearance', why: 'No.' },
      ],
      answer: 0,
      explanation: 'All filtered glucose is reabsorbed below the threshold.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Which statement about proximal amino acid reabsorption is correct?',
      choices: [
        { text: 'It has no transport maximum', why: 'It does have a Tm.' },
        { text: 'Structurally similar amino acids can compete for the same transporter', why: 'Correct.' },
        { text: 'It occurs mainly in the collecting duct', why: 'Proximal tubule.' },
        { text: 'Basolateral exit is by primary active transport', why: 'Facilitated diffusion.' },
        { text: 'Amino acids are not filtered', why: 'Freely filtered.' },
      ],
      answer: 1,
      explanation: 'Shared carriers (e.g., COLA) explain why one defect causes several amino acids in the urine.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Filtered small proteins such as β2-microglobulin are recovered by the proximal tubule via:',
      choices: [
        { text: 'Na⁺ cotransport', why: 'Too large.' },
        { text: 'Receptor-mediated endocytosis and lysosomal digestion', why: 'Correct. Megalin–cubilin.' },
        { text: 'Paracellular diffusion', why: 'No.' },
        { text: 'GLUT transporters', why: 'No.' },
        { text: 'Secretion into the lumen', why: 'Opposite.' },
      ],
      answer: 1,
      explanation: 'Tubular proteinuria (β2-microglobulin) signals PT dysfunction.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which substance is secreted by the late proximal tubule organic anion pathway?',
      choices: [
        { text: 'Glucose', why: 'Reabsorbed.' },
        { text: 'Para-aminohippurate (PAH)', why: 'Correct. Also penicillin, urate, diuretics.' },
        { text: 'Lactate', why: 'Totally conserved.' },
        { text: 'Albumin', why: 'No.' },
        { text: 'Phosphate', why: 'Reabsorbed.' },
      ],
      answer: 1,
      explanation: 'Organic anions: PAH, penicillin, probenecid, diuretics, urate.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 26-year-old man has recurrent kidney stones since adolescence. Urinalysis shows flat hexagonal crystals; the cyanide–nitroprusside test is positive. Which transporter is defective?',
      choices: [
        { text: 'The PT and intestinal transporter for cystine, ornithine, lysine and arginine', why: 'Correct. Cystinuria.' },
        { text: 'The lysosomal cystine exporter', why: 'Cystinosis: Fanconi syndrome, not isolated stones.' },
        { text: 'Cystathionine β-synthase', why: 'Homocystinuria; not a transport defect.' },
        { text: 'Neutral amino acid transporter', why: 'Hartnup.' },
        { text: 'SGLT2', why: 'Renal glucosuria.' },
      ],
      answer: 0,
      explanation: 'Cystinuria (COLA): hexagonal crystals, stones. Treat with hydration, urine alkalinization, tiopronin.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem: 'A 3-year-old with growth failure, rickets, polyuria and photophobia has glycosuria with normal blood glucose, generalized aminoaciduria and hypophosphatemia. Slit-lamp exam shows corneal crystals. Diagnosis?',
      choices: [
        { text: 'Cystinosis causing Fanconi syndrome', why: 'Correct. Lysosomal cystine accumulation.' },
        { text: 'Cystinuria', why: 'Isolated COLA aminoaciduria and stones; no Fanconi.' },
        { text: 'Type 1 diabetes', why: 'Blood glucose is normal.' },
        { text: 'Hartnup disease', why: 'Neutral aminoaciduria, pellagra.' },
        { text: 'Homocystinuria', why: 'Lens dislocation, thrombosis.' },
      ],
      answer: 0,
      explanation: 'Fanconi = PT failure: glucose, amino acids, phosphate, HCO₃⁻ (type 2 RTA). Treat cystinosis with cysteamine.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem: 'A 14-year-old boy is tall with long fingers, intellectual disability and downward lens dislocation. He had a DVT last year. Plasma homocysteine is very high. Which statement is correct?',
      choices: [
        { text: 'He has a lysosomal cystine storage disease', why: 'That is cystinosis.' },
        { text: 'He has cystathionine β-synthase deficiency, a defect in methionine metabolism', why: 'Correct. Homocystinuria.' },
        { text: 'He has a proximal tubule COLA transporter defect', why: 'That is cystinuria.' },
        { text: 'He has Marfan syndrome (fibrillin-1)', why: 'Marfan lenses dislocate up/out; no thrombosis or intellectual disability.' },
        { text: 'He has a niacin deficiency', why: 'Hartnup.' },
      ],
      answer: 1,
      explanation: 'Homocystinuria: treat with B6 (if responsive), B12/folate, betaine, low-methionine diet.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem: 'A 52-year-old woman with type 2 diabetes starts empagliflozin. Plasma glucose is 140 mg/dL. Which urine finding is expected?',
      choices: [
        { text: 'Glycosuria, because SGLT2 blockade lowers the renal threshold well below her plasma glucose', why: 'Correct.' },
        { text: 'No glucosuria, because she is below 180 mg/dL', why: 'The threshold is lowered by the drug.' },
        { text: 'Aminoaciduria', why: 'Not expected.' },
        { text: 'Bicarbonaturia', why: 'That is acetazolamide.' },
        { text: 'Proteinuria rises', why: 'Proteinuria usually falls.' },
      ],
      answer: 0,
      explanation: 'SGLT2 inhibitors cause glycosuria at normal glucose levels; SGLT1 still recovers some.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem: 'A 24-year-old woman at 28 weeks’ gestation has 2+ glucose on dipstick. A glucose tolerance test is normal and fasting glucose is 78 mg/dL. Best explanation?',
      choices: [
        { text: 'Increased GFR and a lower tubular threshold for glucose in pregnancy', why: 'Correct.' },
        { text: 'Gestational diabetes', why: 'The GTT is normal.' },
        { text: 'Fanconi syndrome', why: 'No other PT losses.' },
        { text: 'Glucose secretion by the placenta into urine', why: 'No.' },
        { text: 'Laboratory error only', why: 'A physiologic explanation exists.' },
      ],
      answer: 0,
      explanation: 'Pregnancy: GFR ↑ ~50% → filtered load ↑ and threshold ↓ → benign glycosuria.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem: 'A 66-year-old man presents with melena and orthostatic hypotension. BUN is 64 mg/dL and creatinine 1.4 mg/dL. Which two mechanisms explain the disproportionate BUN rise?',
      choices: [
        { text: 'Digested blood protein increases urea production, and slow tubular flow increases proximal urea reabsorption', why: 'Correct.' },
        { text: 'Increased urea secretion in the PT and decreased hepatic urea synthesis', why: 'Wrong directions.' },
        { text: 'Increased creatinine secretion', why: 'Would lower creatinine but not explain BUN.' },
        { text: 'Increased ADH lowering urea reabsorption', why: 'ADH increases IMCD urea reabsorption.' },
        { text: 'Rhabdomyolysis', why: 'Would raise creatinine more.' },
      ],
      answer: 0,
      explanation: 'Upper GI bleed: BUN:Cr often > 30; prerenal physiology adds to it.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem: 'A 19-year-old with newly diagnosed type 1 diabetes has polyuria (5 L/day), thirst and weight loss. Plasma glucose is 480 mg/dL. Why does glucose cause polyuria?',
      choices: [
        { text: 'Filtered glucose exceeds Tm; unreabsorbed glucose stays in the lumen as an osmole and holds water', why: 'Correct. Osmotic diuresis.' },
        { text: 'Glucose inhibits ADH release', why: 'Not the mechanism.' },
        { text: 'Glucose blocks NKCC2', why: 'No.' },
        { text: 'Glucose increases aldosterone', why: 'No.' },
        { text: 'Glucose increases GFR fivefold', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Osmotic diuresis → volume depletion, electrolyte losses (Na⁺, K⁺).',
      omm: false,
    },
    {
      id: 'c8',
      stem: 'A 31-year-old woman with cystinuria passes a 6-mm stone after 2 days of colic. A week later she has persistent right groin pain on hip extension, a positive Thomas test and a tender point medial to the ASIS. Which approach is most appropriate?',
      choices: [
        { text: 'Counterstrain for the iliopsoas tender point (hip flexion and external rotation) and treating associated T12–L2 dysfunction', why: 'Correct. Residual psoas dysfunction after renal colic.' },
        { text: 'Repeat stone extraction', why: 'The stone has passed.' },
        { text: 'HVLA to the sacrum only', why: 'Does not address the psoas.' },
        { text: 'No treatment; psoas involvement is not plausible', why: 'The psoas lies beneath the kidney and ureter.' },
        { text: 'Lymphatic pedal pump only', why: 'Not targeted.' },
      ],
      answer: 0,
      explanation: 'Psoas syndrome: flexion contracture, positive Thomas test; counterstrain/muscle energy. The anterior iliopsoas tender point lies about 1 inch medial (and slightly inferior) to the ASIS; treat in hip flexion with external rotation.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
