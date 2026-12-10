// Source: FMM2/Physiology_export (1).zip › Cardiac and Vascular Curves.pptx — Robert A. Johnson, PhD (46 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const curvesSvg = `<svg viewBox="0 0 680 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Combined cardiac and vascular function curves, plotted as cardiac output or venous return against central venous pressure. The single intersection gives the operating cardiac output and CVP. Increased contractility raises the cardiac curve: CO rises, CVP falls. Heart failure lowers it: CO falls, CVP rises. Volume expansion or venoconstriction shifts the vascular curve right in parallel (higher mean systemic filling pressure): CO and CVP both rise. Blood loss shifts it left: both fall. Arteriolar constriction lowers the cardiac curve (afterload) and rotates the vascular curve counterclockwise about the same x-intercept: CO falls with little CVP change. Arteriolar dilation does the opposite: CO rises with little CVP change.">
<style>
.vc-t{fill:var(--ink);font-size:13px;font-weight:700}
.vc-n{fill:var(--ink);font-size:11px;font-weight:700}
.vc-s{fill:var(--muted);font-size:10px}
.vc-r{fill:var(--ink);font-size:11px;font-weight:700}
</style>
<text class="vc-t" x="340" y="16" text-anchor="middle">One intersection = the operating CO and CVP</text>
<text class="vc-n" x="93" y="34" text-anchor="middle">Baseline</text>
<line x1="28" y1="50" x2="28" y2="140" stroke="var(--line)"/><line x1="28" y1="140" x2="160" y2="140" stroke="var(--line)"/>
<text class="vc-s" x="28" y="152" text-anchor="middle">0</text>
<text class="vc-s" x="93" y="152" text-anchor="middle">4</text>
<text class="vc-s" x="158" y="152" text-anchor="middle">8</text>
<text class="vc-s" x="22" y="143" text-anchor="end">0</text>
<text class="vc-s" x="22" y="98" text-anchor="end">5</text>
<text class="vc-s" x="22" y="53" text-anchor="end">10</text>
<path d="M28.0,140.0 L29.6,136.1 L31.2,132.4 L32.9,128.9 L34.5,125.6 L36.1,122.5 L37.8,119.6 L39.4,116.9 L41.0,114.3 L42.6,111.8 L44.2,109.5 L45.9,107.4 L47.5,105.4 L49.1,103.4 L50.8,101.6 L52.4,99.9 L54.0,98.3 L55.6,96.8 L57.2,95.4 L58.9,94.1 L60.5,92.8 L62.1,91.6 L63.8,90.5 L65.4,89.5 L67.0,88.5 L68.6,87.6 L70.2,86.7 L71.9,85.9 L73.5,85.1 L75.1,84.3 L76.8,83.7 L78.4,83.0 L80.0,82.4 L81.6,81.8 L83.2,81.3 L84.9,80.8 L86.5,80.3 L88.1,79.8 L89.8,79.4 L91.4,79.0 L93.0,78.6 L94.6,78.3 L96.2,77.9 L97.9,77.6 L99.5,77.3 L101.1,77.0 L102.8,76.8 L104.4,76.5 L106.0,76.3 L107.6,76.1 L109.2,75.9 L110.9,75.7 L112.5,75.5 L114.1,75.3 L115.8,75.1 L117.4,75.0 L119.0,74.8 L120.6,74.7 L122.2,74.6 L123.9,74.5 L125.5,74.3 L127.1,74.2 L128.8,74.1 L130.4,74.0 L132.0,74.0 L133.6,73.9 L135.2,73.8 L136.9,73.7 L138.5,73.6 L140.1,73.6 L141.8,73.5 L143.4,73.5 L145.0,73.4 L146.6,73.3 L148.2,73.3 L149.9,73.2 L151.5,73.2 L153.1,73.2 L154.8,73.1 L156.4,73.1 L158.0,73.1" fill="none" stroke="var(--c1)" stroke-width="2.5"/>
<path d="M28.0,77.0 L29.6,77.0 L31.2,77.0 L32.9,77.0 L34.5,77.0 L36.1,77.0 L37.8,77.0 L39.4,77.0 L41.0,77.0 L42.6,77.0 L44.2,77.0 L45.9,78.0 L47.5,79.1 L49.1,80.2 L50.8,81.2 L52.4,82.2 L54.0,83.3 L55.6,84.3 L57.2,85.4 L58.9,86.5 L60.5,87.5 L62.1,88.5 L63.8,89.6 L65.4,90.7 L67.0,91.7 L68.6,92.8 L70.2,93.8 L71.9,94.8 L73.5,95.9 L75.1,97.0 L76.8,98.0 L78.4,99.1 L80.0,100.1 L81.6,101.1 L83.2,102.2 L84.9,103.2 L86.5,104.3 L88.1,105.3 L89.8,106.4 L91.4,107.5 L93.0,108.5 L94.6,109.5 L96.2,110.6 L97.9,111.7 L99.5,112.7 L101.1,113.8 L102.8,114.8 L104.4,115.8 L106.0,116.9 L107.6,118.0 L109.2,119.0 L110.9,120.0 L112.5,121.1 L114.1,122.2 L115.8,123.2 L117.4,124.2 L119.0,125.3 L120.6,126.4 L122.2,127.4 L123.9,128.4 L125.5,129.5 L127.1,130.5 L128.8,131.6 L130.4,132.7 L132.0,133.7 L133.6,134.8 L135.2,135.8 L136.9,136.8 L138.5,137.9 L140.1,139.0 L141.8,140.0 L143.4,140.0 L145.0,140.0 L146.6,140.0 L148.2,140.0 L149.9,140.0 L151.5,140.0 L153.1,140.0 L154.8,140.0 L156.4,140.0 L158.0,140.0" fill="none" stroke="var(--c3)" stroke-width="2.5"/>
<circle cx="64.4" cy="90.1" r="4.5" fill="var(--ink)"/>
<text class="vc-r" x="93" y="168" text-anchor="middle">CO 5 · CVP 2 (equilibrium)</text>
<text class="vc-n" x="263" y="34" text-anchor="middle">↑ Contractility</text>
<line x1="198" y1="50" x2="198" y2="140" stroke="var(--line)"/><line x1="198" y1="140" x2="330" y2="140" stroke="var(--line)"/>
<text class="vc-s" x="198" y="152" text-anchor="middle">0</text>
<text class="vc-s" x="263" y="152" text-anchor="middle">4</text>
<text class="vc-s" x="328" y="152" text-anchor="middle">8</text>
<text class="vc-s" x="192" y="143" text-anchor="end">0</text>
<text class="vc-s" x="192" y="98" text-anchor="end">5</text>
<text class="vc-s" x="192" y="53" text-anchor="end">10</text>
<path d="M198.0,140.0 L199.6,136.1 L201.2,132.4 L202.9,128.9 L204.5,125.6 L206.1,122.5 L207.8,119.6 L209.4,116.9 L211.0,114.3 L212.6,111.8 L214.2,109.5 L215.9,107.4 L217.5,105.4 L219.1,103.4 L220.8,101.6 L222.4,99.9 L224.0,98.3 L225.6,96.8 L227.2,95.4 L228.9,94.1 L230.5,92.8 L232.1,91.6 L233.8,90.5 L235.4,89.5 L237.0,88.5 L238.6,87.6 L240.2,86.7 L241.9,85.9 L243.5,85.1 L245.1,84.3 L246.8,83.7 L248.4,83.0 L250.0,82.4 L251.6,81.8 L253.2,81.3 L254.9,80.8 L256.5,80.3 L258.1,79.8 L259.8,79.4 L261.4,79.0 L263.0,78.6 L264.6,78.3 L266.2,77.9 L267.9,77.6 L269.5,77.3 L271.1,77.0 L272.8,76.8 L274.4,76.5 L276.0,76.3 L277.6,76.1 L279.2,75.9 L280.9,75.7 L282.5,75.5 L284.1,75.3 L285.8,75.1 L287.4,75.0 L289.0,74.8 L290.6,74.7 L292.2,74.6 L293.9,74.5 L295.5,74.3 L297.1,74.2 L298.8,74.1 L300.4,74.0 L302.0,74.0 L303.6,73.9 L305.2,73.8 L306.9,73.7 L308.5,73.6 L310.1,73.6 L311.8,73.5 L313.4,73.5 L315.0,73.4 L316.6,73.3 L318.2,73.3 L319.9,73.2 L321.5,73.2 L323.1,73.2 L324.8,73.1 L326.4,73.1 L328.0,73.1" fill="none" stroke="var(--c1)" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.7"/>
<path d="M198.0,140.0 L199.6,132.3 L201.2,125.2 L202.9,118.7 L204.5,112.8 L206.1,107.4 L207.8,102.4 L209.4,97.9 L211.0,93.8 L212.6,90.0 L214.2,86.6 L215.9,83.4 L217.5,80.6 L219.1,77.9 L220.8,75.5 L222.4,73.3 L224.0,71.3 L225.6,69.5 L227.2,67.8 L228.9,66.3 L230.5,64.9 L232.1,63.6 L233.8,62.4 L235.4,61.4 L237.0,60.4 L238.6,59.5 L240.2,58.7 L241.9,57.9 L243.5,57.2 L245.1,56.6 L246.8,56.0 L248.4,55.5 L250.0,55.1 L251.6,54.6 L253.2,54.2 L254.9,53.9 L256.5,53.5 L258.1,53.2 L259.8,52.9 L261.4,52.7 L263.0,52.5 L264.6,52.2 L266.2,52.1 L267.9,51.9 L269.5,51.7 L271.1,51.6 L272.8,51.4 L274.4,51.3 L276.0,51.2 L277.6,51.1 L279.2,51.0 L280.9,50.9 L282.5,50.8 L284.1,50.8 L285.8,50.7 L287.4,50.6 L289.0,50.6 L290.6,50.5 L292.2,50.5 L293.9,50.4 L295.5,50.4 L297.1,50.4 L298.8,50.3 L300.4,50.3 L302.0,50.3 L303.6,50.3 L305.2,50.2 L306.9,50.2 L308.5,50.2 L310.1,50.2 L311.8,50.2 L313.4,50.2 L315.0,50.1 L316.6,50.1 L318.2,50.1 L319.9,50.1 L321.5,50.1 L323.1,50.1 L324.8,50.1 L326.4,50.1 L328.0,50.1" fill="none" stroke="var(--c1)" stroke-width="2.5"/>
<path d="M198.0,77.0 L199.6,77.0 L201.2,77.0 L202.9,77.0 L204.5,77.0 L206.1,77.0 L207.8,77.0 L209.4,77.0 L211.0,77.0 L212.6,77.0 L214.2,77.0 L215.9,78.0 L217.5,79.1 L219.1,80.2 L220.8,81.2 L222.4,82.2 L224.0,83.3 L225.6,84.3 L227.2,85.4 L228.9,86.5 L230.5,87.5 L232.1,88.5 L233.8,89.6 L235.4,90.7 L237.0,91.7 L238.6,92.8 L240.2,93.8 L241.9,94.8 L243.5,95.9 L245.1,97.0 L246.8,98.0 L248.4,99.1 L250.0,100.1 L251.6,101.1 L253.2,102.2 L254.9,103.2 L256.5,104.3 L258.1,105.3 L259.8,106.4 L261.4,107.5 L263.0,108.5 L264.6,109.5 L266.2,110.6 L267.9,111.7 L269.5,112.7 L271.1,113.8 L272.8,114.8 L274.4,115.8 L276.0,116.9 L277.6,118.0 L279.2,119.0 L280.9,120.0 L282.5,121.1 L284.1,122.2 L285.8,123.2 L287.4,124.2 L289.0,125.3 L290.6,126.4 L292.2,127.4 L293.9,128.4 L295.5,129.5 L297.1,130.5 L298.8,131.6 L300.4,132.7 L302.0,133.7 L303.6,134.8 L305.2,135.8 L306.9,136.8 L308.5,137.9 L310.1,139.0 L311.8,140.0 L313.4,140.0 L315.0,140.0 L316.6,140.0 L318.2,140.0 L319.9,140.0 L321.5,140.0 L323.1,140.0 L324.8,140.0 L326.4,140.0 L328.0,140.0" fill="none" stroke="var(--c3)" stroke-width="2.5"/>
<circle cx="218.2" cy="79.5" r="4.5" fill="var(--ink)"/>
<circle cx="234.4" cy="90.1" r="3.5" fill="none" stroke="var(--muted)" stroke-width="1.5"/>
<text class="vc-r" x="263" y="168" text-anchor="middle">CO ↑ · CVP ↓</text>
<text class="vc-n" x="433" y="34" text-anchor="middle">Heart failure</text>
<line x1="368" y1="50" x2="368" y2="140" stroke="var(--line)"/><line x1="368" y1="140" x2="500" y2="140" stroke="var(--line)"/>
<text class="vc-s" x="368" y="152" text-anchor="middle">0</text>
<text class="vc-s" x="433" y="152" text-anchor="middle">4</text>
<text class="vc-s" x="498" y="152" text-anchor="middle">8</text>
<text class="vc-s" x="362" y="143" text-anchor="end">0</text>
<text class="vc-s" x="362" y="98" text-anchor="end">5</text>
<text class="vc-s" x="362" y="53" text-anchor="end">10</text>
<path d="M368.0,140.0 L369.6,136.1 L371.2,132.4 L372.9,128.9 L374.5,125.6 L376.1,122.5 L377.8,119.6 L379.4,116.9 L381.0,114.3 L382.6,111.8 L384.2,109.5 L385.9,107.4 L387.5,105.4 L389.1,103.4 L390.8,101.6 L392.4,99.9 L394.0,98.3 L395.6,96.8 L397.2,95.4 L398.9,94.1 L400.5,92.8 L402.1,91.6 L403.8,90.5 L405.4,89.5 L407.0,88.5 L408.6,87.6 L410.2,86.7 L411.9,85.9 L413.5,85.1 L415.1,84.3 L416.8,83.7 L418.4,83.0 L420.0,82.4 L421.6,81.8 L423.2,81.3 L424.9,80.8 L426.5,80.3 L428.1,79.8 L429.8,79.4 L431.4,79.0 L433.0,78.6 L434.6,78.3 L436.2,77.9 L437.9,77.6 L439.5,77.3 L441.1,77.0 L442.8,76.8 L444.4,76.5 L446.0,76.3 L447.6,76.1 L449.2,75.9 L450.9,75.7 L452.5,75.5 L454.1,75.3 L455.8,75.1 L457.4,75.0 L459.0,74.8 L460.6,74.7 L462.2,74.6 L463.9,74.5 L465.5,74.3 L467.1,74.2 L468.8,74.1 L470.4,74.0 L472.0,74.0 L473.6,73.9 L475.2,73.8 L476.9,73.7 L478.5,73.6 L480.1,73.6 L481.8,73.5 L483.4,73.5 L485.0,73.4 L486.6,73.3 L488.2,73.3 L489.9,73.2 L491.5,73.2 L493.1,73.2 L494.8,73.1 L496.4,73.1 L498.0,73.1" fill="none" stroke="var(--c1)" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.7"/>
<path d="M368.0,140.0 L369.6,138.5 L371.2,137.0 L372.9,135.5 L374.5,134.1 L376.1,132.8 L377.8,131.5 L379.4,130.2 L381.0,129.0 L382.6,127.8 L384.2,126.7 L385.9,125.6 L387.5,124.6 L389.1,123.6 L390.8,122.6 L392.4,121.6 L394.0,120.7 L395.6,119.8 L397.2,119.0 L398.9,118.1 L400.5,117.3 L402.1,116.6 L403.8,115.8 L405.4,115.1 L407.0,114.4 L408.6,113.8 L410.2,113.1 L411.9,112.5 L413.5,111.9 L415.1,111.3 L416.8,110.7 L418.4,110.2 L420.0,109.7 L421.6,109.2 L423.2,108.7 L424.9,108.2 L426.5,107.8 L428.1,107.3 L429.8,106.9 L431.4,106.5 L433.0,106.1 L434.6,105.7 L436.2,105.3 L437.9,105.0 L439.5,104.6 L441.1,104.3 L442.8,104.0 L444.4,103.7 L446.0,103.4 L447.6,103.1 L449.2,102.8 L450.9,102.6 L452.5,102.3 L454.1,102.0 L455.8,101.8 L457.4,101.6 L459.0,101.3 L460.6,101.1 L462.2,100.9 L463.9,100.7 L465.5,100.5 L467.1,100.3 L468.8,100.1 L470.4,100.0 L472.0,99.8 L473.6,99.6 L475.2,99.5 L476.9,99.3 L478.5,99.2 L480.1,99.0 L481.8,98.9 L483.4,98.7 L485.0,98.6 L486.6,98.5 L488.2,98.4 L489.9,98.3 L491.5,98.1 L493.1,98.0 L494.8,97.9 L496.4,97.8 L498.0,97.7" fill="none" stroke="var(--c1)" stroke-width="2.5"/>
<path d="M368.0,77.0 L369.6,77.0 L371.2,77.0 L372.9,77.0 L374.5,77.0 L376.1,77.0 L377.8,77.0 L379.4,77.0 L381.0,77.0 L382.6,77.0 L384.2,77.0 L385.9,78.0 L387.5,79.1 L389.1,80.2 L390.8,81.2 L392.4,82.2 L394.0,83.3 L395.6,84.3 L397.2,85.4 L398.9,86.5 L400.5,87.5 L402.1,88.5 L403.8,89.6 L405.4,90.7 L407.0,91.7 L408.6,92.8 L410.2,93.8 L411.9,94.8 L413.5,95.9 L415.1,97.0 L416.8,98.0 L418.4,99.1 L420.0,100.1 L421.6,101.1 L423.2,102.2 L424.9,103.2 L426.5,104.3 L428.1,105.3 L429.8,106.4 L431.4,107.5 L433.0,108.5 L434.6,109.5 L436.2,110.6 L437.9,111.7 L439.5,112.7 L441.1,113.8 L442.8,114.8 L444.4,115.8 L446.0,116.9 L447.6,118.0 L449.2,119.0 L450.9,120.0 L452.5,121.1 L454.1,122.2 L455.8,123.2 L457.4,124.2 L459.0,125.3 L460.6,126.4 L462.2,127.4 L463.9,128.4 L465.5,129.5 L467.1,130.5 L468.8,131.6 L470.4,132.7 L472.0,133.7 L473.6,134.8 L475.2,135.8 L476.9,136.8 L478.5,137.9 L480.1,139.0 L481.8,140.0 L483.4,140.0 L485.0,140.0 L486.6,140.0 L488.2,140.0 L489.9,140.0 L491.5,140.0 L493.1,140.0 L494.8,140.0 L496.4,140.0 L498.0,140.0" fill="none" stroke="var(--c3)" stroke-width="2.5"/>
<circle cx="430.2" cy="106.8" r="4.5" fill="var(--ink)"/>
<circle cx="404.4" cy="90.1" r="3.5" fill="none" stroke="var(--muted)" stroke-width="1.5"/>
<text class="vc-r" x="433" y="168" text-anchor="middle">CO ↓ · CVP ↑</text>
<text class="vc-n" x="603" y="34" text-anchor="middle">Volume ↑ / venoconstriction</text>
<line x1="538" y1="50" x2="538" y2="140" stroke="var(--line)"/><line x1="538" y1="140" x2="670" y2="140" stroke="var(--line)"/>
<text class="vc-s" x="538" y="152" text-anchor="middle">0</text>
<text class="vc-s" x="603" y="152" text-anchor="middle">4</text>
<text class="vc-s" x="668" y="152" text-anchor="middle">8</text>
<text class="vc-s" x="532" y="143" text-anchor="end">0</text>
<text class="vc-s" x="532" y="98" text-anchor="end">5</text>
<text class="vc-s" x="532" y="53" text-anchor="end">10</text>
<path d="M538.0,77.0 L539.6,77.0 L541.2,77.0 L542.9,77.0 L544.5,77.0 L546.1,77.0 L547.8,77.0 L549.4,77.0 L551.0,77.0 L552.6,77.0 L554.2,77.0 L555.9,78.0 L557.5,79.1 L559.1,80.2 L560.8,81.2 L562.4,82.2 L564.0,83.3 L565.6,84.3 L567.2,85.4 L568.9,86.5 L570.5,87.5 L572.1,88.5 L573.8,89.6 L575.4,90.7 L577.0,91.7 L578.6,92.8 L580.2,93.8 L581.9,94.8 L583.5,95.9 L585.1,97.0 L586.8,98.0 L588.4,99.1 L590.0,100.1 L591.6,101.1 L593.2,102.2 L594.9,103.2 L596.5,104.3 L598.1,105.3 L599.8,106.4 L601.4,107.5 L603.0,108.5 L604.6,109.5 L606.2,110.6 L607.9,111.7 L609.5,112.7 L611.1,113.8 L612.8,114.8 L614.4,115.8 L616.0,116.9 L617.6,118.0 L619.2,119.0 L620.9,120.0 L622.5,121.1 L624.1,122.2 L625.8,123.2 L627.4,124.2 L629.0,125.3 L630.6,126.4 L632.2,127.4 L633.9,128.4 L635.5,129.5 L637.1,130.5 L638.8,131.6 L640.4,132.7 L642.0,133.7 L643.6,134.8 L645.2,135.8 L646.9,136.8 L648.5,137.9 L650.1,139.0 L651.8,140.0 L653.4,140.0 L655.0,140.0 L656.6,140.0 L658.2,140.0 L659.9,140.0 L661.5,140.0 L663.1,140.0 L664.8,140.0 L666.4,140.0 L668.0,140.0" fill="none" stroke="var(--c3)" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.7"/>
<path d="M538.0,140.0 L539.6,136.1 L541.2,132.4 L542.9,128.9 L544.5,125.6 L546.1,122.5 L547.8,119.6 L549.4,116.9 L551.0,114.3 L552.6,111.8 L554.2,109.5 L555.9,107.4 L557.5,105.4 L559.1,103.4 L560.8,101.6 L562.4,99.9 L564.0,98.3 L565.6,96.8 L567.2,95.4 L568.9,94.1 L570.5,92.8 L572.1,91.6 L573.8,90.5 L575.4,89.5 L577.0,88.5 L578.6,87.6 L580.2,86.7 L581.9,85.9 L583.5,85.1 L585.1,84.3 L586.8,83.7 L588.4,83.0 L590.0,82.4 L591.6,81.8 L593.2,81.3 L594.9,80.8 L596.5,80.3 L598.1,79.8 L599.8,79.4 L601.4,79.0 L603.0,78.6 L604.6,78.3 L606.2,77.9 L607.9,77.6 L609.5,77.3 L611.1,77.0 L612.8,76.8 L614.4,76.5 L616.0,76.3 L617.6,76.1 L619.2,75.9 L620.9,75.7 L622.5,75.5 L624.1,75.3 L625.8,75.1 L627.4,75.0 L629.0,74.8 L630.6,74.7 L632.2,74.6 L633.9,74.5 L635.5,74.3 L637.1,74.2 L638.8,74.1 L640.4,74.0 L642.0,74.0 L643.6,73.9 L645.2,73.8 L646.9,73.7 L648.5,73.6 L650.1,73.6 L651.8,73.5 L653.4,73.5 L655.0,73.4 L656.6,73.3 L658.2,73.3 L659.9,73.2 L661.5,73.2 L663.1,73.2 L664.8,73.1 L666.4,73.1 L668.0,73.1" fill="none" stroke="var(--c1)" stroke-width="2.5"/>
<path d="M538.0,56.0 L539.6,56.0 L541.2,56.0 L542.9,56.0 L544.5,56.0 L546.1,56.0 L547.8,56.0 L549.4,56.0 L551.0,56.0 L552.6,56.0 L554.2,56.0 L555.9,57.0 L557.5,58.1 L559.1,59.1 L560.8,60.2 L562.4,61.2 L564.0,62.3 L565.6,63.3 L567.2,64.4 L568.9,65.5 L570.5,66.5 L572.1,67.5 L573.8,68.6 L575.4,69.6 L577.0,70.7 L578.6,71.8 L580.2,72.8 L581.9,73.8 L583.5,74.9 L585.1,75.9 L586.8,77.0 L588.4,78.0 L590.0,79.1 L591.6,80.2 L593.2,81.2 L594.9,82.2 L596.5,83.3 L598.1,84.3 L599.8,85.4 L601.4,86.4 L603.0,87.5 L604.6,88.5 L606.2,89.6 L607.9,90.6 L609.5,91.7 L611.1,92.8 L612.8,93.8 L614.4,94.8 L616.0,95.9 L617.6,97.0 L619.2,98.0 L620.9,99.0 L622.5,100.1 L624.1,101.1 L625.8,102.2 L627.4,103.2 L629.0,104.3 L630.6,105.3 L632.2,106.4 L633.9,107.5 L635.5,108.5 L637.1,109.5 L638.8,110.6 L640.4,111.7 L642.0,112.7 L643.6,113.8 L645.2,114.8 L646.9,115.8 L648.5,116.9 L650.1,118.0 L651.8,119.0 L653.4,120.0 L655.0,121.1 L656.6,122.2 L658.2,123.2 L659.9,124.2 L661.5,125.3 L663.1,126.3 L664.8,127.4 L666.4,128.4 L668.0,129.5" fill="none" stroke="var(--c3)" stroke-width="2.5"/>
<circle cx="593.2" cy="81.3" r="4.5" fill="var(--ink)"/>
<circle cx="574.4" cy="90.1" r="3.5" fill="none" stroke="var(--muted)" stroke-width="1.5"/>
<text class="vc-r" x="603" y="168" text-anchor="middle">CO ↑ · CVP ↑</text>
<text class="vc-n" x="93" y="204" text-anchor="middle">Blood loss / dehydration</text>
<line x1="28" y1="220" x2="28" y2="310" stroke="var(--line)"/><line x1="28" y1="310" x2="160" y2="310" stroke="var(--line)"/>
<text class="vc-s" x="28" y="322" text-anchor="middle">0</text>
<text class="vc-s" x="93" y="322" text-anchor="middle">4</text>
<text class="vc-s" x="158" y="322" text-anchor="middle">8</text>
<text class="vc-s" x="22" y="313" text-anchor="end">0</text>
<text class="vc-s" x="22" y="268" text-anchor="end">5</text>
<text class="vc-s" x="22" y="223" text-anchor="end">10</text>
<path d="M28.0,247.0 L29.6,247.0 L31.2,247.0 L32.9,247.0 L34.5,247.0 L36.1,247.0 L37.8,247.0 L39.4,247.0 L41.0,247.0 L42.6,247.0 L44.2,247.0 L45.9,248.1 L47.5,249.1 L49.1,250.2 L50.8,251.2 L52.4,252.2 L54.0,253.3 L55.6,254.3 L57.2,255.4 L58.9,256.4 L60.5,257.5 L62.1,258.6 L63.8,259.6 L65.4,260.6 L67.0,261.7 L68.6,262.8 L70.2,263.8 L71.9,264.9 L73.5,265.9 L75.1,266.9 L76.8,268.0 L78.4,269.1 L80.0,270.1 L81.6,271.1 L83.2,272.2 L84.9,273.2 L86.5,274.3 L88.1,275.4 L89.8,276.4 L91.4,277.4 L93.0,278.5 L94.6,279.6 L96.2,280.6 L97.9,281.6 L99.5,282.7 L101.1,283.8 L102.8,284.8 L104.4,285.9 L106.0,286.9 L107.6,287.9 L109.2,289.0 L110.9,290.1 L112.5,291.1 L114.1,292.1 L115.8,293.2 L117.4,294.2 L119.0,295.3 L120.6,296.4 L122.2,297.4 L123.9,298.4 L125.5,299.5 L127.1,300.6 L128.8,301.6 L130.4,302.6 L132.0,303.7 L133.6,304.8 L135.2,305.8 L136.9,306.9 L138.5,307.9 L140.1,308.9 L141.8,310.0 L143.4,310.0 L145.0,310.0 L146.6,310.0 L148.2,310.0 L149.9,310.0 L151.5,310.0 L153.1,310.0 L154.8,310.0 L156.4,310.0 L158.0,310.0" fill="none" stroke="var(--c3)" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.7"/>
<path d="M28.0,310.0 L29.6,306.1 L31.2,302.4 L32.9,298.9 L34.5,295.6 L36.1,292.5 L37.8,289.6 L39.4,286.9 L41.0,284.3 L42.6,281.8 L44.2,279.5 L45.9,277.4 L47.5,275.4 L49.1,273.4 L50.8,271.6 L52.4,269.9 L54.0,268.3 L55.6,266.8 L57.2,265.4 L58.9,264.1 L60.5,262.8 L62.1,261.6 L63.8,260.5 L65.4,259.5 L67.0,258.5 L68.6,257.6 L70.2,256.7 L71.9,255.9 L73.5,255.1 L75.1,254.3 L76.8,253.7 L78.4,253.0 L80.0,252.4 L81.6,251.8 L83.2,251.3 L84.9,250.8 L86.5,250.3 L88.1,249.8 L89.8,249.4 L91.4,249.0 L93.0,248.6 L94.6,248.3 L96.2,247.9 L97.9,247.6 L99.5,247.3 L101.1,247.0 L102.8,246.8 L104.4,246.5 L106.0,246.3 L107.6,246.1 L109.2,245.9 L110.9,245.7 L112.5,245.5 L114.1,245.3 L115.8,245.1 L117.4,245.0 L119.0,244.8 L120.6,244.7 L122.2,244.6 L123.9,244.5 L125.5,244.3 L127.1,244.2 L128.8,244.1 L130.4,244.0 L132.0,244.0 L133.6,243.9 L135.2,243.8 L136.9,243.7 L138.5,243.6 L140.1,243.6 L141.8,243.5 L143.4,243.5 L145.0,243.4 L146.6,243.3 L148.2,243.3 L149.9,243.2 L151.5,243.2 L153.1,243.2 L154.8,243.1 L156.4,243.1 L158.0,243.1" fill="none" stroke="var(--c1)" stroke-width="2.5"/>
<path d="M28.0,268.0 L29.6,268.0 L31.2,268.0 L32.9,268.0 L34.5,268.0 L36.1,268.0 L37.8,268.0 L39.4,268.0 L41.0,268.0 L42.6,268.0 L44.2,268.0 L45.9,269.1 L47.5,270.1 L49.1,271.1 L50.8,272.2 L52.4,273.2 L54.0,274.3 L55.6,275.4 L57.2,276.4 L58.9,277.4 L60.5,278.5 L62.1,279.6 L63.8,280.6 L65.4,281.6 L67.0,282.7 L68.6,283.8 L70.2,284.8 L71.9,285.9 L73.5,286.9 L75.1,287.9 L76.8,289.0 L78.4,290.1 L80.0,291.1 L81.6,292.1 L83.2,293.2 L84.9,294.2 L86.5,295.3 L88.1,296.4 L89.8,297.4 L91.4,298.4 L93.0,299.5 L94.6,300.6 L96.2,301.6 L97.9,302.6 L99.5,303.7 L101.1,304.8 L102.8,305.8 L104.4,306.9 L106.0,307.9 L107.6,308.9 L109.2,310.0 L110.9,310.0 L112.5,310.0 L114.1,310.0 L115.8,310.0 L117.4,310.0 L119.0,310.0 L120.6,310.0 L122.2,310.0 L123.9,310.0 L125.5,310.0 L127.1,310.0 L128.8,310.0 L130.4,310.0 L132.0,310.0 L133.6,310.0 L135.2,310.0 L136.9,310.0 L138.5,310.0 L140.1,310.0 L141.8,310.0 L143.4,310.0 L145.0,310.0 L146.6,310.0 L148.2,310.0 L149.9,310.0 L151.5,310.0 L153.1,310.0 L154.8,310.0 L156.4,310.0 L158.0,310.0" fill="none" stroke="var(--c3)" stroke-width="2.5"/>
<circle cx="50.4" cy="272.0" r="4.5" fill="var(--ink)"/>
<circle cx="64.4" cy="260.1" r="3.5" fill="none" stroke="var(--muted)" stroke-width="1.5"/>
<text class="vc-r" x="93" y="338" text-anchor="middle">CO ↓ · CVP ↓</text>
<text class="vc-n" x="263" y="204" text-anchor="middle">Arteriolar constriction</text>
<line x1="198" y1="220" x2="198" y2="310" stroke="var(--line)"/><line x1="198" y1="310" x2="330" y2="310" stroke="var(--line)"/>
<text class="vc-s" x="198" y="322" text-anchor="middle">0</text>
<text class="vc-s" x="263" y="322" text-anchor="middle">4</text>
<text class="vc-s" x="328" y="322" text-anchor="middle">8</text>
<text class="vc-s" x="192" y="313" text-anchor="end">0</text>
<text class="vc-s" x="192" y="268" text-anchor="end">5</text>
<text class="vc-s" x="192" y="223" text-anchor="end">10</text>
<path d="M198.0,310.0 L199.6,306.1 L201.2,302.4 L202.9,298.9 L204.5,295.6 L206.1,292.5 L207.8,289.6 L209.4,286.9 L211.0,284.3 L212.6,281.8 L214.2,279.5 L215.9,277.4 L217.5,275.4 L219.1,273.4 L220.8,271.6 L222.4,269.9 L224.0,268.3 L225.6,266.8 L227.2,265.4 L228.9,264.1 L230.5,262.8 L232.1,261.6 L233.8,260.5 L235.4,259.5 L237.0,258.5 L238.6,257.6 L240.2,256.7 L241.9,255.9 L243.5,255.1 L245.1,254.3 L246.8,253.7 L248.4,253.0 L250.0,252.4 L251.6,251.8 L253.2,251.3 L254.9,250.8 L256.5,250.3 L258.1,249.8 L259.8,249.4 L261.4,249.0 L263.0,248.6 L264.6,248.3 L266.2,247.9 L267.9,247.6 L269.5,247.3 L271.1,247.0 L272.8,246.8 L274.4,246.5 L276.0,246.3 L277.6,246.1 L279.2,245.9 L280.9,245.7 L282.5,245.5 L284.1,245.3 L285.8,245.1 L287.4,245.0 L289.0,244.8 L290.6,244.7 L292.2,244.6 L293.9,244.5 L295.5,244.3 L297.1,244.2 L298.8,244.1 L300.4,244.0 L302.0,244.0 L303.6,243.9 L305.2,243.8 L306.9,243.7 L308.5,243.6 L310.1,243.6 L311.8,243.5 L313.4,243.5 L315.0,243.4 L316.6,243.3 L318.2,243.3 L319.9,243.2 L321.5,243.2 L323.1,243.2 L324.8,243.1 L326.4,243.1 L328.0,243.1" fill="none" stroke="var(--c1)" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.7"/>
<path d="M198.0,247.0 L199.6,247.0 L201.2,247.0 L202.9,247.0 L204.5,247.0 L206.1,247.0 L207.8,247.0 L209.4,247.0 L211.0,247.0 L212.6,247.0 L214.2,247.0 L215.9,248.1 L217.5,249.1 L219.1,250.2 L220.8,251.2 L222.4,252.2 L224.0,253.3 L225.6,254.3 L227.2,255.4 L228.9,256.4 L230.5,257.5 L232.1,258.6 L233.8,259.6 L235.4,260.6 L237.0,261.7 L238.6,262.8 L240.2,263.8 L241.9,264.9 L243.5,265.9 L245.1,266.9 L246.8,268.0 L248.4,269.1 L250.0,270.1 L251.6,271.1 L253.2,272.2 L254.9,273.2 L256.5,274.3 L258.1,275.4 L259.8,276.4 L261.4,277.4 L263.0,278.5 L264.6,279.6 L266.2,280.6 L267.9,281.6 L269.5,282.7 L271.1,283.8 L272.8,284.8 L274.4,285.9 L276.0,286.9 L277.6,287.9 L279.2,289.0 L280.9,290.1 L282.5,291.1 L284.1,292.1 L285.8,293.2 L287.4,294.2 L289.0,295.3 L290.6,296.4 L292.2,297.4 L293.9,298.4 L295.5,299.5 L297.1,300.6 L298.8,301.6 L300.4,302.6 L302.0,303.7 L303.6,304.8 L305.2,305.8 L306.9,306.9 L308.5,307.9 L310.1,308.9 L311.8,310.0 L313.4,310.0 L315.0,310.0 L316.6,310.0 L318.2,310.0 L319.9,310.0 L321.5,310.0 L323.1,310.0 L324.8,310.0 L326.4,310.0 L328.0,310.0" fill="none" stroke="var(--c3)" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.7"/>
<path d="M198.0,310.0 L199.6,307.5 L201.2,305.0 L202.9,302.7 L204.5,300.5 L206.1,298.5 L207.8,296.5 L209.4,294.6 L211.0,292.8 L212.6,291.1 L214.2,289.5 L215.9,287.9 L217.5,286.4 L219.1,285.1 L220.8,283.7 L222.4,282.5 L224.0,281.3 L225.6,280.1 L227.2,279.0 L228.9,278.0 L230.5,277.0 L232.1,276.1 L233.8,275.2 L235.4,274.3 L237.0,273.5 L238.6,272.8 L240.2,272.0 L241.9,271.3 L243.5,270.7 L245.1,270.0 L246.8,269.4 L248.4,268.9 L250.0,268.3 L251.6,267.8 L253.2,267.3 L254.9,266.9 L256.5,266.4 L258.1,266.0 L259.8,265.6 L261.4,265.2 L263.0,264.9 L264.6,264.5 L266.2,264.2 L267.9,263.9 L269.5,263.6 L271.1,263.3 L272.8,263.0 L274.4,262.8 L276.0,262.5 L277.6,262.3 L279.2,262.1 L280.9,261.9 L282.5,261.7 L284.1,261.5 L285.8,261.3 L287.4,261.1 L289.0,261.0 L290.6,260.8 L292.2,260.7 L293.9,260.5 L295.5,260.4 L297.1,260.3 L298.8,260.2 L300.4,260.0 L302.0,259.9 L303.6,259.8 L305.2,259.7 L306.9,259.6 L308.5,259.5 L310.1,259.5 L311.8,259.4 L313.4,259.3 L315.0,259.2 L316.6,259.2 L318.2,259.1 L319.9,259.0 L321.5,259.0 L323.1,258.9 L324.8,258.9 L326.4,258.8 L328.0,258.8" fill="none" stroke="var(--c1)" stroke-width="2.5"/>
<path d="M198.0,266.8 L199.6,266.8 L201.2,266.8 L202.9,266.8 L204.5,266.8 L206.1,266.8 L207.8,266.8 L209.4,266.8 L211.0,266.8 L212.6,266.8 L214.2,266.8 L215.9,267.5 L217.5,268.2 L219.1,269.0 L220.8,269.7 L222.4,270.4 L224.0,271.1 L225.6,271.8 L227.2,272.6 L228.9,273.3 L230.5,274.0 L232.1,274.7 L233.8,275.4 L235.4,276.2 L237.0,276.9 L238.6,277.6 L240.2,278.3 L241.9,279.0 L243.5,279.8 L245.1,280.5 L246.8,281.2 L248.4,281.9 L250.0,282.6 L251.6,283.4 L253.2,284.1 L254.9,284.8 L256.5,285.5 L258.1,286.2 L259.8,287.0 L261.4,287.7 L263.0,288.4 L264.6,289.1 L266.2,289.8 L267.9,290.6 L269.5,291.3 L271.1,292.0 L272.8,292.7 L274.4,293.4 L276.0,294.2 L277.6,294.9 L279.2,295.6 L280.9,296.3 L282.5,297.0 L284.1,297.8 L285.8,298.5 L287.4,299.2 L289.0,299.9 L290.6,300.6 L292.2,301.4 L293.9,302.1 L295.5,302.8 L297.1,303.5 L298.8,304.2 L300.4,305.0 L302.0,305.7 L303.6,306.4 L305.2,307.1 L306.9,307.8 L308.5,308.6 L310.1,309.3 L311.8,310.0 L313.4,310.0 L315.0,310.0 L316.6,310.0 L318.2,310.0 L319.9,310.0 L321.5,310.0 L323.1,310.0 L324.8,310.0 L326.4,310.0 L328.0,310.0" fill="none" stroke="var(--c3)" stroke-width="2.5"/>
<circle cx="233.4" cy="275.4" r="4.5" fill="var(--ink)"/>
<circle cx="234.4" cy="260.1" r="3.5" fill="none" stroke="var(--muted)" stroke-width="1.5"/>
<text class="vc-r" x="263" y="338" text-anchor="middle">CO ↓ · CVP ≈</text>
<text class="vc-n" x="433" y="204" text-anchor="middle">Arteriolar dilation</text>
<line x1="368" y1="220" x2="368" y2="310" stroke="var(--line)"/><line x1="368" y1="310" x2="500" y2="310" stroke="var(--line)"/>
<text class="vc-s" x="368" y="322" text-anchor="middle">0</text>
<text class="vc-s" x="433" y="322" text-anchor="middle">4</text>
<text class="vc-s" x="498" y="322" text-anchor="middle">8</text>
<text class="vc-s" x="362" y="313" text-anchor="end">0</text>
<text class="vc-s" x="362" y="268" text-anchor="end">5</text>
<text class="vc-s" x="362" y="223" text-anchor="end">10</text>
<path d="M368.0,310.0 L369.6,306.1 L371.2,302.4 L372.9,298.9 L374.5,295.6 L376.1,292.5 L377.8,289.6 L379.4,286.9 L381.0,284.3 L382.6,281.8 L384.2,279.5 L385.9,277.4 L387.5,275.4 L389.1,273.4 L390.8,271.6 L392.4,269.9 L394.0,268.3 L395.6,266.8 L397.2,265.4 L398.9,264.1 L400.5,262.8 L402.1,261.6 L403.8,260.5 L405.4,259.5 L407.0,258.5 L408.6,257.6 L410.2,256.7 L411.9,255.9 L413.5,255.1 L415.1,254.3 L416.8,253.7 L418.4,253.0 L420.0,252.4 L421.6,251.8 L423.2,251.3 L424.9,250.8 L426.5,250.3 L428.1,249.8 L429.8,249.4 L431.4,249.0 L433.0,248.6 L434.6,248.3 L436.2,247.9 L437.9,247.6 L439.5,247.3 L441.1,247.0 L442.8,246.8 L444.4,246.5 L446.0,246.3 L447.6,246.1 L449.2,245.9 L450.9,245.7 L452.5,245.5 L454.1,245.3 L455.8,245.1 L457.4,245.0 L459.0,244.8 L460.6,244.7 L462.2,244.6 L463.9,244.5 L465.5,244.3 L467.1,244.2 L468.8,244.1 L470.4,244.0 L472.0,244.0 L473.6,243.9 L475.2,243.8 L476.9,243.7 L478.5,243.6 L480.1,243.6 L481.8,243.5 L483.4,243.5 L485.0,243.4 L486.6,243.3 L488.2,243.3 L489.9,243.2 L491.5,243.2 L493.1,243.2 L494.8,243.1 L496.4,243.1 L498.0,243.1" fill="none" stroke="var(--c1)" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.7"/>
<path d="M368.0,247.0 L369.6,247.0 L371.2,247.0 L372.9,247.0 L374.5,247.0 L376.1,247.0 L377.8,247.0 L379.4,247.0 L381.0,247.0 L382.6,247.0 L384.2,247.0 L385.9,248.1 L387.5,249.1 L389.1,250.2 L390.8,251.2 L392.4,252.2 L394.0,253.3 L395.6,254.3 L397.2,255.4 L398.9,256.4 L400.5,257.5 L402.1,258.6 L403.8,259.6 L405.4,260.6 L407.0,261.7 L408.6,262.8 L410.2,263.8 L411.9,264.9 L413.5,265.9 L415.1,266.9 L416.8,268.0 L418.4,269.1 L420.0,270.1 L421.6,271.1 L423.2,272.2 L424.9,273.2 L426.5,274.3 L428.1,275.4 L429.8,276.4 L431.4,277.4 L433.0,278.5 L434.6,279.6 L436.2,280.6 L437.9,281.6 L439.5,282.7 L441.1,283.8 L442.8,284.8 L444.4,285.9 L446.0,286.9 L447.6,287.9 L449.2,289.0 L450.9,290.1 L452.5,291.1 L454.1,292.1 L455.8,293.2 L457.4,294.2 L459.0,295.3 L460.6,296.4 L462.2,297.4 L463.9,298.4 L465.5,299.5 L467.1,300.6 L468.8,301.6 L470.4,302.6 L472.0,303.7 L473.6,304.8 L475.2,305.8 L476.9,306.9 L478.5,307.9 L480.1,308.9 L481.8,310.0 L483.4,310.0 L485.0,310.0 L486.6,310.0 L488.2,310.0 L489.9,310.0 L491.5,310.0 L493.1,310.0 L494.8,310.0 L496.4,310.0 L498.0,310.0" fill="none" stroke="var(--c3)" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.7"/>
<path d="M368.0,310.0 L369.6,304.0 L371.2,298.5 L372.9,293.3 L374.5,288.5 L376.1,284.1 L377.8,280.0 L379.4,276.2 L381.0,272.6 L382.6,269.4 L384.2,266.3 L385.9,263.5 L387.5,260.9 L389.1,258.4 L390.8,256.2 L392.4,254.1 L394.0,252.1 L395.6,250.3 L397.2,248.7 L398.9,247.1 L400.5,245.7 L402.1,244.3 L403.8,243.1 L405.4,242.0 L407.0,240.9 L408.6,239.9 L410.2,239.0 L411.9,238.1 L413.5,237.3 L415.1,236.6 L416.8,235.9 L418.4,235.3 L420.0,234.7 L421.6,234.2 L423.2,233.7 L424.9,233.2 L426.5,232.8 L428.1,232.4 L429.8,232.0 L431.4,231.6 L433.0,231.3 L434.6,231.0 L436.2,230.7 L437.9,230.5 L439.5,230.3 L441.1,230.0 L442.8,229.8 L444.4,229.6 L446.0,229.5 L447.6,229.3 L449.2,229.1 L450.9,229.0 L452.5,228.9 L454.1,228.8 L455.8,228.6 L457.4,228.5 L459.0,228.4 L460.6,228.4 L462.2,228.3 L463.9,228.2 L465.5,228.1 L467.1,228.1 L468.8,228.0 L470.4,227.9 L472.0,227.9 L473.6,227.8 L475.2,227.8 L476.9,227.7 L478.5,227.7 L480.1,227.7 L481.8,227.6 L483.4,227.6 L485.0,227.6 L486.6,227.5 L488.2,227.5 L489.9,227.5 L491.5,227.5 L493.1,227.5 L494.8,227.4 L496.4,227.4 L498.0,227.4" fill="none" stroke="var(--c1)" stroke-width="2.5"/>
<path d="M368.0,225.4 L369.6,225.4 L371.2,225.4 L372.9,225.4 L374.5,225.4 L376.1,225.4 L377.8,225.4 L379.4,225.4 L381.0,225.4 L382.6,225.4 L384.2,225.4 L385.9,226.8 L387.5,228.2 L389.1,229.6 L390.8,231.0 L392.4,232.4 L394.0,233.9 L395.6,235.3 L397.2,236.7 L398.9,238.1 L400.5,239.5 L402.1,240.9 L403.8,242.3 L405.4,243.7 L407.0,245.1 L408.6,246.6 L410.2,248.0 L411.9,249.4 L413.5,250.8 L415.1,252.2 L416.8,253.6 L418.4,255.0 L420.0,256.4 L421.6,257.8 L423.2,259.2 L424.9,260.6 L426.5,262.1 L428.1,263.5 L429.8,264.9 L431.4,266.3 L433.0,267.7 L434.6,269.1 L436.2,270.5 L437.9,271.9 L439.5,273.3 L441.1,274.8 L442.8,276.2 L444.4,277.6 L446.0,279.0 L447.6,280.4 L449.2,281.8 L450.9,283.2 L452.5,284.6 L454.1,286.0 L455.8,287.4 L457.4,288.9 L459.0,290.3 L460.6,291.7 L462.2,293.1 L463.9,294.5 L465.5,295.9 L467.1,297.3 L468.8,298.7 L470.4,300.1 L472.0,301.5 L473.6,302.9 L475.2,304.4 L476.9,305.8 L478.5,307.2 L480.1,308.6 L481.8,310.0 L483.4,310.0 L485.0,310.0 L486.6,310.0 L488.2,310.0 L489.9,310.0 L491.5,310.0 L493.1,310.0 L494.8,310.0 L496.4,310.0 L498.0,310.0" fill="none" stroke="var(--c3)" stroke-width="2.5"/>
<circle cx="404.2" cy="242.7" r="4.5" fill="var(--ink)"/>
<circle cx="404.4" cy="260.1" r="3.5" fill="none" stroke="var(--muted)" stroke-width="1.5"/>
<text class="vc-r" x="433" y="338" text-anchor="middle">CO ↑ · CVP ≈</text>
<g><rect x="530" y="214" width="16" height="4" fill="var(--c1)"/><text class="vc-s" x="552" y="220">cardiac function curve</text>
<rect x="530" y="234" width="16" height="4" fill="var(--c3)"/><text class="vc-s" x="552" y="240">vascular function curve</text>
<line x1="530" y1="256" x2="546" y2="256" stroke="var(--muted)" stroke-dasharray="4 3"/><text class="vc-s" x="552" y="260">baseline curve</text>
<circle cx="538" cy="276" r="4.5" fill="var(--ink)"/><text class="vc-s" x="552" y="280">new equilibrium</text>
<circle cx="538" cy="296" r="3.5" fill="none" stroke="var(--muted)" stroke-width="1.5"/><text class="vc-s" x="552" y="300">old equilibrium</text>
<text class="vc-s" x="530" y="324">x: CVP (mmHg) · y: CO (L/min)</text>
<text class="vc-s" x="530" y="338">x-intercept = MSFP (~7)</text></g>
</svg>`;

export default {
  summary: [
    '**Arteries**: **low compliance**, function as **resistance** (pressure reservoir). **Veins**: **high compliance**, function as a **reservoir** (volume). The heart and vasculature form one closed circuit: what the veins return (preload) the heart must pump, against what the arteries impose (afterload).',
    '**Cardiac function curve**: cardiac output rises with **central venous (right atrial) pressure** (Frank-Starling) and then plateaus. **↑ Contractility** or **↓ afterload** (e.g., lower BP) shifts it **up** (more CO at every preload); **↓ contractility** (failure) or **↑ afterload** (higher BP) shifts it **down**.',
    '**Vascular (venous return) function curve**: as CVP **rises**, venous return **falls**, because the pressure gradient from the periphery to the right atrium shrinks. The **x-intercept** is the **mean systemic (circulatory) filling pressure (~7 mmHg)**: the "static" pressure in the arrested circulation when all blood settles into the compliant venous side.',
    '**Circulating volume and venous tone** shift the vascular curve **in parallel**: transfusion or **venoconstriction** shift it **right** (↑ MSFP); **hemorrhage**, dehydration or **venodilation** shift it **left**. **Arteriolar tone** does not change MSFP (arterial constriction does not change blood volume; all blood still settles into the veins at arrest) but **rotates** the curve: when pumping, arterial "damming" acts like a loss of venous volume (constriction rotates it **down/counterclockwise**; dilation **up/clockwise**).',
    'The two curves can share **only one point**, and it **must** be the operating **CO and CVP**. Contractility ↑ → CO ↑, CVP ↓. Heart failure → CO ↓, CVP ↑. Volume expansion/venoconstriction → CO ↑, CVP ↑. Blood loss → CO ↓, CVP ↓. **Vasoconstrictors and vasodilators affect both curves**: arteriolar constriction → CO ↓, CVP ≈; arteriolar dilation → CO ↑, CVP ≈.',
  ],
  sections: [
    {
      id: 'concepts',
      title: 'Arteries vs veins and the closed circuit',
      nodes: [
        {
          type: 'table',
          head: ['Vital concept', 'Arteries', 'Veins'],
          rows: [
            ['**Compliance**', '**Low**', '**High**'],
            ['**Function**', '**Resistance** (pressure reservoir; set afterload and TPR)', '**Reservoir** (hold ~2/3 of blood volume; set venous return/preload)'],
          ],
        },
        { type: 'slide', n: 5, caption: 'How the heart and vasculature work together: vascular function (venous return, preload) and cardiac function (pumping against afterload) close the loop.', identify: ['Preload', 'Pumping heart', 'Afterload', 'Vascular function', 'Cardiac function'] },
        { type: 'slide', n: 6, caption: 'Recap: changes in preload widen the PV loop (same ESV); changes in afterload raise pressure and ESV along the ESPVR.', identify: ['Changes in preload', 'Changes in afterload', 'ESPVR'] },
      ],
    },
    {
      id: 'cardiac-curve',
      title: 'The cardiac function curve',
      nodes: [
        {
          type: 'list',
          items: [
            'Plots **cardiac output** (y) against **central venous pressure** (x, a preload index).',
            'Rises steeply at low CVP (Frank-Starling) and **plateaus** at high CVP.',
            '**Contractility**: better contractility enhances cardiac output **at all preloads** (curve up); decreased contractility (heart failure) lowers it.',
            '**Afterload (resistance)**: blood pressure limits cardiac output **at all preloads**: ↓ afterload (e.g., lower BP) raises the curve; ↑ afterload (e.g., higher BP) lowers it.',
          ],
        },
        { type: 'slide', n: 15, caption: 'Cardiac function curve: cardiac output rises with central venous pressure, then plateaus.', identify: ['Cardiac output', 'Central venous pressure', 'Plateau'] },
        { type: 'slide', n: 17, caption: 'Effect of contractility: increased contractility shifts the curve up; decreased contractility shifts it down.', identify: ['Increased contractility', 'Decreased contractility'] },
        { type: 'slide', n: 18, caption: 'Effect of resistance (afterload): decreased afterload (lower BP) shifts the curve up; increased afterload (higher BP) shifts it down.', identify: ['Decreased afterload', 'Increased afterload'] },
      ],
    },
    {
      id: 'vascular-curve',
      title: 'The vascular function curve',
      nodes: [
        {
          type: 'list',
          items: [
            'The **vascular function curve** is "the other side of the closed cardiovascular circuit": it plots **venous return (= CO in steady state)** against **central venous pressure**.',
            'Preload is affected by **circulating volume** and **peripheral resistance**.',
            'When the heart is **arrested**, all blood settles into the high-compliance venous side, and pressure is equal everywhere: the **mean circulatory (systemic) filling pressure** ("static pressure"), ~**7 mmHg**. This is the **x-intercept** (CO = 0).',
            'When the heart **pumps**, it moves blood from veins to arteries: venous (central) pressure **falls** and arterial pressure **rises**. The more the heart pumps, the lower the CVP; so along the curve, **CO and CVP are inversely related**.',
          ],
        },
        { type: 'slide', n: 26, caption: 'Pumping vs arrested heart: the high arterial tone dams blood on the arterial side while pumping; cardiac arrest lets all blood settle in the compliant venous side.', identify: ['Pumping heart', 'Arrested heart', 'Capillaries'] },
        { type: 'slide', n: 27, caption: 'Pumping lowers venous pressure and raises arterial pressure; arrest raises venous pressure and lowers arterial pressure toward the static filling pressure.', identify: ['Venous pressure', 'Arterial pressure', 'Arrested heart'] },
        { type: 'slide', n: 31, caption: 'Vascular function curve: the x-intercept is the mean circulatory filling pressure (static pressure) reached in cardiac arrest.', identify: ['Vascular function curve', 'Mean circulatory pressure (static pressure)'] },
        {
          type: 'table',
          head: ['Change', 'Effect on vascular curve', 'MSFP', 'Why'],
          rows: [
            ['**Transfusion / volume expansion**', '**Parallel shift right**', '**↑**', 'More volume in the same container'],
            ['**Hemorrhage / dehydration**', '**Parallel shift left**', '**↓**', 'Less volume'],
            ['**Venoconstriction (↑ venous tone)**', '**Parallel shift right**', '**↑**', 'Smaller "reservoir" acts like a volume expansion'],
            ['**Venodilation (↓ venous tone)**', '**Parallel shift left**', '**↓**', 'Larger reservoir acts like volume loss'],
            ['**Arteriolar constriction (↑ TPR)**', '**Rotates counterclockwise** (down), same x-intercept', '**Unchanged**', 'Arterial "damming" of blood while pumping acts like a volume loss; at arrest the blood still settles into the veins'],
            ['**Arteriolar dilation (↓ TPR)**', '**Rotates clockwise** (up), same x-intercept', '**Unchanged**', 'Less damming → more venous return at any CVP'],
          ],
        },
        { type: 'slide', n: 32, caption: 'Effect of circulating volume: volume expansion (like transfusion) shifts the curve right; volume loss (like hemorrhage) shifts it left.', identify: ['Volume expansion', 'Volume loss'] },
        { type: 'slide', n: 33, caption: 'Venous tone changes the size of the "reservoir," acting like volume expansion (venoconstriction) or loss (venodilation).', identify: ['Venous constriction', 'Venous dilation'] },
        { type: 'slide', n: 34, caption: 'Arteriolar constriction or dilation does not change the static (x-intercept) pressure.', identify: ['Arterial dilation', 'Arterial constriction', 'Same x-intercept'] },
        { type: 'slide', n: 35, caption: 'When the heart pumps, arterial damming acts like a change in blood volume, rotating the curve.', identify: ['Arterial dilation', 'Arterial constriction'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'What the slope and plateau mean (beyond lecture)',
          items: [
            'Venous return = (MSFP − RAP) ÷ resistance to venous return. The **slope** of the curve is **1/RVR**; arteriolar tone changes the slope (rotation) because it changes how much blood is held in the arterial side.',
            'At **negative CVP** the great veins **collapse** as they enter the thorax, so venous return cannot increase further: the **plateau** on the left.',
            'In practice, **CVP is the independent variable** for venous return and the dependent variable for the heart; that is why the two curves can be drawn on the same axes.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'combined',
      title: 'Combining the curves to predict CO and CVP',
      nodes: [
        {
          type: 'p',
          text: 'Given a particular cardiac function curve and a vascular function curve, there can be only **ONE** point shared by both. That point **MUST** identify what the cardiac output and the central venous pressure must be ("theoretical equilibrium").',
        },
        { type: 'slide', n: 38, caption: 'The single intersection of the cardiac and vascular function curves sets the operating cardiac output and central venous pressure.', identify: ['Cardiac function curve', 'Vascular function curve', 'Theoretical equilibrium'] },
        { type: 'svg', title: 'Seven classic shifts of the combined curves', svg: curvesSvg },
        {
          type: 'table',
          head: ['Maneuver', 'Curve(s) that move', 'CO', 'CVP'],
          rows: [
            ['**↑ Contractility** (β₁ agonist, digoxin, sympathetic)', 'Cardiac ↑', '**↑**', '**↓**'],
            ['**Heart failure** (↓ contractility, e.g., MI)', 'Cardiac ↓', '**↓**', '**↑**'],
            ['**Volume expansion** or **venoconstriction**', 'Vascular → (parallel)', '**↑**', '**↑**'],
            ['**Blood loss**, dehydration or venodilation', 'Vascular ← (parallel)', '**↓**', '**↓**'],
            ['**Arteriolar constriction** (↑ TPR)', 'Cardiac ↓ (afterload) + vascular rotates down', '**↓**', '**≈ (unchanged)**'],
            ['**Arteriolar dilation** (↓ TPR)', 'Cardiac ↑ (afterload) + vascular rotates up', '**↑**', '**≈ (unchanged)**'],
          ],
        },
        { type: 'slide', n: 39, caption: 'Increased cardiac contractility: higher cardiac curve, new intersection at higher CO and lower CVP.', identify: ['Increased contractility', 'New equilibrium'] },
        { type: 'slide', n: 40, caption: 'Heart failure: lower cardiac curve, new intersection at lower CO and higher CVP.', identify: ['Heart failure curve', 'New equilibrium'] },
        { type: 'slide', n: 41, caption: 'Volume expansion or venous constriction: vascular curve shifts right; CO and CVP both increase.', identify: ['Shifted vascular curve', 'New equilibrium'] },
        { type: 'slide', n: 42, caption: 'Blood loss or dehydration: vascular curve shifts left; CO and CVP both decrease.', identify: ['Shifted vascular curve', 'New equilibrium'] },
        { type: 'slide', n: 43, caption: 'Arterial constriction: both curves move down; CO falls with little change in CVP.', identify: ['Cardiac curve lowered', 'Vascular curve rotated', 'New equilibrium'] },
        { type: 'slide', n: 44, caption: 'Arterial dilation: both curves move up; CO rises with little change in CVP.', identify: ['Cardiac curve raised', 'Vascular curve rotated', 'New equilibrium'] },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Which curve does it touch?',
          items: [
            '**Cardiac curve**: contractility and afterload ("the pump").',
            '**Vascular curve**: circulating volume and the volume of the vasculature (venous tone) ("the tank").',
            '**Both**: vasoconstrictors and vasodilators acting on arterioles.',
            'Shortcut: **CVP moves opposite to CO** when only the heart changes, and **in the same direction** when only volume changes.',
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Which statement correctly contrasts arteries and veins?',
      choices: [
        { text: 'Arteries: high compliance, reservoir; veins: low compliance, resistance', why: 'Reversed.' },
        { text: 'Arteries: low compliance, resistance; veins: high compliance, reservoir', why: 'Correct.' },
        { text: 'Both have high compliance', why: 'Arteries have low compliance.' },
        { text: 'Veins set afterload', why: 'Arterial pressure sets afterload.' },
        { text: 'Arteries hold most of the blood volume', why: 'Veins do (~2/3).' },
      ],
      answer: 1,
      explanation: 'Vital concepts: compliance and function.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'On a cardiac function curve (CO vs CVP), increased contractility:',
      choices: [
        { text: 'Moves the operating point along the same curve', why: 'That is a preload change.' },
        { text: 'Shifts the curve up: more CO at every CVP', why: 'Correct.' },
        { text: 'Shifts the curve down', why: 'Decreased contractility.' },
        { text: 'Changes the mean systemic filling pressure', why: 'MSFP belongs to the vascular curve.' },
        { text: 'Has no effect', why: 'It raises the curve.' },
      ],
      answer: 1,
      explanation: 'Better contractility enhances CO at all preloads.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'An increase in arterial blood pressure (afterload) shifts the cardiac function curve:',
      choices: [
        { text: 'Up', why: 'Decreased afterload shifts it up.' },
        { text: 'Down', why: 'Correct. Blood pressure limits CO at all preloads.' },
        { text: 'Right in parallel', why: 'That language describes vascular-curve shifts.' },
        { text: 'Not at all', why: 'Afterload affects the cardiac curve.' },
        { text: 'It rotates about the x-intercept', why: 'That is the vascular curve with arteriolar tone.' },
      ],
      answer: 1,
      explanation: 'Afterload is a cardiac-curve variable.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'The x-intercept of the vascular function curve represents:',
      choices: [
        { text: 'Maximal cardiac output', why: 'The y-plateau.' },
        { text: 'Mean systemic (circulatory) filling pressure, the static pressure when the heart stops', why: 'Correct. ~7 mmHg.' },
        { text: 'Mean arterial pressure', why: 'Much higher.' },
        { text: 'Pulmonary capillary wedge pressure', why: 'No.' },
        { text: 'The point where veins collapse', why: 'That defines the plateau at negative CVP.' },
      ],
      answer: 1,
      explanation: 'Venous return is zero when CVP equals MSFP.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'Why does venous return decrease as central venous pressure rises?',
      choices: [
        { text: 'Higher CVP increases venous compliance', why: 'Not the mechanism.' },
        { text: 'The pressure gradient driving blood from the periphery to the right atrium shrinks', why: 'Correct. Venous return ∝ (MSFP − CVP).' },
        { text: 'Higher CVP increases contractility', why: 'That is Frank-Starling on the cardiac curve.' },
        { text: 'Arterioles constrict', why: 'Not the reason.' },
        { text: 'Blood volume falls', why: 'Not implied.' },
      ],
      answer: 1,
      explanation: 'Along the vascular curve, CO and CVP are inversely related.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'A blood transfusion shifts the vascular function curve:',
      choices: [
        { text: 'Left in parallel (↓ MSFP)', why: 'That is hemorrhage.' },
        { text: 'Right in parallel (↑ MSFP)', why: 'Correct.' },
        { text: 'Rotates it counterclockwise', why: 'Arteriolar constriction.' },
        { text: 'Up only, at the same x-intercept', why: 'Arteriolar dilation.' },
        { text: 'No change', why: 'Volume changes the curve.' },
      ],
      answer: 1,
      explanation: 'Volume expansion and venoconstriction look the same on the vascular curve.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Venoconstriction acts on the vascular function curve like:',
      choices: [
        { text: 'Blood loss', why: 'Venodilation does.' },
        { text: 'Volume expansion: parallel shift to the right', why: 'Correct. A smaller reservoir raises MSFP.' },
        { text: 'Arteriolar constriction', why: 'That rotates the curve.' },
        { text: 'Increased contractility', why: 'That is the cardiac curve.' },
        { text: 'No change', why: 'Venous tone changes reservoir size.' },
      ],
      answer: 1,
      explanation: 'Venous tone changes the size of the "reservoir."',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Why does arteriolar constriction NOT change the mean systemic filling pressure?',
      choices: [
        { text: 'It changes blood volume', why: 'It does not.' },
        { text: 'At cardiac arrest the blood still settles into the high-compliance venous side, so the static pressure is unchanged', why: 'Correct.' },
        { text: 'Arterioles have no smooth muscle', why: 'They do.' },
        { text: 'It increases venous compliance', why: 'Not the reason.' },
        { text: 'MSFP depends only on heart rate', why: 'No.' },
      ],
      answer: 1,
      explanation: 'The curve rotates around the same x-intercept.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'Combined cardiac and vascular function curves predict that a positive inotrope will:',
      choices: [
        { text: 'Increase CO and increase CVP', why: 'That is volume expansion.' },
        { text: 'Increase CO and decrease CVP', why: 'Correct. The stronger heart pumps the venous side down.' },
        { text: 'Decrease CO and increase CVP', why: 'Heart failure.' },
        { text: 'Decrease both', why: 'Blood loss.' },
        { text: 'Increase CO with unchanged CVP', why: 'Arteriolar dilation.' },
      ],
      answer: 1,
      explanation: 'Cardiac curve up, vascular unchanged.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Hemorrhage produces which combined-curve change?',
      choices: [
        { text: 'CO ↑, CVP ↑', why: 'Volume expansion.' },
        { text: 'CO ↓, CVP ↓', why: 'Correct. Vascular curve shifts left.' },
        { text: 'CO ↓, CVP ↑', why: 'Heart failure.' },
        { text: 'CO ↑, CVP ↓', why: 'Positive inotropy.' },
        { text: 'CO ↓, CVP unchanged', why: 'Arteriolar constriction.' },
      ],
      answer: 1,
      explanation: 'Same direction for CO and CVP = a volume (vascular) problem.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Arteriolar dilation (e.g., hydralazine) produces:',
      choices: [
        { text: 'CO ↑ with little change in CVP', why: 'Correct. Both curves move up (↓ afterload; vascular rotates clockwise).' },
        { text: 'CO ↓, CVP ↓', why: 'Blood loss.' },
        { text: 'CO ↑, CVP ↑', why: 'Volume expansion.' },
        { text: 'CO ↓, CVP ↑', why: 'Heart failure.' },
        { text: 'No change', why: 'CO rises.' },
      ],
      answer: 0,
      explanation: 'Vasoconstrictors and vasodilators affect both curves.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which factor affects BOTH the cardiac and the vascular function curves?',
      choices: [
        { text: 'Contractility', why: 'Cardiac only.' },
        { text: 'Circulating blood volume', why: 'Vascular only.' },
        { text: 'Venous tone', why: 'Vascular only.' },
        { text: 'Arteriolar vasoconstrictors and vasodilators', why: 'Correct. Afterload (cardiac) and arterial damming (vascular).' },
        { text: 'Heart rate alone', why: 'Primarily the cardiac curve.' },
      ],
      answer: 3,
      explanation: 'Cardiac: contractility, afterload. Vascular: volume, venous tone. Both: arteriolar tone.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 64-year-old man has an acute anterior MI. Within an hour his CO falls from 5.5 to 3.5 L/min and his CVP rises from 3 to 8 mmHg, before any compensation. Which combined-curve change explains this?',
      choices: [
        { text: 'Cardiac curve shifted down (↓ contractility) with the vascular curve unchanged', why: 'Correct. CO ↓, CVP ↑.' },
        { text: 'Vascular curve shifted left', why: 'Would lower both CO and CVP.' },
        { text: 'Vascular curve shifted right', why: 'Would raise both.' },
        { text: 'Arteriolar dilation', why: 'Would raise CO.' },
        { text: 'Increased contractility', why: 'Would lower CVP and raise CO.' },
      ],
      answer: 0,
      explanation: 'Opposite movements of CO and CVP point to the heart.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'Over the following weeks, the same patient’s kidneys retain salt and water (RAAS, ADH). His CVP rises from 8 to 13 mmHg, but CO improves only from 3.5 to 3.8 L/min. Why so little gain in CO?',
      choices: [
        { text: 'Volume retention shifts the vascular curve right, but the failing heart’s cardiac curve is near its plateau, so extra preload adds little CO', why: 'Correct. Congestion rises with little output benefit.' },
        { text: 'Vasopressin decreases contractility', why: 'Not the mechanism.' },
        { text: 'The vascular curve shifted left', why: 'Volume retention shifts it right.' },
        { text: 'Aldosterone suppresses the RAAS', why: 'Not the explanation.' },
        { text: 'Sympathetic effects subside', why: 'Not the main explanation.' },
      ],
      answer: 0,
      explanation: 'This is why chronic volume retention mainly causes edema in heart failure.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 28-year-old man loses 1.5 L of blood after a motorcycle crash. His CO and CVP are both low. After 2 L of crystalloid, both rise. Which curve moved each time?',
      choices: [
        { text: 'Vascular curve: left with the hemorrhage, right with the fluid', why: 'Correct. Same-direction changes in CO and CVP = volume.' },
        { text: 'Cardiac curve: down then up', why: 'Would move CVP opposite to CO.' },
        { text: 'Both curves rotated', why: 'Rotation is arteriolar tone.' },
        { text: 'Neither; only heart rate changed', why: 'Not consistent.' },
        { text: 'Cardiac curve up with hemorrhage', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Volume determines mean systemic filling pressure.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 50-year-old woman under anesthesia is hypotensive and receives phenylephrine, a pure α₁ agonist acting mainly on arterioles. Her MAP rises, CO falls slightly and CVP barely changes. Which combined-curve shifts explain this?',
      choices: [
        { text: 'Cardiac curve down (↑ afterload) and vascular curve rotated counterclockwise (↑ arteriolar resistance), with MSFP unchanged', why: 'Correct.' },
        { text: 'Vascular curve shifted right in parallel', why: 'That is venoconstriction or volume (CVP would rise).' },
        { text: 'Cardiac curve up', why: 'Phenylephrine has no β₁ effect.' },
        { text: 'Vascular curve shifted left in parallel', why: 'Would lower CVP.' },
        { text: 'No curve changes; only HR fell', why: 'Arteriolar tone changes both curves.' },
      ],
      answer: 0,
      explanation: 'High-dose α₁ also constricts veins (shifting the vascular curve right), which can raise CVP (beyond).',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 68-year-old man with HFrEF and pulmonary congestion is started on an ACE inhibitor. Which effects on the curves explain the clinical benefit?',
      choices: [
        { text: 'Less Ang II → arteriolar dilation raises the cardiac curve (↓ afterload) and less aldosterone-driven volume shifts the vascular curve left: CO rises while CVP falls', why: 'Correct. More output, less congestion.' },
        { text: 'Vascular curve shifts right', why: 'ACE inhibitors cause natriuresis (left shift).' },
        { text: 'Ang II formation increases', why: 'It decreases.' },
        { text: 'Cardiac curve shifts down', why: 'Afterload reduction raises it.' },
        { text: 'CO and CVP both rise', why: 'CVP falls (less congestion).' },
      ],
      answer: 0,
      explanation: 'The lab’s answer keys: ACEi shifts the vascular curve left and decreases Ang II; CO increases with CVP unchanged or lower.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 33-year-old woman receives a norepinephrine infusion that strongly constricts veins as well as arterioles. Her CVP rises from 4 to 7 mmHg and her CO rises slightly. Which shift dominates?',
      choices: [
        { text: 'Venoconstriction shifting the vascular curve right (↑ MSFP), together with β₁-driven cardiac curve elevation', why: 'Correct. Rising CVP with rising CO signals a vascular right shift.' },
        { text: 'Pure arteriolar constriction', why: 'Would leave CVP about the same and lower CO.' },
        { text: 'Hemorrhage', why: 'Would lower CVP.' },
        { text: 'Decreased contractility', why: 'Would lower CO.' },
        { text: 'Venodilation', why: 'Would lower CVP.' },
      ],
      answer: 0,
      explanation: 'Read the directions: CO and CVP up together = more effective volume.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'A 70-year-old man in cardiac arrest has CPR paused for 10 seconds; venous and arterial pressures equalize at about 7 mmHg. What is this pressure and what determines it?',
      choices: [
        { text: 'Mean systemic filling pressure, set by blood volume relative to the capacity (tone) of the vasculature, mostly the veins', why: 'Correct.' },
        { text: 'Mean arterial pressure, set by TPR', why: 'MAP collapses toward MSFP when flow stops.' },
        { text: 'Central venous pressure set by contractility', why: 'The heart is not pumping.' },
        { text: 'Pulmonary wedge pressure', why: 'No.' },
        { text: 'Oncotic pressure', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Arterial constriction does not change it; volume and venous tone do.',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 55-year-old woman has a nitroglycerin infusion started; at this dose it mainly dilates veins. Predict the effect on CO and CVP in a person with a normal heart.',
      choices: [
        { text: 'Vascular curve shifts left: CVP ↓ and CO ↓ (modestly)', why: 'Correct. Venodilation enlarges the reservoir, like volume loss.' },
        { text: 'CVP ↑, CO ↑', why: 'That is venoconstriction.' },
        { text: 'CVP ↓, CO ↑', why: 'That is ↑ contractility.' },
        { text: 'CVP ↑, CO ↓', why: 'Heart failure.' },
        { text: 'No change', why: 'Venous tone changes the curve.' },
      ],
      answer: 0,
      explanation: 'In a congested failing heart on the flat part of its curve, the same drop in CVP relieves congestion with little CO loss.',
      omm: false,
      beyondLecture: true,
    },
  ],
};
