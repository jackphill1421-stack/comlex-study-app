// Source: FMM3/Histology.zip › Liver_Pancreas_Histology_Fall_2026_October_15_10am.pdf — Edward Friedlander (PDF author field: Eduardo Garcia) (76 pages)
// Content marked beyondLecture is board-standard material not on the slides.

const lobuleSvg = `
<svg viewBox="0 0 680 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three ways to divide liver parenchyma. Classic hepatic lobule: a hexagon with a central vein in the middle and portal triads (hepatic artery, portal vein, bile duct) at its corners; it is the tissue drained by one central vein. Portal lobule: a triangle centered on one portal triad with central veins at its corners; the tissue whose bile drains to one bile duct. Liver acinus: a diamond between two central veins along the line joining two portal triads, supplied by one terminal branch of the hepatic artery and portal vein. Blood flows from the portal triads through sinusoids to the central vein, while bile flows the opposite way in canaliculi toward the portal triad bile duct. Zone 1 (periportal) gets the most oxygen and nutrients; zone 3 (centrilobular, around the central vein) gets the least oxygen and holds the most cytochrome P450, so it dies first in shock and is injured by acetaminophen and alcohol; zone 1 is hit first by viral hepatitis and eclampsia.">
<style>.lz-t{fill:var(--ink);font-size:13px;font-weight:700}.lz-h{fill:var(--ink);font-size:12px;font-weight:700}.lz-v{fill:var(--ink);font-size:11px}.lz-s{fill:var(--muted);font-size:10.5px}</style>
<text class="lz-t" x="340" y="18" text-anchor="middle">Classic lobule, portal lobule and acinus share the same tissue</text>
<polygon points="340.0,185.0 210.0,185.0 275.0,297.6 405.0,297.6" fill="var(--fill1)" stroke="none"/>
<polygon points="340.0,185.0 243.1,204.1 275.0,297.6 371.9,278.4" fill="var(--fill4)" stroke="none"/>
<polygon points="340.0,185.0 275.3,222.7 275.0,297.6 339.7,259.9" fill="var(--fill3)" stroke="none"/>
<polygon points="340.0,185.0 275.0,297.6 145.0,297.6 80.0,185.0 145.0,72.4 275.0,72.4" fill="none" stroke="var(--c2)" stroke-width="2.4"/>
<polygon points="210,185 405.0,297.6 405.0,72.4" fill="none" stroke="var(--c5)" stroke-width="2" stroke-dasharray="6 4"/>
<circle cx="210.0" cy="185.0" r="9" fill="var(--c2)"/>
<circle cx="405.0" cy="297.6" r="9" fill="var(--c2)"/>
<circle cx="405.0" cy="72.4" r="9" fill="var(--c2)"/>
<circle cx="335.0" cy="185.0" r="4" fill="var(--c1)"/><circle cx="344.0" cy="181.0" r="3.5" fill="var(--c4)"/><circle cx="344.0" cy="190.0" r="3.5" fill="var(--c3)"/>
<circle cx="270.0" cy="297.6" r="4" fill="var(--c1)"/><circle cx="279.0" cy="293.6" r="3.5" fill="var(--c4)"/><circle cx="279.0" cy="302.6" r="3.5" fill="var(--c3)"/>
<circle cx="140.0" cy="297.6" r="4" fill="var(--c1)"/><circle cx="149.0" cy="293.6" r="3.5" fill="var(--c4)"/><circle cx="149.0" cy="302.6" r="3.5" fill="var(--c3)"/>
<circle cx="75.0" cy="185.0" r="4" fill="var(--c1)"/><circle cx="84.0" cy="181.0" r="3.5" fill="var(--c4)"/><circle cx="84.0" cy="190.0" r="3.5" fill="var(--c3)"/>
<circle cx="140.0" cy="72.4" r="4" fill="var(--c1)"/><circle cx="149.0" cy="68.4" r="3.5" fill="var(--c4)"/><circle cx="149.0" cy="77.4" r="3.5" fill="var(--c3)"/>
<circle cx="270.0" cy="72.4" r="4" fill="var(--c1)"/><circle cx="279.0" cy="68.4" r="3.5" fill="var(--c4)"/><circle cx="279.0" cy="77.4" r="3.5" fill="var(--c3)"/>
<defs><marker id="lz-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
<line x1="92.0" y1="179.0" x2="196" y2="179" stroke="var(--c1)" stroke-width="2" marker-end="url(#lz-ar)"/>
<line x1="196" y1="193" x2="92.0" y2="193.0" stroke="var(--c3)" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#lz-ar)"/>
<text class="lz-s" x="145.0" y="171" text-anchor="middle" style="fill:var(--c1)">blood →</text>
<text class="lz-s" x="145.0" y="211" text-anchor="middle" style="fill:var(--c3)">← bile</text>
<text class="lz-s" x="210" y="189" text-anchor="middle" style="fill:var(--paper)">CV</text>
<text class="lz-h" x="325.7" y="240.8" text-anchor="middle">1</text>
<text class="lz-h" x="362.8" y="262.2" text-anchor="middle">2</text>
<text class="lz-h" x="395.9" y="281.3" text-anchor="middle">3</text>
<line x1="420" y1="44" x2="444" y2="44" stroke="var(--c2)" stroke-width="2.4"/>
<text class="lz-v" x="450" y="48" text-anchor="start">Classic lobule: drained by 1 central vein</text>
<line x1="420" y1="64" x2="444" y2="64" stroke="var(--c5)" stroke-width="2" stroke-dasharray="6 4"/>
<text class="lz-v" x="450" y="68" text-anchor="start">Portal lobule: bile to 1 duct</text>
<rect x="420" y="76" width="8" height="14" rx="1" fill="var(--fill3)" stroke="var(--line)"/>
<rect x="428" y="76" width="8" height="14" rx="1" fill="var(--fill4)" stroke="var(--line)"/>
<rect x="436" y="76" width="8" height="14" rx="1" fill="var(--fill1)" stroke="var(--line)"/>
<text class="lz-v" x="450" y="88" text-anchor="start">Acinus (zones 1→3): fed by 1 vessel pair</text>
<text class="lz-h" x="420" y="112" text-anchor="start">Portal triad:</text>
<circle cx="510" cy="108" r="4" fill="var(--c1)"/>
<text class="lz-s" x="518" y="112" text-anchor="start">hepatic artery</text>
<circle cx="510" cy="124" r="4" fill="var(--c4)"/>
<text class="lz-s" x="518" y="128" text-anchor="start">portal vein</text>
<circle cx="510" cy="140" r="4" fill="var(--c3)"/>
<text class="lz-s" x="518" y="144" text-anchor="start">bile duct</text>
<rect x="414" y="160" width="262" height="82" rx="6" fill="var(--fill3)" stroke="var(--line)"/>
<text class="lz-h" x="424" y="178" text-anchor="start">Zone 1 · periportal</text>
<text class="lz-s" x="424" y="194" text-anchor="start">most O₂; gluconeogenesis, β-oxidation</text>
<text class="lz-s" x="424" y="208" text-anchor="start">first hit: viral hepatitis, eclampsia,</text>
<text class="lz-s" x="424" y="222" text-anchor="start">iron overload (beyond lecture)</text>
<rect x="414" y="250" width="262" height="96" rx="6" fill="var(--fill1)" stroke="var(--line)"/>
<text class="lz-h" x="424" y="268" text-anchor="start">Zone 3 · centrilobular</text>
<text class="lz-s" x="424" y="284" text-anchor="start">least O₂, most cytochrome P450</text>
<text class="lz-s" x="424" y="298" text-anchor="start">dies first in shock / ischemia;</text>
<text class="lz-s" x="424" y="312" text-anchor="start">acetaminophen, alcohol, congestive</text>
<text class="lz-s" x="424" y="326" text-anchor="start">"nutmeg" liver (beyond lecture)</text>
</svg>
`

export default {
  summary: [
    'The liver has a **dual blood supply**: the **portal vein** (about 1 L/min, nutrient-rich, low O₂) and the **hepatic artery** (oxygenated). Both empty into the **sinusoids** and drain to the **central vein**, then to the hepatic veins and IVC. **Bile flows the other way**, from canaliculi toward the portal triad.',
    'Blood reaches the **central vein last**, so the cells there (**zone 3, centrilobular**) get the least O₂ and **die first in shock**. Zone 3 also holds the most **CYP450**, so it is the zone hit by **acetaminophen**.',
    'The **sinusoid** has a **fenestrated, discontinuous endothelium**, so plasma bathes hepatocytes through the **space of Disse**. **Kupffer cells** are the resident macrophages. **Stellate (Ito) cells** in Disse store **vitamin A** and become the **fibrosis-making cells** of cirrhosis.',
    'The **gallbladder** has **no muscularis mucosae and no submucosa**, crisscrossing smooth muscle, and a simple columnar epithelium that **concentrates bile** by absorbing ions and water.',
    'The **exocrine pancreas** has serous acini (basal RER basophilia, apical **zymogen granules**) and **centroacinar cells** that start the intercalated duct. It has **no striated ducts and no myoepithelial cells**. **CCK** releases enzymes; **secretin** drives duct **HCO₃⁻**. **Islets**: β (insulin, the majority), α (glucagon, about 20%), δ (somatostatin, about 10%), PP, ε (ghrelin).',
  ],
  sections: [
    {
      id: 'blood-flow',
      title: 'Dual blood supply and the direction of flow',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the liver is built "backwards"',
          text: 'Most organs bring blood in and send the product out along the same stalk. The liver is different. It must process **everything absorbed from the gut** (portal vein) before that blood reaches the heart, and it must also **export bile into the gut**. So two inflows (portal vein + hepatic artery) and one outflow (bile duct) travel together in the **portal triad**. The blood outflow (central vein → hepatic veins → IVC) runs separately. Blood flows **from triad to central vein**; bile flows **from the hepatocyte toward the triad**. Every zonation fact follows from this one picture.',
        },
        {
          type: 'list',
          items: [
            '**Portal vein:** carries blood from the gut and spleen. At rest it delivers about **1 L/min, about a fifth of cardiac output**, and most of the liver’s inflow. It is rich in nutrients but partly deoxygenated.',
            '**Hepatic artery:** smaller volume, but **oxygenated**. Because there are two inflows (and their small branches anastomose), it is **almost impossible to infarct the liver**.',
            '**Outflow:** sinusoids → **central vein** (also called the **terminal hepatic venule**) → sublobular veins → **right and left hepatic veins** → **IVC**.',
            '**Lymph** drains along the hepatic artery branches, **in the reverse direction** of blood flow. It starts in the **periportal space of Mall**, a loose space at the edge of the portal canal that you will not actually see.',
            '**Glisson’s capsule** and the liver’s ligaments are **dense fibrous tissue**.',
          ],
        },
        { type: 'slide', n: 9, caption: 'A portal triad (lower left) and a central vein (upper right). Blood runs from the triad through the sinusoids, past zones 1 → 2 → 3, into the central vein.', identify: ['Portal triad', 'Sinusoids', 'Central vein', 'Zones 1, 2, 3'] },
        { type: 'slide', n: 12, caption: 'Schematic of hepatic blood flow: portal vein and hepatic artery branches merge into sinusoids that drain to the central vein, while bile in canaliculi flows the opposite way toward the bile duct.', identify: ['Portal vein branch', 'Hepatic artery branch', 'Sinusoid', 'Central vein', 'Bile flow direction'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Budd–Chiari vs portal vein thrombosis',
          text: 'Block the **outflow** (hepatic veins/IVC, **Budd–Chiari**) and you get a congested, tender liver, ascites, and **centrilobular (zone 3) congestion and necrosis**. That is the same picture as right heart failure ("**nutmeg liver**"). Block the **portal vein** and the liver itself is usually fine, because the hepatic artery compensates. The patient instead has **portal hypertension** (varices, splenomegaly).',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'lobules-zones',
      title: 'Lobule, portal lobule, acinus and zones 1–3',
      nodes: [
        { type: 'p', text: 'The same tissue can be divided **three ways**. The lecturer calls the choice arbitrary; the boards care about the **classic lobule** for anatomy and the **acinus zones** for pathology.' },
        { type: 'svg', title: 'Three units, one tissue', svg: lobuleSvg },
        {
          type: 'table',
          title: 'Three ways to divide the liver',
          head: ['Unit', 'Shape', 'Centered on', 'Defined by'],
          rows: [
            ['**Classic (hepatic) lobule**', 'Hexagon', '**Central vein**, with portal triads at the corners', 'Tissue **drained by one central vein**. Matches fibrous septa in **pigs**, not people.'],
            ['**Portal lobule**', 'Triangle', '**Portal triad**, with central veins at the corners', 'Tissue whose **bile drains to one bile duct** (exocrine view)'],
            ['**Liver acinus** (Rappaport)', 'Diamond / oval', 'The **terminal vessel pair** running between two triads', 'Tissue **supplied by one terminal hepatic artery/portal vein branch**. Gives the **zones**.'],
          ],
        },
        {
          type: 'table',
          title: 'Acinar zones (high-yield)',
          head: ['Zone', 'Position', 'Physiology', 'Injured first by'],
          rows: [
            ['**1: periportal**', 'Next to the portal triad', 'Most O₂ and nutrients; **gluconeogenesis, β-oxidation**, urea cycle', '**Viral hepatitis**, ingested toxins (e.g., cocaine), **eclampsia** (periportal necrosis), **iron** deposition in hemochromatosis'],
            ['**2: midzonal**', 'In between', 'Intermediate', '**Yellow fever** (classic)'],
            ['**3: centrilobular**', 'Around the central vein', '**Least O₂**, most **CYP450 (CYP2E1)**, glycolysis, lipogenesis', '**Shock/ischemia**, **acetaminophen (NAPQI)**, **alcohol**, **right heart failure / Budd–Chiari congestion**'],
          ],
          caption: 'Only the zone 3 ischemia point is stated on the slides ("which cells would die first if you went into shock?"). The rest of the table is the board-standard list.',
          beyondLecture: true,
        },
        { type: 'slide', n: 15, caption: 'The hexagonal classic lobule: portal areas at the corners (in the fibrous bands in pigs), central vein in the middle.', identify: ['Classic lobule outline', 'Portal areas at corners', 'Central vein'] },
        { type: 'slide', n: 19, caption: 'The liver acinus: the tissue supplied by a single terminal branch of a hepatic artery/portal vein pair after it leaves the portal canal. Neighboring vessels anastomose.', identify: ['Terminal vessel axis', 'Zone 1', 'Zone 2', 'Zone 3', 'Central veins at the ends'] },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Zone 3 = "last stop on the line"',
          text: 'Blood picks up its **last** cells at zone 3. By then it has the **least O₂**, and zone 3 is also where the **drug-metabolizing P450** enzymes sit. Ischemia, acetaminophen, alcohol and venous congestion all hit **zone 3**. Zone **1** sees the blood **first**, including whatever toxin or virus it carries.',
        },
      ],
    },
    {
      id: 'portal-triad',
      title: 'Portal triad, limiting plate and periportal structures',
      nodes: [
        {
          type: 'list',
          items: [
            'The **portal canal** is loose connective tissue holding the **portal triad**: a branch of the **hepatic artery** (small, thick muscular wall), the **portal vein** (largest, thin wall, wide lumen), and an **interlobular bile duct** (cuboidal to columnar cholangiocytes). A **lymphatic** and nerves also run here, so "triad" undercounts.',
            'Small arterial and portal branches leave the triads along the lobule edges (they anastomose with neighbors) and empty into the **sinusoids**. **Each sinusoid receives mixed arterial + portal blood.**',
            'The **limiting plate** is the row of hepatocytes bordering the portal area. It is **smooth in health**.',
          ],
        },
        { type: 'slide', n: 21, caption: 'Portal triad in its loose connective tissue (portal canal). Pick out the artery, the vein and the bile duct.', identify: ['Hepatic artery branch (thick wall, small lumen)', 'Portal vein branch (thin wall, large lumen)', 'Bile duct (cuboidal epithelium)'] },
        { type: 'slide', n: 22, caption: 'Another portal triad at higher power.', identify: ['Hepatic artery', 'Portal vein', 'Bile duct', 'Portal connective tissue'] },
        { type: 'slide', n: 28, caption: 'The edge of a portal canal: the limiting plate of hepatocytes is smooth in health. The periportal space of Mall (where lymph supposedly starts) lies here but is not really visible.', identify: ['Limiting plate', 'Portal connective tissue', 'Region of the space of Mall'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Interface hepatitis',
          text: 'In **chronic hepatitis** (HBV, HCV, autoimmune), lymphocytes spill out of the portal tract and **erode the limiting plate**. This is "**interface hepatitis**" (old name: piecemeal necrosis). It signals activity and drives fibrosis, which typically **starts periportally and bridges** portal to portal or portal to central.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'parenchyma',
      title: 'Hepatocytes, sinusoids, space of Disse, Kupffer and stellate cells',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Built for exchange',
          text: 'A hepatocyte must take up albumin-bound substances, lipoproteins and drugs from plasma and secrete plasma proteins back into it. A continuous capillary would block large particles. So the sinusoid endothelium is **fenestrated and discontinuous** (with **no continuous basement membrane**). Plasma flows freely into the **space of Disse**, where the **microvilli of the hepatocytes** project and absorb. The hepatocyte faces blood on its **basolateral (sinusoidal)** side and bile on its **apical (canalicular)** side.',
        },
        {
          type: 'table',
          title: 'Cells of the hepatic plate and sinusoid',
          head: ['Cell', 'Where', 'Key features', 'Clinical link'],
          rows: [
            ['**Hepatocyte**', 'Cords (plates) **1–2 cells thick** between sinusoids', 'Cuboidal, central round nuclei, often **binucleate/polyploid**. Many **mitochondria**, **RER** (albumin, clotting factors), **Golgi**, **peroxisomes**; **SER** increases with drugs; **glycogen** after meals; **fat droplets** after alcohol', '**SER hypertrophy** = enzyme induction (phenobarbital, rifampin); **steatosis** (alcohol, NAFLD)'],
            ['**Sinusoidal endothelial cell**', 'Lines the sinusoid', '**Fenestrae** (seen on SEM), discontinuous, minimal basement membrane', 'In cirrhosis the sinusoid **"capillarizes"** (fenestrae lost, basement membrane laid down), which blocks exchange (beyond lecture)'],
            ['**Kupffer cell** ("stellate sinusoidal macrophage")', 'Inside the sinusoid lumen, attached to endothelium', 'Fixed macrophage; phagocytoses gut-derived bacteria/endotoxin and old RBCs. Shown by injected **carbon**', 'Iron (hemosiderin) in Kupffer cells after transfusion; part of the reticuloendothelial system'],
            ['**Hepatic stellate cell** (Ito, parasinusoidal cell, HSC)', '**In the space of Disse**', 'Stores **vitamin A** in lipid droplets; hard to identify on routine H&E', 'When activated becomes a **myofibroblast** that lays down collagen: the **key cell in hepatic fibrosis/cirrhosis**'],
          ],
        },
        { type: 'slide', n: 29, caption: 'Hepatocytes form cords (plates) separated by vascular sinusoids.', identify: ['Hepatocyte cords', 'Sinusoids', 'Binucleate hepatocyte'] },
        { type: 'slide', n: 31, caption: 'Discontinuous sinusoidal endothelium lets plasma bathe the hepatocytes. The gap between endothelium and hepatocytes is the perisinusoidal space of Disse.', identify: ['Sinusoidal endothelium', 'Space of Disse', 'Hepatocyte microvilli'] },
        { type: 'slide', n: 33, caption: 'Kupffer cells made visible by injecting carbon particles into the portal vein. The black-filled cells line the sinusoids.', identify: ['Carbon-laden Kupffer cells', 'Sinusoids', 'Hepatocyte cords'] },
        { type: 'slide', n: 34, caption: 'Schematic: a quiescent hepatic stellate (Ito) cell sits in the space of Disse between the sinusoidal endothelium and the hepatocytes; a Kupffer cell sits in the sinusoid. Stellate cells store vitamin A and drive fibrosis; spotting one on routine light sections is guesswork.', identify: ['Quiescent stellate cell (space of Disse)', 'Sinusoidal endothelial cell', 'Kupffer cell', 'Hepatocytes'] },
        { type: 'slide', n: 35, caption: 'Scanning EM of the sinusoidal endothelium showing fenestrae (holes), often clustered as "sieve plates".', identify: ['Fenestrae', 'Endothelial lining'] },
        { type: 'slide', n: 42, caption: 'Hepatocyte on EM: mitochondria, RER, Golgi, peroxisomes, and variable SER (medications?), glycogen (recent meal?) and fat droplets (alcohol?).', identify: ['Mitochondria', 'Rough ER', 'Glycogen rosettes', 'Lipid droplet', 'Bile canaliculus'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'How COMLEX tests the sinusoid',
          items: [
            'A patient with **cirrhosis** asks "which cell produces the scar?" → **hepatic stellate (Ito) cell** in the **space of Disse**. It is activated by **TGF-β** from Kupffer cells (beyond lecture).',
            '**Vitamin A storage** → stellate cell (not Kupffer cell, not hepatocyte).',
            '**Drug enzyme induction** (rifampin, phenytoin, carbamazepine) → **hypertrophied SER** in hepatocytes.',
            'A smooth ER "**ground-glass**" hepatocyte points to HBsAg in chronic HBV (beyond lecture).',
          ],
        },
      ],
    },
    {
      id: 'biliary',
      title: 'Biliary tree and gallbladder',
      nodes: [
        {
          type: 'list',
          title: 'From hepatocyte to duodenum',
          ordered: true,
          items: [
            '**Bile canaliculus:** a tiny channel **between two adjacent hepatocytes**. Its walls are just **hepatocyte membranes** sealed by **tight junctions**. There is no epithelium of its own.',
            '**Canal of Hering (terminal ductule):** lined partly by hepatocytes and partly by **cholangiocytes**, **without** a connective tissue wall. It is the niche of **hepatic progenitor cells** (beyond lecture).',
            '**Perilobular ductule:** cholangiocytes **with** connective tissue support.',
            '**Interlobular bile duct** in the portal triad (cuboidal → columnar).',
            '**Named ducts:** right/left hepatic → common hepatic + cystic → **common bile duct** → **ampulla of Vater**, guarded by the **sphincter of Oddi** (with **Boyden**’s sphincter on the CBD itself).',
          ],
        },
        { type: 'slide', n: 46, caption: 'Bile canaliculi begin between pairs of hepatocytes and merge into ductules at the edges of the classic lobule.', identify: ['Bile canaliculi between hepatocytes', 'Hepatocytes', 'Sinusoid', 'Endothelial nucleus'] },
        { type: 'slide', n: 47, caption: 'Terminal ductule (canal of Hering: cholangiocytes, no connective tissue) and perilobular ductule (cholangiocytes with connective tissue).', identify: ['Canal of Hering', 'Perilobular ductule', 'Cholangiocytes'] },
        {
          type: 'p',
          text: 'Most of the biliary tree is lined by **simple columnar epithelium**. The large ducts look like other hollow muscular organs but have **no muscularis mucosae**.',
        },
        {
          type: 'table',
          title: 'Gallbladder wall (compare with the gut)',
          head: ['Layer', 'Gallbladder', 'Why it matters'],
          rows: [
            ['Epithelium', '**Simple columnar** with **stubby microvilli**; absorbs Na⁺/Cl⁻ and water to **concentrate bile 5–10×** (beyond lecture: the figure); secretes a little mucus', 'Concentration of bile salts and cholesterol → stones when cholesterol is supersaturated'],
            ['Lamina propria', 'Present; **mucosal folds** flatten as the organ fills', 'Folds are not plicae (no submucosa)'],
            ['Muscularis mucosae', '**Absent**', '—'],
            ['Submucosa', '**Absent**', 'Tumors and inflammation reach the muscle and serosa quickly (beyond lecture)'],
            ['Muscularis', '**Crisscrossing (no separate layers)** smooth muscle', 'It squeezes in all directions under **CCK** to empty, rather than propelling contents along a tube'],
            ['Outer layer', '**Serosa** on the free surface; **adventitia** where it attaches to the liver', '—'],
          ],
        },
        { type: 'slide', n: 51, caption: 'Gallbladder wall: simple columnar epithelium on mucosal folds, lamina propria, and crisscrossing smooth muscle. There is no muscularis mucosae and no submucosa.', identify: ['Simple columnar epithelium', 'Mucosal fold', 'Lamina propria', 'Smooth muscle (no distinct layers)', 'Perimuscular connective tissue'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Rokitansky–Aschoff sinuses',
          text: 'In **chronic cholecystitis**, the epithelium herniates through the muscle as **Rokitansky–Aschoff sinuses**. This is possible because there is no muscularis mucosae or submucosa to hold it back. Gallbladder adenomyomatosis shows the same thing. **Porcelain gallbladder** (calcified wall) is a risk factor for **gallbladder carcinoma**.',
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'exocrine-pancreas',
      title: 'Exocrine pancreas',
      nodes: [
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Design rule: get the proenzymes out before they activate',
          text: 'Acinar cells make **proenzymes** (zymogens) that can digest protein, starch, fat and nucleic acids. Trypsinogen is activated only by **enterokinase (enteropeptidase)** in the **duodenal brush border**. Trypsin then activates the rest. The duct system must therefore be **narrow, sturdy and flushed with fluid**. That is why the **intercalated duct begins inside the acinus** (the **centroacinar cell**), and why the ducts pour out **bicarbonate-rich fluid** under **secretin**.',
        },
        {
          type: 'list',
          items: [
            'Grossly the gland is **lobulated** (the "hamburger" look). The **main duct is Wirsung’s**; the **accessory duct is Santorini’s**.',
            '**Acinar cells:** pyramidal serous cells. The base is **basophilic** (abundant **RER**); the apex is packed with **eosinophilic zymogen granules**.',
            '**Centroacinar cells:** pale, flattened cells **in the center of the acinus**. They are the first cells of the **intercalated duct**.',
            '**Intercalated duct → intralobular duct** (low cuboidal) **→ interlobular duct** (high cuboidal, with more connective tissue) **→ main duct**. Where an intercalated duct ends and an intralobular duct begins is variable.',
            '**No striated ducts and no myoepithelial cells.** Contrast the salivary glands. Fluid and HCO₃⁻ come from the **centroacinar/intercalated duct cells** via **CFTR**-dependent Cl⁻/HCO₃⁻ exchange (beyond lecture). The pancreas does not reabsorb Na⁺ to make a hypotonic product, and it does not squeeze its acini.',
            '**CCK** (from duodenal **I cells**; once called "pancreozymin") → acinar **enzyme** release. **Secretin** (duodenal **S cells**) → duct **bicarbonate** release.',
          ],
        },
        { type: 'slide', n: 61, caption: 'Pancreatic acinar cells: basal basophilia from RER and deep-pink apical zymogen granules.', identify: ['Basal basophilic cytoplasm', 'Apical zymogen granules', 'Acinar lumen'] },
        { type: 'slide', n: 62, caption: 'The intercalated duct starts inside the acinus as the centroacinar cell. Think about why there are no myoepithelial cells or striated ducts in the pancreas.', identify: ['Centroacinar cell', 'Intercalated duct', 'Acinar cells'] },
        { type: 'slide', n: 63, caption: 'Pale centroacinar cells among the zymogen-rich acinar cells.', identify: ['Centroacinar cells (pale)', 'Zymogen granule-rich acinar cells'] },
        { type: 'slide', n: 66, caption: 'Small intralobular duct (low cuboidal) draining several intercalated ducts.', identify: ['Intralobular duct', 'Low cuboidal epithelium'] },
        { type: 'slide', n: 67, caption: 'Interlobular duct: high cuboidal epithelium with a good connective tissue sleeve.', identify: ['Interlobular duct', 'High cuboidal epithelium', 'Connective tissue'] },
        {
          type: 'table',
          title: 'Pancreas vs parotid: the classic histology mix-up',
          head: ['Feature', 'Exocrine pancreas', 'Parotid gland'],
          rows: [
            ['Acini', 'Serous', 'Serous'],
            ['Centroacinar cells', '**Yes**', 'No'],
            ['Striated ducts', '**No**', '**Yes** (Na⁺ reabsorption → hypotonic saliva)'],
            ['Myoepithelial cells', '**No**', '**Yes**'],
            ['Islets of Langerhans', '**Yes**', 'No'],
            ['Fat between lobules', 'Some', 'Lots, increasing with age'],
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Clinical correlations',
          items: [
            '**Acute pancreatitis:** premature **intrapancreatic trypsin activation** (gallstone at the ampulla, alcohol) → autodigestion, **fat necrosis** with Ca²⁺ saponification. Lipase is the preferred lab test (beyond lecture).',
            '**Cystic fibrosis:** defective **CFTR** in duct cells → thick, low-HCO₃⁻ secretions plug the ducts → acinar atrophy and fibrosis → **exocrine insufficiency** (steatorrhea, fat-soluble vitamin deficiency) (beyond lecture).',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'endocrine-pancreas',
      title: 'Islets of Langerhans',
      nodes: [
        {
          type: 'p',
          text: 'There are roughly **one million islets**. Textbooks say they make up **1–2% of pancreatic volume**; the lecturer thinks that is low, because islets are easy to find even in the **head**, where they are least abundant. They are most abundant in the **tail**. Each islet is just **endocrine cells, fenestrated capillaries and a delicate connective tissue framework**. **Every hormone-producing cell touches a capillary.**',
        },
        { type: 'slide', n: 69, caption: 'An islet of Langerhans: a pale cluster of endocrine cells among darker exocrine acini.', identify: ['Islet (pale)', 'Surrounding acini (dark)', 'Islet capillaries'] },
        {
          type: 'table',
          title: 'Islet cell types',
          head: ['Cell', 'Hormone', 'Share', 'Tumor / clinical'],
          rows: [
            ['**β (B)**', '**Insulin** (+ amylin, C-peptide)', '**Majority** (about 60–70%, beyond lecture: the figure)', '**Insulinoma**: Whipple triad, high C-peptide; destroyed in **type 1 DM**'],
            ['**α (A)**', '**Glucagon**', '**About 20%**', '**Glucagonoma**: necrolytic migratory erythema, diabetes, DVT, weight loss'],
            ['**δ (D)**', '**Somatostatin**', '**About 10%**', '**Somatostatinoma**: diabetes, gallstones, steatorrhea, achlorhydria'],
            ['**PP (γ, F)**', '**Pancreatic polypeptide**', 'Few', 'Marker of some neuroendocrine tumors'],
            ['**D1**', '**VIP**', 'Few', '**VIPoma** ("**pancreatic cholera**" / **WDHA**: watery diarrhea, hypokalemia, achlorhydria)'],
            ['**ε (epsilon)**', '**Ghrelin**', 'Few', 'Appetite regulation'],
            ['**EC**', 'Lecturer and Ross: secretin, motilin, substance P', 'Few', 'See the note below'],
          ],
        },
        { type: 'slide', n: 73, caption: 'Immunostained islet: β (B) cells make insulin and are usually the majority; α (A) cells make glucagon (about 20%).', identify: ['β cells (insulin)', 'α cells (glucagon)'] },
        { type: 'slide', n: 74, caption: 'δ (D) cells (pink) make somatostatin, about 10% of islet cells.', identify: ['δ cells (somatostatin)'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'About the "EC cell" line',
          text: 'Slide 75 says islet **EC cells** make **secretin, motilin and substance P**. That copies the Ross textbook table and is defensible for the islet. For the boards, though, **EC (enterochromaffin) cells = serotonin** (and substance P). Serotonin-secreting EC-cell tumors are the classic **carcinoid**. Gut **secretin** comes from duodenal **S cells** and **motilin** from **M (Mo) cells**. If a question says "EC cell", think serotonin.',
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why islet transplants go into the liver',
          text: 'Slide 76 shows **islets transplanted into the liver**. They are infused into the **portal vein** and lodge in portal branches. Their insulin then goes **straight into the portal circulation**, just as native islet insulin does, so the liver gets first-pass exposure.',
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
          title: 'Hepatobiliary and pancreatic viscerosomatics (beyond lecture)',
          items: [
            '**Liver and gallbladder:** sympathetic **T6–T9 (right)** (greater splanchnic → celiac ganglion). Parasympathetic: **vagus** (OA/C1–C2, occipitomastoid suture). Gallbladder pain refers to the **right scapula** and inferior angle.',
            '**Pancreas:** sympathetic **T5–T9 or T6–T10** (textbooks vary; most often **T5–T9**); parasympathetic: vagus.',
            '**Chapman reflexes:** liver = **right 5th–6th intercostal space** (anterior); gallbladder = **right 6th intercostal space**; pancreas = **right 7th intercostal space** near the costochondral junction.',
            'Treatment adjuncts: **rib raising** (T5–T10), **celiac ganglion release**, **liver/gallbladder pump**, and the **Murphy sign**-region soft tissue. Avoid direct pressure over an acutely inflamed gallbladder or in suspected pancreatitis with peritoneal signs.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'A classic hepatic lobule is defined as the liver parenchyma that is:',
      choices: [
        { text: 'Drained by one central vein', why: 'Correct. The hexagon is centered on a central vein with portal triads at its corners.' },
        { text: 'Drained of bile by one interlobular bile duct', why: 'That defines the portal lobule (triangle centered on a triad).' },
        { text: 'Supplied by one terminal hepatic artery/portal vein branch', why: 'That defines the liver acinus, the basis of zones 1–3.' },
        { text: 'Enclosed by fibrous septa in the human liver', why: 'The lecturer notes septa outline the hexagon in pigs, not people.' },
        { text: 'Supplied by one segmental branch of the hepatic artery', why: 'That is a surgical (Couinaud) segment, far larger than a lobule.' },
      ],
      answer: 0,
      explanation: 'Classic lobule = one central vein. Portal lobule = one bile duct. Acinus = one terminal vessel pair.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which liver cells receive the least-oxygenated blood?',
      choices: [
        { text: 'Periportal (zone 1) hepatocytes', why: 'They see blood first, with the most O₂.' },
        { text: 'Midzonal (zone 2) hepatocytes', why: 'Intermediate.' },
        { text: 'Centrilobular (zone 3) hepatocytes', why: 'Correct. Blood reaches them last, after the upstream cells have extracted O₂.' },
        { text: 'Cholangiocytes of the interlobular bile duct', why: 'These sit in the triad, supplied by the peribiliary arterial plexus.' },
        { text: 'Cells of the limiting plate', why: 'The limiting plate borders the portal tract, which is zone 1 territory.' },
      ],
      answer: 2,
      explanation: 'Zone 3 is the last stop, so it is first to die in shock and the site of congestive (nutmeg) injury.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Within a portal triad, the vessel with the largest, thin-walled lumen is the:',
      choices: [
        { text: 'Hepatic artery branch', why: 'Small lumen with a relatively thick muscular wall.' },
        { text: 'Portal vein branch', why: 'Correct. It carries most of the inflow at low pressure, so it has a big lumen and a thin wall.' },
        { text: 'Interlobular bile duct', why: 'An epithelial tube lined by cuboidal to columnar cells, not a vessel.' },
        { text: 'Central vein', why: 'Not in the triad; it sits at the center of the classic lobule.' },
        { text: 'Lymphatic', why: 'Present but small and often collapsed.' },
      ],
      answer: 1,
      explanation: 'Portal vein = biggest, thinnest wall. Artery = small and thick. Duct = cuboidal epithelium.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The perisinusoidal space of Disse lies between:',
      choices: [
        { text: 'Two adjacent hepatocytes', why: 'That is the bile canaliculus.' },
        { text: 'The sinusoidal endothelium and the hepatocytes', why: 'Correct. Plasma enters it through fenestrae; hepatocyte microvilli project into it.' },
        { text: 'The portal canal and the limiting plate', why: 'That is the periportal space of Mall.' },
        { text: 'Glisson’s capsule and the visceral peritoneum', why: 'Not a named physiologic space.' },
        { text: 'The canal of Hering and the perilobular ductule', why: 'Both are biliary; there is no space between them.' },
      ],
      answer: 1,
      explanation: 'Disse = endothelium–hepatocyte gap. It holds the stellate cells.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The cell that stores vitamin A and becomes the main collagen-producing cell in cirrhosis is the:',
      choices: [
        { text: 'Kupffer cell', why: 'A sinusoidal macrophage. It releases activating cytokines (TGF-β) but is not the scar-maker.' },
        { text: 'Hepatocyte', why: 'It stores glycogen and fat but is not the main collagen source.' },
        { text: 'Hepatic stellate (Ito) cell', why: 'Correct. It sits in the space of Disse, stores vitamin A, and becomes a myofibroblast when activated.' },
        { text: 'Cholangiocyte', why: 'It lines bile ducts. Ductular reaction contributes to fibrosis but is not the vitamin A store.' },
        { text: 'Pit (NK) cell', why: 'A sinusoidal natural killer cell with an immune, not fibrogenic, role.' },
      ],
      answer: 2,
      explanation: 'Stellate cell = vitamin A + fibrosis.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The wall of a bile canaliculus is formed by:',
      choices: [
        { text: 'Cholangiocytes on a basement membrane', why: 'Cholangiocytes first appear in the canal of Hering and the ductules.' },
        { text: 'Sinusoidal endothelial cells', why: 'Those line blood channels.' },
        { text: 'The apical plasma membranes of two adjacent hepatocytes, sealed by tight junctions', why: 'Correct. The canaliculus has no lining of its own.' },
        { text: 'Kupffer cell processes', why: 'Kupffer cells sit in the sinusoid.' },
        { text: 'Smooth muscle cells', why: 'There is no muscle at this level.' },
      ],
      answer: 2,
      explanation: 'Canaliculi are intercellular channels; tight junctions keep bile out of the space of Disse.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which layer is absent from the gallbladder wall?',
      choices: [
        { text: 'Simple columnar epithelium', why: 'Present, with stubby microvilli.' },
        { text: 'Lamina propria', why: 'Present, within the mucosal folds.' },
        { text: 'Smooth muscle', why: 'Present as crisscrossing bundles.' },
        { text: 'Submucosa', why: 'Correct. The gallbladder has neither muscularis mucosae nor submucosa.' },
        { text: 'Serosa', why: 'Present on the free (peritoneal) surface.' },
      ],
      answer: 3,
      explanation: 'No muscularis mucosae and no submucosa; the muscle is not arranged in distinct layers.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'The centroacinar cell of the pancreas is best described as:',
      choices: [
        { text: 'A myoepithelial cell that squeezes the acinus', why: 'The pancreas has no myoepithelial cells.' },
        { text: 'The first cell of the intercalated duct, located inside the acinus', why: 'Correct. The duct starts within the acinus.' },
        { text: 'An endocrine cell that secretes somatostatin', why: 'That is the δ cell of the islet.' },
        { text: 'A zymogen-rich serous cell at the acinus center', why: 'Centroacinar cells are pale and lack zymogen granules.' },
        { text: 'A striated duct cell that reabsorbs sodium', why: 'The pancreas has no striated ducts.' },
      ],
      answer: 1,
      explanation: 'Centroacinar = intercalated duct cell inside the acinus. It helps secrete HCO₃⁻-rich fluid.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Pancreatic acinar cells show intense basal basophilia because of abundant:',
      choices: [
        { text: 'Smooth ER', why: 'SER is not basophilic and is not prominent in acinar cells.' },
        { text: 'Rough ER (ribosomal RNA)', why: 'Correct. Protein (proenzyme) synthesis means ribosome-studded RER at the base.' },
        { text: 'Zymogen granules', why: 'These are apical and eosinophilic.' },
        { text: 'Mitochondria', why: 'Eosinophilic, and not the source of basophilia.' },
        { text: 'Glycogen', why: 'Stains pale or with PAS, not basophilic.' },
      ],
      answer: 1,
      explanation: 'Basophilia = RNA. Apical eosinophilia = zymogen granules.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Secretin acts mainly on pancreatic:',
      choices: [
        { text: 'Acinar cells, to release proenzymes', why: 'That is CCK.' },
        { text: 'β cells, to release insulin', why: 'Not the main action. Incretins (GLP-1, GIP) potentiate insulin.' },
        { text: 'Duct (centroacinar/intercalated) cells, to secrete bicarbonate', why: 'Correct. HCO₃⁻ neutralizes gastric acid in the duodenum.' },
        { text: 'δ cells, to release somatostatin', why: 'Somatostatin release is not secretin’s main target.' },
        { text: 'Stellate cells', why: 'Pancreatic stellate cells relate to fibrosis, not secretin.' },
      ],
      answer: 2,
      explanation: 'CCK → enzymes. Secretin → bicarbonate.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'About 20% of cells in a normal islet produce:',
      choices: [
        { text: 'Insulin', why: 'β cells are the majority.' },
        { text: 'Glucagon', why: 'Correct. α cells make up about 20%.' },
        { text: 'Somatostatin', why: 'δ cells make up about 10%.' },
        { text: 'Ghrelin', why: 'ε cells are rare.' },
        { text: 'VIP', why: 'D1 cells are rare.' },
      ],
      answer: 1,
      explanation: 'β majority, α about 20%, δ about 10%, plus PP, D1 and ε minorities.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which drug effect would most expand the smooth ER of hepatocytes?',
      choices: [
        { text: 'Chronic phenobarbital therapy', why: 'Correct. Inducers enlarge the SER (more CYP450 enzymes).' },
        { text: 'A carbohydrate-rich meal', why: 'That adds glycogen, not SER.' },
        { text: 'Acute alcohol binge', why: 'This mainly causes fat droplets (steatosis). Chronic use also induces CYP2E1, but the classic SER-hypertrophy example is a drug inducer.' },
        { text: 'Starvation', why: 'Glycogen is depleted.' },
        { text: 'Iron overload', why: 'Hemosiderin accumulates in lysosomes.' },
      ],
      answer: 0,
      explanation: 'The slide asks "are you taking medications?" when SER is prominent. Inducers like phenobarbital, rifampin and phenytoin expand the SER.',
      omm: false,
      beyondLecture: true,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 64-year-old man is admitted with septic shock (BP 70/40 mm Hg for 6 hours). On day 2, AST is 4,200 U/L and ALT 3,100 U/L; both fall rapidly over the next week. A liver biopsy at the peak would most likely show necrosis in which location?',
      choices: [
        { text: 'Periportal hepatocytes bordering the limiting plate', why: 'Zone 1 has the best O₂ supply and survives longest.' },
        { text: 'Hepatocytes around the central vein', why: 'Correct. Ischemic ("shock") hepatitis is centrilobular (zone 3) necrosis.' },
        { text: 'Midzonal hepatocytes only', why: 'Zone 2 necrosis is classic for yellow fever, not hypoperfusion.' },
        { text: 'Interlobular bile duct epithelium', why: 'Ducts get peribiliary arterial blood and are not the main ischemic target here.' },
        { text: 'Diffuse random necrosis with granulomas', why: 'Suggests infection (e.g., TB, fungi), not shock.' },
      ],
      answer: 1,
      explanation: 'Massive, rapidly falling transaminases after hypotension = ischemic hepatitis. Zone 3 gets the last, least-oxygenated blood.',
      omm: false,
    },
    {
      id: 'c2',
      stem: 'A 19-year-old woman ingests 30 g of acetaminophen. By 72 hours she is jaundiced with an INR of 4.0. Why is the injury centered on the same zone that is injured in shock?',
      choices: [
        { text: 'Zone 3 hepatocytes have the most CYP2E1 and the least glutathione reserve, so the toxic metabolite NAPQI forms there', why: 'Correct. Both O₂ gradient and enzyme distribution peak around the central vein.' },
        { text: 'Zone 1 hepatocytes absorb most of the drug from portal blood', why: 'Acetaminophen injury is centrilobular, not periportal.' },
        { text: 'Kupffer cells concentrate the drug around the portal triads', why: 'Not the mechanism; injury is hepatocellular and centrilobular.' },
        { text: 'Stellate cells release vitamin A, which is toxic to hepatocytes', why: 'Unrelated to acetaminophen toxicity.' },
        { text: 'Bile canaliculi in zone 3 rupture and leak bile', why: 'Cholestasis is not the primary mechanism.' },
      ],
      answer: 0,
      explanation: 'Zone 3 has the most P450 → NAPQI. Treat with N-acetylcysteine (replenishes glutathione).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem: 'A 58-year-old man with long-standing alcohol use has ascites, spider angiomas and a nodular liver. Trichrome stain shows bridging fibrous septa. Collagen deposition in the space of Disse has also reduced the exchange between sinusoidal blood and hepatocytes. Which cell is primarily responsible for this collagen?',
      choices: [
        { text: 'Kupffer cell', why: 'Releases TGF-β and other cytokines that activate the fibrogenic cell, but is not the main collagen source.' },
        { text: 'Activated hepatic stellate cell', why: 'Correct. Ito cells lose their vitamin A droplets and become myofibroblasts.' },
        { text: 'Hepatocyte', why: 'Hepatocytes are injured and regenerate as nodules but do not lay down the scar.' },
        { text: 'Sinusoidal endothelial cell', why: 'It loses its fenestrae ("capillarization") but does not make the bulk of the collagen.' },
        { text: 'Plasma cell', why: 'Not fibrogenic.' },
      ],
      answer: 1,
      explanation: 'Stellate cell activation is the central event in hepatic fibrosis.',
      omm: false,
    },
    {
      id: 'c4',
      stem: 'A 45-year-old woman has 2 years of intermittent right upper quadrant pain after fatty meals. Cholecystectomy specimen shows a thickened wall with epithelium-lined outpouchings extending into and through the muscular layer. Which normal anatomic feature makes these outpouchings possible?',
      choices: [
        { text: 'A thick submucosa with glands', why: 'The gallbladder has no submucosa.' },
        { text: 'Absence of a muscularis mucosae and submucosa, so mucosa sits directly on the muscle', why: 'Correct. These are Rokitansky–Aschoff sinuses.' },
        { text: 'Distinct inner circular and outer longitudinal layers', why: 'The gallbladder muscle crisscrosses without distinct layers.' },
        { text: 'Stratified squamous epithelium', why: 'The gallbladder has simple columnar epithelium.' },
        { text: 'A serosa on all surfaces', why: 'The hepatic surface has adventitia, and this does not explain the sinuses.' },
      ],
      answer: 1,
      explanation: 'Chronic cholecystitis → Rokitansky–Aschoff sinuses because nothing separates the mucosa from the muscle.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem: 'A 34-year-old woman has 3 L/day of watery diarrhea that persists while fasting. K⁺ is 2.6 mEq/L and gastric acid output is low. CT shows a 3-cm mass in the pancreatic tail. The tumor most likely arises from which islet cell type?',
      choices: [
        { text: 'β cell', why: 'Insulinoma causes fasting hypoglycemia.' },
        { text: 'α cell', why: 'Glucagonoma causes rash (necrolytic migratory erythema), diabetes and weight loss.' },
        { text: 'δ cell', why: 'Somatostatinoma causes gallstones, diabetes and steatorrhea.' },
        { text: 'D1 cell', why: 'Correct. A VIP-secreting tumor causes "pancreatic cholera" (WDHA).' },
        { text: 'ε cell', why: 'Ghrelin-producing; not linked to this syndrome.' },
      ],
      answer: 3,
      explanation: 'Watery Diarrhea, Hypokalemia, Achlorhydria = VIPoma from D1 cells. Secretory diarrhea persists with fasting.',
      omm: false,
    },
    {
      id: 'c6',
      stem: 'A 7-year-old boy with recurrent pneumonia has greasy, foul-smelling stools and poor weight gain. Sweat chloride is 82 mmol/L. Which pancreatic cell population is primarily dysfunctional?',
      choices: [
        { text: 'Acinar cells, which fail to synthesize zymogens', why: 'Acini are secondarily destroyed; the primary defect is in duct ion transport.' },
        { text: 'Centroacinar and intercalated duct cells, which fail to secrete Cl⁻/HCO₃⁻-rich fluid', why: 'Correct. Defective CFTR leaves thick secretions that plug the ducts.' },
        { text: 'Myoepithelial cells around the acini', why: 'The pancreas has none.' },
        { text: 'β cells, which fail to secrete insulin', why: 'CF-related diabetes can develop later, but it does not explain steatorrhea.' },
        { text: 'Striated duct cells', why: 'The pancreas has no striated ducts.' },
      ],
      answer: 1,
      explanation: 'Cystic fibrosis: CFTR in duct cells → low-volume, low-HCO₃⁻ secretion → plugging, acinar atrophy and exocrine insufficiency.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem: 'A 52-year-old man has chronic hepatitis C. Biopsy shows lymphocytes extending from the portal tracts into the adjacent parenchyma, destroying the row of hepatocytes that borders the portal area. This row is the:',
      choices: [
        { text: 'Limiting plate', why: 'Correct. Its erosion is "interface hepatitis".' },
        { text: 'Canal of Hering', why: 'A biliary channel at the portal edge, not a row of hepatocytes.' },
        { text: 'Space of Mall', why: 'A connective tissue space, not a row of cells.' },
        { text: 'Central vein endothelium', why: 'This is at the other end of the lobule.' },
        { text: 'Glisson’s capsule', why: 'The fibrous capsule on the liver surface.' },
      ],
      answer: 0,
      explanation: 'The limiting plate is smooth in health; interface hepatitis marks active chronic hepatitis.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 41-year-old woman has postprandial RUQ pain radiating to the right scapula and a positive Murphy sign. On structural exam there is tissue texture change and tenderness at the right paraspinal region. Which spinal levels are most consistent with a gallbladder viscerosomatic reflex?',
      choices: [
        { text: 'C3–C5 right', why: 'These are the phrenic (diaphragmatic) levels that refer shoulder-tip pain. They are not the sympathetic viscerosomatic level.' },
        { text: 'T1–T4 bilateral', why: 'Head, neck and heart levels.' },
        { text: 'T6–T9 right', why: 'Correct. Liver/gallbladder sympathetics come from T6–T9 on the right via the greater splanchnic nerve.' },
        { text: 'T10–T11 bilateral', why: 'Kidney and gonad levels.' },
        { text: 'L1–L2 left', why: 'Lower GI (left colon) and pelvic levels.' },
      ],
      answer: 2,
      explanation: 'Gallbladder viscerosomatic: right T6–T9. Chapman point: right 6th intercostal space.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
