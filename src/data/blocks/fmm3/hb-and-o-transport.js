// Source: FMM3/Biochemistry_export (1).zip › Hb and O Transport DSR (Monday, 9-28 8AM.pptx — FMM3 Biochemistry (27 slides)
// Content marked beyondLecture is board-standard material not on the slides. News-photo slides (23–24) are not reproduced.

const odSvg = `<svg viewBox="0 0 680 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Oxygen binding curves: percent saturation against pO2 from 0 to 100 mmHg. Myoglobin is hyperbolic with a P50 near 3 mmHg, so it stays saturated at tissue pO2. Adult hemoglobin is sigmoidal (cooperative) with a P50 near 26 mmHg: about 98 percent saturated at lung pO2 of 100 and about 75 percent at resting tissue pO2 of 40, releasing O2. A right shift (higher H+, CO2, temperature or 2,3-BPG) raises P50 and releases more O2; a left shift (HbF, CO, low temperature, low 2,3-BPG) lowers P50. With 50 percent carboxyhemoglobin the curve tops out near 50 percent, is shifted left and loses its sigmoid shape, so less O2 is carried and what is carried is held tightly.">
<style>.od-t{fill:var(--ink);font-size:13px;font-weight:700}.od-a{fill:var(--muted);font-size:10.5px}.od-l{font-size:11.5px;font-weight:700}.od-v{fill:var(--ink);font-size:11.5px}.od-h{fill:var(--ink);font-size:12px;font-weight:700}</style>
<text class="od-t" x="236" y="18" text-anchor="middle">O₂ binding: myoglobin vs hemoglobin</text>
<line x1="56" y1="270.0" x2="416" y2="270.0" stroke="var(--line)" stroke-width="0.6"/>
<text class="od-a" x="50" y="274" text-anchor="end">0</text>
<line x1="56" y1="215.0" x2="416" y2="215.0" stroke="var(--line)" stroke-width="0.6"/>
<text class="od-a" x="50" y="219.0" text-anchor="end">25</text>
<line x1="56" y1="160.0" x2="416" y2="160.0" stroke="var(--line)" stroke-width="0.6"/>
<text class="od-a" x="50" y="164.0" text-anchor="end">50</text>
<line x1="56" y1="105.0" x2="416" y2="105.0" stroke="var(--line)" stroke-width="0.6"/>
<text class="od-a" x="50" y="109.0" text-anchor="end">75</text>
<line x1="56" y1="50.0" x2="416" y2="50.0" stroke="var(--line)" stroke-width="0.6"/>
<text class="od-a" x="50" y="54.0" text-anchor="end">100</text>
<text class="od-a" x="56.0" y="285" text-anchor="middle">0</text>
<text class="od-a" x="128.0" y="285" text-anchor="middle">20</text>
<text class="od-a" x="200.0" y="285" text-anchor="middle">40</text>
<text class="od-a" x="272.0" y="285" text-anchor="middle">60</text>
<text class="od-a" x="344.0" y="285" text-anchor="middle">80</text>
<text class="od-a" x="416.0" y="285" text-anchor="middle">100</text>
<line x1="56" y1="270" x2="416" y2="270" stroke="var(--muted)"/><line x1="56" y1="270" x2="56" y2="50" stroke="var(--muted)"/>
<text class="od-a" x="236.0" y="300" text-anchor="middle">pO₂ (mmHg)</text>
<text class="od-a" x="18" y="160.0" text-anchor="middle" transform="rotate(-90 18 160.0)">% saturation</text>
<line x1="200.0" y1="270" x2="200.0" y2="50" stroke="var(--muted)" stroke-dasharray="3 3"/>
<text class="od-a" x="200.0" y="44" text-anchor="middle">tissues</text>
<line x1="416.0" y1="270" x2="416.0" y2="50" stroke="var(--muted)" stroke-dasharray="3 3"/>
<text class="od-a" x="412.0" y="44" text-anchor="end">lungs</text>
<polyline points="56.0,270.0 57.8,236.7 59.6,212.1 61.4,193.3 63.2,178.3 65.0,166.2 66.8,156.2 68.6,147.8 70.4,140.6 72.2,134.4 74.0,129.0 75.8,124.2 77.6,120.0 79.4,116.2 81.2,112.9 83.0,109.8 84.8,107.0 86.6,104.5 88.4,102.2 90.2,100.1 92.0,98.1 93.8,96.3 95.6,94.6 97.4,93.1 99.2,91.6 101.0,90.3 102.8,89.0 104.6,87.8 106.4,86.7 108.2,85.6 110.0,84.6 111.8,83.7 113.6,82.8 115.4,81.9 117.2,81.1 119.0,80.3 120.8,79.6 122.6,78.9 124.4,78.3 126.2,77.6 128.0,77.0 129.8,76.4 131.6,75.9 133.4,75.3 135.2,74.8 137.0,74.3 138.8,73.9 140.6,73.4 142.4,73.0 144.2,72.6 146.0,72.2 147.8,71.8 149.6,71.4 151.4,71.0 153.2,70.7 155.0,70.3 156.8,70.0 158.6,69.7 160.4,69.4 162.2,69.1 164.0,68.8 165.8,68.5 167.6,68.2 169.4,68.0 171.2,67.7 173.0,67.5 174.8,67.2 176.6,67.0 178.4,66.7 180.2,66.5 182.0,66.3 183.8,66.1 185.6,65.9 187.4,65.7 189.2,65.5 191.0,65.3 192.8,65.1 194.6,64.9 196.4,64.7 198.2,64.6 200.0,64.4 201.8,64.2 203.6,64.1 205.4,63.9 207.2,63.7 209.0,63.6 210.8,63.4 212.6,63.3 214.4,63.2 216.2,63.0 218.0,62.9 219.8,62.8 221.6,62.6 223.4,62.5 225.2,62.4 227.0,62.2 228.8,62.1 230.6,62.0 232.4,61.9 234.2,61.8 236.0,61.7 237.8,61.6 239.6,61.4 241.4,61.3 243.2,61.2 245.0,61.1 246.8,61.0 248.6,60.9 250.4,60.8 252.2,60.8 254.0,60.7 255.8,60.6 257.6,60.5 259.4,60.4 261.2,60.3 263.0,60.2 264.8,60.1 266.6,60.0 268.4,60.0 270.2,59.9 272.0,59.8 273.8,59.7 275.6,59.7 277.4,59.6 279.2,59.5 281.0,59.4 282.8,59.4 284.6,59.3 286.4,59.2 288.2,59.2 290.0,59.1 291.8,59.0 293.6,59.0 295.4,58.9 297.2,58.8 299.0,58.8 300.8,58.7 302.6,58.6 304.4,58.6 306.2,58.5 308.0,58.5 309.8,58.4 311.6,58.3 313.4,58.3 315.2,58.2 317.0,58.2 318.8,58.1 320.6,58.1 322.4,58.0 324.2,58.0 326.0,57.9 327.8,57.9 329.6,57.8 331.4,57.8 333.2,57.7 335.0,57.7 336.8,57.6 338.6,57.6 340.4,57.5 342.2,57.5 344.0,57.4 345.8,57.4 347.6,57.4 349.4,57.3 351.2,57.3 353.0,57.2 354.8,57.2 356.6,57.1 358.4,57.1 360.2,57.1 362.0,57.0 363.8,57.0 365.6,56.9 367.4,56.9 369.2,56.9 371.0,56.8 372.8,56.8 374.6,56.7 376.4,56.7 378.2,56.7 380.0,56.6 381.8,56.6 383.6,56.6 385.4,56.5 387.2,56.5 389.0,56.5 390.8,56.4 392.6,56.4 394.4,56.4 396.2,56.3 398.0,56.3 399.8,56.3 401.6,56.2 403.4,56.2 405.2,56.2 407.0,56.1 408.8,56.1 410.6,56.1 412.4,56.1 414.2,56.0 416.0,56.0" fill="none" stroke="var(--c3)" stroke-width="2.4"/>
<polyline points="56.0,270.0 57.8,270.0 59.6,269.9 61.4,269.8 63.2,269.5 65.0,269.1 66.8,268.5 68.6,267.7 70.4,266.8 72.2,265.6 74.0,264.2 75.8,262.5 77.6,260.6 79.4,258.5 81.2,256.1 83.0,253.5 84.8,250.6 86.6,247.5 88.4,244.2 90.2,240.7 92.0,237.0 93.8,233.1 95.6,229.1 97.4,224.9 99.2,220.7 101.0,216.3 102.8,211.9 104.6,207.4 106.4,202.9 108.2,198.4 110.0,194.0 111.8,189.5 113.6,185.1 115.4,180.7 117.2,176.4 119.0,172.2 120.8,168.0 122.6,164.0 124.4,160.0 126.2,156.1 128.0,152.4 129.8,148.8 131.6,145.2 133.4,141.8 135.2,138.5 137.0,135.3 138.8,132.2 140.6,129.3 142.4,126.4 144.2,123.7 146.0,121.0 147.8,118.5 149.6,116.0 151.4,113.7 153.2,111.4 155.0,109.2 156.8,107.2 158.6,105.2 160.4,103.2 162.2,101.4 164.0,99.6 165.8,97.9 167.6,96.3 169.4,94.8 171.2,93.3 173.0,91.8 174.8,90.4 176.6,89.1 178.4,87.9 180.2,86.6 182.0,85.5 183.8,84.3 185.6,83.3 187.4,82.2 189.2,81.2 191.0,80.3 192.8,79.3 194.6,78.5 196.4,77.6 198.2,76.8 200.0,76.0 201.8,75.2 203.6,74.5 205.4,73.8 207.2,73.1 209.0,72.5 210.8,71.8 212.6,71.2 214.4,70.7 216.2,70.1 218.0,69.5 219.8,69.0 221.6,68.5 223.4,68.0 225.2,67.6 227.0,67.1 228.8,66.7 230.6,66.2 232.4,65.8 234.2,65.4 236.0,65.0 237.8,64.7 239.6,64.3 241.4,64.0 243.2,63.6 245.0,63.3 246.8,63.0 248.6,62.7 250.4,62.4 252.2,62.1 254.0,61.8 255.8,61.5 257.6,61.3 259.4,61.0 261.2,60.8 263.0,60.5 264.8,60.3 266.6,60.1 268.4,59.9 270.2,59.6 272.0,59.4 273.8,59.2 275.6,59.0 277.4,58.9 279.2,58.7 281.0,58.5 282.8,58.3 284.6,58.2 286.4,58.0 288.2,57.8 290.0,57.7 291.8,57.5 293.6,57.4 295.4,57.2 297.2,57.1 299.0,57.0 300.8,56.8 302.6,56.7 304.4,56.6 306.2,56.4 308.0,56.3 309.8,56.2 311.6,56.1 313.4,56.0 315.2,55.9 317.0,55.8 318.8,55.7 320.6,55.6 322.4,55.5 324.2,55.4 326.0,55.3 327.8,55.2 329.6,55.1 331.4,55.0 333.2,54.9 335.0,54.8 336.8,54.8 338.6,54.7 340.4,54.6 342.2,54.5 344.0,54.4 345.8,54.4 347.6,54.3 349.4,54.2 351.2,54.2 353.0,54.1 354.8,54.0 356.6,54.0 358.4,53.9 360.2,53.8 362.0,53.8 363.8,53.7 365.6,53.7 367.4,53.6 369.2,53.6 371.0,53.5 372.8,53.5 374.6,53.4 376.4,53.3 378.2,53.3 380.0,53.3 381.8,53.2 383.6,53.2 385.4,53.1 387.2,53.1 389.0,53.0 390.8,53.0 392.6,52.9 394.4,52.9 396.2,52.9 398.0,52.8 399.8,52.8 401.6,52.7 403.4,52.7 405.2,52.7 407.0,52.6 408.8,52.6 410.6,52.6 412.4,52.5 414.2,52.5 416.0,52.5" fill="none" stroke="var(--c4)" stroke-width="1.8" stroke-dasharray="5 3"/>
<polyline points="56.0,270.0 57.8,270.0 59.6,270.0 61.4,270.0 63.2,269.9 65.0,269.8 66.8,269.7 68.6,269.6 70.4,269.4 72.2,269.1 74.0,268.9 75.8,268.5 77.6,268.1 79.4,267.7 81.2,267.2 83.0,266.6 84.8,266.0 86.6,265.3 88.4,264.5 90.2,263.7 92.0,262.8 93.8,261.8 95.6,260.7 97.4,259.6 99.2,258.4 101.0,257.1 102.8,255.8 104.6,254.4 106.4,252.9 108.2,251.4 110.0,249.7 111.8,248.0 113.6,246.3 115.4,244.5 117.2,242.6 119.0,240.7 120.8,238.7 122.6,236.6 124.4,234.5 126.2,232.4 128.0,230.2 129.8,228.0 131.6,225.8 133.4,223.5 135.2,221.1 137.0,218.8 138.8,216.4 140.6,214.0 142.4,211.6 144.2,209.2 146.0,206.8 147.8,204.4 149.6,201.9 151.4,199.5 153.2,197.0 155.0,194.6 156.8,192.2 158.6,189.7 160.4,187.3 162.2,184.9 164.0,182.6 165.8,180.2 167.6,177.9 169.4,175.5 171.2,173.2 173.0,171.0 174.8,168.7 176.6,166.5 178.4,164.3 180.2,162.1 182.0,160.0 183.8,157.9 185.6,155.8 187.4,153.8 189.2,151.8 191.0,149.8 192.8,147.8 194.6,145.9 196.4,144.0 198.2,142.2 200.0,140.4 201.8,138.6 203.6,136.9 205.4,135.1 207.2,133.5 209.0,131.8 210.8,130.2 212.6,128.6 214.4,127.1 216.2,125.5 218.0,124.0 219.8,122.6 221.6,121.2 223.4,119.8 225.2,118.4 227.0,117.1 228.8,115.7 230.6,114.5 232.4,113.2 234.2,112.0 236.0,110.8 237.8,109.6 239.6,108.5 241.4,107.3 243.2,106.2 245.0,105.2 246.8,104.1 248.6,103.1 250.4,102.1 252.2,101.1 254.0,100.1 255.8,99.2 257.6,98.3 259.4,97.4 261.2,96.5 263.0,95.6 264.8,94.8 266.6,94.0 268.4,93.2 270.2,92.4 272.0,91.6 273.8,90.9 275.6,90.1 277.4,89.4 279.2,88.7 281.0,88.0 282.8,87.4 284.6,86.7 286.4,86.1 288.2,85.4 290.0,84.8 291.8,84.2 293.6,83.6 295.4,83.0 297.2,82.5 299.0,81.9 300.8,81.4 302.6,80.9 304.4,80.3 306.2,79.8 308.0,79.3 309.8,78.9 311.6,78.4 313.4,77.9 315.2,77.5 317.0,77.0 318.8,76.6 320.6,76.2 322.4,75.7 324.2,75.3 326.0,74.9 327.8,74.5 329.6,74.1 331.4,73.8 333.2,73.4 335.0,73.0 336.8,72.7 338.6,72.3 340.4,72.0 342.2,71.6 344.0,71.3 345.8,71.0 347.6,70.7 349.4,70.4 351.2,70.1 353.0,69.8 354.8,69.5 356.6,69.2 358.4,68.9 360.2,68.6 362.0,68.4 363.8,68.1 365.6,67.8 367.4,67.6 369.2,67.3 371.0,67.1 372.8,66.9 374.6,66.6 376.4,66.4 378.2,66.2 380.0,65.9 381.8,65.7 383.6,65.5 385.4,65.3 387.2,65.1 389.0,64.9 390.8,64.7 392.6,64.5 394.4,64.3 396.2,64.1 398.0,63.9 399.8,63.7 401.6,63.5 403.4,63.4 405.2,63.2 407.0,63.0 408.8,62.9 410.6,62.7 412.4,62.5 414.2,62.4 416.0,62.2" fill="none" stroke="var(--c1)" stroke-width="1.8" stroke-dasharray="5 3"/>
<polyline points="56.0,270.0 57.8,265.8 59.6,260.2 61.4,254.4 63.2,248.7 65.0,243.3 66.8,238.2 68.6,233.5 70.4,229.2 72.2,225.2 74.0,221.5 75.8,218.1 77.6,215.0 79.4,212.1 81.2,209.5 83.0,207.1 84.8,204.8 86.6,202.8 88.4,200.8 90.2,199.0 92.0,197.4 93.8,195.8 95.6,194.4 97.4,193.0 99.2,191.8 101.0,190.6 102.8,189.5 104.6,188.4 106.4,187.4 108.2,186.5 110.0,185.6 111.8,184.8 113.6,184.0 115.4,183.3 117.2,182.6 119.0,181.9 120.8,181.3 122.6,180.7 124.4,180.1 126.2,179.5 128.0,179.0 129.8,178.5 131.6,178.0 133.4,177.6 135.2,177.1 137.0,176.7 138.8,176.3 140.6,175.9 142.4,175.6 144.2,175.2 146.0,174.9 147.8,174.6 149.6,174.2 151.4,173.9 153.2,173.6 155.0,173.4 156.8,173.1 158.6,172.8 160.4,172.6 162.2,172.3 164.0,172.1 165.8,171.9 167.6,171.6 169.4,171.4 171.2,171.2 173.0,171.0 174.8,170.8 176.6,170.6 178.4,170.4 180.2,170.3 182.0,170.1 183.8,169.9 185.6,169.8 187.4,169.6 189.2,169.4 191.0,169.3 192.8,169.2 194.6,169.0 196.4,168.9 198.2,168.7 200.0,168.6 201.8,168.5 203.6,168.4 205.4,168.2 207.2,168.1 209.0,168.0 210.8,167.9 212.6,167.8 214.4,167.7 216.2,167.6 218.0,167.5 219.8,167.4 221.6,167.3 223.4,167.2 225.2,167.1 227.0,167.0 228.8,166.9 230.6,166.8 232.4,166.7 234.2,166.7 236.0,166.6 237.8,166.5 239.6,166.4 241.4,166.3 243.2,166.3 245.0,166.2 246.8,166.1 248.6,166.0 250.4,166.0 252.2,165.9 254.0,165.8 255.8,165.8 257.6,165.7 259.4,165.7 261.2,165.6 263.0,165.5 264.8,165.5 266.6,165.4 268.4,165.4 270.2,165.3 272.0,165.2 273.8,165.2 275.6,165.1 277.4,165.1 279.2,165.0 281.0,165.0 282.8,164.9 284.6,164.9 286.4,164.8 288.2,164.8 290.0,164.8 291.8,164.7 293.6,164.7 295.4,164.6 297.2,164.6 299.0,164.5 300.8,164.5 302.6,164.5 304.4,164.4 306.2,164.4 308.0,164.3 309.8,164.3 311.6,164.3 313.4,164.2 315.2,164.2 317.0,164.1 318.8,164.1 320.6,164.1 322.4,164.0 324.2,164.0 326.0,164.0 327.8,163.9 329.6,163.9 331.4,163.9 333.2,163.8 335.0,163.8 336.8,163.8 338.6,163.8 340.4,163.7 342.2,163.7 344.0,163.7 345.8,163.6 347.6,163.6 349.4,163.6 351.2,163.6 353.0,163.5 354.8,163.5 356.6,163.5 358.4,163.4 360.2,163.4 362.0,163.4 363.8,163.4 365.6,163.3 367.4,163.3 369.2,163.3 371.0,163.3 372.8,163.3 374.6,163.2 376.4,163.2 378.2,163.2 380.0,163.2 381.8,163.1 383.6,163.1 385.4,163.1 387.2,163.1 389.0,163.1 390.8,163.0 392.6,163.0 394.4,163.0 396.2,163.0 398.0,163.0 399.8,162.9 401.6,162.9 403.4,162.9 405.2,162.9 407.0,162.9 408.8,162.8 410.6,162.8 412.4,162.8 414.2,162.8 416.0,162.8" fill="none" stroke="var(--c5)" stroke-width="2.2"/>
<polyline points="56.0,270.0 57.8,270.0 59.6,270.0 61.4,269.9 63.2,269.8 65.0,269.6 66.8,269.4 68.6,269.0 70.4,268.6 72.2,268.1 74.0,267.5 75.8,266.7 77.6,265.9 79.4,264.9 81.2,263.8 83.0,262.6 84.8,261.2 86.6,259.8 88.4,258.1 90.2,256.4 92.0,254.5 93.8,252.5 95.6,250.4 97.4,248.1 99.2,245.7 101.0,243.2 102.8,240.7 104.6,238.0 106.4,235.2 108.2,232.3 110.0,229.4 111.8,226.4 113.6,223.3 115.4,220.2 117.2,217.0 119.0,213.8 120.8,210.5 122.6,207.3 124.4,204.0 126.2,200.7 128.0,197.4 129.8,194.1 131.6,190.9 133.4,187.6 135.2,184.4 137.0,181.2 138.8,178.0 140.6,174.9 142.4,171.8 144.2,168.8 146.0,165.8 147.8,162.9 149.6,160.0 151.4,157.2 153.2,154.4 155.0,151.7 156.8,149.0 158.6,146.4 160.4,143.9 162.2,141.4 164.0,139.0 165.8,136.7 167.6,134.4 169.4,132.1 171.2,129.9 173.0,127.8 174.8,125.8 176.6,123.8 178.4,121.8 180.2,119.9 182.0,118.1 183.8,116.3 185.6,114.6 187.4,112.9 189.2,111.2 191.0,109.7 192.8,108.1 194.6,106.6 196.4,105.2 198.2,103.7 200.0,102.4 201.8,101.1 203.6,99.8 205.4,98.5 207.2,97.3 209.0,96.1 210.8,95.0 212.6,93.9 214.4,92.8 216.2,91.8 218.0,90.8 219.8,89.8 221.6,88.8 223.4,87.9 225.2,87.0 227.0,86.1 228.8,85.3 230.6,84.5 232.4,83.7 234.2,82.9 236.0,82.1 237.8,81.4 239.6,80.7 241.4,80.0 243.2,79.3 245.0,78.7 246.8,78.1 248.6,77.4 250.4,76.8 252.2,76.3 254.0,75.7 255.8,75.1 257.6,74.6 259.4,74.1 261.2,73.6 263.0,73.1 264.8,72.6 266.6,72.2 268.4,71.7 270.2,71.3 272.0,70.8 273.8,70.4 275.6,70.0 277.4,69.6 279.2,69.2 281.0,68.8 282.8,68.5 284.6,68.1 286.4,67.8 288.2,67.4 290.0,67.1 291.8,66.8 293.6,66.5 295.4,66.1 297.2,65.8 299.0,65.6 300.8,65.3 302.6,65.0 304.4,64.7 306.2,64.5 308.0,64.2 309.8,63.9 311.6,63.7 313.4,63.5 315.2,63.2 317.0,63.0 318.8,62.8 320.6,62.5 322.4,62.3 324.2,62.1 326.0,61.9 327.8,61.7 329.6,61.5 331.4,61.3 333.2,61.1 335.0,61.0 336.8,60.8 338.6,60.6 340.4,60.4 342.2,60.3 344.0,60.1 345.8,59.9 347.6,59.8 349.4,59.6 351.2,59.5 353.0,59.3 354.8,59.2 356.6,59.0 358.4,58.9 360.2,58.8 362.0,58.6 363.8,58.5 365.6,58.4 367.4,58.2 369.2,58.1 371.0,58.0 372.8,57.9 374.6,57.8 376.4,57.7 378.2,57.5 380.0,57.4 381.8,57.3 383.6,57.2 385.4,57.1 387.2,57.0 389.0,56.9 390.8,56.8 392.6,56.7 394.4,56.6 396.2,56.5 398.0,56.5 399.8,56.4 401.6,56.3 403.4,56.2 405.2,56.1 407.0,56.0 408.8,56.0 410.6,55.9 412.4,55.8 414.2,55.7 416.0,55.6" fill="none" stroke="var(--c2)" stroke-width="2.8"/>
<circle cx="149.6" cy="160.0" r="4" fill="var(--c2)"/>
<text class="od-l" x="151.60000000000002" y="194.0" text-anchor="middle" style="fill:var(--c2)">P50</text>
<line x1="440" y1="46" x2="464" y2="46" stroke="var(--c3)" stroke-width="2.6"/>
<text class="od-v" x="470" y="50" text-anchor="start">Myoglobin (hyperbolic, P50 ≈ 3)</text>
<line x1="440" y1="66" x2="464" y2="66" stroke="var(--c2)" stroke-width="2.6"/>
<text class="od-v" x="470" y="70" text-anchor="start">HbA (sigmoidal, cooperative)</text>
<line x1="440" y1="86" x2="464" y2="86" stroke="var(--c1)" stroke-width="2.6" stroke-dasharray="5 3"/>
<text class="od-v" x="470" y="90" text-anchor="start">Right shift: ↓ affinity, ↑ unloading</text>
<line x1="440" y1="106" x2="464" y2="106" stroke="var(--c4)" stroke-width="2.6" stroke-dasharray="5 3"/>
<text class="od-v" x="470" y="110" text-anchor="start">Left shift (e.g., HbF): ↑ affinity</text>
<line x1="440" y1="126" x2="464" y2="126" stroke="var(--c5)" stroke-width="2.6"/>
<text class="od-v" x="470" y="130" text-anchor="start">50% COHb: ↓ capacity + left shift</text>
<text class="od-h" x="440" y="160" text-anchor="start" style="fill:var(--c1)">Right shift (release O₂)</text>
<text class="od-v" x="440" y="177" text-anchor="start">↑ H⁺ (Bohr), ↑ CO₂, ↑ temperature,</text>
<text class="od-v" x="440" y="193" text-anchor="start">↑ 2,3-BPG (exercise, altitude, anemia)</text>
<text class="od-h" x="440" y="215" text-anchor="start" style="fill:var(--c4)">Left shift (load / hold O₂)</text>
<text class="od-v" x="440" y="232" text-anchor="start">↓ H⁺, ↓ CO₂, ↓ temperature, ↓ 2,3-BPG,</text>
<text class="od-v" x="440" y="248" text-anchor="start">HbF, CO poisoning, methemoglobin</text>
</svg>`;

export default {
  summary: [
    '**Why a carrier?** O₂ dissolves poorly (~0.1 mM in plasma). Hemoglobin packs ~5 × 10⁹ RBCs/mL × 2.8 × 10⁸ Hb/RBC × 4 O₂ → **~9.3 mM O₂** in blood, close to air.',
    '**Myoglobin** (muscle, **monomer**, 153 aa) has a **hyperbolic** curve with very high affinity (P50 ≈ 3 mmHg): it stores O₂. **Hemoglobin** (RBC, **tetramer α₂β₂**, 141/146 aa) has a **sigmoidal** curve (P50 ≈ 26 mmHg) because of **positive homotropic cooperativity**: O₂ binding pulls the Fe into the heme plane, moves **His F8** and its helix, and flips the tetramer from **T (tense, deoxy, low affinity)** to **R (relaxed, oxy, high affinity)**.',
    '**Allosteric effectors** (all stabilize **T**, lower affinity, **right shift**): **H⁺ (Bohr effect)**, **CO₂** (binds N-termini covalently as **carbamate**, carrying 15–20% of CO₂), and **2,3-BPG** (1 per tetramer, in the central cavity; ↑ at altitude). **Left shift**: ↓H⁺/CO₂/temp/BPG, **HbF**, **CO**. Right shift = **release** O₂; left shift = **load/hold** O₂.',
    '**Carbon monoxide** binds Hb **~250×** more tightly than O₂ → ↓ O₂ capacity **and** a left-shifted, less sigmoidal curve (remaining hemes hold O₂). COHb ~2% nonsmokers, ~10% smokers; headache ~15%; severe neuro 30–50%; LOC ~50%; **> 60% lethal**, but **symptoms don’t track COHb well**. Treat with **100% O₂** (shortens COHb half-life), **hyperbaric** if severe (controversial). **Fetus** is more sensitive.',
    '**Beyond Hb**: CO kills mainly through **cardiac arrhythmia** (myocardial ion channels), inhibits **cytochrome c oxidase (complex IV)** → ROS, and stimulates NO release; long-term **CNS** sequelae are common.',
  ],
  sections: [
    {
      id: 'binding',
      title: 'Ligand binding basics',
      nodes: [
        {
          type: 'list',
          items: [
            'O₂ dissolves poorly in water (~0.1 mM). Blood carries **~9.3 mM** O₂ because of Hb: (5 × 10⁹ RBC/mL)(2.8 × 10⁸ Hb/RBC)(4 O₂/Hb) = 5.6 × 10¹⁸ O₂ per mL = 5.6 × 10²¹ per L ÷ 6.02 × 10²³ ≈ **9.3 mmol/L**.',
            'A **ligand binding curve** plots **θ** (fraction of sites occupied) against ligand concentration: a simple protein gives a **hyperbolic** saturation curve.',
            '**K_d** = ligand concentration at **θ = 0.5**; for O₂ this is **P50**. **Higher K_d = lower affinity = curve shifted right**.',
          ],
        },
        { type: 'slide', n: 5, caption: 'Ligand binding curve: θ (fraction of sites occupied) rises hyperbolically with ligand; Kd (or P50 for O₂) is the concentration at half-saturation.', identify: ['θ', 'Kd', 'P50'] },
        { type: 'slide', n: 6, caption: 'Comparing affinities: X reaches θ = 0.5 at 2 µM, Y at 7.5 µM, so Y has the higher Kd (lower affinity) and its curve sits to the right.', identify: ['X (higher affinity)', 'Y (lower affinity)', 'θ = 0.5'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Small arithmetic slip',
          items: [
            'Slide 6 says Y binds "3× weaker" than X. With K_d values of 7.5 µM and 2 µM, Y binds **3.75× weaker** (7.5 ÷ 2).',
          ],
        },
      ],
    },
    {
      id: 'structure',
      title: 'Myoglobin, hemoglobin and the heme pocket',
      nodes: [
        {
          type: 'table',
          head: ['Feature', 'Myoglobin', 'Hemoglobin (HbA)'],
          rows: [
            ['**Location**', 'Muscle', 'RBCs'],
            ['**Structure**', '**Monomer**; 153 aa; 17,000 Da', '**Tetramer α₂β₂**; α 141 aa, β 146 aa; 64,500 Da'],
            ['**Heme**', '1', '4 (one per chain)'],
            ['**Curve**', '**Hyperbolic**; P50 ≈ 3 mmHg', '**Sigmoidal**; P50 ≈ 26 mmHg'],
            ['**Job**', 'O₂ **storage**; releases only at very low pO₂', 'O₂ **transport**: loads in lungs, unloads in tissues'],
          ],
        },
        { type: 'slide', n: 8, caption: 'Tertiary structures of myoglobin, α-globin and β-globin overlap almost completely; only loop regions differ.', identify: ['Myoglobin', 'α-globin', 'β-globin'] },
        { type: 'slide', n: 9, caption: 'Heme: a planar porphyrin ring with iron, normally ferrous (Fe²⁺); O₂ binds at the axial position.', identify: ['Porphyrin ring', 'Fe²⁺', 'Axial position', 'Hydrophobic side'] },
        { type: 'slide', n: 10, caption: 'The heme pocket: proximal His F8 holds the iron’s axial position; distal His E7 does not bind Fe but shapes the pocket for O₂ (bound at an angle); Phe and Val contact the hydrophobic ring.', identify: ['His F8 (proximal)', 'His E7 (distal)', 'Phe CD1', 'Val E11', 'O₂'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the distal His matters (beyond lecture)',
          items: [
            'Free heme binds CO ~**25,000×** better than O₂. In Hb the **distal His E7** forces ligands to bind **bent**, which suits O₂ but not CO (which prefers linear binding), cutting the CO preference to ~**250×**. Without this, endogenous CO from heme breakdown would block a large fraction of Hb.',
            'The globin also keeps water away from Fe²⁺, preventing oxidation to **Fe³⁺ (methemoglobin)**. Losing the distal His (e.g., **HbM Boston**) favors Fe³⁺.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'cooperativity',
      title: 'T and R states: cooperativity',
      nodes: [
        { type: 'slide', n: 11, caption: 'Quaternary structure lets Hb change shape: T (tense, deoxy) state with more salt bridges between αβ dimers vs R (relaxed, oxy) state.', identify: ['T state (deoxy)', 'R state (oxy)', 'α₁β₁ dimer', 'α₂β₂ dimer'] },
        { type: 'slide', n: 12, caption: 'O₂ binding pulls Fe into the heme plane, moving His F8 and helix F; that motion propagates to the subunit interfaces and shifts the whole tetramer toward R.', identify: ['His F8', 'Helix F', 'T state', 'R state'] },
        { type: 'slide', n: 13, caption: 'Cooperativity: in the lungs T → R shift increases O₂ binding; in tissues R → T shift releases O₂. Binding of the first O₂ makes the next bind more easily.', identify: ['Lungs (R state)', 'Tissues (T state)', 'Increasing O₂ affinity'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why a sigmoid curve is useful',
          items: [
            '**Positive homotropic cooperativity**: the ligand (O₂) increases the affinity of the other sites for the **same** ligand.',
            'The steep middle of the sigmoid lies at **tissue pO₂ (20–40 mmHg)**: a small fall in pO₂ releases a **large** amount of O₂. At lung pO₂ (~100 mmHg) Hb is ~98% saturated.',
            'Myoglobin’s hyperbola is already ~90% saturated at 20 mmHg, so it would barely release O₂ in tissues; it releases only in severely hypoxic muscle.',
          ],
        },
        { type: 'slide', n: 14, caption: 'Myoglobin (hyperbolic) vs hemoglobin (sigmoidal) O₂ binding curves, with tissue and lung pO₂ marked; Hb transitions from a low- to a high-affinity state.', identify: ['Myoglobin', 'Hemoglobin', 'Tissues', 'Lungs', 'Low-affinity T state', 'High-affinity R state'] },
        { type: 'svg', title: 'Curves and shifts', svg: odSvg },
      ],
    },
    {
      id: 'effectors',
      title: 'Allosteric effectors: H⁺, CO₂ and 2,3-BPG',
      nodes: [
        { type: 'slide', n: 15, caption: 'Bohr effect: lower pH (7.2 vs 7.6) favors the T state and shifts the curve right, unloading more O₂ in tissues.', identify: ['pH 7.6', 'pH 7.4', 'pH 7.2', 'Tissues', 'Lungs'] },
        {
          type: 'list',
          items: [
            '**Bohr effect**: tissues that need O₂ make **CO₂**; carbonic anhydrase converts CO₂ + H₂O → H₂CO₃ → H⁺ + HCO₃⁻. **H⁺** protonates His residues (e.g., β146), forming **salt bridges** that stabilize **T** → **O₂ release**.',
            '**CO₂** binds **covalently** to the **N-terminal amino groups** as **carbamate** (Hb–NH–COO⁻ + H⁺): carries **15–20%** of tissue CO₂ to the lungs, adds salt bridges, and releases H⁺ (more Bohr effect).',
            '**2,3-BPG** (a negative effector): **one per tetramer**, in the **central cavity** between the β chains, binding positively charged residues of **deoxy (T)** Hb only.',
          ],
        },
        { type: 'slide', n: 17, caption: 'Carbamino hemoglobin: CO₂ reacts with the N-terminal amino group to form a carbamate, adding salt bridges and releasing H⁺.', identify: ['Hb–NH₂', 'CO₂', 'Carbamate', 'H⁺'] },
        { type: 'slide', n: 18, caption: '2,3-bisphosphoglycerate: made from the glycolytic intermediate 1,3-BPG; one molecule binds the positively charged central cavity formed by the two β chains of deoxyhemoglobin.', identify: ['2,3-BPG', 'Central cavity', 'β₁', 'β₂'] },
        { type: 'slide', n: 19, caption: 'Without BPG, Hb behaves like myoglobin and releases little O₂ in tissues. At high altitude, ↑BPG shifts the curve right: lung saturation falls a little, but tissue unloading rises.', identify: ['BPG = 0', 'BPG ≈ 5 mM (sea level)', 'BPG ≈ 8 mM (altitude)', 'Tissue pO₂', 'Lung pO₂'] },
        {
          type: 'table',
          head: ['Effector', 'Binding', 'Effect on O₂ affinity', 'Where it matters'],
          rows: [
            ['**O₂**', '1 per chain (heme Fe²⁺)', '**↑** (cooperative)', 'Lungs: load'],
            ['**2,3-BPG**', '**1 per tetramer**, central cavity of T state', '**↓** (right shift)', 'Altitude, anemia, chronic hypoxemia'],
            ['**H⁺ (Bohr)**', 'His residues, N-termini', '**↓**', 'Metabolically active tissue'],
            ['**CO₂**', '**N-termini (covalent carbamate)**', '**↓**', 'Tissues: bind CO₂ + release O₂; lungs: the reverse'],
            ['**CO**', 'Heme Fe²⁺ (250× O₂)', '**↑** for remaining hemes (left shift)', 'Poisoning'],
          ],
        },
        { type: 'slide', n: 20, caption: 'Summary of allosteric effectors in the lung–tissue cycle: O₂ binds and CO₂/H⁺ are released in the lungs; CO₂ and H⁺ bind and O₂ is released in the tissues.', identify: ['Lungs', 'Tissues', 'CO₂ binds to Hb', 'O₂ released'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'HbF and the placenta (beyond lecture)',
          items: [
            '**HbF (α₂γ₂)** binds 2,3-BPG **poorly** (γ chains lack β His143, replaced by Ser) → **higher O₂ affinity (left shift)** → O₂ moves from maternal HbA to fetal HbF across the placenta.',
            '**Haldane effect** (the CO₂ counterpart of Bohr): **deoxy-Hb carries more CO₂ and H⁺**; oxygenation in the lungs drives CO₂ off.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'co',
      title: 'Carbon monoxide poisoning',
      nodes: [
        {
          type: 'list',
          items: [
            'Colorless, odorless gas from **incomplete combustion** (generators, heaters, fires) and small amounts from normal heme breakdown.',
            'Accounts for more than half of poisoning deaths worldwide; ~50,000 US ER visits per year.',
            'Binds Hb **~250×** more strongly than O₂, forming **carboxyhemoglobin (COHb)**. The **fetus** is more sensitive (HbF binds CO even more avidly and fetal COHb clears slowly).',
            'Treatment: **100% O₂** (vs ~21% in room air), **hyperbaric O₂** preferred for severe cases (controversial).',
          ],
        },
        { type: 'slide', n: 22, caption: 'Carboxyhemoglobin elimination: COHb falls fastest with hyperbaric O₂, faster with 100% normobaric O₂ than with room air, because high pO₂ competes CO off the heme.', identify: ['Room air', '100% O₂ normobaric', '100% O₂ hyperbaric'] },
        {
          type: 'table',
          head: ['COHb level', 'Typical findings'],
          rows: [
            ['~**2%**', 'Nonsmoker baseline'],
            ['~**10%**', 'Smoker baseline; symptoms rare below 10%'],
            ['~**15%**', 'Mild headache'],
            ['**20–30%**', 'Severe headache, nausea, dizziness, confusion, disorientation, visual disturbances'],
            ['**30–50%**', 'More severe neurologic symptoms'],
            ['~**50%**', 'Loss of consciousness, possible coma'],
            ['**> 60%**', 'Lethal'],
          ],
        },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Symptoms don’t always track COHb',
          items: [
            'COHb falls once the patient is removed from the source (and with prehospital O₂), so a modest level can coexist with serious tissue injury. Treat based on **exposure + symptoms** (syncope, neuro deficits, chest pain, pregnancy), not COHb alone.',
          ],
        },
        { type: 'slide', n: 25, caption: 'Diagnosing CO poisoning: COHb levels and their typical symptoms; an algorithm based on exposure history and COHb.', identify: ['COHb thresholds', 'Exposure history'] },
        { type: 'slide', n: 26, caption: 'Why CO is worse than anemia: with 50% COHb, Hb carries half as much O₂ and the curve shifts left and loses its sigmoid shape, so it releases less in tissues; in anemia the shape is normal.', identify: ['Normal Hb', '50% COHb', 'Anemic individual', 'Tissue pO₂', 'Lung pO₂'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why 50% COHb is worse than 50% anemia',
          items: [
            'Both halve O₂-carrying capacity. In **anemia** the remaining Hb has a **normal sigmoid curve** and unloads normally in tissues.',
            'In **CO poisoning**, CO-bound hemes push the tetramer toward **R**, so the remaining hemes hold O₂ tightly (**left shift, loss of sigmoid shape**): even less O₂ is released at tissue pO₂.',
          ],
        },
        {
          type: 'list',
          items: [
            '**Extra-hemoglobin effects**: the main cause of death is **cardiac dysrhythmia** from direct effects on myocardial ion channels; **long-term CNS** problems are common (delayed neuropsychiatric sequelae).',
            'CO inhibits mitochondrial **cytochrome c oxidase (complex IV)** → systemic **ROS** generation, and stimulates **nitric oxide** release (vasodilation, hypotension).',
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Diagnostic traps (beyond lecture)',
          items: [
            '**Standard pulse oximetry reads falsely normal** (it cannot tell COHb from O₂Hb); **PaO₂ is normal** (dissolved O₂ is unaffected). Order **co-oximetry**.',
            '"Cherry-red" skin is a late/postmortem sign; don’t wait for it.',
            'Classic clues: **several household members** (or pets) with headache, worse in the morning or in winter with heaters running.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Why does blood need hemoglobin to carry O₂?',
      choices: [
        { text: 'O₂ is very soluble in plasma', why: 'It is poorly soluble (~0.1 mM).' },
        { text: 'Hb raises the O₂ content of blood to ~9.3 mM, far above what dissolves', why: 'Correct.' },
        { text: 'Hb converts O₂ into bicarbonate', why: 'No.' },
        { text: 'Hb carries O₂ only in the plasma', why: 'Inside RBCs.' },
        { text: 'O₂ cannot cross cell membranes', why: 'It diffuses freely.' },
      ],
      answer: 1,
      explanation: '5 × 10⁹ RBC/mL × 2.8 × 10⁸ Hb × 4 O₂.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Protein X reaches half-saturation at 2 µM ligand; protein Y at 7.5 µM. Which statement is correct?',
      choices: [
        { text: 'Y has higher affinity', why: 'Higher Kd = lower affinity.' },
        { text: 'Y has a higher Kd, lower affinity, and its curve lies to the right', why: 'Correct.' },
        { text: 'X has a higher Kd', why: 'X’s Kd is 2 µM.' },
        { text: 'Both have equal affinity', why: 'No.' },
        { text: 'Kd is measured at full saturation', why: 'At θ = 0.5.' },
      ],
      answer: 1,
      explanation: 'Y binds 3.75× weaker.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which feature distinguishes myoglobin from hemoglobin?',
      choices: [
        { text: 'Myoglobin lacks heme', why: 'Both contain heme.' },
        { text: 'Myoglobin is a monomer with a hyperbolic O₂ curve', why: 'Correct.' },
        { text: 'Myoglobin binds 2,3-BPG', why: 'No central cavity.' },
        { text: 'Myoglobin shows cooperativity', why: 'Needs multiple subunits.' },
        { text: 'Myoglobin has a higher P50', why: 'Lower P50 (~3 mmHg).' },
      ],
      answer: 1,
      explanation: 'Storage protein with very high affinity.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which residue binds the heme iron at the axial (proximal) position?',
      choices: [
        { text: 'His E7', why: 'Distal His: shapes the O₂ pocket.' },
        { text: 'His F8', why: 'Correct.' },
        { text: 'Val E11', why: 'Hydrophobic contact.' },
        { text: 'Phe CD1', why: 'Hydrophobic contact.' },
        { text: 'Cys', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Its movement on O₂ binding transmits the T → R change.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'What explains hemoglobin’s sigmoidal O₂ binding curve?',
      choices: [
        { text: 'Negative cooperativity', why: 'Positive.' },
        { text: 'Positive homotropic cooperativity between subunits (T → R transition)', why: 'Correct.' },
        { text: '2,3-BPG binding to each heme', why: 'One BPG per tetramer, not per heme.' },
        { text: 'Fe³⁺ in the heme', why: 'Fe³⁺ cannot bind O₂.' },
        { text: 'Covalent O₂ binding', why: 'Reversible coordination.' },
      ],
      answer: 1,
      explanation: 'Each bound O₂ raises affinity at the remaining sites.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which change shifts the Hb O₂ dissociation curve to the LEFT?',
      choices: [
        { text: '↑ H⁺', why: 'Shifts the curve right.' },
        { text: '↑ 2,3-BPG', why: 'Shifts the curve right.' },
        { text: '↑ temperature', why: 'Shifts the curve right.' },
        { text: 'Carbon monoxide', why: 'Correct.' },
        { text: '↑ CO₂', why: 'Shifts the curve right.' },
      ],
      answer: 3,
      explanation: 'Also HbF, ↓temperature, ↓2,3-BPG, methemoglobin.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'The Bohr effect describes:',
      choices: [
        { text: 'Increased O₂ affinity at low pH', why: 'Decreased.' },
        { text: 'Lower pH favoring the T state and O₂ release', why: 'Correct.' },
        { text: 'CO binding 250× O₂', why: 'CO affinity.' },
        { text: 'BPG binding in the central cavity', why: 'A separate effector.' },
        { text: 'HbF’s left shift', why: 'No.' },
      ],
      answer: 1,
      explanation: 'H⁺ stabilizes salt bridges of deoxy-Hb.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'How does Hb carry part of the CO₂ from tissues?',
      choices: [
        { text: 'Bound to the heme iron', why: 'That is O₂/CO.' },
        { text: 'As carbamate on N-terminal amino groups (covalent)', why: 'Correct. ~15–20%.' },
        { text: 'Inside the central cavity', why: '2,3-BPG site.' },
        { text: 'As dissolved gas in the globin', why: 'No.' },
        { text: 'As bicarbonate bound to Fe', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Most CO₂ travels as plasma HCO₃⁻.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'How many 2,3-BPG molecules bind one Hb tetramer, and to which state?',
      choices: [
        { text: 'Four, to the R state', why: 'No.' },
        { text: 'One, to the T (deoxy) state', why: 'Correct.' },
        { text: 'Two, to each α chain', why: 'No.' },
        { text: 'One, to the R state', why: 'The cavity closes in R.' },
        { text: 'None', why: 'It binds.' },
      ],
      answer: 1,
      explanation: 'Central cavity between β chains.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Without 2,3-BPG, hemoglobin would:',
      choices: [
        { text: 'Release more O₂ in tissues', why: 'Less.' },
        { text: 'Behave like myoglobin, with very high affinity and little tissue unloading', why: 'Correct.' },
        { text: 'Become methemoglobin', why: 'No.' },
        { text: 'Lose heme', why: 'No.' },
        { text: 'Not bind O₂', why: 'It binds avidly.' },
      ],
      answer: 1,
      explanation: 'Stored blood loses BPG over weeks (beyond).',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Which COHb level is typically lethal?',
      choices: [
        { text: '2%', why: 'Nonsmoker baseline.' },
        { text: '10%', why: 'Smoker baseline.' },
        { text: '20–30%', why: 'Severe headache, confusion.' },
        { text: '> 60%', why: 'Correct.' },
        { text: '15%', why: 'Mild headache.' },
      ],
      answer: 3,
      explanation: 'But symptoms correlate poorly with levels.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'What is the primary cause of death in CO poisoning?',
      choices: [
        { text: 'Pulmonary edema', why: 'Not primary.' },
        { text: 'Cardiac dysrhythmia from direct effects on myocardial ion channels', why: 'Correct.' },
        { text: 'Hemolysis', why: 'No.' },
        { text: 'Renal failure', why: 'No.' },
        { text: 'Hyperkalemia', why: 'No.' },
      ],
      answer: 1,
      explanation: 'CO also inhibits complex IV.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A family of four arrives in January with headaches, nausea and dizziness that improve when they leave the house; their heater has been running all night. The father’s SpO₂ reads 99% and PaO₂ is 98 mmHg. What is the best next diagnostic step?',
      choices: [
        { text: 'Co-oximetry for carboxyhemoglobin', why: 'Correct. Pulse oximetry and PaO₂ are falsely reassuring.' },
        { text: 'Discharge: oxygenation is normal', why: 'Misses CO poisoning.' },
        { text: 'CT head for all four', why: 'Clustered household symptoms point to CO.' },
        { text: 'Methylene blue', why: 'Treats methemoglobinemia.' },
        { text: 'Lumbar puncture', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Start 100% O₂ while waiting.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem:
        'A 35-year-old man rescued from a house fire has COHb 28% and is confused. Why does 100% O₂ help?',
      choices: [
        { text: 'High pO₂ competes CO off heme and shortens COHb half-life', why: 'Correct.' },
        { text: 'O₂ converts CO to CO₂ in plasma', why: 'No.' },
        { text: 'O₂ increases 2,3-BPG', why: 'No.' },
        { text: 'O₂ blocks complex IV', why: 'CO does.' },
        { text: 'O₂ lowers pH', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Hyperbaric O₂ shortens it further (slide 22).',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 30-year-old woman flies to La Paz (3,600 m). After a week, her RBC 2,3-BPG is increased. What is the effect?',
      choices: [
        { text: 'Right shift: slightly lower lung saturation but more O₂ released in tissues', why: 'Correct.' },
        { text: 'Left shift: more O₂ held in tissues', why: 'Opposite.' },
        { text: 'No effect on the curve', why: 'BPG shifts it right.' },
        { text: 'Formation of methemoglobin', why: 'No.' },
        { text: 'Conversion of HbA to HbF', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Slide 19.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'During intense exercise, a sprinter’s quadriceps become warm, acidic and high in CO₂. How does this help O₂ delivery?',
      choices: [
        { text: 'Heat, H⁺ (Bohr effect) and CO₂ (carbamate) stabilize T-state Hb, shifting the curve right and releasing O₂', why: 'Correct.' },
        { text: 'They increase Hb’s O₂ affinity', why: 'Decrease.' },
        { text: 'They convert Fe²⁺ to Fe³⁺', why: 'No.' },
        { text: 'They make myoglobin release all its O₂', why: 'Not the main mechanism.' },
        { text: 'They switch Hb to HbF', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Right shift = release.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'Two patients each have half their normal O₂-carrying capacity: one with Hb 7.5 g/dL (anemia), the other with 50% COHb. Why is the CO patient more hypoxic at the tissue level?',
      choices: [
        { text: 'CO also shifts the remaining Hb curve left and flattens the sigmoid, so less O₂ is released in tissues', why: 'Correct.' },
        { text: 'Anemia shifts the curve left', why: 'Shape is normal.' },
        { text: 'CO lowers PaO₂', why: 'PaO₂ is normal.' },
        { text: 'CO destroys RBCs', why: 'No.' },
        { text: 'There is no difference', why: 'Slide 26.' },
      ],
      answer: 0,
      explanation: 'Plus direct mitochondrial toxicity (complex IV).',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A pregnant woman at 28 weeks has mild CO exposure; her COHb is 12% and she has only a headache. Why might she still receive aggressive (e.g., hyperbaric) O₂?',
      choices: [
        { text: 'The fetus is more sensitive: HbF binds CO avidly and fetal COHb peaks later and clears more slowly', why: 'Correct.' },
        { text: 'Pregnancy lowers COHb levels', why: 'No.' },
        { text: 'HbF has a right-shifted curve', why: 'Left-shifted.' },
        { text: 'Hyperbaric O₂ is required for all pregnant patients with headache', why: 'Only for CO exposure.' },
        { text: 'CO does not cross the placenta', why: 'It does.' },
      ],
      answer: 0,
      explanation: 'Lecture: the fetus is more sensitive to CO.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A newborn’s blood has a P50 of ~19 mmHg compared with her mother’s ~26 mmHg. Which feature of fetal hemoglobin explains this?',
      choices: [
        { text: 'γ chains bind 2,3-BPG poorly, so HbF has higher O₂ affinity (left shift)', why: 'Correct.' },
        { text: 'HbF has no heme', why: 'It does.' },
        { text: 'HbF is a monomer', why: 'α₂γ₂ tetramer.' },
        { text: 'HbF binds more 2,3-BPG', why: 'Less.' },
        { text: 'Fetal blood is more alkaline', why: 'Not the main reason.' },
      ],
      answer: 0,
      explanation: 'Lets O₂ move from mother to fetus.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 52-year-old man had CO poisoning 3 weeks ago and seemed to recover, but now has memory loss and apathy. Which statement best fits?',
      choices: [
        { text: 'Delayed neuropsychiatric sequelae: CO causes long-term CNS injury beyond hemoglobin binding (ROS from complex IV inhibition, NO effects)', why: 'Correct.' },
        { text: 'Residual COHb from 3 weeks ago', why: 'COHb clears within hours.' },
        { text: 'Unrelated; CO has no lasting effects', why: 'Long-term CNS problems are common.' },
        { text: 'Methemoglobinemia', why: 'No.' },
        { text: 'Anemia from hemolysis', why: 'No.' },
      ],
      answer: 0,
      explanation: 'One reason hyperbaric O₂ is considered for severe cases.',
      omm: false,
    },
  ],
};
