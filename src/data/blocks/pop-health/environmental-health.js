// Source: POP HEALTH › Module 6 - Environmental Health - slide deck.pptx — Kelsey Keel, PhD, MPH (29 slides)
// Decorative photos, logos and cartoon slides are not reproduced; their text is covered below.
// Content marked beyondLecture is board-standard material not on the slides.

const drSvg = `<svg viewBox="0 0 680 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Top: the path from a source to an effect. A source releases a contaminant into air, water, soil or food; exposure occurs by a route: oral ingestion, inhalation, dermal contact or delivered energy (radiation, heat, noise), and less commonly injection, mucosal or transplacental. The administered or applied dose is what is given; the internal or absorbed dose is what enters the body; the target organ or biologically effective dose reaches the site of action and causes the effect. Bottom left: individual graded dose-response curve, response rising continuously with dose, flat below a threshold of safety (no observed adverse effect level) then rising through reversible to irreversible damage. Bottom middle: population quantal dose-response curves, the percent of a population showing an effect at each dose, usually sigmoid, with effective, toxic and lethal curves shifted to the right; the therapeutic index is TD50 divided by ED50. Bottom right: non-monotonic shapes, including hormesis, a J- or U-shaped curve in which low doses are beneficial and high doses toxic, and essential nutrients where too little is also harmful.">
<style>.dr-t{fill:var(--ink);font-size:13px;font-weight:700}.dr-h{fill:var(--ink);font-size:10.5px;font-weight:700}.dr-v{fill:var(--ink);font-size:9.6px}.dr-s{fill:var(--muted);font-size:9.3px}</style>
<defs><marker id="dr-ar" viewBox="0 0 8 8" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted)"/></marker><marker id="dr-bar" viewBox="0 0 8 8" markerWidth="9" markerHeight="9" refX="4" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M4,0 L4,8" stroke="var(--c1)" stroke-width="2.4"/></marker></defs>
<text class="dr-t" x="340" y="18" text-anchor="middle">From source to effect, and how dose shapes response</text>
<rect x="14" y="32" width="102" height="56" rx="8" fill="var(--fill5)" stroke="var(--line)" stroke-width="1"/>
<text class="dr-h" x="65" y="49" text-anchor="middle">Source</text>
<text class="dr-s" x="65" y="64" text-anchor="middle">industry, vehicles,</text>
<text class="dr-s" x="65" y="78" text-anchor="middle">runoff, products</text>
<line x1="117" y1="60" x2="124" y2="60" stroke="var(--ink)" stroke-width="1.3" marker-end="url(#dr-ar)"/>
<rect x="125" y="32" width="102" height="56" rx="8" fill="var(--fill4)" stroke="var(--line)" stroke-width="1"/>
<text class="dr-h" x="176" y="49" text-anchor="middle">Exposure</text>
<text class="dr-s" x="176" y="64" text-anchor="middle">oral · inhalation ·</text>
<text class="dr-s" x="176" y="78" text-anchor="middle">dermal · energy</text>
<line x1="228" y1="60" x2="235" y2="60" stroke="var(--ink)" stroke-width="1.3" marker-end="url(#dr-ar)"/>
<rect x="236" y="32" width="102" height="56" rx="8" fill="var(--fill2)" stroke="var(--line)" stroke-width="1"/>
<text class="dr-h" x="287" y="49" text-anchor="middle">Administered</text>
<text class="dr-s" x="287" y="64" text-anchor="middle">"applied" dose</text>
<text class="dr-s" x="287" y="78" text-anchor="middle">(given/encountered)</text>
<line x1="339" y1="60" x2="346" y2="60" stroke="var(--ink)" stroke-width="1.3" marker-end="url(#dr-ar)"/>
<rect x="347" y="32" width="102" height="56" rx="8" fill="var(--fill2)" stroke="var(--line)" stroke-width="1"/>
<text class="dr-h" x="398" y="49" text-anchor="middle">Internal</text>
<text class="dr-s" x="398" y="64" text-anchor="middle">"absorbed" dose</text>
<text class="dr-s" x="398" y="78" text-anchor="middle">(enters body)</text>
<line x1="450" y1="60" x2="457" y2="60" stroke="var(--ink)" stroke-width="1.3" marker-end="url(#dr-ar)"/>
<rect x="458" y="32" width="102" height="56" rx="8" fill="var(--fill1)" stroke="var(--line)" stroke-width="1"/>
<text class="dr-h" x="509" y="49" text-anchor="middle">Target organ</text>
<text class="dr-s" x="509" y="64" text-anchor="middle">"biologically</text>
<text class="dr-s" x="509" y="78" text-anchor="middle">effective" dose</text>
<line x1="561" y1="60" x2="568" y2="60" stroke="var(--ink)" stroke-width="1.3" marker-end="url(#dr-ar)"/>
<rect x="569" y="32" width="102" height="56" rx="8" fill="var(--fill1)" stroke="var(--line)" stroke-width="1"/>
<text class="dr-h" x="620" y="49" text-anchor="middle">Effect</text>
<text class="dr-s" x="620" y="64" text-anchor="middle">inflammation, cancer,</text>
<text class="dr-s" x="620" y="78" text-anchor="middle">teratogenesis…</text>
<text class="dr-s" x="340" y="104" text-anchor="middle">Less common routes: injection (tattoos), mucosal (tampons, products), transplacental (fetal exposure)</text>
<rect x="14" y="120" width="212" height="308" rx="8" fill="var(--paper)" stroke="var(--line)" stroke-width="1"/>
<text class="dr-h" x="120" y="138" text-anchor="middle">Individual (graded)</text>
<line x1="40" y1="370" x2="40" y2="210" stroke="var(--ink)" stroke-width="1.3"/>
<line x1="40" y1="370" x2="210" y2="370" stroke="var(--ink)" stroke-width="1.3"/>
<text class="dr-s" x="125.0" y="386" text-anchor="middle">dose →</text>
<text class="dr-s" x="32" y="290.0" text-anchor="middle" transform="rotate(-90 32 290.0)">response intensity</text>
<polyline points="40,362 90,362 90.0,359.6 94.0,358.8 98.0,357.7 102.0,356.2 106.0,354.3 110.0,351.9 114.0,348.7 118.0,344.6 122.0,339.4 126.0,333.2 130.0,325.7 134.0,317.1 138.0,307.5 142.0,297.2 146.0,286.8 150.0,276.5 154.0,266.9 158.0,258.3 162.0,250.8 166.0,244.6 170.0,239.4 174.0,235.3 178.0,232.1 182.0,229.7 186.0,227.8 190.0,226.3 194.0,225.2 198.0,224.4 202.0,223.8 206.0,223.3 210.0,223.0" fill="none" stroke="var(--c1)" stroke-width="2"/>
<line x1="90" y1="370" x2="90" y2="310" stroke="var(--muted)" stroke-dasharray="3 3"/>
<text class="dr-s" x="92" y="306" text-anchor="start">threshold</text>
<text class="dr-s" x="92" y="294" text-anchor="start">(NOAEL)</text>
<text class="dr-s" x="50" y="196" text-anchor="start">irreversible damage</text>
<text class="dr-s" x="50" y="250" text-anchor="start">reversible damage</text>
<text class="dr-s" x="44" y="352" text-anchor="start">homeostasis</text>
<rect x="236" y="120" width="212" height="308" rx="8" fill="var(--paper)" stroke="var(--line)" stroke-width="1"/>
<text class="dr-h" x="342" y="138" text-anchor="middle">Population (quantal)</text>
<line x1="262" y1="370" x2="262" y2="210" stroke="var(--ink)" stroke-width="1.3"/>
<line x1="262" y1="370" x2="432" y2="370" stroke="var(--ink)" stroke-width="1.3"/>
<text class="dr-s" x="347.0" y="386" text-anchor="middle">log dose →</text>
<text class="dr-s" x="254" y="290.0" text-anchor="middle" transform="rotate(-90 254 290.0)">% responding</text>
<polyline points="262.0,365.6 264.8,364.5 267.7,363.1 270.5,361.4 273.3,359.3 276.2,356.7 279.0,353.6 281.8,349.9 284.7,345.5 287.5,340.3 290.3,334.4 293.2,327.7 296.0,320.2 298.8,312.2 301.7,303.7 304.5,295.0 307.3,286.3 310.2,277.8 313.0,269.8 315.8,262.3 318.7,255.6 321.5,249.7 324.3,244.5 327.2,240.1 330.0,236.4 332.8,233.3 335.7,230.7 338.5,228.6 341.3,226.9 344.2,225.5 347.0,224.4 349.8,223.5 352.7,222.8 355.5,222.2 358.3,221.8 361.2,221.4 364.0,221.1 366.8,220.9 369.7,220.7 372.5,220.6 375.3,220.4 378.2,220.3 381.0,220.3 383.8,220.2 386.7,220.2 389.5,220.1 392.3,220.1 395.2,220.1 398.0,220.1 400.8,220.1 403.7,220.0 406.5,220.0 409.3,220.0 412.2,220.0 415.0,220.0 417.8,220.0 420.7,220.0 423.5,220.0 426.3,220.0 429.2,220.0 432.0,220.0" fill="none" stroke="var(--c3)" stroke-width="2"/>
<polyline points="262.0,369.9 264.8,369.9 267.7,369.8 270.5,369.8 273.3,369.7 276.2,369.7 279.0,369.6 281.8,369.5 284.7,369.3 287.5,369.2 290.3,368.9 293.2,368.7 296.0,368.3 298.8,367.9 301.7,367.3 304.5,366.7 307.3,365.8 310.2,364.7 313.0,363.4 315.8,361.8 318.7,359.8 321.5,357.3 324.3,354.3 327.2,350.7 330.0,346.4 332.8,341.4 335.7,335.6 338.5,329.1 341.3,321.8 344.2,313.8 347.0,305.4 349.8,296.7 352.7,288.0 355.5,279.5 358.3,271.3 361.2,263.8 364.0,256.9 366.8,250.8 369.7,245.5 372.5,240.9 375.3,237.1 378.2,233.8 381.0,231.2 383.8,229.0 386.7,227.2 389.5,225.8 392.3,224.6 395.2,223.7 398.0,222.9 400.8,222.3 403.7,221.8 406.5,221.5 409.3,221.2 412.2,220.9 415.0,220.7 417.8,220.6 420.7,220.5 423.5,220.4 426.3,220.3 429.2,220.2 432.0,220.2" fill="none" stroke="var(--c5)" stroke-width="2"/>
<polyline points="262.0,370.0 264.8,370.0 267.7,370.0 270.5,370.0 273.3,370.0 276.2,370.0 279.0,370.0 281.8,370.0 284.7,370.0 287.5,370.0 290.3,370.0 293.2,370.0 296.0,370.0 298.8,369.9 301.7,369.9 304.5,369.9 307.3,369.9 310.2,369.9 313.0,369.8 315.8,369.8 318.7,369.7 321.5,369.6 324.3,369.5 327.2,369.4 330.0,369.3 332.8,369.1 335.7,368.8 338.5,368.5 341.3,368.2 344.2,367.7 347.0,367.1 349.8,366.3 352.7,365.4 355.5,364.2 358.3,362.8 361.2,361.0 364.0,358.8 366.8,356.2 369.7,352.9 372.5,349.1 375.3,344.5 378.2,339.2 381.0,333.1 383.8,326.2 386.7,318.7 389.5,310.5 392.3,302.0 395.2,293.3 398.0,284.6 400.8,276.2 403.7,268.2 406.5,260.9 409.3,254.4 412.2,248.6 415.0,243.6 417.8,239.3 420.7,235.7 423.5,232.7 426.3,230.2 429.2,228.2 432.0,226.6" fill="none" stroke="var(--c1)" stroke-width="2"/>
<line x1="262" y1="295" x2="432" y2="295" stroke="var(--muted)" stroke-dasharray="2 3"/>
<text class="dr-s" x="434" y="298" text-anchor="start">50%</text>
<text class="dr-h" x="284" y="210" text-anchor="start">ED50</text>
<text class="dr-h" x="338" y="210" text-anchor="start">TD50</text>
<text class="dr-h" x="384" y="210" text-anchor="start">LD50</text>
<text class="dr-s" x="342" y="410" text-anchor="middle">Therapeutic index = TD50 ÷ ED50</text>
<rect x="458" y="120" width="208" height="308" rx="8" fill="var(--paper)" stroke="var(--line)" stroke-width="1"/>
<text class="dr-h" x="562" y="138" text-anchor="middle">Non-monotonic</text>
<line x1="484" y1="370" x2="484" y2="210" stroke="var(--ink)" stroke-width="1.3"/>
<line x1="484" y1="370" x2="654" y2="370" stroke="var(--ink)" stroke-width="1.3"/>
<text class="dr-s" x="569.0" y="386" text-anchor="middle">dose →</text>
<text class="dr-s" x="476" y="290.0" text-anchor="middle" transform="rotate(-90 476 290.0)">harm (− = benefit)</text>
<line x1="484" y1="310" x2="654" y2="310" stroke="var(--muted)" stroke-dasharray="3 3"/>
<text class="dr-s" x="488" y="306" text-anchor="start">baseline</text>
<polyline points="484.0,310.0 488.2,315.8 492.5,321.4 496.8,326.6 501.0,331.4 505.2,335.5 509.5,338.8 513.8,341.2 518.0,342.7 522.2,343.2 526.5,342.7 530.8,341.2 535.0,338.8 539.2,335.5 543.5,331.4 547.8,326.6 552.0,321.4 556.2,315.8 560.5,310.0 564.8,309.3 569.0,308.0 573.2,306.1 577.5,303.8 581.8,301.1 586.0,298.1 590.2,294.8 594.5,291.2 598.8,287.3 603.0,283.1 607.2,278.7 611.5,274.0 615.8,269.1 620.0,263.9 624.2,258.5 628.5,252.9 632.8,247.1 637.0,241.1 641.2,234.9 645.5,228.4 649.8,221.8 654.0,215.0" fill="none" stroke="var(--c4)" stroke-width="2"/>
<text class="dr-s" x="490" y="356" text-anchor="start">low dose:</text>
<text class="dr-s" x="490" y="368" text-anchor="start">adaptive benefit</text>
<text class="dr-s" x="592" y="200" text-anchor="start">high dose:</text>
<text class="dr-s" x="592" y="212" text-anchor="start">toxic</text>
<text class="dr-s" x="562" y="408" text-anchor="middle">Hormesis (J/U curve); nutrients:</text>
<text class="dr-s" x="562" y="421" text-anchor="middle">too little is also harmful</text>
</svg>`

export default {
  summary: [
    '**Air pollution** comes from **stationary** sources (power plants, industry) and **mobile** sources (vehicles, aircraft, boats). WHO estimates **~7 million deaths/year**, more than 5× traffic deaths, and **9 of 10 people** breathe polluted air. **SO₂** → acute bronchoconstriction in asthma; **particulates** → respiratory disease and altered heart-rate variability; **CO** → poisoning, and at low levels ↑ platelet activity and thrombosis; CO, SO₂ and NO₂ → **heart failure** admissions and deaths.',
    '**Water:** microbial contamination (diarrhea, cholera, dysentery, typhoid, polio; ~505,000 diarrheal deaths/yr) and chemicals (nitrates, pesticides, MTBE, radon, **arsenic, lead**, disinfection by-products). **Toxic substances:** heavy metals (As, Cd, Pb, Hg), **persistent organic pollutants** (PCBs, dioxins: they **bioaccumulate**), pesticides, VOCs, and emerging **PFAS**. **Early life** is the most vulnerable window: lead, mercury and PCBs → neurodevelopment; air pollution → asthma; poor sanitation → diarrheal deaths.',
    '**Toxicology:** toxicants (natural or man-made) vs **xenobiotics** (not normally made by the body). Dose terms: **administered** (applied) → **internal** (absorbed) → **target organ** (biologically effective). **Graded** (individual) dose–response is continuous, often with a **threshold of safety**. **Quantal** (population) dose–response gives the % responding. Some curves are **non-monotonic**; **hormesis** means low doses help and high doses harm.',
    '**Routes:** oral, inhalation, dermal and **delivered energy** (radiation, heat, noise); less often injection, mucosal and **transplacental**. **Mechanisms:** inflammation/oxidative stress, sensitization, carcinogenesis, teratogenesis, psychological stress. Disasters drove regulation: **itai-itai** (cadmium), **Gauley Bridge** (silicosis), **1952 London fog**, **Antofagasta** (arsenic), **Bhopal** (methyl isocyanate).',
    '**Regulation:** **EPA** (Dec 1970: air, water, land, pesticides); **OSHA** (1970: hazard-free workplaces, sets and enforces standards); **NIOSH** (created by the OSH Act: **research and recommendations**, no enforcement); **Safe Drinking Water Act** (1974/1996: tap-water standards); **Clean Air Act** (1970/77/90: **NAAQS** for **6 criteria pollutants**: ozone, PM, CO, NO₂, SO₂, lead).',
  ],
  sections: [
    {
      id: 'exposures',
      title: 'Major environmental and occupational exposures',
      nodes: [
        {
          type: 'table',
          title: 'Air pollutants and their health effects',
          head: ['Pollutant', 'Main sources', 'Mechanism / effect'],
          rows: [
            ['**Particulate matter (PM₂.₅, PM₁₀)**', 'Combustion: vehicles, power plants, wildfires', 'PM₂.₅ reaches alveoli → **oxidative stress and systemic inflammation**, endothelial dysfunction, autonomic imbalance (**↓ heart-rate variability**) → MI, arrhythmia, stroke, COPD/asthma exacerbation, lung cancer'],
            ['**Sulfur dioxide (SO₂)**', 'Coal-burning power plants, industry', 'Water-soluble irritant of the upper airways → **acute bronchoconstriction in asthmatics**'],
            ['**Carbon monoxide (CO)**', 'Incomplete combustion: vehicles, generators, furnaces, fires', 'Binds Hb with ~240× O₂ affinity, shifts O₂ curve left → tissue hypoxia; low levels ↑ **platelet activity and coagulation** → thromboembolism; HF admissions'],
            ['**Nitrogen dioxide (NO₂)**', 'Traffic, gas stoves', 'Deep-lung oxidant → airway inflammation, asthma; HF hospitalization'],
            ['**Ozone (O₃)**', 'Secondary: NOx + VOCs + sunlight (summer smog)', 'Oxidant → ↓ lung function, asthma attacks'],
            ['**Lead**', 'Historic leaded gasoline, smelters', 'Neurotoxin; now mostly paint/dust/water exposure'],
          ],
          caption: 'Lecture covers SO₂, PM and CO effects and the HF association with CO, SO₂ and NO₂; mechanisms and ozone/lead are added.',
          beyondLecture: true,
        },
        {
          type: 'list',
          items: [
            '**Outdoor source classes:** **stationary** (power plants, industry) vs **mobile** (vehicles, airplanes, boats).',
            '**Burden:** WHO estimates **7 million deaths/year** from air pollution (over 5× traffic fatalities); globally **9 in 10 people** breathe polluted air.',
          ],
        },
        {
          type: 'table',
          title: 'Water contamination',
          head: ['Type', 'Examples', 'Notes'],
          rows: [
            ['**Microbiological**', '*Salmonella, Shigella, E. coli, Vibrio cholerae*; polio, typhoid, dysentery', '~**505,000 diarrheal deaths/yr** globally; Yemen cholera 2017–18: >1 million cases, 2,310 deaths'],
            ['**Chemical**', '**Nitrates**, pesticides, **MTBE** (gasoline additive), **radon**, **arsenic**, **lead**, disinfection by-products', 'Accumulate in ground and surface water from runoff and industrial discharge'],
          ],
        },
        {
          type: 'table',
          title: 'Toxic substances with board-relevant effects',
          head: ['Agent', 'Sources', 'Key toxicity'],
          rows: [
            ['**Lead**', 'Pre-1978 paint, dust, old pipes (Flint), soil', 'Inhibits **ALA dehydratase and ferrochelatase** → microcytic anemia with **basophilic stippling**; neurocognitive deficits in children (no safe level), wrist/foot drop, nephropathy. CDC reference level **3.5 µg/dL**'],
            ['**Arsenic**', 'Well water, pesticides', 'Inhibits lipoic acid enzymes (pyruvate DH); **hyperkeratosis, hyperpigmentation**, Mees lines; skin, lung, bladder cancer; **angiosarcoma of the liver**'],
            ['**Mercury**', 'Fish (methylmercury), amalgam, industry', 'Neurotoxin; **Minamata disease**; fetal neurodevelopment → limit high-Hg fish in pregnancy'],
            ['**Cadmium**', 'Batteries, smoking, contaminated rice', '**Proximal tubule** damage, **osteomalacia** (itai-itai)'],
            ['**PCBs, dioxins** (POPs)', 'Old electrical equipment, combustion; restricted but persistent', '**Bioaccumulate** up the food chain (fatty fish); endocrine disruption, chloracne, cancer'],
            ['**Pesticides**', 'Agriculture (e.g., glyphosate); organophosphates', 'Acute or chronic toxicity; **organophosphates inhibit AChE** → cholinergic crisis (DUMBELS)'],
            ['**VOCs**', 'Paint, cleaning products', 'Indoor air pollution; benzene → aplastic anemia, AML'],
            ['**PFAS** ("forever chemicals")', 'Non-stick, stain-resistant products, firefighting foam; drinking water', '**Emerging contaminants** linked to serious effects (↑ cholesterol, ↓ vaccine response, some cancers)'],
          ],
          caption: 'Lecture lists the agents and categories; specific mechanisms are board-standard additions.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why children are the most vulnerable',
          text: 'Per kilogram, children **breathe more air, drink more water and eat more food**. They also **absorb more lead** from the gut (~50% vs ~10% in adults), engage in hand-to-mouth behavior, and live closer to the ground where dust and heavy vapors settle. Their **blood–brain barrier and organs are still developing**, so exposures during critical windows (including **transplacental**) cause permanent deficits. This is why lead, mercury and PCBs are **neurodevelopmental** toxicants, and why the HP2030 objective targets **blood lead in ages 1–5**.',
        },
        {
          type: 'list',
          items: [
            '**Early-life risks (lecture):** toxic substances (lead, mercury, PCBs, pesticides) → neurological development; air pollution → asthma, respiratory infections, ↓ lung function; poor water, sanitation and hygiene → diarrheal disease, a leading cause of child mortality; climate change and built environment → extreme heat, malnutrition, infectious disease.',
          ],
        },
      ],
    },
    {
      id: 'toxicology',
      title: 'Key toxicologic concepts',
      nodes: [
        {
          type: 'list',
          items: [
            '**Toxicology:** "the study of the adverse effects of chemicals on living organisms, and the assessment of the probability of their occurrence."',
            '**Toxicants:** natural or man-made chemicals that can cause adverse effects. **Xenobiotics:** chemicals **not normally produced within the body**.',
            '**Administered ("applied") dose:** amount used in an experimental study. **Internal ("absorbed") dose:** amount actually absorbed. **Target organ ("biologically effective") dose:** amount reaching the target site and causing harm.',
          ],
        },
        { type: 'svg', title: 'Exposure-to-effect chain and dose–response shapes', svg: drSvg },
        { type: 'slide', n: 11, caption: 'Individual (graded) dose–response, curve (a): response rises continuously with dose from homeostasis through reversible to irreversible damage and death; below the threshold of safety there is no evident toxic effect (Maxcy-Rosenau-Last, ch. 64).', identify: ['Homeostasis', 'Threshold of safety', 'Reversible damage', 'Irreversible damage', 'Death'] },
        {
          type: 'list',
          items: [
            '**Graded (individual):** the response is measured over **continuous** dose levels. Each biological effect of a chemical can have its own curve. **For certain substances, too small a dose is also harmful** (essential nutrients: e.g., selenium, vitamin A). Many toxicants have a **threshold of safety** below which no effect is evident.',
            '**Quantal (population):** the **distribution of individual responses across a population** (line b): what fraction responds at each exposure level.',
            '**Non-monotonic** relationships occur when a substance has an effect at low doses that is not evident at higher doses (e.g., some **endocrine disruptors**). **Hormesis:** low doses of a harmful stressor trigger a **beneficial adaptive response**; high doses remain toxic.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Quantal curves are usually sigmoid, not linear',
          text: 'Slide 12 says population dose–response "often appears as these linear curves", but its figure (like slide 11’s) shows an **S-shaped** curve. Population responses typically follow a **log-normal** distribution, so the cumulative % responding vs **log dose** is **sigmoid**. Linear, no-threshold extrapolation is a **regulatory assumption** for carcinogens and ionizing radiation at low doses, not the observed shape.',
        },
        { type: 'slide', n: 13, caption: 'Shapes of population dose–response relationships: linear, threshold, supralinear and U-shaped (non-monotonic) curves; hormesis lies below the no-effect line at low doses.', identify: ['Linear', 'Threshold', 'Supralinear', 'Hormesis (U-shaped)'] },
        {
          type: 'table',
          title: 'Routes of exposure and mechanisms of action',
          head: ['Routes', 'Mechanisms of injury'],
          rows: [
            ['**Oral** (food, water)', '**Inflammation and oxidative stress** (PM, ozone)'],
            ['**Inhalation** (vapors, particles)', '**Sensitization** (allergic/immune: occupational asthma, contact dermatitis)'],
            ['**Dermal** (skin contact)', '**Carcinogenesis** (asbestos, benzene, arsenic, radon)'],
            ['**Delivered energy** (ionizing/non-ionizing radiation, heat, noise)', '**Teratogenesis** (mercury, PCBs, alcohol)'],
            ['Less common: **injection** (tattoos), **mucosal** (tampons, products), **transplacental** (fetal)', '**Psychological stress** (noise, disasters, environmental injustice)'],
          ],
          caption: 'Environmental and occupational agents can injure virtually every organ system.',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Dose–response terms that show up on boards',
          items: [
            '**NOAEL** (no observed adverse effect level) / **LOAEL** (lowest observed adverse effect level) are used to set reference doses with safety factors.',
            '**Potency** = position on the x-axis (lower ED50 = more potent); **efficacy** = maximal effect (height).',
            '**Therapeutic index** = TD50/ED50 (or LD50/ED50); a narrow TI means monitor levels (warfarin, lithium, digoxin).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'determinants',
      title: 'Environmental determinants of health',
      nodes: [
        {
          type: 'list',
          items: [
            '**Environmental determinants:** physical, chemical and biological factors **external to a person**, and related behaviors: natural and built environment, air and water quality, housing, pollution, climate change, toxins, disaster management, sustainability.',
            '**Built environment:** the man-made or modified structures that provide spaces to live, work and play (sidewalks, parks, housing quality, food access, transit).',
          ],
        },
        {
          type: 'table',
          title: 'Healthy People 2030 environmental objectives',
          head: ['Objective', 'Code'],
          rows: [
            ['Reduce the number of days people are exposed to unhealthy air', 'EH-01'],
            ['Increase the proportion of people whose water supply meets **Safe Drinking Water Act** regulations', 'EH-03'],
            ['Reduce **blood lead levels in children aged 1–5**', 'EH-04'],
            ['Reduce health and environmental risks from hazardous sites', 'EH-05'],
            ['Reduce toxic pollutants released into the environment', 'EH-06'],
            ['Reduce the proportion of adults with **noise-induced hearing loss**', 'HOSCD-09'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Environmental justice',
          text: 'Polluting facilities, highways and hazardous waste sites have historically been placed in **low-income and minority neighborhoods** (where land is cheaper and political power is weaker; redlining reinforced this). The result is **higher exposures** in groups that already have worse access to care, so environmental exposure is one route by which SDOH produce disparities (e.g., higher pediatric asthma in neighborhoods near highways, Flint’s lead crisis).',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'evaluation',
      title: 'Evaluating and controlling exposures',
      nodes: [
        {
          type: 'table',
          title: 'Landmark disasters that motivated evaluation and control',
          head: ['Year', 'Event', 'Agent and effects'],
          rows: [
            ['1912 (recognized)', '**Itai-itai disease**, Japan', '**Cadmium** from zinc mining in the Jinzū River (rice, drinking water) → **bone deformities (osteomalacia), anemia, kidney failure**'],
            ['1930s (hearings 1935)', '**Gauley Bridge (Hawks Nest tunnel)**, West Virginia', '**Silica** dust with no protection → **silicosis**; many deaths, mostly African American workers (lecture: ~1,500; estimates range from hundreds to over 1,000)'],
            ['1952', '**London Fog** (Dec 5–9)', 'Coal smoke and SO₂ trapped by inversion → **≥4,000 deaths** (later estimates far higher) → UK Clean Air Act 1956'],
            ['1958–1970', '**Antofagasta**, Chile', '**Arsenic** in drinking water for 12 yr, >130,000 exposed → ↑ cancer and CV risk, especially after early-life exposure'],
            ['**1984**', '**Bhopal**, India', '**Methyl isocyanate** release (~40–45 tons) at a pesticide plant → thousands dead in hours; blindness, organ failure, birth defects in ~500,000 people'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Bhopal was 1984, not 1982',
          text: 'Slide 20 dates the Bhopal accident to 1982. The Union Carbide methyl isocyanate leak happened on the night of **December 2–3, 1984**.',
        },
        { type: 'slide', n: 21, caption: 'Methods for exposure assessment: quantify personal exposure (personal monitoring, biomonitoring, questionnaires/diaries); quantify environmental exposure (air, water, food monitoring at home, work, leisure, community); indirect methods (job title, residence, duration, distance from source); modeling (exposure models such as air pollution models; dose/toxicokinetic models such as PBPK).', identify: ['Personal monitoring', 'Biomonitoring', 'Environmental monitoring', 'Indirect methods', 'PBPK models'] },
        {
          type: 'list',
          items: [
            '**Research typically combines:** **basic research** (mechanisms of injury), **toxicology testing** (in vitro, animals, sometimes humans; short- and long-term consequences) and **epidemiologic studies** (exposed populations, health outcomes including clinical disease).',
          ],
        },
        {
          type: 'table',
          title: 'Hierarchy of controls (most → least effective)',
          head: ['Level', 'Example'],
          rows: [
            ['**Elimination**', 'Stop using the hazard (ban leaded gasoline)'],
            ['**Substitution**', 'Replace with a safer agent (water-based paint)'],
            ['**Engineering controls**', 'Ventilation, enclosure, wet cutting of silica'],
            ['**Administrative controls**', 'Job rotation, training, limiting exposure time'],
            ['**Personal protective equipment**', 'Respirators, gloves, hearing protection (last line)'],
          ],
          caption: 'NIOSH model for controlling occupational exposures.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'regulation',
      title: 'Regulatory and public health systems',
      nodes: [
        {
          type: 'table',
          title: 'Major agencies and laws',
          head: ['Agency/law', 'Year', 'Role'],
          rows: [
            ['**EPA**', '**Dec 1970**', 'Nixon reorganization plan (July 1970) consolidated federal air, water and pesticide work; took pesticide regulation from USDA, FDA and DOI; created after the first **Earth Day** and the **1970 Clean Air Act**; clean air, land and water based on sound science'],
            ['**OSHA** (Occupational Safety and Health Act, 29 U.S.C. §651)', '1970', 'Workplace **free from recognized hazards** (toxic chemicals, noise, mechanical dangers, heat/cold stress, unsanitary conditions); **sets and enforces** standards (Dept. of Labor)'],
            ['**NIOSH**', '1970 (created by the OSH Act)', '**Research** on occupational hazards (including psychological) and control technologies; **recommends** standards to OSHA, which must respond meaningfully. No enforcement power (CDC)'],
            ['**Safe Drinking Water Act** (42 U.S.C. §300f)', '1974, 1996', 'EPA sets minimum standards for **public water systems** (above-ground or underground sources); owners/operators must comply. Does **not** cover private wells'],
            ['**Clean Air Act** (42 U.S.C. §7401)', '1970, 1977, 1990', 'EPA sets **National Ambient Air Quality Standards (NAAQS)** for **6 criteria pollutants**: **ozone, particulate matter, CO, NO₂, SO₂, lead**'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'SDWA citation',
          text: 'Slide 27 cites the Safe Drinking Water Act as "44 U.S.C. §300". It is codified at **42 U.S.C. §300f** et seq. (Title 42, Public Health).',
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Six criteria air pollutants',
          text: '"**CO**ld **P**eople **S**neeze **O**n **N**ice **L**adies": **CO**, **P**M, **SO**₂, **O**zone, **NO**₂, **L**ead.',
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'How COMLEX tests environmental and occupational health',
          items: [
            '**OSHA enforces; NIOSH researches and recommends.** EPA regulates outdoor air, drinking water and pesticides.',
            'Take an **occupational/environmental history** (CH²OPD²: Community, Home, Hobbies, Occupation, Personal habits, Diet, Drugs) for unexplained illness.',
            'Classic pairs: silica → silicosis (eggshell hilar nodes, ↑ TB risk); asbestos → pleural plaques, mesothelioma; coal → CWP; beryllium → granulomas; lead → anemia with basophilic stippling.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which air pollutant is classically associated with acute bronchoconstriction in asthmatics?',
      choices: [
        { text: 'Sulfur dioxide', why: 'Correct.' },
        { text: 'Carbon monoxide', why: 'Hypoxia, thrombosis.' },
        { text: 'Lead', why: 'Neurotoxin.' },
        { text: 'Radon', why: 'Lung cancer.' },
        { text: 'MTBE', why: 'Water contaminant.' },
      ],
      answer: 0,
      explanation: 'Water-soluble upper airway irritant.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Power plants are classified as which type of outdoor air pollution source?',
      choices: [
        { text: 'Stationary', why: 'Correct.' },
        { text: 'Mobile', why: 'Vehicles.' },
        { text: 'Indoor', why: 'No.' },
        { text: 'Secondary', why: 'Ozone formation.' },
        { text: 'Biological', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Vehicles, airplanes, boats are mobile.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'The amount of a toxicant that actually reaches the site of action and causes harm is the:',
      choices: [
        { text: 'Target organ (biologically effective) dose', why: 'Correct.' },
        { text: 'Administered dose', why: 'Given.' },
        { text: 'Internal (absorbed) dose', why: 'Enters body.' },
        { text: 'Threshold dose', why: 'No.' },
        { text: 'Applied dose', why: 'Same as administered.' },
      ],
      answer: 0,
      explanation: 'Administered → internal → target.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Low doses of a stressor producing a beneficial adaptive response while high doses are toxic describes:',
      choices: [
        { text: 'Hormesis', why: 'Correct.' },
        { text: 'Bioaccumulation', why: 'No.' },
        { text: 'Threshold of safety', why: 'No.' },
        { text: 'Sensitization', why: 'No.' },
        { text: 'Quantal response', why: 'No.' },
      ],
      answer: 0,
      explanation: 'J/U-shaped curve.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'A dose–response relationship that describes the percentage of a population responding at each dose is called:',
      choices: [
        { text: 'Quantal (population)', why: 'Correct.' },
        { text: 'Graded (individual)', why: 'Continuous intensity.' },
        { text: 'Hormetic', why: 'No.' },
        { text: 'Monotonic only', why: 'No.' },
        { text: 'Pharmacokinetic', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Line (b) in the lecture.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Chemicals that are not normally produced within the body are called:',
      choices: [
        { text: 'Xenobiotics', why: 'Correct.' },
        { text: 'Toxicants', why: 'Any harmful chemical.' },
        { text: 'Hormones', why: 'No.' },
        { text: 'Antigens', why: 'No.' },
        { text: 'Metabolites', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Lecture definition.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'PCBs and dioxins remain a concern decades after restriction mainly because they:',
      choices: [
        { text: 'Persist and bioaccumulate in the food chain', why: 'Correct.' },
        { text: 'Are rapidly metabolized', why: 'No.' },
        { text: 'Are water-soluble', why: 'Lipophilic.' },
        { text: 'Only cause acute toxicity', why: 'No.' },
        { text: 'Are produced in the body', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Persistent organic pollutants.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Itai-itai disease (bone deformities, anemia, kidney failure) was caused by:',
      choices: [
        { text: 'Cadmium', why: 'Correct.' },
        { text: 'Mercury', why: 'Minamata.' },
        { text: 'Arsenic', why: 'Antofagasta.' },
        { text: 'Silica', why: 'Gauley Bridge.' },
        { text: 'Methyl isocyanate', why: 'Bhopal.' },
      ],
      answer: 0,
      explanation: 'Jinzū River zinc mining.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Which agency conducts research and recommends occupational safety standards but does not enforce them?',
      choices: [
        { text: 'NIOSH', why: 'Correct.' },
        { text: 'OSHA', why: 'Enforces.' },
        { text: 'EPA', why: 'Environment.' },
        { text: 'FDA', why: 'No.' },
        { text: 'CMS', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Created by the OSH Act.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The Clean Air Act authorizes the EPA to set NAAQS for six criteria pollutants. Which is NOT one of them?',
      choices: [
        { text: 'Radon', why: 'Correct. Indoor, not criteria.' },
        { text: 'Ozone', why: 'Criteria.' },
        { text: 'Lead', why: 'Criteria.' },
        { text: 'Carbon monoxide', why: 'Criteria.' },
        { text: 'Particulate matter', why: 'Criteria.' },
      ],
      answer: 0,
      explanation: 'Plus NO₂ and SO₂.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'The Safe Drinking Water Act regulates:',
      choices: [
        { text: 'Public water systems', why: 'Correct.' },
        { text: 'Private household wells', why: 'Not covered.' },
        { text: 'Workplace air', why: 'OSHA.' },
        { text: 'Pesticide labeling only', why: 'No.' },
        { text: 'Food additives', why: 'FDA.' },
      ],
      answer: 0,
      explanation: '1974, amended 1996.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which route of exposure is especially important for fetal exposures?',
      choices: [
        { text: 'Transplacental', why: 'Correct.' },
        { text: 'Dermal', why: 'No.' },
        { text: 'Injection', why: 'No.' },
        { text: 'Mucosal', why: 'No.' },
        { text: 'Delivered energy', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Lecture: less common route.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 3-year-old in a 1940s rental home has irritability, abdominal pain and constipation. CBC: microcytic anemia with basophilic stippling. Blood lead 28 µg/dL. Mechanism of the anemia?',
      choices: [
        { text: 'Inhibition of ALA dehydratase and ferrochelatase', why: 'Correct.' },
        { text: 'Iron malabsorption only', why: 'May coexist.' },
        { text: 'Hemolysis from G6PD deficiency', why: 'No.' },
        { text: 'B12 deficiency', why: 'Macrocytic.' },
        { text: 'Globin chain mutation', why: 'Thalassemia.' },
      ],
      answer: 0,
      explanation: 'Remove source; report; chelation thresholds.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem: 'A 72-year-old with heart failure (EF 30%) is admitted during a week of high traffic pollution with elevated CO and NO₂. How does the lecture explain this association?',
      choices: [
        { text: 'Air pollutants (CO, SO₂, NO₂) are associated with HF hospitalization and death', why: 'Correct.' },
        { text: 'Pollution has no cardiovascular effect', why: 'No.' },
        { text: 'Only ozone affects the heart', why: 'No.' },
        { text: 'Coincidence only', why: 'No.' },
        { text: 'Pollution lowers BP', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Advise limiting outdoor exertion on bad air days.',
      omm: false,
    },
    {
      id: 'c3',
      stem: 'A family in winter has headache, dizziness and nausea that improve when they leave home. They use a gas generator indoors. Pulse oximetry reads 99%. Best test?',
      choices: [
        { text: 'Carboxyhemoglobin level by CO-oximetry', why: 'Correct.' },
        { text: 'Standard pulse oximetry', why: 'Falsely normal.' },
        { text: 'Head CT', why: 'Not first.' },
        { text: 'Blood lead level', why: 'No.' },
        { text: 'Allergy testing', why: 'No.' },
      ],
      answer: 0,
      explanation: '100% O₂ or hyperbaric.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem: 'A 55-year-old sandblaster has progressive dyspnea; CXR shows upper-lobe nodules with eggshell calcification of hilar nodes. Which historical disaster involved this exposure?',
      choices: [
        { text: 'Gauley Bridge (Hawks Nest tunnel)', why: 'Correct. Silica.' },
        { text: 'Bhopal', why: 'Methyl isocyanate.' },
        { text: 'Itai-itai', why: 'Cadmium.' },
        { text: 'London Fog', why: 'Coal smoke/SO₂.' },
        { text: 'Antofagasta', why: 'Arsenic.' },
      ],
      answer: 0,
      explanation: 'Silicosis ↑ TB risk.',
      omm: false,
    },
    {
      id: 'c5',
      stem: 'A factory wants to reduce workers’ silica exposure. Which option is most effective according to the hierarchy of controls?',
      choices: [
        { text: 'Substitute a non-silica abrasive', why: 'Correct.' },
        { text: 'Provide respirators', why: 'PPE is least effective.' },
        { text: 'Rotate workers', why: 'Administrative.' },
        { text: 'Post warning signs', why: 'Administrative.' },
        { text: 'Annual chest X-rays only', why: 'Surveillance.' },
      ],
      answer: 0,
      explanation: 'Elimination/substitution first.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c6',
      stem: 'A rural family on a private well has hyperpigmented skin and palmar hyperkeratosis. Which contaminant and which regulatory gap?',
      choices: [
        { text: 'Arsenic; private wells are not regulated under the SDWA', why: 'Correct.' },
        { text: 'Lead; OSHA covers wells', why: 'No.' },
        { text: 'Nitrates; Clean Air Act', why: 'No.' },
        { text: 'Radon; NAAQS', why: 'No.' },
        { text: 'Mercury; NIOSH', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Advise well testing.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem: 'A pregnant woman asks about eating fish. Which advice reflects early-life environmental risk?',
      choices: [
        { text: 'Eat low-mercury fish and avoid high-mercury species (shark, swordfish, king mackerel)', why: 'Correct.' },
        { text: 'Avoid all fish', why: 'Loses benefits.' },
        { text: 'Eat unlimited tuna', why: 'Mercury.' },
        { text: 'Mercury only affects adults', why: 'Fetal neurotoxin.' },
        { text: 'Fish oil supplements contain more mercury', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Transplacental neurotoxicity.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 42-year-old poultry plant worker has hand and wrist pain, plus thoracic outlet symptoms from repetitive overhead work in a cold room. Exam: elevated first rib on the left, tight anterior scalenes, upper-thoracic paraspinal hypertonicity. Best whole-person plan?',
      choices: [
        { text: 'OMT (first rib, scalenes), plus workplace modification and occupational history; OSHA sets workplace standards', why: 'Correct.' },
        { text: 'OMT only, no workplace changes', why: 'Misses the exposure.' },
        { text: 'Report to NIOSH for enforcement', why: 'NIOSH doesn’t enforce.' },
        { text: 'Immediate surgery', why: 'No.' },
        { text: 'Tell him to quit his job', why: 'Not first-line.' },
      ],
      answer: 0,
      explanation: 'Occupational exposures + structural findings.',
      omm: true,
    },
  ],
}
