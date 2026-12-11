// Source: FMM4/Physiology_export (1).zip › PHY#53 - Endocrine regulation of femal sexual function Fall 2026.pptx — Fruzsina K. Johnson, M.D. (54 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const mcSvg = `<svg viewBox="0 0 680 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hormone levels across a 28-day menstrual cycle. Top panel, gonadotropins: FSH rises slightly in the late luteal and early follicular phase to recruit follicles, falls as estradiol and inhibin B rise, shows a small mid-cycle peak, and stays low in the luteal phase. LH is low and rises slowly through the follicular phase, then surges sharply at mid-cycle (about day 13 to 14); ovulation follows about 36 hours after the surge begins. Bottom panel, ovarian steroids: estradiol is low early, rises to a peak just before the LH surge (above about 200 pg/mL for about 50 hours, which switches feedback from negative to positive), dips at ovulation, has a second smaller luteal peak and falls by day 28. Progesterone is low in the follicular phase, rises after ovulation to a peak around day 21 (raising basal body temperature), and falls when the corpus luteum regresses about day 24 to 26 without hCG. Bottom bars: ovarian cycle follicular phase (days 1 to 14) and luteal phase (14 to 28, fixed about 14 days); uterine cycle menstrual (1 to 5), proliferative (5 to 14) and secretory (14 to 28).">
<style>.mc-t{fill:var(--ink);font-size:13px;font-weight:700}.mc-h{fill:var(--ink);font-size:10.5px;font-weight:700}.mc-v{fill:var(--ink);font-size:10px}.mc-s{fill:var(--muted);font-size:9.5px}</style>
<text class="mc-t" x="340" y="18" text-anchor="middle">The 28-day cycle: who peaks when</text>
<line x1="70" y1="128" x2="610" y2="128" stroke="var(--line)"/>
<line x1="70" y1="40" x2="70" y2="128" stroke="var(--line)"/>
<text class="mc-h" x="70" y="36" text-anchor="start">Gonadotropins</text>
<line x1="70" y1="238" x2="610" y2="238" stroke="var(--line)"/>
<line x1="70" y1="150" x2="70" y2="238" stroke="var(--line)"/>
<text class="mc-h" x="70" y="146" text-anchor="start">Ovarian steroids</text>
<line x1="330.0" y1="34" x2="330.0" y2="244" stroke="var(--c1)" stroke-width="1.2" stroke-dasharray="4 3"/>
<text class="mc-h" x="334.0" y="50" text-anchor="start" style="fill:var(--c1)">Ovulation</text>
<polyline points="70.0,116.8 72.0,116.8 74.0,116.8 76.0,116.8 78.0,116.8 80.0,116.8 82.0,116.7 84.0,116.7 86.0,116.7 88.0,116.7 90.0,116.6 92.0,116.6 94.0,116.6 96.0,116.5 98.0,116.5 100.0,116.5 102.0,116.4 104.0,116.4 106.0,116.3 108.0,116.3 110.0,116.2 112.0,116.2 114.0,116.1 116.0,116.1 118.0,116.0 120.0,116.0 122.0,116.0 124.0,115.9 126.0,115.9 128.0,115.8 130.0,115.8 132.0,115.7 134.0,115.7 136.0,115.6 138.0,115.6 140.0,115.5 142.0,115.5 144.0,115.5 146.0,115.4 148.0,115.4 150.0,115.4 152.0,115.3 154.0,115.3 156.0,115.3 158.0,115.3 160.0,115.2 162.0,115.2 164.0,115.2 166.0,115.2 168.0,115.2 170.0,115.2 172.0,115.2 174.0,115.2 176.0,115.1 178.0,115.1 180.0,115.0 182.0,114.9 184.0,114.9 186.0,114.8 188.0,114.7 190.0,114.5 192.0,114.4 194.0,114.3 196.0,114.1 198.0,114.0 200.0,113.8 202.0,113.7 204.0,113.5 206.0,113.3 208.0,113.1 210.0,112.9 212.0,112.8 214.0,112.6 216.0,112.4 218.0,112.2 220.0,112.0 222.0,111.8 224.0,111.6 226.0,111.4 228.0,111.2 230.0,111.1 232.0,110.9 234.0,110.7 236.0,110.5 238.0,110.3 240.0,110.2 242.0,110.0 244.0,109.9 246.0,109.7 248.0,109.6 250.0,109.5 252.0,109.3 254.0,109.2 256.0,109.1 258.0,109.1 260.0,109.0 262.0,108.9 264.0,108.9 266.0,108.8 268.0,108.8 270.0,108.8 272.0,108.7 274.0,108.5 276.0,108.1 278.0,107.5 280.0,106.9 282.0,106.3 284.0,105.5 286.0,104.8 288.0,104.1 290.0,103.3 292.0,102.7 294.0,102.1 296.0,101.5 298.0,101.1 300.0,100.9 302.0,100.8 304.0,99.3 306.0,95.3 308.0,89.4 310.0,82.2 312.0,74.4 314.0,66.6 316.0,59.4 318.0,53.5 320.0,49.5 322.0,48.0 324.0,49.1 326.0,52.2 328.0,56.6 330.0,62.1 332.0,68.0 334.0,73.9 336.0,79.4 338.0,83.8 340.0,86.9 342.0,88.0 344.0,88.4 346.0,89.5 348.0,91.2 350.0,93.4 352.0,95.9 354.0,98.7 356.0,101.6 358.0,104.5 360.0,107.3 362.0,109.8 364.0,112.0 366.0,113.7 368.0,114.8 370.0,115.2 372.0,115.2 374.0,115.2 376.0,115.2 378.0,115.2 380.0,115.2 382.0,115.2 384.0,115.3 386.0,115.3 388.0,115.3 390.0,115.3 392.0,115.3 394.0,115.3 396.0,115.4 398.0,115.4 400.0,115.4 402.0,115.4 404.0,115.5 406.0,115.5 408.0,115.5 410.0,115.6 412.0,115.6 414.0,115.6 416.0,115.7 418.0,115.7 420.0,115.8 422.0,115.8 424.0,115.8 426.0,115.9 428.0,115.9 430.0,116.0 432.0,116.0 434.0,116.0 436.0,116.1 438.0,116.1 440.0,116.2 442.0,116.2 444.0,116.3 446.0,116.3 448.0,116.4 450.0,116.4 452.0,116.4 454.0,116.5 456.0,116.5 458.0,116.6 460.0,116.6 462.0,116.7 464.0,116.7 466.0,116.8 468.0,116.8 470.0,116.8 472.0,116.9 474.0,116.9 476.0,117.0 478.0,117.0 480.0,117.0 482.0,117.1 484.0,117.1 486.0,117.2 488.0,117.2 490.0,117.2 492.0,117.3 494.0,117.3 496.0,117.3 498.0,117.4 500.0,117.4 502.0,117.4 504.0,117.4 506.0,117.5 508.0,117.5 510.0,117.5 512.0,117.5 514.0,117.5 516.0,117.5 518.0,117.6 520.0,117.6 522.0,117.6 524.0,117.6 526.0,117.6 528.0,117.6 530.0,117.6 532.0,117.6 534.0,117.6 536.0,117.6 538.0,117.6 540.0,117.6 542.0,117.6 544.0,117.5 546.0,117.5 548.0,117.5 550.0,117.5 552.0,117.5 554.0,117.4 556.0,117.4 558.0,117.4 560.0,117.3 562.0,117.3 564.0,117.3 566.0,117.3 568.0,117.2 570.0,117.2 572.0,117.2 574.0,117.1 576.0,117.1 578.0,117.1 580.0,117.1 582.0,117.0 584.0,117.0 586.0,117.0 588.0,116.9 590.0,116.9 592.0,116.9 594.0,116.9 596.0,116.9 598.0,116.8 600.0,116.8 602.0,116.8 604.0,116.8 606.0,116.8 608.0,116.8 610.0,116.8" fill="none" stroke="var(--c1)" stroke-width="2.2"/>
<polyline points="70.0,99.2 72.0,99.1 74.0,99.0 76.0,98.8 78.0,98.5 80.0,98.1 82.0,97.6 84.0,97.2 86.0,96.7 88.0,96.1 90.0,95.6 92.0,95.1 94.0,94.5 96.0,94.0 98.0,93.6 100.0,93.1 102.0,92.7 104.0,92.4 106.0,92.2 108.0,92.1 110.0,92.0 112.0,92.0 114.0,92.1 116.0,92.2 118.0,92.3 120.0,92.4 122.0,92.6 124.0,92.8 126.0,93.1 128.0,93.3 130.0,93.6 132.0,93.9 134.0,94.2 136.0,94.6 138.0,94.9 140.0,95.3 142.0,95.7 144.0,96.0 146.0,96.4 148.0,96.8 150.0,97.2 152.0,97.6 154.0,98.0 156.0,98.4 158.0,98.7 160.0,99.1 162.0,99.5 164.0,99.8 166.0,100.2 168.0,100.5 170.0,100.8 172.0,101.1 174.0,101.3 176.0,101.6 178.0,101.8 180.0,102.0 182.0,102.1 184.0,102.2 186.0,102.3 188.0,102.4 190.0,102.4 192.0,102.4 194.0,102.5 196.0,102.5 198.0,102.6 200.0,102.7 202.0,102.9 204.0,103.0 206.0,103.2 208.0,103.4 210.0,103.7 212.0,103.9 214.0,104.1 216.0,104.4 218.0,104.7 220.0,104.9 222.0,105.2 224.0,105.5 226.0,105.8 228.0,106.1 230.0,106.4 232.0,106.7 234.0,107.0 236.0,107.3 238.0,107.6 240.0,107.9 242.0,108.1 244.0,108.4 246.0,108.7 248.0,108.9 250.0,109.2 252.0,109.4 254.0,109.6 256.0,109.8 258.0,109.9 260.0,110.1 262.0,110.2 264.0,110.3 266.0,110.3 268.0,110.4 270.0,110.4 272.0,110.3 274.0,110.0 276.0,109.6 278.0,109.0 280.0,108.2 282.0,107.4 284.0,106.4 286.0,105.3 288.0,104.2 290.0,103.0 292.0,101.8 294.0,100.5 296.0,99.2 298.0,97.9 300.0,96.6 302.0,95.4 304.0,94.2 306.0,93.1 308.0,92.0 310.0,91.0 312.0,90.2 314.0,89.4 316.0,88.8 318.0,88.4 320.0,88.1 322.0,88.0 324.0,88.3 326.0,89.2 328.0,90.6 330.0,92.4 332.0,94.5 334.0,96.8 336.0,99.2 338.0,101.6 340.0,103.9 342.0,106.0 344.0,107.8 346.0,109.2 348.0,110.1 350.0,110.4 352.0,110.4 354.0,110.4 356.0,110.5 358.0,110.5 360.0,110.6 362.0,110.7 364.0,110.7 366.0,110.8 368.0,110.9 370.0,111.1 372.0,111.2 374.0,111.3 376.0,111.5 378.0,111.6 380.0,111.8 382.0,111.9 384.0,112.1 386.0,112.3 388.0,112.5 390.0,112.7 392.0,112.8 394.0,113.0 396.0,113.2 398.0,113.4 400.0,113.6 402.0,113.8 404.0,114.0 406.0,114.2 408.0,114.4 410.0,114.5 412.0,114.7 414.0,114.9 416.0,115.1 418.0,115.3 420.0,115.4 422.0,115.6 424.0,115.7 426.0,115.9 428.0,116.0 430.0,116.1 432.0,116.3 434.0,116.4 436.0,116.5 438.0,116.5 440.0,116.6 442.0,116.7 444.0,116.7 446.0,116.8 448.0,116.8 450.0,116.8 452.0,116.8 454.0,116.8 456.0,116.8 458.0,116.8 460.0,116.8 462.0,116.7 464.0,116.7 466.0,116.7 468.0,116.7 470.0,116.6 472.0,116.6 474.0,116.6 476.0,116.5 478.0,116.5 480.0,116.5 482.0,116.4 484.0,116.4 486.0,116.3 488.0,116.3 490.0,116.2 492.0,116.2 494.0,116.1 496.0,116.1 498.0,116.0 500.0,116.0 502.0,116.0 504.0,115.9 506.0,115.9 508.0,115.8 510.0,115.8 512.0,115.7 514.0,115.7 516.0,115.6 518.0,115.6 520.0,115.5 522.0,115.5 524.0,115.5 526.0,115.4 528.0,115.4 530.0,115.4 532.0,115.3 534.0,115.3 536.0,115.3 538.0,115.3 540.0,115.2 542.0,115.2 544.0,115.2 546.0,115.2 548.0,115.2 550.0,115.2 552.0,115.2 554.0,115.0 556.0,114.8 558.0,114.5 560.0,114.1 562.0,113.7 564.0,113.2 566.0,112.7 568.0,112.1 570.0,111.5 572.0,110.8 574.0,110.1 576.0,109.4 578.0,108.7 580.0,108.0 582.0,107.3 584.0,106.6 586.0,105.9 588.0,105.2 590.0,104.5 592.0,103.9 594.0,103.3 596.0,102.8 598.0,102.3 600.0,101.9 602.0,101.5 604.0,101.2 606.0,101.0 608.0,100.8 610.0,100.8" fill="none" stroke="var(--c2)" stroke-width="2.2"/>
<polyline points="70.0,228.4 72.0,228.4 74.0,228.4 76.0,228.4 78.0,228.3 80.0,228.3 82.0,228.2 84.0,228.2 86.0,228.1 88.0,228.0 90.0,227.9 92.0,227.8 94.0,227.7 96.0,227.6 98.0,227.5 100.0,227.4 102.0,227.3 104.0,227.1 106.0,227.0 108.0,226.9 110.0,226.7 112.0,226.6 114.0,226.4 116.0,226.3 118.0,226.1 120.0,226.0 122.0,225.8 124.0,225.7 126.0,225.5 128.0,225.4 130.0,225.2 132.0,225.0 134.0,224.9 136.0,224.7 138.0,224.6 140.0,224.4 142.0,224.3 144.0,224.1 146.0,224.0 148.0,223.8 150.0,223.7 152.0,223.5 154.0,223.4 156.0,223.3 158.0,223.1 160.0,223.0 162.0,222.9 164.0,222.8 166.0,222.7 168.0,222.6 170.0,222.5 172.0,222.4 174.0,222.3 176.0,222.2 178.0,222.2 180.0,222.1 182.0,222.1 184.0,222.0 186.0,222.0 188.0,222.0 190.0,222.0 192.0,221.9 194.0,221.8 196.0,221.6 198.0,221.2 200.0,220.8 202.0,220.3 204.0,219.7 206.0,219.1 208.0,218.4 210.0,217.6 212.0,216.8 214.0,216.0 216.0,215.0 218.0,214.1 220.0,213.1 222.0,212.1 224.0,211.1 226.0,210.1 228.0,209.0 230.0,208.0 232.0,207.0 234.0,205.9 236.0,204.9 238.0,203.9 240.0,202.9 242.0,201.9 244.0,201.0 246.0,200.0 248.0,199.2 250.0,198.4 252.0,197.6 254.0,196.9 256.0,196.3 258.0,195.7 260.0,195.2 262.0,194.8 264.0,194.4 266.0,194.2 268.0,194.1 270.0,194.0 272.0,193.7 274.0,193.0 276.0,191.8 278.0,190.3 280.0,188.4 282.0,186.2 284.0,183.9 286.0,181.3 288.0,178.7 290.0,176.0 292.0,173.3 294.0,170.7 296.0,168.1 298.0,165.8 300.0,163.6 302.0,161.7 304.0,160.2 306.0,159.0 308.0,158.3 310.0,158.0 312.0,158.5 314.0,159.9 316.0,162.1 318.0,164.9 320.0,168.2 322.0,171.9 324.0,175.9 326.0,180.0 328.0,184.1 330.0,188.1 332.0,191.8 334.0,195.1 336.0,197.9 338.0,200.1 340.0,201.5 342.0,202.0 344.0,202.1 346.0,202.3 348.0,202.7 350.0,203.1 352.0,203.6 354.0,204.2 356.0,204.8 358.0,205.4 360.0,206.0 362.0,206.5 364.0,206.9 366.0,207.3 368.0,207.5 370.0,207.6 372.0,207.6 374.0,207.5 376.0,207.4 378.0,207.3 380.0,207.1 382.0,206.8 384.0,206.6 386.0,206.3 388.0,206.0 390.0,205.6 392.0,205.2 394.0,204.8 396.0,204.4 398.0,203.9 400.0,203.5 402.0,203.0 404.0,202.5 406.0,201.9 408.0,201.4 410.0,200.8 412.0,200.3 414.0,199.7 416.0,199.1 418.0,198.6 420.0,198.0 422.0,197.4 424.0,196.9 426.0,196.3 428.0,195.7 430.0,195.2 432.0,194.6 434.0,194.1 436.0,193.5 438.0,193.0 440.0,192.5 442.0,192.1 444.0,191.6 446.0,191.2 448.0,190.8 450.0,190.4 452.0,190.0 454.0,189.7 456.0,189.4 458.0,189.2 460.0,188.9 462.0,188.7 464.0,188.6 466.0,188.5 468.0,188.4 470.0,188.4 472.0,188.4 474.0,188.6 476.0,188.7 478.0,189.0 480.0,189.3 482.0,189.7 484.0,190.2 486.0,190.6 488.0,191.2 490.0,191.8 492.0,192.4 494.0,193.1 496.0,193.8 498.0,194.5 500.0,195.2 502.0,196.0 504.0,196.8 506.0,197.6 508.0,198.4 510.0,199.2 512.0,200.0 514.0,200.8 516.0,201.6 518.0,202.4 520.0,203.2 522.0,203.9 524.0,204.6 526.0,205.3 528.0,206.0 530.0,206.6 532.0,207.2 534.0,207.8 536.0,208.2 538.0,208.7 540.0,209.1 542.0,209.4 544.0,209.7 546.0,209.8 548.0,210.0 550.0,210.0 552.0,210.1 554.0,210.2 556.0,210.5 558.0,210.9 560.0,211.4 562.0,211.9 564.0,212.5 566.0,213.2 568.0,214.0 570.0,214.8 572.0,215.6 574.0,216.5 576.0,217.4 578.0,218.3 580.0,219.2 582.0,220.1 584.0,221.0 586.0,221.9 588.0,222.8 590.0,223.6 592.0,224.4 594.0,225.2 596.0,225.9 598.0,226.5 600.0,227.0 602.0,227.5 604.0,227.9 606.0,228.2 608.0,228.3 610.0,228.4" fill="none" stroke="var(--c4)" stroke-width="2.2"/>
<polyline points="70.0,234.8 72.0,234.8 74.0,234.8 76.0,234.8 78.0,234.8 80.0,234.8 82.0,234.8 84.0,234.8 86.0,234.8 88.0,234.8 90.0,234.8 92.0,234.8 94.0,234.8 96.0,234.8 98.0,234.8 100.0,234.8 102.0,234.8 104.0,234.7 106.0,234.7 108.0,234.7 110.0,234.7 112.0,234.7 114.0,234.7 116.0,234.7 118.0,234.7 120.0,234.7 122.0,234.7 124.0,234.7 126.0,234.7 128.0,234.7 130.0,234.7 132.0,234.6 134.0,234.6 136.0,234.6 138.0,234.6 140.0,234.6 142.0,234.6 144.0,234.6 146.0,234.6 148.0,234.6 150.0,234.6 152.0,234.5 154.0,234.5 156.0,234.5 158.0,234.5 160.0,234.5 162.0,234.5 164.0,234.5 166.0,234.5 168.0,234.5 170.0,234.5 172.0,234.4 174.0,234.4 176.0,234.4 178.0,234.4 180.0,234.4 182.0,234.4 184.0,234.4 186.0,234.4 188.0,234.4 190.0,234.3 192.0,234.3 194.0,234.3 196.0,234.3 198.0,234.3 200.0,234.3 202.0,234.3 204.0,234.3 206.0,234.3 208.0,234.3 210.0,234.2 212.0,234.2 214.0,234.2 216.0,234.2 218.0,234.2 220.0,234.2 222.0,234.2 224.0,234.2 226.0,234.2 228.0,234.2 230.0,234.1 232.0,234.1 234.0,234.1 236.0,234.1 238.0,234.1 240.0,234.1 242.0,234.1 244.0,234.1 246.0,234.1 248.0,234.1 250.0,234.1 252.0,234.1 254.0,234.1 256.0,234.1 258.0,234.0 260.0,234.0 262.0,234.0 264.0,234.0 266.0,234.0 268.0,234.0 270.0,234.0 272.0,234.0 274.0,234.0 276.0,234.0 278.0,234.0 280.0,234.0 282.0,234.0 284.0,234.0 286.0,234.0 288.0,234.0 290.0,234.0 292.0,234.0 294.0,233.8 296.0,233.7 298.0,233.4 300.0,233.1 302.0,232.8 304.0,232.4 306.0,232.0 308.0,231.6 310.0,231.2 312.0,230.8 314.0,230.4 316.0,230.0 318.0,229.6 320.0,229.3 322.0,229.0 324.0,228.7 326.0,228.6 328.0,228.4 330.0,228.4 332.0,228.3 334.0,227.9 336.0,227.3 338.0,226.5 340.0,225.6 342.0,224.4 344.0,223.1 346.0,221.7 348.0,220.1 350.0,218.4 352.0,216.7 354.0,214.9 356.0,213.0 358.0,211.1 360.0,209.2 362.0,207.3 364.0,205.4 366.0,203.5 368.0,201.7 370.0,200.0 372.0,198.3 374.0,196.7 376.0,195.3 378.0,194.0 380.0,192.8 382.0,191.9 384.0,191.1 386.0,190.5 388.0,190.1 390.0,190.0 392.0,189.9 394.0,189.8 396.0,189.5 398.0,189.1 400.0,188.6 402.0,188.1 404.0,187.4 406.0,186.7 408.0,185.9 410.0,185.0 412.0,184.1 414.0,183.1 416.0,182.1 418.0,181.0 420.0,179.9 422.0,178.7 424.0,177.6 426.0,176.4 428.0,175.2 430.0,174.0 432.0,172.8 434.0,171.6 436.0,170.4 438.0,169.3 440.0,168.1 442.0,167.0 444.0,165.9 446.0,164.9 448.0,163.9 450.0,163.0 452.0,162.1 454.0,161.3 456.0,160.6 458.0,159.9 460.0,159.4 462.0,158.9 464.0,158.5 466.0,158.2 468.0,158.1 470.0,158.0 472.0,158.1 474.0,158.3 476.0,158.6 478.0,159.0 480.0,159.5 482.0,160.1 484.0,160.8 486.0,161.5 488.0,162.3 490.0,163.2 492.0,164.1 494.0,165.0 496.0,166.0 498.0,167.0 500.0,168.0 502.0,169.0 504.0,170.0 506.0,171.0 508.0,171.9 510.0,172.8 512.0,173.7 514.0,174.5 516.0,175.2 518.0,175.9 520.0,176.5 522.0,177.0 524.0,177.4 526.0,177.7 528.0,177.9 530.0,178.0 532.0,178.2 534.0,178.6 536.0,179.4 538.0,180.4 540.0,181.7 542.0,183.2 544.0,185.0 546.0,186.8 548.0,188.9 550.0,191.1 552.0,193.4 554.0,195.7 556.0,198.2 558.0,200.7 560.0,203.2 562.0,205.7 564.0,208.2 566.0,210.7 568.0,213.0 570.0,215.3 572.0,217.5 574.0,219.6 576.0,221.4 578.0,223.2 580.0,224.7 582.0,226.0 584.0,227.0 586.0,227.8 588.0,228.2 590.0,228.4 592.0,228.6 594.0,229.0 596.0,229.6 598.0,230.4 600.0,231.2 602.0,232.0 604.0,232.8 606.0,233.4 608.0,233.8 610.0,234.0" fill="none" stroke="var(--c5)" stroke-width="2.2"/>
<text class="mc-v" x="314.0" y="60" text-anchor="end" style="fill:var(--c1)">LH surge</text>
<text class="mc-v" x="90.0" y="72" text-anchor="start" style="fill:var(--c2)">FSH recruits follicles</text>
<text class="mc-s" x="490.0" y="104" text-anchor="middle">FSH, LH low: P + E₂ + inhibin A ⊣</text>
<text class="mc-v" x="220.0" y="160" text-anchor="middle" style="fill:var(--c4)">E₂ > ~200 pg/mL × ~50 h</text>
<text class="mc-v" x="220.0" y="173" text-anchor="middle" style="fill:var(--c4)">→ positive feedback</text>
<text class="mc-v" x="556.0" y="166" text-anchor="start" style="fill:var(--c5)">Progesterone</text>
<text class="mc-s" x="556.0" y="179" text-anchor="start">(corpus luteum)</text>
<text class="mc-s" x="470.0" y="228" text-anchor="middle">↑ basal body temp ~0.3–0.5 °C</text>
<text class="mc-s" x="70.0" y="252" text-anchor="middle">d1</text>
<text class="mc-s" x="190.0" y="252" text-anchor="middle">d7</text>
<text class="mc-s" x="330.0" y="252" text-anchor="middle">d14</text>
<text class="mc-s" x="470.0" y="252" text-anchor="middle">d21</text>
<text class="mc-s" x="610.0" y="252" text-anchor="middle">d28</text>
<text class="mc-h" x="64" y="277" text-anchor="end">Ovary</text>
<rect x="70.0" y="262" width="260.0" height="22" rx="0" fill="var(--fill2)" stroke="var(--line)" stroke-width="1"/>
<text class="mc-v" x="200.0" y="277" text-anchor="middle">Follicular (variable length)</text>
<rect x="330.0" y="262" width="280.0" height="22" rx="0" fill="var(--fill5)" stroke="var(--line)" stroke-width="1"/>
<text class="mc-v" x="470.0" y="277" text-anchor="middle">Luteal (fixed ~14 days)</text>
<text class="mc-h" x="64" y="305" text-anchor="end">Uterus</text>
<rect x="70.0" y="290" width="80.0" height="22" rx="0" fill="var(--fill1)" stroke="var(--line)" stroke-width="1"/>
<text class="mc-v" x="110.0" y="305" text-anchor="middle">Menses</text>
<rect x="150.0" y="290" width="180.0" height="22" rx="0" fill="var(--fill3)" stroke="var(--line)" stroke-width="1"/>
<text class="mc-v" x="240.0" y="305" text-anchor="middle">Proliferative (E₂)</text>
<rect x="330.0" y="290" width="280.0" height="22" rx="0" fill="var(--fill4)" stroke="var(--line)" stroke-width="1"/>
<text class="mc-v" x="470.0" y="305" text-anchor="middle">Secretory (P)</text>
<rect x="20" y="322" width="640" height="72" rx="8" fill="var(--paper)" stroke="var(--line)" stroke-width="1"/>
<text class="mc-v" x="30" y="340" text-anchor="start">Feedback switches: early follicular E₂ ⊣ (negative) → late follicular high E₂ (+) → LH surge → luteal P + E₂ ⊣</text>
<text class="mc-v" x="30" y="356" text-anchor="start">GnRH pulses: fast favors LH, slow (progesterone) favors FSH. Inhibin B (granulosa) ⊣ FSH in follicular phase; inhibin A (CL) in luteal.</text>
<text class="mc-v" x="30" y="372" text-anchor="start">No pregnancy → CL regresses (~day 24) → ↓ P and E₂ → spiral artery constriction → menses, and FSH rises again.</text>
<text class="mc-v" x="30" y="388" text-anchor="start">Pregnancy → hCG (LH-like) rescues the CL until the placenta takes over (~8–10 weeks).</text>
</svg>`

export default {
  summary: [
    'Female reproduction runs on the **hypothalamic–pituitary–ovarian axis**: pulsatile **GnRH** (driven by **kisspeptin** neurons) → **FSH and LH** → ovarian **estradiol, progesterone and inhibins**, which feed back. Unlike in men, feedback switches **negative → positive → negative** across the cycle. GnRH pulse **frequency** sorts the output: **fast pulses favor LH, slow pulses (progesterone) favor FSH**.',
    '**Two-cell, two-gonadotropin model**: **theca cells** (LH, cAMP/StAR) make **androstenedione** (they have 17α-hydroxylase/17,20-lyase, no aromatase); androgen diffuses to **granulosa cells**, where **FSH-induced aromatase** converts it to **17β-estradiol**. After ovulation, LH luteinizes both cell types into the **corpus luteum**, which makes **progesterone** (and estradiol, inhibin A).',
    'Estrogens: **estradiol (E2)** ovary, most potent; **estrone (E1)** from adipose aromatization, dominant after menopause; **estriol (E3)** placenta (needs fetal 16α-hydroxylation). Estrogen and progesterone act on **nuclear receptors**; **SERMs** (tamoxifen, raloxifene) are tissue-selective.',
    'Cycle: falling CL hormones → **FSH rises** → recruits follicles → estradiol and **inhibin B** suppress FSH → only the **dominant follicle** (most FSH receptors) survives; FSH induces **LH receptors** on its granulosa cells. **E2 > ~200 pg/mL for ~50 h** → **positive feedback** → **LH surge** → meiosis I completed, ovulation (~36 h later), luteinization. **Progesterone** then suppresses LH/FSH; without **hCG**, the CL dies in ~14 days → menses.',
    'Estrogen: **proliferation** (endometrium, breast ducts), ↑ binding proteins (TBG, SHBG, CBG), ↑ clotting factors (**thrombosis**), ↑ HDL, bone protection, LH surge. Progesterone: **secretory endometrium**, uterine **quiescence**, thick cervical mucus, ↑ basal body temperature, breast lobules. **Combined OCPs** hold steroid levels steady → **no LH surge → no ovulation** (plus thick mucus, thin endometrium).',
  ],
  sections: [
    {
      id: 'hormones',
      title: 'Hormones of female reproduction',
      nodes: [
        { type: 'slide', n: 4, caption: 'Major differences between male and female reproductive systems: continuous vs cyclic gamete release, finite oocyte supply, testosterone vs estrogen/progesterone, negative-only vs negative and positive feedback.', identify: ['Male system', 'Female system', 'Feedback differences'] },
        { type: 'slide', n: 5, caption: 'Female reproductive hormone changes from fetal life through childhood, puberty, the menstrual cycle and pregnancy, with the corresponding ovarian and uterine events.', identify: ['Hypothalamus (GnRH)', 'Pituitary (FSH, LH)', 'Ovary (estrogen, progesterone)', 'Uterus'] },
        {
          type: 'table',
          title: 'Key hormones of female reproduction',
          head: ['Source', 'Hormone', 'Main role'],
          rows: [
            ['Hypothalamus', '**GnRH** (pulsatile)', 'LH and FSH release; pulse frequency selects LH vs FSH'],
            ['Hypothalamus', '**Dopamine**', 'Tonic inhibition of prolactin'],
            ['Posterior pituitary', '**Oxytocin**', 'Labor contractions, milk let-down'],
            ['Anterior pituitary', '**FSH**', 'Follicle growth, granulosa **aromatase**, inhibin B, LH receptor induction'],
            ['Anterior pituitary', '**LH**', 'Theca androgens; **surge → ovulation**; corpus luteum support'],
            ['Anterior pituitary', '**Prolactin**', 'Milk production; suppresses GnRH'],
            ['Ovary', '**Estradiol**', 'Follicular phase, endometrial proliferation, LH surge'],
            ['Ovary (CL)', '**Progesterone**', 'Secretory endometrium, maintains pregnancy'],
            ['Ovary', '**Inhibin B / A, activin**', 'Inhibins ⊣ FSH (B follicular, A luteal); activin ↑ FSH'],
            ['Placenta', '**hCG**', 'LH-like: rescues CL in 1st trimester'],
            ['Placenta', '**hPL (hCS)**', 'GH/prolactin-like: maternal insulin resistance, lipolysis → fuel to fetus'],
          ],
        },
      ],
    },
    {
      id: 'steroids',
      title: 'Ovarian steroid synthesis',
      nodes: [
        {
          type: 'list',
          items: [
            'Cholesterol → **pregnenolone** (StAR + side-chain cleavage; **rate-limiting, LH/cAMP-stimulated**) → **progesterone** (3β-HSD).',
            'Androgens: 17α-hydroxylase/17,20-lyase (P450c17) → DHEA/androstenedione.',
            '**Aromatase (CYP19)** converts androgens to estrogens: **androstenedione → estrone (E1)**; **testosterone → estradiol (E2)**. Aromatase isn’t in the adrenal cortex but is in ovary (granulosa), **adipose**, placenta, brain, bone.',
            '**Estriol (E3)** needs **16α-hydroxylation** of DHEA-S in the **fetal liver**, then placental aromatization → a marker of a healthy **fetoplacental unit** (low in the quad screen with **Down syndrome**).',
          ],
        },
        { type: 'slide', n: 8, caption: 'Female steroid hormones are synthesized from cholesterol: progesterone via 3β-HSD from pregnenolone; estrogens from androgens via aromatase (absent from the adrenal cortex).', identify: ['Cholesterol', 'Pregnenolone', 'Progesterone', 'Androgens', 'Aromatase', 'Estrogens'] },
        { type: 'slide', n: 9, caption: 'Progesterone synthesis: LH → cAMP → StAR moves cholesterol into mitochondria; P450scc makes pregnenolone; 3β-HSD makes progesterone (corpus luteum, placenta).', identify: ['LH', 'cAMP', 'StAR', 'P450scc', '3β-HSD', 'Progesterone'] },
        { type: 'slide', n: 11, caption: 'Three estrogens: estrone (E1, adipose, postmenopausal), 17β-estradiol (E2, ovary, most potent) and estriol (E3, placenta, pregnancy).', identify: ['Estriol (E3)', 'Estrone (E1)', '17β-Estradiol (E2)'] },
        { type: 'slide', n: 12, caption: 'Synthesis of estrogens from androgens by aromatase (CYP19A1): androstenedione → estrone; testosterone → estradiol; estriol requires 16α-hydroxylation.', identify: ['Androstenedione', 'Testosterone', 'Aromatase', 'Estrone', 'Estradiol', 'Estriol'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Which 17β-HSD does what',
          text: 'Slide 13 says estradiol is converted to estrone by **HSD17B3**. Type 3 17β-HSD is the **testis** enzyme (androstenedione → testosterone; deficiency causes 46,XY undervirilization). Estrone ↔ estradiol interconversion uses **HSD17B1** (E1 → E2, activating, in granulosa cells and placenta) and **HSD17B2** (E2 → E1, inactivating, in endometrium and liver). In granulosa cells the main route is androstenedione → estrone (aromatase) → estradiol (HSD17B1).',
          beyondLecture: true,
        },
        { type: 'slide', n: 15, caption: 'Two-cell model: LH drives theca cells to make androgens, which diffuse to granulosa cells, where FSH-stimulated aromatase converts them to estrogen.', identify: ['LH → theca cells', 'Androgens', 'FSH → granulosa cells', 'Aromatase', 'Estrogen'] },
        { type: 'slide', n: 16, caption: 'Follicular phase: theca cells (outside the basal lamina, vascularized) make progesterone and androstenedione under LH; granulosa cells (avascular, inside) convert androstenedione to 17β-estradiol under FSH.', identify: ['Theca externa', 'Theca interna', 'Basal lamina', 'Granulosa cells', 'Antrum', 'Oocyte'] },
        {
          type: 'table',
          title: 'Two-cell model at a glance',
          head: ['', 'Theca cells', 'Granulosa cells'],
          rows: [
            ['Gonadotropin (follicular phase)', '**LH**', '**FSH** (later also LH, after FSH induces LH-R)'],
            ['Key enzymes', 'Side-chain cleavage, 3β-HSD, **17α-hydroxylase/17,20-lyase**', '**Aromatase**, 17β-HSD1 (little 17α-hydroxylase)'],
            ['Blood supply', 'Vascularized (gets LDL cholesterol)', 'Avascular (before ovulation)'],
            ['Output', '**Androstenedione** (to granulosa), some progesterone', '**Estradiol**, inhibin B, AMH (small follicles)'],
            ['After ovulation', 'Theca lutein cells: androgens, progesterone', 'Granulosa lutein cells: progesterone, estradiol, inhibin A'],
          ],
          caption: 'PCOS: high LH:FSH → theca androgen excess; insulin acts with LH on theca and lowers SHBG → hyperandrogenism, anovulation.',
        },
      ],
    },
    {
      id: 'effects',
      title: 'Effects of estrogen and progesterone',
      nodes: [
        { type: 'slide', n: 19, caption: 'Estrogen receptor action: estradiol binds nuclear ERα/ERβ, which dimerize and bind estrogen response elements; SERMs bind the same receptor with tissue-specific agonist or antagonist effects (e.g., tamoxifen antagonist in breast).', identify: ['Estradiol', 'Estrogen receptor', 'Coactivators', 'ERE', 'SERM'] },
        {
          type: 'table',
          title: 'Estrogen vs progesterone',
          head: ['Target', 'Estrogen', 'Progesterone'],
          rows: [
            ['**Endometrium**', '**Proliferation** (glands, stroma, spiral arteries); ↑ progesterone receptors', '**Secretory** transformation; decidualization; ↓ estrogen receptors'],
            ['**Myometrium**', '↑ Contractility, ↑ **oxytocin receptors**, gap junctions', '**Quiescence** (↓ excitability): maintains pregnancy'],
            ['**Cervical mucus**', 'Thin, watery, stretchy (spinnbarkeit), ferning', '**Thick**, scant, hostile to sperm'],
            ['**Breast**', '**Ductal** growth', '**Lobuloalveolar** development'],
            ['**Hypothalamus/pituitary**', 'Negative feedback; **positive** at high sustained levels (LH surge)', 'Negative feedback; slows GnRH pulses; blocks E2 positive feedback'],
            ['**Liver**', '↑ **SHBG, TBG, CBG**, angiotensinogen, **clotting factors** (II, VII, IX, X, fibrinogen), ↑ HDL, ↓ LDL', '↑ LDL, ↓ HDL (androgenic progestins)'],
            ['**Bone**', '↓ Resorption (osteoclast apoptosis), **epiphyseal closure**', '—'],
            ['**Other**', 'Female fat distribution, skin, vaginal epithelium (glycogen, acidic pH)', '↑ **Basal body temperature** (~0.3–0.5 °C), ↓ smooth-muscle tone (GI, ureters), respiratory drive ↑'],
          ],
        },
        { type: 'slide', n: 20, caption: 'Actions of estrogens on target tissues (Lippincott Table 10-2): reproductive tract maturation, secondary sex characteristics, follicle development, feedback, lactation preparation, bone and lipid effects.', identify: ['Uterus/cervix/vagina', 'Breast', 'Feedback', 'Bone', 'LDL'] },
        { type: 'slide', n: 21, caption: 'Systemic effects of estrogen: bone growth and epiphyseal closure, endothelial and lipid effects, increased hepatic binding proteins and clotting factors (thrombosis risk).', identify: ['Bone', 'Endothelium', 'Liver: clotting factors, binding proteins', 'Reproductive organs'] },
        {
          type: 'callout',
          variant: 'note',
          title: '"Cardiovascular protection" needs a caveat',
          text: 'Slide 21 lists cardiovascular protection as an estrogen effect. Endogenous estrogen does improve lipids and endothelial function, and premenopausal women have less CAD. But in the **Women’s Health Initiative**, combined HRT started in older postmenopausal women **increased** coronary events, **stroke, VTE** and breast cancer. HRT is used for **vasomotor symptoms** (lowest dose, shortest time, ideally < 60 y or within 10 years of menopause), **not** for heart protection.',
          beyondLecture: true,
        },
        { type: 'slide', n: 23, caption: 'Actions of progesterone (Lippincott Table 10-3): secretory endometrium, breast development, negative feedback, maintenance of pregnancy (uterine quiescence) and raised basal body temperature.', identify: ['Endometrium', 'Breast', 'Feedback', 'Uterine quiescence', 'Basal body temperature'] },
        { type: 'slide', n: 24, caption: 'Breast effects: estrogen drives ductal growth and prolactin release; progesterone drives lobular development; both rise through pregnancy and block prolactin’s milk-producing effect until delivery.', identify: ['Estrogen', 'Progesterone', 'Prolactin', 'hCG', 'Weeks of pregnancy'] },
        {
          type: 'table',
          title: 'Estrogen/progesterone pharmacology',
          head: ['Drug', 'Action', 'Use / risk'],
          rows: [
            ['**Tamoxifen**', 'SERM: **antagonist in breast**, agonist in **endometrium** and bone', 'ER+ breast cancer; ↑ **endometrial cancer**, VTE'],
            ['**Raloxifene**', 'Antagonist in breast and endometrium, agonist in bone', 'Osteoporosis, breast cancer prevention; VTE, hot flashes'],
            ['**Clomiphene**', 'Hypothalamic ER antagonist → ↑ GnRH, FSH, LH', 'Ovulation induction (PCOS); multiple gestation'],
            ['**Aromatase inhibitors** (anastrozole, letrozole)', 'Block androgen → estrogen', 'Postmenopausal ER+ breast cancer; letrozole for ovulation induction; bone loss'],
            ['**Mifepristone**', 'Progesterone receptor antagonist', 'Medical abortion (with misoprostol)'],
            ['**Leuprolide (continuous)**', 'GnRH agonist → suppression', 'Endometriosis, fibroids, precocious puberty'],
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'axis',
      title: 'Hypothalamic–pituitary–ovarian regulation',
      nodes: [
        { type: 'slide', n: 26, caption: 'Hypothalamic–pituitary–gonadal axis: pulsatile GnRH → FSH and LH → gonadal gametogenesis and sex steroids, which feed back on the hypothalamus and pituitary.', identify: ['Hypothalamus (GnRH)', 'Anterior pituitary (FSH, LH)', 'Ovary', 'Sex hormones', 'Feedback'] },
        {
          type: 'list',
          items: [
            '**GnRH** (decapeptide; t½ 2–4 min) is released in pulses; pulsatility is essential (continuous GnRH **down-regulates** gonadotrophs). Pulse **frequency** sets the ratio: **high frequency → LH**, **low frequency → FSH**.',
            '**Kisspeptin** (KISS1) neurons in the arcuate nucleus/AVPV act on GnRH neurons (KISS1R/GPR54) to start **puberty** and generate pulses; they integrate metabolic status (leptin) and mediate estrogen feedback.',
            '**FSH and LH** share an α subunit with TSH and hCG; specific β subunits. Both act through **Gs/cAMP**.',
            '**Inhibins** (granulosa, CL) selectively suppress **FSH** at the pituitary; **activins** stimulate FSH. **Inhibin B** reflects small antral follicle/granulosa function (follicular phase); **inhibin A** reflects the corpus luteum (luteal phase, placenta; part of the quad screen, ↑ in Down syndrome).',
          ],
        },
        { type: 'slide', n: 29, caption: 'GnRH: pulsatile secretion is critical; low-frequency pulses favor FSH and high-frequency pulses favor LH; estrogen and progesterone (and to a lesser extent inhibins and activins) regulate the axis.', identify: ['Pulsatile GnRH', 'FSH', 'LH', 'Feedback'] },
        { type: 'slide', n: 30, caption: 'Kisspeptin neurons (arcuate nucleus) drive pulsatile GnRH release via KISS1R on GnRH neurons; kisspeptin rises at puberty and integrates energy status.', identify: ['Kisspeptin neurons', 'KISS1R (GPR54)', 'GnRH neuron', 'Median eminence'] },
        { type: 'slide', n: 31, caption: 'Pulsatile LH release: frequent, low-amplitude pulses in the follicular phase (day 9) vs less frequent, larger pulses in the luteal phase (day 17) due to progesterone.', identify: ['Follicular phase pulses', 'Luteal phase pulses'] },
        { type: 'slide', n: 34, caption: 'Activins stimulate and inhibins inhibit pituitary FSH release; inhibin B marks granulosa (follicular) function and inhibin A marks corpus luteum function.', identify: ['Activin', 'Inhibin A', 'Inhibin B', 'FSH'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Inhibin is selective for FSH',
          text: 'Slide 34 says inhibins inhibit "FSH and LH release". Inhibin’s defining action is **selective suppression of FSH** (it antagonizes activin signaling in gonadotrophs); LH is controlled mainly by sex steroids and GnRH pulse frequency. This selectivity is why FSH and LH can diverge (e.g., rising FSH with falling inhibin in perimenopause while LH is still normal).',
          beyondLecture: true,
        },
        { type: 'slide', n: 35, caption: 'Feedback switches: in the follicular phase estrogen exerts negative feedback; at mid-cycle high estrogen switches to positive feedback (LH surge); in the luteal phase estrogen plus progesterone return to negative feedback.', identify: ['Follicular: negative', 'Mid-cycle: positive', 'Luteal: negative'] },
        { type: 'slide', n: 37, caption: 'Mid-cycle: sustained high estradiol (> ~200 pg/mL) up-regulates pituitary GnRH receptors and switches to positive feedback, producing the LH surge and ovulation.', identify: ['Estradiol threshold', 'GnRH pulses', 'LH surge', 'Ovulation'] },
      ],
    },
    {
      id: 'cycle',
      title: 'The menstrual cycle: events in order',
      nodes: [
        { type: 'svg', title: 'Hormone curves across the 28-day cycle', svg: mcSvg },
        { type: 'slide', n: 40, caption: 'The human menstrual cycle as a dialogue between the ovary and the pituitary: changes in FSH, LH, estradiol, progesterone and inhibins across the cycle (events 1–9).', identify: ['FSH', 'LH', 'Estradiol', 'Progesterone', 'Inhibin', 'Events 1–9'] },
        {
          type: 'table',
          title: 'The nine events',
          head: ['#', 'Event', 'Why it happens'],
          rows: [
            ['1', '**Luteolysis** (~day 24): ↓ progesterone, estradiol, inhibin A', 'CL becomes LH-insensitive; no hCG'],
            ['2', '**FSH rises** ~2 days before menses', 'Release from negative feedback; slow GnRH pulses (from luteal progesterone) favor FSH'],
            ['3', '**Recruitment** of a cohort of 2–5-mm antral follicles', 'FSH-dependent growth; low E2 and inhibin B'],
            ['4', '**FSH falls**, LH:FSH ratio slowly rises', 'Rising E2 + inhibin B ⊣ FSH; no progesterone → faster GnRH pulses → LH'],
            ['5', '**Selection** of the dominant follicle; atresia of the rest', 'Only the follicle with most FSH receptors/blood supply survives falling FSH; FSH induces **LH receptors** on its granulosa cells'],
            ['6', '**LH surge** (with smaller FSH surge)', 'E2 > ~200 pg/mL for ~50 h → **positive feedback** (↑ pituitary GnRH receptors, ↑ pulse frequency); a little progesterone enhances it'],
            ['7', '**Ovulation** (~36 h after surge onset), meiosis I completes, **luteinization**', 'LH → prostaglandins, proteases (follicle rupture), granulosa → progesterone'],
            ['8', 'FSH and LH fall to basal levels', 'High progesterone + E2 + inhibin A ⊣; progesterone blocks further positive feedback'],
            ['9', 'CL lifespan ~14 days unless **hCG** rescues it', 'Basal LH needed but CL becomes progressively insensitive'],
          ],
        },
        { type: 'slide', n: 41, caption: 'Event 1: without fertilization the corpus luteum regresses (luteolysis), and progesterone, estrogen and inhibin A fall by about day 24.', identify: ['Corpus luteum regression', '↓ Progesterone', '↓ Estradiol', '↓ Inhibin A'] },
        { type: 'slide', n: 46, caption: 'Event 6: high estradiol from the dominant follicle exerts positive feedback, producing the LH surge (and a smaller FSH surge).', identify: ['Estradiol peak', 'LH surge', 'FSH surge'] },
        { type: 'slide', n: 51, caption: 'Ovarian (follicular, ovulatory, luteal) and uterine (menstrual, proliferative, secretory) cycles aligned: the endometrium prepares for implantation while the ovary releases one secondary oocyte.', identify: ['Follicular phase', 'Ovulation', 'Luteal phase', 'Menstruation', 'Proliferative phase', 'Secretory phase'] },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Cycle pearls',
          items: [
            'The **luteal phase is fixed (~14 days)**; cycle-length variation comes from the **follicular phase**. Ovulation ≈ cycle length − 14.',
            'The oocyte is arrested in **prophase I** from fetal life until the LH surge, then arrests in **metaphase II** until fertilization ("**Pro**-ovulation, **Meta**-fertilization").',
            'Signs of ovulation: LH surge (urine kits), ↑ basal body temperature (progesterone), mittelschmerz, thin stretchy mucus; **day-21 progesterone > 3 ng/mL** confirms ovulation.',
            '**Menopause** (~51 y): follicles depleted → ↓ estradiol and inhibin → **↑↑ FSH** (best marker) and ↑ LH; estrone (adipose) becomes the main estrogen; hot flashes, vaginal atrophy, osteoporosis, ↑ CAD.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'contraception',
      title: 'Hormonal contraception',
      nodes: [
        {
          type: 'list',
          items: [
            '**Combined estrogen–progestin** pills, patches and rings keep sex steroids at a steady level → no FSH rise to recruit follicles and **no estradiol peak → no LH surge → no ovulation** (main mechanism).',
            'Progestin also **thickens cervical mucus** and makes the **endometrium thin/atrophic** (hostile to sperm and implantation).',
            '**Progestin-only** methods (mini-pill, implant, injection, LNG-IUD) rely more on mucus and endometrial effects; implants and depot medroxyprogesterone also suppress ovulation.',
            '**Contraindications to estrogen-containing contraception**: smokers **≥ 35 years**, history of VTE/stroke/MI or thrombophilia, **migraine with aura**, uncontrolled hypertension, breast cancer, active liver disease, < 3 weeks postpartum.',
            'Benefits: ↓ **ovarian and endometrial cancer** risk, regular lighter periods, ↓ acne and hirsutism (↑ SHBG). Risks: **VTE** (estrogen ↑ clotting factors), hypertension, hepatic adenoma.',
          ],
        },
        { type: 'slide', n: 53, caption: 'Ovulation prevention: oral and transdermal contraceptives hold estrogen and/or progesterone levels steady, preventing the dynamic hormone changes and LH surge needed for ovulation.', identify: ['Normal cycle (LH surge)', 'On contraception (flat hormone levels)'] },
        {
          type: 'table',
          title: 'Common menstrual/ovulatory disorders',
          head: ['Disorder', 'Hormones', 'Mechanism / clues'],
          rows: [
            ['**PCOS**', '↑ LH:FSH, ↑ androgens, insulin resistance, ↓ SHBG', 'Oligo/anovulation, hirsutism, acne, polycystic ovaries; unopposed estrogen → endometrial hyperplasia risk'],
            ['**Functional hypothalamic amenorrhea** (athletes, eating disorders, stress)', '↓ GnRH → ↓ LH, FSH, E2', 'Low energy availability (↓ leptin/kisspeptin); bone loss'],
            ['**Hyperprolactinemia**', '↑ PRL ⊣ GnRH', 'Galactorrhea, amenorrhea; check TSH, pregnancy'],
            ['**Primary ovarian insufficiency** / Turner (45,X)', '↓ E2, **↑ FSH, LH**', 'Before 40 y; Turner: streak ovaries, short stature'],
            ['**Asherman syndrome**', 'Normal hormones', 'Intrauterine adhesions after D&C → no withdrawal bleed'],
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'OMM and the female reproductive system',
          items: [
            'Viscerosomatic levels: ovaries **T10–T11**; uterus and cervix **T10–L2** (sympathetic) with parasympathetic **S2–S4** via pelvic splanchnics.',
            'Chapman points (anterior): ovaries just superior to the **pubic tubercles**; uterus along the superior border of the **pubic bone** near the symphysis.',
            'For **primary dysmenorrhea**: lumbosacral inhibition, sacral rocking, pelvic diaphragm release; it reduces pain in some trials as an adjunct to NSAIDs (which reduce PGF₂α). **Exclude pregnancy and ectopic pregnancy** first; avoid direct sacral thrust in pregnancy.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'In the two-cell model, aromatase is located in:',
      choices: [
        { text: 'Granulosa cells, induced by FSH', why: 'Correct.' },
        { text: 'Theca cells, induced by LH', why: 'Theca make androgens.' },
        { text: 'The adrenal cortex', why: 'No aromatase there.' },
        { text: 'The oocyte', why: 'No.' },
        { text: 'Corpus albicans', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Converts theca androgens to estradiol.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which estrogen predominates after menopause?',
      choices: [
        { text: 'Estrone (E1) from adipose aromatization', why: 'Correct.' },
        { text: 'Estradiol (E2)', why: 'Reproductive years.' },
        { text: 'Estriol (E3)', why: 'Pregnancy.' },
        { text: 'Ethinyl estradiol', why: 'Synthetic.' },
        { text: 'DHEA', why: 'Androgen.' },
      ],
      answer: 0,
      explanation: 'Obesity → more estrone → endometrial cancer risk.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'High-frequency GnRH pulses favor release of:',
      choices: [
        { text: 'LH', why: 'Correct.' },
        { text: 'FSH', why: 'Low frequency.' },
        { text: 'Prolactin', why: 'No.' },
        { text: 'Inhibin', why: 'Ovarian.' },
        { text: 'hCG', why: 'Placental.' },
      ],
      answer: 0,
      explanation: 'Progesterone slows pulses → FSH.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'What triggers the mid-cycle LH surge?',
      choices: [
        { text: 'Sustained high estradiol (positive feedback)', why: 'Correct.' },
        { text: 'Falling estradiol', why: 'No.' },
        { text: 'High progesterone', why: 'Blocks positive feedback.' },
        { text: 'Inhibin A', why: 'No.' },
        { text: 'hCG', why: 'No.' },
      ],
      answer: 0,
      explanation: 'E2 > ~200 pg/mL for ~50 h.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Inhibin B is produced by ___ and suppresses ___.',
      choices: [
        { text: 'Granulosa cells of developing follicles; FSH', why: 'Correct.' },
        { text: 'Theca cells; LH', why: 'No.' },
        { text: 'Corpus luteum; LH', why: 'Inhibin A, FSH.' },
        { text: 'Pituitary; GnRH', why: 'No.' },
        { text: 'Placenta; prolactin', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Inhibin A comes from the CL.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which hormone causes the rise in basal body temperature after ovulation?',
      choices: [
        { text: 'Progesterone', why: 'Correct.' },
        { text: 'Estradiol', why: 'No.' },
        { text: 'LH', why: 'No.' },
        { text: 'FSH', why: 'No.' },
        { text: 'Prolactin', why: 'No.' },
      ],
      answer: 0,
      explanation: '~0.3–0.5 °C rise.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Which phase of the menstrual cycle is relatively constant in length?',
      choices: [
        { text: 'Luteal phase (~14 days)', why: 'Correct.' },
        { text: 'Follicular phase', why: 'Variable.' },
        { text: 'Menstrual phase', why: 'Variable.' },
        { text: 'Proliferative phase', why: 'Variable.' },
        { text: 'All phases equally', why: 'No.' },
      ],
      answer: 0,
      explanation: 'CL lifespan ~14 days.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Estrogen increases the risk of venous thrombosis by:',
      choices: [
        { text: 'Increasing hepatic synthesis of clotting factors', why: 'Correct.' },
        { text: 'Increasing protein S', why: 'Decreases it.' },
        { text: 'Decreasing fibrinogen', why: 'No.' },
        { text: 'Inhibiting platelets', why: 'No.' },
        { text: 'Increasing antithrombin', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Plus ↓ protein S, activated protein C resistance.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Progesterone’s effect on cervical mucus is to make it:',
      choices: [
        { text: 'Thick and hostile to sperm', why: 'Correct.' },
        { text: 'Thin and watery', why: 'Estrogen.' },
        { text: 'Ferning', why: 'Estrogen.' },
        { text: 'Alkaline and abundant', why: 'Estrogen.' },
        { text: 'Unchanged', why: 'No.' },
      ],
      answer: 0,
      explanation: 'A mechanism of progestin contraception.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'The corpus luteum is rescued in early pregnancy by:',
      choices: [
        { text: 'hCG acting on LH receptors', why: 'Correct.' },
        { text: 'FSH', why: 'No.' },
        { text: 'Prolactin', why: 'No.' },
        { text: 'hPL', why: 'No.' },
        { text: 'Oxytocin', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Until the placenta makes progesterone (~8–10 wk).',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Kisspeptin acts on:',
      choices: [
        { text: 'GnRH neurons via KISS1R (GPR54)', why: 'Correct.' },
        { text: 'Granulosa cells', why: 'No.' },
        { text: 'Gonadotrophs directly', why: 'Mainly GnRH neurons.' },
        { text: 'Lactotrophs', why: 'No.' },
        { text: 'Theca cells', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Triggers puberty.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Combined oral contraceptives prevent pregnancy primarily by:',
      choices: [
        { text: 'Preventing the LH surge and ovulation', why: 'Correct.' },
        { text: 'Killing sperm', why: 'No.' },
        { text: 'Increasing FSH', why: 'Suppress it.' },
        { text: 'Blocking implantation only', why: 'Secondary.' },
        { text: 'Stimulating the corpus luteum', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Steady steroids → no positive feedback.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem: 'A 24-year-old has irregular cycles (every 45–90 days), hirsutism and acne. BMI 32; LH:FSH 3:1; total testosterone mildly high; ultrasound shows many peripheral follicles. Mechanism of the hyperandrogenism?',
      choices: [
        { text: 'High LH and insulin drive theca androgen production; low SHBG raises free testosterone', why: 'Correct. PCOS.' },
        { text: 'Adrenal 21-hydroxylase deficiency', why: 'Check 17-OHP, but this pattern is PCOS.' },
        { text: 'Androgen-secreting tumor', why: 'Very high testosterone, rapid virilization.' },
        { text: 'Hyperprolactinemia', why: 'No.' },
        { text: 'Aromatase excess', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Treat with weight loss, OCPs, metformin; letrozole for ovulation.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c2',
      stem: 'A 52-year-old with 10 months of no periods has hot flashes and vaginal dryness. Which lab pattern is expected?',
      choices: [
        { text: 'High FSH, high LH, low estradiol, low inhibin', why: 'Correct.' },
        { text: 'Low FSH, low LH, low estradiol', why: 'Hypothalamic.' },
        { text: 'High prolactin', why: 'No.' },
        { text: 'High estradiol, low FSH', why: 'No.' },
        { text: 'High hCG', why: 'Pregnancy.' },
      ],
      answer: 0,
      explanation: 'Follicle depletion removes negative feedback.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem: 'A 19-year-old cross-country runner (BMI 17.5) has had no periods for 8 months. Pregnancy test negative; LH, FSH and estradiol low; prolactin and TSH normal. What’s the main long-term risk?',
      choices: [
        { text: 'Low bone density/stress fractures from hypoestrogenism', why: 'Correct.' },
        { text: 'Endometrial hyperplasia', why: 'Needs unopposed estrogen.' },
        { text: 'Ovarian cancer', why: 'No.' },
        { text: 'Hirsutism', why: 'No.' },
        { text: 'Galactorrhea', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Functional hypothalamic amenorrhea (female athlete triad/RED-S).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem: 'A 36-year-old who smokes a pack a day and has migraines with aura asks for combined oral contraceptives. Best response?',
      choices: [
        { text: 'Avoid estrogen-containing methods; offer progestin-only or copper IUD', why: 'Correct.' },
        { text: 'Combined OCPs are fine', why: 'High stroke/VTE risk.' },
        { text: 'Combined patch instead', why: 'Still estrogen.' },
        { text: 'Vaginal ring instead', why: 'Still estrogen.' },
        { text: 'No contraception is safe', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Smoking ≥ 35 and migraine with aura are contraindications.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c5',
      stem: 'A woman with 35-day cycles wants to time intercourse. On what day does she most likely ovulate?',
      choices: [
        { text: 'Day 21', why: 'Correct. 35 − 14.' },
        { text: 'Day 14', why: 'Only for 28-day cycles.' },
        { text: 'Day 28', why: 'No.' },
        { text: 'Day 7', why: 'No.' },
        { text: 'Day 17', why: 'No.' },
      ],
      answer: 0,
      explanation: 'The luteal phase is fixed at ~14 days.',
      omm: false,
    },
    {
      id: 'c6',
      stem: 'A 55-year-old on tamoxifen for ER+ breast cancer has postmenopausal bleeding. Endometrial thickness is 14 mm. Mechanism?',
      choices: [
        { text: 'Tamoxifen acts as an estrogen agonist in the endometrium', why: 'Correct.' },
        { text: 'Tamoxifen blocks progesterone', why: 'No.' },
        { text: 'Tamoxifen increases FSH', why: 'Not the cause.' },
        { text: 'Aromatase induction', why: 'No.' },
        { text: 'Normal postmenopausal finding', why: 'Needs biopsy.' },
      ],
      answer: 0,
      explanation: 'Endometrial biopsy to exclude cancer.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem: 'A 16-year-old girl has short stature, webbed neck, absent breast development and primary amenorrhea. FSH and LH are high. Diagnosis?',
      choices: [
        { text: 'Turner syndrome (45,X) with ovarian failure', why: 'Correct.' },
        { text: 'Kallmann syndrome', why: 'Low FSH/LH.' },
        { text: 'Androgen insensitivity', why: 'Breasts present.' },
        { text: 'Constitutional delay', why: 'FSH/LH low-normal.' },
        { text: 'PCOS', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Streak ovaries; check for bicuspid aortic valve, coarctation.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem: 'A 20-year-old has crampy lower abdominal pain on the first 2 days of each period since menarche. Pelvic exam and pregnancy test are normal. She has lumbosacral tissue texture changes and a tender sacrum. Best plan?',
      choices: [
        { text: 'NSAIDs ± OCPs, with lumbosacral OMT (sacral inhibition, pelvic diaphragm release) as adjunct', why: 'Correct.' },
        { text: 'Immediate laparoscopy', why: 'Primary dysmenorrhea; not first-line.' },
        { text: 'HVLA thrust to the sacrum as sole therapy', why: 'Adjunct only.' },
        { text: 'Opioids monthly', why: 'No.' },
        { text: 'No treatment; normal', why: 'Treatable.' },
      ],
      answer: 0,
      explanation: 'Primary dysmenorrhea is driven by endometrial PGF₂α.',
      omm: true,
      beyondLecture: true,
    },
  ],
}
