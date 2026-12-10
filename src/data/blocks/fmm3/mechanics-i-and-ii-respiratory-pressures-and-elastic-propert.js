// Source: FMM3/Physiology_export (1).zip › PHY#27 - Mechanics I and II - respiratory pressures and elastic properties Fall 2026.pptx — Fruzsina K. Johnson, MD (52 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const pvSvg = `<svg viewBox="0 0 680 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Static pressure-volume curves, volume as percent of total lung capacity against transmural pressure. The lung curve passes through zero pressure below residual volume and rises with positive transpulmonary pressure, becoming flat (stiff) near total lung capacity. The chest wall curve crosses zero pressure at about 60 to 70 percent of TLC: below that the chest wall wants to spring out (negative pressure), above it the chest wall recoils inward. The combined respiratory system curve is the sum and crosses zero pressure at FRC, about 40 to 50 percent of TLC, where lung inward recoil equals chest wall outward recoil. Emphysema shifts the lung curve up and left (higher compliance, higher FRC); fibrosis shifts it down and right (lower compliance, lower FRC).">
<style>.pv-t{fill:var(--ink);font-size:13px;font-weight:700}.pv-h{fill:var(--ink);font-size:11px;font-weight:700}.pv-v{fill:var(--ink);font-size:10.5px}.pv-s{fill:var(--muted);font-size:10px}</style>
<text class="pv-t" x="340" y="18" text-anchor="middle">Lung, chest wall and combined pressure–volume curves</text>
<line x1="60" y1="300" x2="440" y2="300" stroke="var(--ink)"/><line x1="222.9" y1="300" x2="222.9" y2="40" stroke="var(--ink)" stroke-dasharray="3 3"/>
<text class="pv-s" x="60.0" y="315" text-anchor="middle">-30</text>
<text class="pv-s" x="114.3" y="315" text-anchor="middle">-20</text>
<text class="pv-s" x="168.6" y="315" text-anchor="middle">-10</text>
<text class="pv-s" x="222.9" y="315" text-anchor="middle">0</text>
<text class="pv-s" x="277.1" y="315" text-anchor="middle">10</text>
<text class="pv-s" x="331.4" y="315" text-anchor="middle">20</text>
<text class="pv-s" x="385.7" y="315" text-anchor="middle">30</text>
<text class="pv-s" x="440.0" y="315" text-anchor="middle">40</text>
<text class="pv-s" x="54" y="304.0" text-anchor="end">0</text>
<text class="pv-s" x="54" y="252.0" text-anchor="end">20</text>
<text class="pv-s" x="54" y="200.0" text-anchor="end">40</text>
<text class="pv-s" x="54" y="148.0" text-anchor="end">60</text>
<text class="pv-s" x="54" y="96.0" text-anchor="end">80</text>
<text class="pv-s" x="54" y="44.0" text-anchor="end">100</text>
<text class="pv-v" x="250.0" y="332" text-anchor="middle">Transmural pressure (cm H₂O)</text>
<text class="pv-v" x="20" y="170.0" text-anchor="middle" style="writing-mode:vertical-rl">Volume (% TLC)</text>
<polyline points="69.2,219.4 96.8,216.8 113.5,214.2 125.8,211.6 135.6,209.0 143.9,206.4 151.1,203.8 157.5,201.2 163.4,198.6 168.9,196.0 174.0,193.4 178.7,190.8 183.3,188.2 187.6,185.6 191.8,183.0 195.9,180.4 199.8,177.8 203.6,175.2 207.4,172.6 211.0,170.0 214.7,167.4 218.2,164.8 221.7,162.2 225.2,159.6 228.7,157.0 232.1,154.4 235.6,151.8 239.0,149.2 242.4,146.6 245.8,144.0 249.3,141.4 252.7,138.8 256.2,136.2 259.7,133.6 263.3,131.0 266.9,128.4 270.5,125.8 274.2,123.2 277.9,120.6 281.8,118.0 285.6,115.4 289.6,112.8 293.7,110.2 297.8,107.6 302.1,105.0 306.4,102.4 311.0,99.8 315.6,97.2 320.4,94.6 325.5,92.0 330.7,89.4 336.1,86.8 341.8,84.2 347.8,81.6 354.1,79.0 360.7,76.4 367.8,73.8 375.5,71.2 383.7,68.6 392.6,66.0 402.4,63.4 413.2,60.8 425.4,58.2 439.4,55.6" fill="none" stroke="var(--c1)" stroke-width="3"/>
<polyline points="60.0,300.0 62.7,300.0 65.4,300.0 68.1,300.0 70.9,300.0 73.6,300.0 76.3,300.0 79.0,300.0 81.7,300.0 84.4,300.0 87.1,300.0 89.9,300.0 92.6,300.0 95.3,300.0 98.0,300.0 100.7,300.0 103.4,300.0 106.1,300.0 108.9,300.0 111.6,300.0 114.3,300.0 117.0,300.0 119.7,300.0 122.4,300.0 125.1,300.0 127.9,300.0 130.6,300.0 133.3,300.0 136.0,300.0 138.7,300.0 141.4,300.0 144.1,300.0 146.9,300.0 149.6,300.0 152.3,300.0 155.0,300.0 157.7,300.0 160.4,300.0 163.1,300.0 165.9,300.0 168.6,300.0 171.3,300.0 174.0,300.0 176.7,300.0 179.4,300.0 182.1,300.0 184.9,300.0 187.6,300.0 190.3,300.0 193.0,300.0 195.7,300.0 198.4,300.0 201.1,300.0 203.9,300.0 206.6,300.0 209.3,300.0 212.0,300.0 214.7,285.9 217.4,272.7 220.1,260.1 222.9,248.2 225.6,236.9 228.3,226.3 231.0,216.2 233.7,206.7 236.4,197.7 239.1,189.2 241.9,181.1 244.6,173.5 247.3,166.3 250.0,159.5 252.7,153.0 255.4,146.9 258.1,141.1 260.9,135.6 263.6,130.5 266.3,125.6 269.0,121.0 271.7,116.6 274.4,112.5 277.1,108.5 279.9,104.8 282.6,101.3 285.3,98.0 288.0,94.9 290.7,91.9 293.4,89.1 296.1,86.5 298.9,83.9 301.6,81.6 304.3,79.3 307.0,77.2 309.7,75.2 312.4,73.3 315.1,71.5 317.9,69.8 320.6,68.2 323.3,66.7 326.0,65.2 328.7,63.9 331.4,62.6 334.1,61.3 336.9,60.2 339.6,59.1 342.3,58.1 345.0,57.1 347.7,56.2 350.4,55.3 353.1,54.5 355.9,53.7 358.6,52.9 361.3,52.2 364.0,51.6 366.7,51.0 369.4,50.4 372.1,49.8 374.9,49.3 377.6,48.8 380.3,48.3 383.0,47.9 385.7,47.4 388.4,47.0 391.1,46.6 393.9,46.3 396.6,45.9 399.3,45.6 402.0,45.3 404.7,45.0 407.4,44.8 410.1,44.5 412.9,44.3 415.6,44.0 418.3,43.8 421.0,43.6 423.7,43.4 426.4,43.2 429.1,43.1 431.9,42.9 434.6,42.7 437.3,42.6 440.0,42.4" fill="none" stroke="var(--c2)" stroke-width="2.6"/>
<polyline points="60.0,219.5 62.7,219.3 65.4,219.2 68.1,218.9 70.9,218.7 73.6,218.5 76.3,218.2 79.0,218.0 81.7,217.7 84.4,217.4 87.1,217.0 89.9,216.7 92.6,216.3 95.3,215.9 98.0,215.4 100.7,215.0 103.4,214.5 106.1,213.9 108.9,213.4 111.6,212.8 114.3,212.1 117.0,211.4 119.7,210.7 122.4,209.9 125.1,209.1 127.9,208.2 130.6,207.3 133.3,206.3 136.0,205.2 138.7,204.1 141.4,202.9 144.1,201.6 146.9,200.3 149.6,198.9 152.3,197.4 155.0,195.9 157.7,194.2 160.4,192.5 163.1,190.7 165.9,188.8 168.6,186.8 171.3,184.7 174.0,182.6 176.7,180.3 179.4,178.0 182.1,175.6 184.9,173.1 187.6,170.5 190.3,167.8 193.0,165.0 195.7,162.2 198.4,159.3 201.1,156.3 203.9,153.3 206.6,150.2 209.3,147.1 212.0,143.9 214.7,140.7 217.4,137.5 220.1,134.2 222.9,131.0 225.6,127.8 228.3,124.5 231.0,121.3 233.7,118.1 236.4,114.9 239.1,111.8 241.9,108.7 244.6,105.7 247.3,102.7 250.0,99.8 252.7,97.0 255.4,94.2 258.1,91.5 260.9,88.9 263.6,86.4 266.3,84.0 269.0,81.7 271.7,79.4 274.4,77.3 277.1,75.2 279.9,73.2 282.6,71.3 285.3,69.5 288.0,67.8 290.7,66.1 293.4,64.6 296.1,63.1 298.9,61.7 301.6,60.4 304.3,59.1 307.0,57.9 309.7,56.8 312.4,55.7 315.1,54.7 317.9,53.8 320.6,52.9 323.3,52.1 326.0,51.3 328.7,50.6 331.4,49.9 334.1,49.2 336.9,48.6 339.6,48.1 342.3,47.5 345.0,47.0 347.7,46.6 350.4,46.1 353.1,45.7 355.9,45.3 358.6,45.0 361.3,44.6 364.0,44.3 366.7,44.0 369.4,43.8 372.1,43.5 374.9,43.3 377.6,43.1 380.3,42.8 383.0,42.7 385.7,42.5 388.4,42.3 391.1,42.1 393.9,42.0 396.6,41.9 399.3,41.7 402.0,41.6 404.7,41.5 407.4,41.4 410.1,41.3 412.9,41.2 415.6,41.1 418.3,41.1 421.0,41.0 423.7,40.9 426.4,40.9 429.1,40.8 431.9,40.7 434.6,40.7 437.3,40.6 440.0,40.6" fill="none" stroke="var(--c3)" stroke-width="2.6"/>
<polyline points="60.0,300.0 62.7,300.0 65.4,300.0 68.1,300.0 70.9,300.0 73.6,300.0 76.3,300.0 79.0,300.0 81.7,300.0 84.4,300.0 87.1,300.0 89.9,300.0 92.6,300.0 95.3,300.0 98.0,300.0 100.7,300.0 103.4,300.0 106.1,300.0 108.9,300.0 111.6,300.0 114.3,300.0 117.0,300.0 119.7,300.0 122.4,300.0 125.1,300.0 127.9,300.0 130.6,300.0 133.3,300.0 136.0,300.0 138.7,300.0 141.4,300.0 144.1,300.0 146.9,300.0 149.6,300.0 152.3,300.0 155.0,300.0 157.7,300.0 160.4,300.0 163.1,300.0 165.9,300.0 168.6,300.0 171.3,300.0 174.0,300.0 176.7,300.0 179.4,300.0 182.1,300.0 184.9,300.0 187.6,300.0 190.3,300.0 193.0,300.0 195.7,300.0 198.4,300.0 201.1,300.0 203.9,279.2 206.6,260.1 209.3,242.5 212.0,226.3 214.7,211.4 217.4,197.7 220.1,185.1 222.9,173.5 225.6,162.8 228.3,153.0 231.0,144.0 233.7,135.6 236.4,128.0 239.1,121.0 241.9,114.5 244.6,108.5 247.3,103.1 250.0,98.0 252.7,93.4 255.4,89.1 258.1,85.2 260.9,81.6 263.6,78.2 266.3,75.2 269.0,72.4 271.7,69.8 274.4,67.4 277.1,65.2 279.9,63.2 282.6,61.3 285.3,59.6 288.0,58.1 290.7,56.6 293.4,55.3 296.1,54.1 298.9,52.9 301.6,51.9 304.3,51.0 307.0,50.1 309.7,49.3 312.4,48.5 315.1,47.9 317.9,47.2 320.6,46.6 323.3,46.1 326.0,45.6 328.7,45.2 331.4,44.8 334.1,44.4 336.9,44.0 339.6,43.7 342.3,43.4 345.0,43.1 347.7,42.9 350.4,42.7 353.1,42.4 355.9,42.2 358.6,42.1 361.3,41.9 364.0,41.8 366.7,41.6 369.4,41.5 372.1,41.4 374.9,41.3 377.6,41.2 380.3,41.1 383.0,41.0 385.7,40.9 388.4,40.8 391.1,40.8 393.9,40.7 396.6,40.6 399.3,40.6 402.0,40.5 404.7,40.5 407.4,40.5 410.1,40.4 412.9,40.4 415.6,40.4 418.3,40.3 421.0,40.3 423.7,40.3 426.4,40.3 429.1,40.2 431.9,40.2 434.6,40.2 437.3,40.2 440.0,40.2" fill="none" stroke="var(--c5)" stroke-width="2" stroke-dasharray="6 4"/>
<polyline points="60.0,300.0 62.7,300.0 65.4,300.0 68.1,300.0 70.9,300.0 73.6,300.0 76.3,300.0 79.0,300.0 81.7,300.0 84.4,300.0 87.1,300.0 89.9,300.0 92.6,300.0 95.3,300.0 98.0,300.0 100.7,300.0 103.4,300.0 106.1,300.0 108.9,300.0 111.6,300.0 114.3,300.0 117.0,300.0 119.7,300.0 122.4,300.0 125.1,300.0 127.9,300.0 130.6,300.0 133.3,300.0 136.0,300.0 138.7,300.0 141.4,300.0 144.1,300.0 146.9,300.0 149.6,300.0 152.3,300.0 155.0,300.0 157.7,300.0 160.4,300.0 163.1,300.0 165.9,300.0 168.6,300.0 171.3,300.0 174.0,300.0 176.7,300.0 179.4,300.0 182.1,300.0 184.9,300.0 187.6,300.0 190.3,300.0 193.0,300.0 195.7,300.0 198.4,300.0 201.1,300.0 203.9,300.0 206.6,300.0 209.3,300.0 212.0,300.0 214.7,300.0 217.4,300.0 220.1,292.0 222.9,284.2 225.6,276.7 228.3,269.4 231.0,262.4 233.7,255.5 236.4,248.9 239.1,242.5 241.9,236.3 244.6,230.2 247.3,224.4 250.0,218.7 252.7,213.2 255.4,207.9 258.1,202.7 260.9,197.7 263.6,192.8 266.3,188.1 269.0,183.6 271.7,179.2 274.4,174.9 277.1,170.7 279.9,166.7 282.6,162.8 285.3,159.0 288.0,155.4 290.7,151.8 293.4,148.4 296.1,145.0 298.9,141.8 301.6,138.7 304.3,135.6 307.0,132.7 309.7,129.9 312.4,127.1 315.1,124.4 317.9,121.8 320.6,119.3 323.3,116.9 326.0,114.5 328.7,112.2 331.4,110.0 334.1,107.8 336.9,105.7 339.6,103.7 342.3,101.8 345.0,99.9 347.7,98.0 350.4,96.2 353.1,94.5 355.9,92.8 358.6,91.2 361.3,89.6 364.0,88.1 366.7,86.6 369.4,85.2 372.1,83.8 374.9,82.4 377.6,81.1 380.3,79.9 383.0,78.6 385.7,77.5 388.4,76.3 391.1,75.2 393.9,74.1 396.6,73.1 399.3,72.0 402.0,71.1 404.7,70.1 407.4,69.2 410.1,68.3 412.9,67.4 415.6,66.6 418.3,65.7 421.0,65.0 423.7,64.2 426.4,63.4 429.1,62.7 431.9,62.0 434.6,61.3 437.3,60.7 440.0,60.0" fill="none" stroke="var(--c4)" stroke-width="2" stroke-dasharray="6 4"/>
<line x1="60" y1="161.2" x2="222.9" y2="161.2" stroke="var(--c1)" stroke-dasharray="3 3"/>
<circle cx="222.9" cy="161.2" r="5" fill="var(--c1)"/>
<text class="pv-h" x="230.9" y="165.2" text-anchor="start" style="fill:var(--c1)">FRC</text>
<circle cx="222.9" cy="131.0" r="4" fill="var(--c3)"/>
<text class="pv-s" x="214.9" y="125.0" text-anchor="end">chest wall rest ~65%</text>
<line x1="462" y1="46" x2="484" y2="46" stroke="var(--c2)" stroke-width="3"/>
<text class="pv-h" x="490" y="50" text-anchor="start">Lung</text>
<text class="pv-s" x="490" y="64" text-anchor="start">transpulmonary P (P_alv − P_pl)</text>
<line x1="462" y1="84" x2="484" y2="84" stroke="var(--c3)" stroke-width="3"/>
<text class="pv-h" x="490" y="88" text-anchor="start">Chest wall</text>
<text class="pv-s" x="490" y="102" text-anchor="start">P_pl − P_atm</text>
<line x1="462" y1="122" x2="484" y2="122" stroke="var(--c1)" stroke-width="3"/>
<text class="pv-h" x="490" y="126" text-anchor="start">Lung + chest wall</text>
<text class="pv-s" x="490" y="140" text-anchor="start">zero at FRC</text>
<line x1="462" y1="160" x2="484" y2="160" stroke="var(--c5)" stroke-width="3" stroke-dasharray="6 4"/>
<text class="pv-h" x="490" y="164" text-anchor="start">Fibrosis</text>
<text class="pv-s" x="490" y="178" text-anchor="start">↓ compliance, ↓ FRC</text>
<line x1="462" y1="198" x2="484" y2="198" stroke="var(--c4)" stroke-width="3" stroke-dasharray="6 4"/>
<text class="pv-h" x="490" y="202" text-anchor="start">Emphysema</text>
<text class="pv-s" x="490" y="216" text-anchor="start">↑ compliance, ↑ FRC</text>
<rect x="456" y="236" width="210" height="64" rx="6" fill="var(--fill5)" stroke="var(--line)"/>
<text class="pv-v" x="464" y="254" text-anchor="start">Compliance = ΔV / ΔP (slope).</text>
<text class="pv-v" x="464" y="270" text-anchor="start">Steepest around FRC; flat near TLC</text>
<text class="pv-v" x="464" y="286" text-anchor="start">(stiff) and near RV (closed units).</text>
</svg>`

export default {
  summary: [
    'The **pleura** is a closed sac. The **lung recoils inward** and the **chest wall recoils outward**, so **intrapleural pressure (P_pl) is subatmospheric** (about −5 cm H₂O at FRC). **Transpulmonary pressure = P_alv − P_pl** is positive and keeps the lungs inflated. Open the sac (**pneumothorax**) and the lung collapses while the chest wall springs out.',
    '**FRC** is the volume where **lung inward recoil = chest wall outward recoil**, so the system’s **relaxation pressure is zero**. Normal breathing is **negative-pressure** breathing: muscles expand the chest → P_alv falls below atmospheric (Boyle’s law) → air flows in. At end-inspiration and at FRC, P_alv = P_atm and there is no flow.',
    'Muscles: **inspiration is always active**. The **diaphragm** (phrenic **C3–C5**) does **~75%** at rest; the **external intercostals** do ~25%. **Expiration is passive at rest** (elastic recoil). Active expiration uses the **internal intercostals and abdominal muscles**. **Accessory muscles** (SCM, scalenes) are recruited in distress.',
    '**Compliance = ΔV/ΔP**, the inverse of elastance. **Fibrosis**: ↓ compliance, ↑ recoil → **restrictive**, ↓ all volumes and ↓ FRC. **Emphysema**: ↑ compliance, ↓ recoil → **obstructive**, ↑ FRC, RV and TLC, active expiration needed. Pulmonary edema also lowers compliance.',
    '**Surface tension** is the largest component of lung recoil. **Laplace: P = 2T/r**, so small alveoli would empty into big ones. **Surfactant** (DPPC, from **type II cells**) lowers T, **more in small alveoli**. That stabilizes alveoli, raises compliance and causes **hysteresis**. Too little surfactant: **neonatal RDS** and **ARDS**.',
  ],
  sections: [
    {
      id: 'pleura-pressures',
      title: 'Pleura and respiratory pressures',
      nodes: [
        {
          type: 'list',
          items: [
            'The pleura is like a balloon with a little fluid. The **parietal pleura** lines the chest wall; the **visceral pleura** covers the lung. The **intrapleural space** between them is normally **closed**.',
            'Units: **1 cm H₂O = 0.74 mm Hg**; **1 mm Hg = 1.36 cm H₂O**. Respiratory pressures are usually **relative to atmospheric** (P_atm = 0).',
            '**Intrapleural pressure (P_pl)** is **< 0 most of the time**; it becomes positive only during **forced expiration**.',
            '**Alveolar pressure (P_alv)** is **< 0 during inspiration** and **> 0 during expiration**. That is the gradient that drives airflow.',
            '**Airway pressure** lies between alveolar and atmospheric.',
          ],
        },
        { type: 'slide', n: 4, caption: 'The pleural sac: a fluid-filled closed "balloon" whose parietal layer lines the chest wall and visceral layer covers the lung.', identify: ['Parietal pleura', 'Visceral pleura', 'Pleural fluid', 'Intrapleural space'] },
        { type: 'slide', n: 7, caption: 'Pressures in respiration: atmospheric (reference 0), alveolar, intrapleural and airway pressures. Air flows down the gradient from P_atm to P_alv during inspiration and the reverse during expiration.', identify: ['P_atm', 'P_alv', 'P_pl', 'Airway pressure'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Where the negative pleural pressure comes from',
          text: 'At FRC, the **lung pulls inward** (elastic fibers and surface tension) and the **chest wall pulls outward** with equal force. The thin, **incompressible pleural fluid** couples them, so neither can move away. The two tugs in opposite directions create a **subatmospheric pressure** in the pleural space (≈ −5 cm H₂O). Because the pleura is closed, the lung **follows the chest wall**: chest volume ↑ → lung volume ↑.',
        },
        { type: 'slide', n: 9, caption: 'Lung recoil (inward) and chest wall recoil (outward) are equal at FRC; at larger volumes lung recoil increases and chest recoil decreases, and vice versa.', identify: ['Lung recoil (inward)', 'Chest wall recoil (outward)', 'Balance at FRC'] },
        {
          type: 'list',
          title: 'Transmural and transpulmonary pressure',
          items: [
            '**Transmural pressure (P_TM)** = inside − outside pressure across any tube or sphere wall. Positive P_TM pushes outward (keeps open); zero or negative P_TM lets a collapsible structure close.',
            'For the whole lung: **transpulmonary pressure P_TP = P_alv − P_pl**. At FRC, P_alv = 0 and P_pl ≈ −5, so P_TP ≈ **+5 cm H₂O**. That positive outward pressure prevents **atelectasis**.',
          ],
        },
        { type: 'slide', n: 11, caption: 'Transpulmonary pressure P_TP = P_alv − P_pl: positive because P_pl is subatmospheric, which keeps the lungs inflated.', identify: ['P_alv = 0', 'P_pl = −5', 'P_TP = +5'] },
        { type: 'slide', n: 12, caption: 'Pneumothorax: once the pleural space communicates with the atmosphere, the lung collapses (unopposed inward recoil) and the chest wall springs outward (unopposed outward recoil). Chest X-ray shows a collapsed lung and absent lung markings.', identify: ['Collapsed lung', 'Air in pleural space', 'Expanded chest wall', 'Visceral pleural line'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Pneumothorax types',
          items: [
            '**Primary spontaneous**: tall, thin young men who smoke; ruptured **apical subpleural blebs** (where alveolar distending pressure is highest).',
            '**Secondary**: COPD/emphysema (bullae), cystic fibrosis, Pneumocystis, LAM.',
            '**Tension pneumothorax**: one-way valve → rising pleural pressure → **mediastinal shift away**, **tracheal deviation away**, ↓ venous return, hypotension, JVD. Treat immediately with **needle decompression** (2nd ICS midclavicular or 4th–5th ICS anterior axillary line), then a chest tube.',
            'Physical exam: ↓ breath sounds, **hyperresonance**, ↓ tactile fremitus.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'cycle',
      title: 'Negative-pressure breathing and the respiratory cycle',
      nodes: [
        {
          type: 'list',
          items: [
            '**Positive-pressure** respiration raises airway pressure above alveolar pressure (frogs swallowing air; **mechanical ventilators**).',
            '**Negative-pressure** respiration expands the chest to lower alveolar pressure below atmospheric: normal human breathing.',
            '**Boyle’s law** (PV = constant at fixed n, T): lung volume ↑ → P_alv ↓; volume ↓ → P_alv ↑.',
            'In negative-pressure breathing, **subpleural alveoli open first** and pull deeper alveoli open (**interdependence**). In positive-pressure breathing, **central alveoli open first** and can compress those near the pleura.',
          ],
        },
        {
          type: 'table',
          title: 'The respiratory cycle (quiet breathing)',
          head: ['Phase', 'Muscles', 'P_pl', 'P_alv', 'Flow'],
          rows: [
            ['**Rest (FRC)**', 'Relaxed', '≈ −5 cm H₂O', '**0**', 'None'],
            ['**Inspiration**', 'Diaphragm + external intercostals contract', 'Falls to ≈ −8', '**< 0** (≈ −1)', '**In**'],
            ['**End-inspiration**', 'Contracted, holding the larger volume against greater lung recoil', '≈ −8', '**0**', 'None'],
            ['**Expiration**', 'Inspiratory muscles relax; passive recoil', 'Rises back to −5', '**> 0** (≈ +1)', '**Out**'],
            ['**End-expiration (FRC)**', 'Relaxed', '−5', '**0**', 'None'],
          ],
          caption: 'P_pl stays negative throughout quiet breathing, so P_TP stays positive and the lungs never collapse.',
        },
        { type: 'slide', n: 15, caption: 'Respiratory cycle: cyclic changes in chest volume (muscles) drive lung volume (passively) and alveolar pressure (Boyle’s law).', identify: ['Chest volume', 'Lung volume', 'Alveolar pressure', 'Intrapleural pressure tracing'] },
        { type: 'slide', n: 17, caption: 'Negative-pressure breathing opens subpleural alveoli first, which pull neighboring alveoli open (interdependence); positive-pressure ventilation opens central alveoli first.', identify: ['Interdependent alveoli', 'Negative vs positive pressure ventilation'] },
        { type: 'slide', n: 23, caption: 'Quiet breathing: intrapleural pressure becomes more negative during inspiration and returns during expiration; alveolar pressure dips below and rises above atmospheric; the transpulmonary gradient stays positive.', identify: ['Intrapleural pressure', 'Alveolar pressure', 'Transpulmonary pressure', 'Inspiration / expiration'] },
      ],
    },
    {
      id: 'muscles',
      title: 'Respiratory muscles and innervation',
      nodes: [
        {
          type: 'table',
          title: 'Respiratory muscles',
          head: ['Muscle', 'Phase', 'Share / action', 'Innervation'],
          rows: [
            ['**Diaphragm**', 'Inspiration (always)', '**~75%** of quiet inspiration; descends ~1 cm at rest, up to 10 cm in deep breaths', '**Phrenic nerve, C3–C5**'],
            ['**External intercostals**', 'Inspiration', '**~25%**; elevate the ribs', 'Intercostal nerves (same thoracic level)'],
            ['**Accessory**: sternocleidomastoid, scalenes', '**Forceful** inspiration only', 'Raise the sternum and first two ribs; need a fixed shoulder girdle', 'CN XI (SCM), cervical (scalenes)'],
            ['**Internal intercostals**', '**Active** expiration', 'Pull ribs together', 'Intercostal nerves'],
            ['**Abdominal muscles** (rectus, obliques, transversus)', 'Active expiration, cough', 'Raise intra-abdominal pressure → push the diaphragm up', 'T7–L1'],
          ],
        },
        { type: 'slide', n: 25, caption: 'Muscles of inspiration (diaphragm, external intercostals; accessory SCM and scalenes) and of expiration (internal intercostals, abdominal muscles).', identify: ['Diaphragm', 'External intercostals', 'Sternocleidomastoid', 'Scalenes', 'Internal intercostals', 'Abdominal muscles'] },
        { type: 'slide', n: 26, caption: 'Intercostal muscle actions: external intercostals elevate the ribs for inspiration; internal intercostals depress them for active expiration.', identify: ['External intercostals', 'Internal intercostals', 'Axis of rib rotation'] },
        { type: 'slide', n: 30, caption: 'Relative importance and innervation: diaphragm ~75% of quiet inspiration via the phrenic nerve (C3–C5); external intercostals ~25% via segmental intercostal nerves.', identify: ['Phrenic nerve C3–C5', 'Intercostal nerves', 'Brainstem respiratory centers'] },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: '"C3, 4, 5 keeps the diaphragm alive"',
          text: 'A spinal cord transection **above C3** cuts all inspiratory muscles off from the brainstem respiratory centers → **ventilator dependence**. A transection **below C5** spares the diaphragm, so at least ~75% of the quiet inspiratory effort is kept (but cough is weak, because the abdominal and intercostal muscles are lost). Diaphragmatic irritation refers pain to the **shoulder** (C3–C5 dermatomes).',
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Diaphragm paralysis and accessory muscle use',
          items: [
            '**Unilateral phrenic palsy** (tumor, cardiac surgery, C3–C5 lesions): elevated hemidiaphragm on X-ray; **paradoxical upward motion** on fluoroscopic **sniff test**.',
            '**Bilateral paralysis**: orthopnea, **paradoxical inward abdominal motion** on inspiration (supine), restrictive PFTs.',
            '**Accessory muscle use**, a fixed shoulder girdle ("tripod" position) and abdominal paradox are signs of **respiratory distress or fatigue**.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'compliance',
      title: 'Compliance and elasticity',
      nodes: [
        {
          type: 'table',
          title: 'Two sides of the same property',
          head: ['', 'Compliance (distensibility)', 'Elasticity (elastance)'],
          rows: [
            ['Definition', '**ΔV / ΔP**: how easily a structure stretches', 'Ability to **return to original size** after stretching'],
            ['Determines', '**Inspiratory (elastic) work**: higher compliance → less work to inflate', 'Energy stored for **passive expiration**'],
            ['Relationship', 'Inversely related (for the lung): **↑ compliance = ↓ elastic recoil**', ''],
            ['Too little', '**Fibrosis, edema** → restrictive; hard to inhale', '—'],
            ['Too much', '—', 'Loss of elasticity (**emphysema**) → poor passive expiration; expiratory muscles needed even at rest'],
          ],
        },
        { type: 'svg', title: 'Static pressure–volume curves', svg: pvSvg },
        { type: 'slide', n: 37, caption: 'Static curves for the lung alone, chest wall alone, and lung + chest wall: the combined curve crosses zero at FRC; the chest wall alone rests at ~75% of TLC; the lung alone collapses below RV.', identify: ['Lung alone', 'Chest wall alone', 'Lung + chest wall', 'Relaxation pressure', 'FRC'] },
        { type: 'slide', n: 38, caption: 'During tidal breathing around FRC both chest wall and lungs are very compliant; the lung gets stiffer at higher volumes (as in obstructive hyperinflation).', identify: ['TLC', 'FRC', 'Tidal range', 'Flattening near TLC'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Reading the curves',
          text: 'Each curve’s **slope is compliance**. Around **FRC** both lung and chest wall are steep (compliant), so quiet breathing is cheap. Near **TLC** the lung curve flattens: it is **stiff**, and every extra mL costs a lot of pressure. That is why **hyperinflated COPD patients** work hard to inhale even though their lungs are "compliant". The **chest wall** rests at about **60–75% of TLC**. Below that it wants to spring **out**; above it, it recoils **in**. **Be prepared to calculate compliance**: a 500-mL breath with a 5-cm H₂O rise in P_TP → C = **100 mL/cm H₂O** (normal lung ≈ 200 mL/cm H₂O).',
        },
        { type: 'slide', n: 39, caption: 'Idiopathic pulmonary fibrosis: chronic inflammation lays down collagen in alveolar walls (honeycombing), lowering compliance and producing a restrictive pattern.', identify: ['Normal alveolar walls', 'Fibrotic thickened septa', 'Honeycomb lung'] },
        { type: 'slide', n: 41, caption: 'Emphysema: protease-mediated destruction of alveolar walls (smoking or α₁-antitrypsin deficiency) raises compliance and lowers elastic recoil; presents as obstructive disease.', identify: ['Normal alveoli', 'Destroyed alveolar walls', 'Enlarged airspaces'] },
        {
          type: 'table',
          title: 'Compliance in disease',
          head: ['Condition', 'Lung compliance', 'Elastic recoil', 'FRC / volumes', 'Pattern'],
          rows: [
            ['**Pulmonary fibrosis** (IPF, asbestosis, sarcoid)', '**↓**', '↑', '**↓ all**', 'Restrictive'],
            ['**Pulmonary edema**', '↓', '↑', '↓', 'Restrictive-like'],
            ['**Surfactant deficiency** (NRDS, ARDS)', '↓', '↑', '↓ (atelectasis)', 'Restrictive'],
            ['**Emphysema**', '**↑**', '**↓**', '**↑ FRC, RV, TLC**', 'Obstructive'],
            ['**Aging**', 'Slightly ↑ (lung)', '↓', '↑ RV, FRC', '—'],
            ['**Chest wall** problems (kyphoscoliosis, obesity, ankylosing spondylitis)', 'Lung normal; **chest wall ↓**', '—', '↓', 'Restrictive (extrapulmonary)'],
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'surfactant',
      title: 'Surface tension, Laplace and surfactant',
      nodes: [
        {
          type: 'list',
          items: [
            'Lung recoil has two components: (1) **tissue** (collagen and elastin), whose recoil grows as the lung stretches; and (2) **surface tension** at the air–liquid interface lining the alveoli. **Surface tension is the greatest component of lung recoil.**',
            '**Law of Laplace: P = 2T / r**. The pressure needed to keep an alveolus open is proportional to surface tension and inversely proportional to radius.',
            'With **pure water** (equal T), a **small alveolus needs more pressure** than a large one. Because alveoli communicate, **small alveoli would empty into large ones** until only one huge alveolus remained (**atelectasis**).',
          ],
        },
        { type: 'slide', n: 46, caption: 'Laplace with equal surface tension: the small alveolus (r = 0.05 mm) needs about twice the pressure of the large one (r = 0.1 mm), so it would empty into the larger one.', identify: ['Small alveolus (high P)', 'Large alveolus (low P)', 'P = 2T/r'] },
        { type: 'slide', n: 47, caption: 'Surfactant: ~90% phospholipid (mainly DPPC) + ~10% apoproteins, made and stored in lamellar bodies of type II cells; reduces surface tension; cleared and recycled by macrophages and type II cells.', identify: ['Type II pneumocyte', 'Lamellar bodies', 'DPPC monolayer', 'Surfactant proteins'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'How surfactant stabilizes alveoli of different sizes',
          text: 'Surfactant molecules sit at the air–liquid interface between water molecules and **reduce surface tension**. When an alveolus **shrinks**, the same surfactant crowds into a **smaller surface**: its **concentration rises** and T falls further. That offsets the smaller radius in P = 2T/r. When an alveolus **expands**, surfactant spreads thin and T rises, which **brakes overexpansion**. Result: alveoli of different sizes coexist stably. Surfactant also **raises compliance** (less work to inflate) and **reduces transudation** of fluid into the alveoli (less negative interstitial pull) (beyond lecture: the fluid effect).',
        },
        { type: 'slide', n: 50, caption: 'As alveolar radius changes, surfactant concentration changes: a collapsing alveolus concentrates surfactant (T falls), an expanding one dilutes it (T rises).', identify: ['Compressed alveolus: concentrated surfactant', 'Expanded alveolus: diluted surfactant'] },
        { type: 'slide', n: 48, caption: 'Hysteresis: inflating from RV requires high pressure (low compliance) until airways and alveoli open; on deflation, lower surface tension keeps alveoli open so the deflation limb lies above the inflation limb.', identify: ['Inflation limb', 'Deflation limb', 'Hysteresis loop', 'Opening pressure'] },
        { type: 'slide', n: 51, caption: 'Abnormal surfactant (NRDS, ARDS) lowers compliance: the pressure–volume curve is shifted down and right.', identify: ['Normal surfactant curve', 'Abnormal surfactant curve'] },
        {
          type: 'table',
          title: 'Surfactant deficiency states',
          head: ['', 'Neonatal RDS', 'ARDS'],
          rows: [
            ['Cause', '**Prematurity**: surfactant not adequate until **~34–35 weeks**', '**Acute inflammation** of the alveolar–capillary membrane (sepsis, pneumonia, aspiration, trauma, pancreatitis) → protein-rich edema **inactivates** surfactant'],
            ['Risk factors', 'Prematurity, **maternal diabetes** (fetal insulin inhibits surfactant), **C-section** without labor (low catecholamine/cortisol surge)', 'Direct or indirect lung injury'],
            ['Findings', 'Grunting, retractions, cyanosis; **ground-glass** X-ray, air bronchograms; **hyaline membranes**', 'Bilateral infiltrates within 1 week, **PaO₂/FiO₂ ≤ 300** without cardiac cause; hyaline membranes (diffuse alveolar damage)'],
            ['Prevention / treatment', '**Antenatal corticosteroids** (betamethasone); **exogenous surfactant**, CPAP; **L/S ratio > 2** indicates maturity', '**Low tidal volume ventilation** (6 mL/kg), PEEP, prone positioning; exogenous surfactant does not help adults'],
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
          title: 'Thoracic cage mechanics (beyond lecture)',
          items: [
            '**Rib motion:** upper ribs 1–5 move mainly in **pump-handle** (AP diameter), lower ribs 6–10 in **bucket-handle** (transverse diameter), ribs 11–12 in **caliper** motion. **Inhalation dysfunction** (a rib stuck up: it will not go down) vs **exhalation dysfunction** (stuck down: it will not go up). Treat **inhalation dysfunctions from the top rib** and **exhalation dysfunctions from the bottom rib** of a group.',
            '**Muscle energy for exhalation-restricted ribs** uses the muscles that elevate them: rib 1 = anterior/middle scalenes, rib 2 = posterior scalene, ribs 3–5 = pectoralis minor, ribs 6–9 = serratus anterior, ribs 10–11 = latissimus dorsi, rib 12 = quadratus lumborum.',
            '**Diaphragm** (C3–C5): doming/redoming, thoracolumbar junction release. **Thoracic inlet** release first in any lymphatic sequence.',
            'Restrictive chest wall disease (kyphosis, ankylosing spondylitis) lowers chest wall compliance. OMT can improve rib excursion but does not change parenchymal disease.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'At FRC, intrapleural pressure is approximately:',
      choices: [
        { text: '+5 cm H₂O', why: 'Positive P_pl occurs only in forced expiration.' },
        { text: '0 cm H₂O', why: 'That is alveolar pressure at FRC.' },
        { text: '−5 cm H₂O', why: 'Correct.' },
        { text: '−30 cm H₂O', why: 'Too negative for quiet breathing.' },
        { text: '760 cm H₂O', why: 'Absolute atmospheric pressure is 760 mm Hg.' },
      ],
      answer: 2,
      explanation: 'Opposing lung and chest wall recoil create the subatmospheric pressure.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Transpulmonary pressure is defined as:',
      choices: [
        { text: 'P_alv − P_pl', why: 'Correct.' },
        { text: 'P_pl − P_atm', why: 'That is chest wall transmural pressure.' },
        { text: 'P_atm − P_alv', why: 'That is the airflow driving gradient.' },
        { text: 'P_pl − P_alv', why: 'Sign reversed.' },
        { text: 'P_alv + P_pl', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Positive P_TP keeps alveoli inflated.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'FRC is the lung volume at which:',
      choices: [
        { text: 'Lung recoil is zero', why: 'The lung reaches zero recoil only below RV.' },
        { text: 'The inward lung recoil equals the outward chest wall recoil', why: 'Correct.' },
        { text: 'The chest wall is at its resting volume', why: 'That is ~60–75% of TLC.' },
        { text: 'Inspiratory muscles are maximally contracted', why: 'That is TLC.' },
        { text: 'Pulmonary vascular resistance is highest', why: 'PVR is lowest at FRC.' },
      ],
      answer: 1,
      explanation: 'The relaxation pressure of the whole respiratory system is zero at FRC.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'During quiet inspiration, alveolar pressure:',
      choices: [
        { text: 'Rises above atmospheric', why: 'That happens in expiration.' },
        { text: 'Falls below atmospheric, driving air in', why: 'Correct.' },
        { text: 'Stays at zero throughout', why: 'Zero only at end-inspiration and FRC.' },
        { text: 'Equals intrapleural pressure', why: 'No.' },
        { text: 'Becomes positive because of the diaphragm', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Boyle’s law: volume ↑ → pressure ↓.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Quiet expiration at rest is mainly due to:',
      choices: [
        { text: 'Contraction of internal intercostals', why: 'Used in active expiration.' },
        { text: 'Contraction of abdominal muscles', why: 'Active expiration.' },
        { text: 'Passive elastic recoil of the lungs after inspiratory muscles relax', why: 'Correct.' },
        { text: 'Diaphragm contraction', why: 'That is inspiration.' },
        { text: 'Scalene contraction', why: 'Accessory inspiration.' },
      ],
      answer: 2,
      explanation: 'Expiration is passive at rest.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'The diaphragm is innervated by:',
      choices: [
        { text: 'Vagus nerve', why: 'Sensory and autonomic, not motor to the diaphragm.' },
        { text: 'Phrenic nerve, C3–C5', why: 'Correct.' },
        { text: 'Intercostal nerves T1–T12', why: 'Intercostal muscles.' },
        { text: 'Accessory nerve', why: 'SCM and trapezius.' },
        { text: 'Lower thoracic nerves T7–T11', why: 'Only the peripheral diaphragm gets sensory fibers from there.' },
      ],
      answer: 1,
      explanation: '"C3, 4, 5 keeps the diaphragm alive."',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'A 600-mL breath produces a 4-cm H₂O increase in transpulmonary pressure. Lung compliance is:',
      choices: [
        { text: '24 mL/cm H₂O', why: 'Multiplied.' },
        { text: '150 mL/cm H₂O', why: 'Correct. 600/4.' },
        { text: '0.0067 cm H₂O/mL', why: 'That is elastance.' },
        { text: '2,400 mL/cm H₂O', why: 'No.' },
        { text: '600 mL/cm H₂O', why: 'No.' },
      ],
      answer: 1,
      explanation: 'C = ΔV/ΔP.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'In emphysema, lung compliance and elastic recoil are:',
      choices: [
        { text: 'Compliance ↓, recoil ↑', why: 'That is fibrosis.' },
        { text: 'Compliance ↑, recoil ↓', why: 'Correct.' },
        { text: 'Both ↑', why: 'Inversely related.' },
        { text: 'Both ↓', why: 'No.' },
        { text: 'Both unchanged', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Alveolar wall destruction → easy inflation, poor passive deflation → ↑ FRC.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'According to Laplace’s law, with equal surface tension, a smaller alveolus requires:',
      choices: [
        { text: 'Less pressure to stay open', why: 'P = 2T/r: smaller r → higher P.' },
        { text: 'More pressure to stay open', why: 'Correct.' },
        { text: 'The same pressure', why: 'No.' },
        { text: 'No pressure', why: 'No.' },
        { text: 'Negative pressure', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Without surfactant, small alveoli empty into large ones.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The greatest component of lung elastic recoil is:',
      choices: [
        { text: 'Elastin fibers', why: 'Important, but smaller.' },
        { text: 'Collagen', why: 'Smaller.' },
        { text: 'Surface tension at the alveolar air–liquid interface', why: 'Correct.' },
        { text: 'Chest wall recoil', why: 'Outward, not lung recoil.' },
        { text: 'Airway smooth muscle tone', why: 'No.' },
      ],
      answer: 2,
      explanation: 'Saline-filled lungs inflate at far lower pressures than air-filled lungs.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Pulmonary surfactant is mainly composed of:',
      choices: [
        { text: 'Dipalmitoylphosphatidylcholine (DPPC) with apoproteins', why: 'Correct. ~90% phospholipid.' },
        { text: 'Cholesterol esters', why: 'Minor.' },
        { text: 'Mucin glycoproteins', why: 'Goblet cells.' },
        { text: 'Hyaluronic acid', why: 'No.' },
        { text: 'Albumin', why: 'Albumin inactivates surfactant.' },
      ],
      answer: 0,
      explanation: 'Made by type II pneumocytes, stored in lamellar bodies.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Hysteresis of the lung pressure–volume curve means:',
      choices: [
        { text: 'At a given pressure, volume is higher during deflation than inflation', why: 'Correct.' },
        { text: 'The lung is stiffer during deflation', why: 'The deflation limb is more compliant.' },
        { text: 'Compliance is constant', why: 'No.' },
        { text: 'Inflation and deflation limbs overlap', why: 'They differ.' },
        { text: 'It occurs only with saline-filled lungs', why: 'It is largely due to surface tension in air-filled lungs.' },
      ],
      answer: 0,
      explanation: 'Opening (recruitment) pressure and surfactant dynamics separate the limbs.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 20-year-old tall, thin male smoker has sudden right-sided chest pain and dyspnea at rest. The right chest is hyperresonant with absent breath sounds; X-ray shows a visceral pleural line with no lung markings beyond it. What happened to the right lung and chest wall?',
      choices: [
        { text: 'Pleural pressure equalized with atmosphere: the lung collapsed inward and the hemithorax sprang outward', why: 'Correct. Spontaneous pneumothorax.' },
        { text: 'The lung expanded because of the loss of pleural pressure', why: 'Opposite.' },
        { text: 'Intrapleural pressure became more negative', why: 'It rises to 0 or above.' },
        { text: 'Surfactant production stopped', why: 'Unrelated.' },
        { text: 'The diaphragm became paralyzed', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Primary spontaneous pneumothorax: ruptured apical blebs.',
      omm: false,
    },
    {
      id: 'c2',
      stem: 'A 26-year-old man has a C2 spinal cord transection after a diving accident. He cannot breathe spontaneously. A patient with a C7 injury can. Why?',
      choices: [
        { text: 'The C7 injury spares the phrenic nerve (C3–C5) to the diaphragm, which provides ~75% of quiet inspiration', why: 'Correct.' },
        { text: 'C7 innervates the diaphragm directly', why: 'No.' },
        { text: 'The C2 injury destroys the medullary respiratory center', why: 'The medulla is above C2; the connection to motor neurons is cut.' },
        { text: 'Accessory muscles alone can sustain breathing after C2 injury', why: 'They are also largely lost and cannot sustain ventilation.' },
        { text: 'External intercostals provide most quiet inspiration', why: 'Only ~25%.' },
      ],
      answer: 0,
      explanation: 'High cervical injuries need ventilation or diaphragmatic pacing.',
      omm: false,
    },
    {
      id: 'c3',
      stem: 'A 64-year-old man with idiopathic pulmonary fibrosis has TLC 58% predicted, FEV₁/FVC 0.88, and a pressure–volume curve shifted down and to the right. Which statement is correct?',
      choices: [
        { text: 'Compliance is decreased and recoil increased, so more pressure is needed for each breath and FRC falls', why: 'Correct.' },
        { text: 'Compliance is increased', why: 'That is emphysema.' },
        { text: 'FRC is increased', why: 'It falls.' },
        { text: 'Expiration requires abdominal muscles at rest', why: 'Typical of emphysema.' },
        { text: 'FEV₁/FVC is reduced', why: 'Normal or increased in restriction.' },
      ],
      answer: 0,
      explanation: 'Restrictive physiology; patients breathe rapidly and shallowly to minimize elastic work.',
      omm: false,
    },
    {
      id: 'c4',
      stem: 'A boy is born at 29 weeks to a mother with type 1 diabetes. Within hours he has grunting, nasal flaring and retractions; chest X-ray shows a ground-glass pattern. What best explains his respiratory failure?',
      choices: [
        { text: 'Surfactant deficiency raises alveolar surface tension, so small alveoli collapse (Laplace) and compliance falls', why: 'Correct. Neonatal RDS.' },
        { text: 'Increased lung compliance', why: 'Compliance is decreased.' },
        { text: 'Diaphragm paralysis', why: 'No.' },
        { text: 'Excess elastin', why: 'No.' },
        { text: 'Pneumothorax from positive pleural pressure', why: 'A possible complication, not the primary problem.' },
      ],
      answer: 0,
      explanation: 'Prematurity + maternal diabetes (fetal hyperinsulinemia) → low surfactant. Treat with surfactant and CPAP; prevent with antenatal steroids.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem: 'A 70-year-old man with severe emphysema has a barrel chest and uses pursed-lip breathing. Expiratory muscles are active even at rest. Why?',
      choices: [
        { text: 'Loss of elastic recoil means passive recoil cannot empty the lungs; active expiration is required', why: 'Correct.' },
        { text: 'Lung compliance is decreased', why: 'It is increased.' },
        { text: 'Surfactant excess', why: 'No.' },
        { text: 'Low FRC', why: 'FRC is high.' },
        { text: 'Phrenic nerve palsy', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Emphysema: ↑ compliance, ↓ recoil, air trapping, hyperinflation.',
      omm: false,
    },
    {
      id: 'c6',
      stem: 'A 45-year-old woman develops ARDS from pneumococcal sepsis. PaO₂/FiO₂ is 120. Her static compliance is very low. Which mechanism contributes most to the low compliance?',
      choices: [
        { text: 'Protein-rich alveolar edema inactivates surfactant and floods alveoli, raising surface tension and collapsing units', why: 'Correct.' },
        { text: 'Loss of alveolar walls increases compliance', why: 'That is emphysema.' },
        { text: 'Bronchospasm', why: 'Affects resistance, not compliance.' },
        { text: 'Chest wall hyperinflation', why: 'No.' },
        { text: 'Increased elastin synthesis', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Use low tidal volumes (6 mL/kg PBW), PEEP and prone positioning.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem: 'A 58-year-old man has orthopnea; when supine, his abdomen moves inward during inspiration. Supine FVC falls 35% compared with upright. Most likely cause?',
      choices: [
        { text: 'Bilateral diaphragm weakness (e.g., bilateral phrenic neuropathy)', why: 'Correct. Paradoxical abdominal motion.' },
        { text: 'Unilateral hemidiaphragm paralysis', why: 'Usually asymptomatic at rest.' },
        { text: 'Emphysema', why: 'No supine FVC drop.' },
        { text: 'Asthma', why: 'Not this pattern.' },
        { text: 'Pneumothorax', why: 'No.' },
      ],
      answer: 0,
      explanation: 'The intercostals and accessory muscles pull the weak diaphragm up into the chest → abdominal paradox.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 66-year-old woman recovering from pneumonia has decreased lower rib excursion on the right. Ribs 7–9 will not move up with inhalation (exhalation dysfunction). Which muscle energy approach is appropriate?',
      choices: [
        { text: 'Engage the key rib (the top of the group, rib 7) and use serratus anterior contraction against resistance to pull it up', why: 'Correct.' },
        { text: 'Use the latissimus dorsi for ribs 7–9', why: 'Lats are for ribs 10–11.' },
        { text: 'Engage the bottom rib with pectoralis minor', why: 'Pectoralis minor is for ribs 3–5, and the key rib for exhalation dysfunction is the top rib.' },
        { text: 'Use the scalenes', why: 'Ribs 1–2.' },
        { text: 'No treatment; exhalation dysfunctions resolve with coughing', why: 'OMT can help restore excursion.' },
      ],
      answer: 0,
      explanation: 'Exhalation dysfunction: key rib = top rib; ribs 6–9 → serratus anterior.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
