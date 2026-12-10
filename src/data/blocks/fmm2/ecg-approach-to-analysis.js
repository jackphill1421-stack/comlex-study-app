// Source: FMM2/Physiology_export (1).zip › PHY#20 - ECG approach to analysis.pptx — Fruzsina K. Johnson, MD (47 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const rateSvg = `<svg viewBox="0 0 680 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three ways to estimate heart rate on standard 25 mm/s ECG paper. Method 1: divide 1500 by the number of small (1 mm) boxes between two R waves. Method 2: find an R wave on a heavy line and count the following heavy lines as 300, 150, 100, 75, 60, 50; here the next R wave falls between 75 and 60, so the rate is about 67 per minute (1500 divided by 22.5 mm). Method 3: count QRS complexes in 6 seconds and multiply by 10, or in 3 seconds and multiply by 20; best for irregular rhythms.">
<style>.qr-t{fill:var(--ink);font-size:13px;font-weight:700}.qr-n{fill:var(--c1);font-size:12px;font-weight:700}.qr-s{fill:var(--muted);font-size:10.5px}.qr-v{fill:var(--ink);font-size:12px}.qr-b{fill:var(--ink);font-size:12px;font-weight:700}</style>
<text class="qr-t" x="340" y="16" text-anchor="middle">Estimating heart rate at 25 mm/s</text>
<line x1="20" y1="44" x2="20" y2="156" stroke="var(--c1)" stroke-width="1.1" opacity="0.55"/>
<line x1="28" y1="44" x2="28" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="36" y1="44" x2="36" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="44" y1="44" x2="44" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="52" y1="44" x2="52" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="60" y1="44" x2="60" y2="156" stroke="var(--c1)" stroke-width="1.1" opacity="0.55"/>
<line x1="68" y1="44" x2="68" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="76" y1="44" x2="76" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="84" y1="44" x2="84" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="92" y1="44" x2="92" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="100" y1="44" x2="100" y2="156" stroke="var(--c1)" stroke-width="1.1" opacity="0.55"/>
<line x1="108" y1="44" x2="108" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="116" y1="44" x2="116" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="124" y1="44" x2="124" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="132" y1="44" x2="132" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="140" y1="44" x2="140" y2="156" stroke="var(--c1)" stroke-width="1.1" opacity="0.55"/>
<line x1="148" y1="44" x2="148" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="156" y1="44" x2="156" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="164" y1="44" x2="164" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="172" y1="44" x2="172" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="180" y1="44" x2="180" y2="156" stroke="var(--c1)" stroke-width="1.1" opacity="0.55"/>
<line x1="188" y1="44" x2="188" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="196" y1="44" x2="196" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="204" y1="44" x2="204" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="212" y1="44" x2="212" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="220" y1="44" x2="220" y2="156" stroke="var(--c1)" stroke-width="1.1" opacity="0.55"/>
<line x1="228" y1="44" x2="228" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="236" y1="44" x2="236" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="244" y1="44" x2="244" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="252" y1="44" x2="252" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="260" y1="44" x2="260" y2="156" stroke="var(--c1)" stroke-width="1.1" opacity="0.55"/>
<line x1="268" y1="44" x2="268" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="276" y1="44" x2="276" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="284" y1="44" x2="284" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="292" y1="44" x2="292" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="300" y1="44" x2="300" y2="156" stroke="var(--c1)" stroke-width="1.1" opacity="0.55"/>
<line x1="308" y1="44" x2="308" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="316" y1="44" x2="316" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="324" y1="44" x2="324" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="332" y1="44" x2="332" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="340" y1="44" x2="340" y2="156" stroke="var(--c1)" stroke-width="1.1" opacity="0.55"/>
<line x1="348" y1="44" x2="348" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="356" y1="44" x2="356" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="364" y1="44" x2="364" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="372" y1="44" x2="372" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="380" y1="44" x2="380" y2="156" stroke="var(--c1)" stroke-width="1.1" opacity="0.55"/>
<line x1="388" y1="44" x2="388" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="396" y1="44" x2="396" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="404" y1="44" x2="404" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="412" y1="44" x2="412" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="420" y1="44" x2="420" y2="156" stroke="var(--c1)" stroke-width="1.1" opacity="0.55"/>
<line x1="428" y1="44" x2="428" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="436" y1="44" x2="436" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="444" y1="44" x2="444" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="452" y1="44" x2="452" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="460" y1="44" x2="460" y2="156" stroke="var(--c1)" stroke-width="1.1" opacity="0.55"/>
<line x1="468" y1="44" x2="468" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="476" y1="44" x2="476" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="484" y1="44" x2="484" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="492" y1="44" x2="492" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="500" y1="44" x2="500" y2="156" stroke="var(--c1)" stroke-width="1.1" opacity="0.55"/>
<line x1="508" y1="44" x2="508" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="516" y1="44" x2="516" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="524" y1="44" x2="524" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="532" y1="44" x2="532" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="540" y1="44" x2="540" y2="156" stroke="var(--c1)" stroke-width="1.1" opacity="0.55"/>
<line x1="548" y1="44" x2="548" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="556" y1="44" x2="556" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="564" y1="44" x2="564" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="572" y1="44" x2="572" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="580" y1="44" x2="580" y2="156" stroke="var(--c1)" stroke-width="1.1" opacity="0.55"/>
<line x1="588" y1="44" x2="588" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="596" y1="44" x2="596" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="604" y1="44" x2="604" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="612" y1="44" x2="612" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="620" y1="44" x2="620" y2="156" stroke="var(--c1)" stroke-width="1.1" opacity="0.55"/>
<line x1="628" y1="44" x2="628" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="636" y1="44" x2="636" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="644" y1="44" x2="644" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="652" y1="44" x2="652" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="660" y1="44" x2="660" y2="156" stroke="var(--c1)" stroke-width="1.1" opacity="0.55"/>
<line x1="20" y1="44" x2="660" y2="44" stroke="var(--c1)" stroke-width="1.1" opacity="0.55"/>
<line x1="20" y1="52" x2="660" y2="52" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="20" y1="60" x2="660" y2="60" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="20" y1="68" x2="660" y2="68" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="20" y1="76" x2="660" y2="76" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="20" y1="84" x2="660" y2="84" stroke="var(--c1)" stroke-width="1.1" opacity="0.55"/>
<line x1="20" y1="92" x2="660" y2="92" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="20" y1="100" x2="660" y2="100" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="20" y1="108" x2="660" y2="108" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="20" y1="116" x2="660" y2="116" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="20" y1="124" x2="660" y2="124" stroke="var(--c1)" stroke-width="1.1" opacity="0.55"/>
<line x1="20" y1="132" x2="660" y2="132" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="20" y1="140" x2="660" y2="140" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="20" y1="148" x2="660" y2="148" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<line x1="20" y1="156" x2="660" y2="156" stroke="var(--c1)" stroke-width="0.4" opacity="0.25"/>
<path d="M20 132 L30 132 C34 132 36 124 40 124 C44 124 46 132 50 132 L56 138 L60 60 L64 142 L68 132 L90 132 C98 132 104 114 112 114 C120 114 124 132 132 132 L210 132 C214 132 216 124 220 124 C224 124 226 132 230 132 L236 138 L240 60 L244 142 L248 132 L270 132 C278 132 284 114 292 114 C300 114 304 132 312 132 L390 132 C394 132 396 124 400 124 C404 124 406 132 410 132 L416 138 L420 60 L424 142 L428 132 L450 132 C458 132 464 114 472 114 C480 114 484 132 492 132 L570 132 C574 132 576 124 580 124 C584 124 586 132 590 132 L596 138 L600 60 L604 142 L608 132 L630 132 C638 132 644 114 652 114 C660 114 664 132 672 132 L660 132" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/>
<text class="qr-s" x="60" y="38" text-anchor="middle">start</text>
<text class="qr-n" x="100" y="38" text-anchor="middle">300</text>
<text class="qr-n" x="140" y="38" text-anchor="middle">150</text>
<text class="qr-n" x="180" y="38" text-anchor="middle">100</text>
<text class="qr-n" x="220" y="38" text-anchor="middle">75</text>
<text class="qr-n" x="260" y="38" text-anchor="middle">60</text>
<text class="qr-n" x="300" y="38" text-anchor="middle">50</text>
<line x1="60" y1="170" x2="240" y2="170" stroke="var(--c2)" stroke-width="1.6"/>
<line x1="60" y1="164" x2="60" y2="176" stroke="var(--c2)" stroke-width="1.6"/><line x1="240" y1="164" x2="240" y2="176" stroke="var(--c2)" stroke-width="1.6"/>
<text class="qr-s" x="150" y="186" text-anchor="middle">R–R = 22.5 mm (4.5 large boxes) → ≈ 67/min</text>
<text class="qr-b" x="300" y="206">Method 1</text>
<text class="qr-v" x="372" y="206">1500 ÷ small (mm) boxes between R waves</text>
<text class="qr-s" x="372" y="219">precise; good for fast rates</text>
<text class="qr-b" x="300" y="235">Method 2</text>
<text class="qr-v" x="372" y="235">300 ÷ large boxes (300-150-100-75-60-50)</text>
<text class="qr-s" x="372" y="248">fast count-off for regular rhythms</text>
<text class="qr-b" x="300" y="264">Method 3</text>
<text class="qr-v" x="372" y="264">QRS in 6 s × 10 (or in 3 s × 20)</text>
<text class="qr-s" x="372" y="277">best for irregular rhythms</text>
<text class="qr-s" x="20" y="206">1 small box = 1 mm = 0.04 s</text>
<text class="qr-s" x="20" y="221">1 large box = 5 mm = 0.20 s</text>
<text class="qr-s" x="20" y="236">1 mm vertical = 0.1 mV</text>
</svg>`;

const axisSvg = `<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mean QRS axis wheel in the frontal plane with the six limb leads. Normal axis spans minus 30 to plus 90 degrees; left axis deviation minus 30 to minus 90; right axis deviation plus 90 to plus 180; extreme axis minus 90 to plus or minus 180. Quick check with leads I and II: both positive is normal; I positive and II negative is left axis deviation; I negative and II positive is right axis deviation; both negative is extreme axis. Perpendicular pairs: I and aVF, II and aVL, III and aVR. The axis is perpendicular to the most isoelectric lead and points toward the pole of the perpendicular lead whose QRS is mostly upright.">
<defs><marker id="qa-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
<style>.qa-t{fill:var(--ink);font-size:13px;font-weight:700}.qa-n{fill:var(--ink);font-size:12px;font-weight:700}.qa-s{fill:var(--muted);font-size:10.5px}.qa-z{fill:var(--ink);font-size:11.5px;font-weight:700}.qa-v{fill:var(--ink);font-size:12px}.qa-h{fill:var(--ink);font-size:12px;font-weight:700}</style>
<text class="qa-t" x="185" y="18" text-anchor="middle">Frontal-plane QRS axis</text>
<path d="M185 170 L282.0 114.0 A112 112 0 0 1 185.0 282.0 Z" fill="var(--fill3)" stroke="none"/>
<text class="qa-z" x="243.2" y="207.6" text-anchor="middle">Normal</text>
<path d="M185 170 L185.0 58.0 A112 112 0 0 1 282.0 114.0 Z" fill="var(--fill2)" stroke="none"/>
<text class="qa-z" x="219.7" y="108.7" text-anchor="middle">LAD</text>
<path d="M185 170 L185.0 282.0 A112 112 0 0 1 73.0 170.0 Z" fill="var(--fill4)" stroke="none"/>
<text class="qa-z" x="140.0" y="223.9" text-anchor="middle">RAD</text>
<path d="M185 170 L73.0 170.0 A112 112 0 0 1 185.0 58.0 Z" fill="var(--fill1)" stroke="none"/>
<text class="qa-z" x="138.5" y="122.4" text-anchor="middle">Extreme</text>
<circle cx="185" cy="170" r="112" fill="none" stroke="var(--line)" stroke-width="1.2"/>
<line x1="73.0" y1="170.0" x2="185" y2="170" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3" opacity="0.7"/>
<line x1="185" y1="170" x2="297.0" y2="170.0" stroke="var(--ink)" stroke-width="1.8" marker-end="url(#qa-ar)"/>
<text class="qa-n" x="311.0" y="174.0" text-anchor="start">I <tspan class="qa-s">0°</tspan></text>
<line x1="88.0" y1="226.0" x2="185" y2="170" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3" opacity="0.7"/>
<line x1="185" y1="170" x2="282.0" y2="114.0" stroke="var(--ink)" stroke-width="1.8" marker-end="url(#qa-ar)"/>
<text class="qa-n" x="294.1" y="111.0" text-anchor="start">aVL <tspan class="qa-s">−30°</tspan></text>
<line x1="129.0" y1="73.0" x2="185" y2="170" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3" opacity="0.7"/>
<line x1="185" y1="170" x2="241.0" y2="267.0" stroke="var(--ink)" stroke-width="1.8" marker-end="url(#qa-ar)"/>
<text class="qa-n" x="248.0" y="283.1" text-anchor="start">II <tspan class="qa-s">+60°</tspan></text>
<line x1="185.0" y1="58.0" x2="185" y2="170" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3" opacity="0.7"/>
<line x1="185" y1="170" x2="185.0" y2="282.0" stroke="var(--ink)" stroke-width="1.8" marker-end="url(#qa-ar)"/>
<text class="qa-n" x="185.0" y="308.0" text-anchor="middle">aVF <tspan class="qa-s">+90°</tspan></text>
<line x1="241.0" y1="73.0" x2="185" y2="170" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3" opacity="0.7"/>
<line x1="185" y1="170" x2="129.0" y2="267.0" stroke="var(--ink)" stroke-width="1.8" marker-end="url(#qa-ar)"/>
<text class="qa-n" x="122.0" y="283.1" text-anchor="end">III <tspan class="qa-s">+120°</tspan></text>
<line x1="282.0" y1="226.0" x2="185" y2="170" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3" opacity="0.7"/>
<line x1="185" y1="170" x2="88.0" y2="114.0" stroke="var(--ink)" stroke-width="1.8" marker-end="url(#qa-ar)"/>
<text class="qa-n" x="75.9" y="111.0" text-anchor="end">aVR <tspan class="qa-s">−150°</tspan></text>
<text class="qa-s" x="185.0" y="50.0" text-anchor="middle">−90°</text>
<text class="qa-s" x="65.0" y="174.0" text-anchor="end">±180°</text>
<text class="qa-h" x="372" y="44">Step 1: leads I and II</text>
<text class="qa-s" x="378" y="64">I</text><text class="qa-s" x="410" y="64">II</text>
<rect x="368" y="70" width="292" height="20" rx="4" fill="var(--fill3)"/>
<text class="qa-n" x="378" y="84">+</text><text class="qa-n" x="410" y="84">+</text>
<text class="qa-v" x="442" y="84">Normal (−30° to +90°)</text>
<rect x="368" y="94" width="292" height="20" rx="4" fill="var(--fill2)"/>
<text class="qa-n" x="378" y="108">+</text><text class="qa-n" x="410" y="108">−</text>
<text class="qa-v" x="442" y="108">Left axis deviation</text>
<rect x="368" y="118" width="292" height="20" rx="4" fill="var(--fill4)"/>
<text class="qa-n" x="378" y="132">−</text><text class="qa-n" x="410" y="132">+</text>
<text class="qa-v" x="442" y="132">Right axis deviation</text>
<rect x="368" y="142" width="292" height="20" rx="4" fill="var(--fill1)"/>
<text class="qa-n" x="378" y="156">−</text><text class="qa-n" x="410" y="156">−</text>
<text class="qa-v" x="442" y="156">Extreme axis</text>
<text class="qa-h" x="372" y="190">Step 2: most isoelectric limb lead</text>
<text class="qa-v" x="372" y="209">Axis is perpendicular to it. Pairs:</text>
<text class="qa-v" x="372" y="227">I ⟂ aVF · II ⟂ aVL · III ⟂ aVR</text>
<text class="qa-h" x="372" y="254">Step 3: the perpendicular lead</text>
<text class="qa-v" x="372" y="273">QRS mostly upright → axis at its (+) pole;</text>
<text class="qa-v" x="372" y="291">mostly negative → axis at its (−) pole.</text>
</svg>`;

export default {
  summary: [
    '**Read every ECG the same way, every time**, and never trust the machine read without your own: **(1) calibration → (2) rhythm (sinus?) → (3) rate → (4) intervals (PR, QRS, QT) → (5) mean QRS axis → (6–8) P-wave, QRS and ST/T abnormalities**, then compare with old ECGs.',
    '**Calibration**: paper at **25 mm/s** → **1 mm (small box) = 0.04 s**, **5 mm (large box) = 0.20 s**; **1 mm vertical = 0.1 mV**. The standard calibration box is **10 mm tall (1 mV) and 0.20 s wide**. If calibration is off, every measurement is off.',
    '**Sinus rhythm criteria**: every P followed by a QRS; every QRS preceded by a P; identical P morphology; **P upright in I and II** (normal P vector); **PR 0.12–0.20 s**. Non-sinus examples: **junctional escape (no P waves, ~40–60/min)**, **ventricular escape (wide QRS, slow)**, and **AV blocks** (1st degree: long PR; 2nd degree: some P waves not conducted; 3rd degree: P and QRS independent).',
    '**Rate**: **1500 ÷ mm between R waves** (precise, best for fast rates); **300-150-100-75-60-50** count-off by large boxes; **QRS complexes in 6 s × 10** (or 3 s × 20), best for **irregular** rhythms.',
    '**Axis**: normal **−30° to +90°**. **QRS upright in I and II → normal**, done. Otherwise find the **most isoelectric** limb lead; the axis is **perpendicular** to it, pointing toward the pole of the perpendicular lead that is upright. **LAD** (beyond −30°): inferior MI, **left anterior fascicular block**, LVH. **RAD** (beyond +90°): **RVH**, acute right heart strain (**massive PE**), **left posterior fascicular block**.',
  ],
  sections: [
    {
      id: 'system',
      title: 'A systematic approach',
      nodes: [
        {
          type: 'list',
          items: [
            'Have a **practiced systematic approach** you follow **every** time.',
            'Don’t try to make the diagnosis at first glance: first impressions are often wrong (and panic-inducing).',
            'If you follow the sequence, you will catch all the major problems.',
            'Even when the machine prints an interpretation, do your own analysis and decide whether you agree.',
          ],
        },
        {
          type: 'table',
          head: ['Step', 'What to check', 'Normal'],
          rows: [
            ['**1. Calibration**', '1.0-mV box at the start/end of the strip', '**10 mm tall**, 0.20 s wide; paper 25 mm/s'],
            ['**2. Rhythm**', 'Sinus criteria (P before every QRS, QRS after every P, same P shape, P upright in I and II)', 'Sinus rhythm'],
            ['**3. Heart rate**', '1500 method, count-off, or 6-s count', '**60–100/min** (< 60 bradycardia, > 100 tachycardia)'],
            ['**4. Intervals**', 'PR, QRS, QT/QTc', 'PR **0.12–0.20 s**; QRS **≤ 0.10 s**; QT < ½ RR at normal rates (QTc < 0.45/0.46 s)'],
            ['**5. Mean QRS axis**', 'Leads I and II, then isoelectric lead', '**−30° to +90°**'],
            ['**6. P-wave abnormalities**', 'P in II and V1', 'Look for **left or right atrial enlargement**'],
            ['**7. QRS abnormalities**', 'Voltage, width, Q waves', 'Look for **ventricular hypertrophy**, **bundle branch blocks**, **pathologic Q waves** (and their territory)'],
            ['**8. ST/T abnormalities**', 'ST elevation/depression, T inversion', 'ST↑: **STEMI**, **pericarditis**; ST↓/T inversion: ischemia/NSTEMI, or secondary to LVH/BBB; metabolic causes (K⁺, Ca²⁺, drugs)'],
          ],
        },
        { type: 'slide', n: 5, caption: 'Summary of the sequence of ECG interpretation (Lilly, Table 4-5): calibration, rhythm, rate, intervals, axis, P, QRS, ST and T abnormalities, comparison with old ECGs.', identify: ['Calibration', 'Rhythm', 'Heart rate', 'Intervals', 'Mean QRS axis', 'P/QRS/ST-T abnormalities'] },
        { type: 'slide', n: 6, caption: 'Standard 12-lead layout: columns I–III, aVR–aVF, V1–V3, V4–V6, plus a lead II rhythm strip at the bottom. Formats vary by manufacturer.', identify: ['Limb leads', 'Augmented leads', 'V1–V3', 'V4–V6', 'Rhythm strip'] },
      ],
    },
    {
      id: 'calibration',
      title: 'Step 1: Calibration',
      nodes: [
        { type: 'slide', n: 9, caption: 'The calibration box confirms the standard format: 10 mm high (1 mV) and 0.20 s wide.', identify: ['Calibration box', '10 mm', '0.20 s'] },
        { type: 'slide', n: 11, caption: 'Standard calibration: 25 mm/s, so 1 mm horizontally = 0.04 s and 1 mm vertically = 0.1 mV.', identify: ['Small box 0.04 s', 'Large box 0.20 s', '1 mm = 0.1 mV'] },
        {
          type: 'table',
          head: ['Axis', 'Small box (1 mm)', 'Large box (5 mm)'],
          rows: [
            ['**Horizontal (time)**', '**0.04 s** (40 ms)', '**0.20 s** (200 ms); 5 large boxes = 1 s'],
            ['**Vertical (voltage)**', '**0.1 mV**', '**0.5 mV**; 10 mm = 1 mV'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Why calibration matters (beyond lecture)',
          items: [
            'At **half standard** (5 mm = 1 mV), every QRS looks half as tall: you would **miss LVH voltage criteria**. At **double standard** (20 mm = 1 mV), normal voltage can look like hypertrophy.',
            'At **50 mm/s**, every interval looks twice as long and the rate looks half as fast.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'rhythm',
      title: 'Step 2: Is it normal sinus rhythm?',
      nodes: [
        {
          type: 'list',
          ordered: true,
          items: [
            'Each **P wave is followed by a QRS**.',
            '**P-wave morphologies are identical** (one focus: the SA node).',
            'Each **QRS is preceded by a P wave**.',
            'The **P wave is upright in leads I and II** (and III on the slide): the normal P vector points down and to the left, from the SA node toward the AV node.',
            'The **PR interval is ≥ 0.12 s** (3 small boxes) and **≤ 0.20 s**.',
          ],
        },
        { type: 'slide', n: 13, caption: 'Criteria for sinus rhythm and the ECG conditions of normal sinus rhythm: P waves present, P precedes every QRS, rhythm regular.', identify: ['P wave precedes QRS', 'Regular rhythm', 'P waves present'] },
        { type: 'slide', n: 14, caption: 'Yes, normal sinus rhythm: every QRS has an identical upright P wave before it at a constant PR interval.', identify: ['Upright P in I, II', 'Constant PR'] },
        { type: 'slide', n: 15, caption: 'No, not normal sinus rhythm: no P wave precedes the QRS complexes.', identify: ['Absent P waves', 'Narrow QRS'] },
        { type: 'slide', n: 16, caption: 'Sinus vs escape rhythms: when the SA node fails, the AV junction (narrow QRS, no P waves, ~40–60/min) or the ventricles (wide QRS, < 40/min) take over.', identify: ['Sinus rhythm', 'AV junctional escape rhythm', 'Ventricular escape rhythm'] },
        { type: 'slide', n: 19, caption: 'AV blocks: first degree (long PR), second degree Mobitz I (progressive PR lengthening until a dropped beat), Mobitz II (dropped QRS without PR change; here 2:1), third degree (P and QRS independent).', identify: ['First-degree AV block', 'Mobitz I (Wenckebach)', 'Mobitz II', 'Third-degree AV block'] },
        {
          type: 'table',
          head: ['Rhythm', 'P waves', 'PR', 'QRS', 'Key point (beyond lecture)'],
          rows: [
            ['**1st-degree AV block**', 'All conducted', '**> 0.20 s**, constant', 'Narrow', 'Benign; vagal tone, AV-nodal drugs'],
            ['**2nd-degree Mobitz I (Wenckebach)**', 'Some dropped', '**Progressively lengthens** → dropped QRS', 'Narrow', 'Block in the **AV node**; usually benign; inferior MI, drugs'],
            ['**2nd-degree Mobitz II**', 'Some dropped', '**Constant** before the dropped beat', 'Often wide', 'Block **below** the node (His–Purkinje); can progress to 3rd degree → **pacemaker**'],
            ['**3rd-degree (complete)**', 'March through', 'Variable (no relationship)', 'Narrow (junctional) or wide (ventricular) escape', '**AV dissociation**; atrial rate > ventricular rate; pacemaker'],
            ['**Junctional escape**', 'Absent or retrograde', '—', 'Narrow', 'Rate 40–60'],
            ['**Ventricular escape**', 'Absent/dissociated', '—', '**Wide**', 'Rate 20–40'],
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'rate',
      title: 'Step 3: Heart rate',
      nodes: [
        { type: 'svg', title: 'Three rate methods', svg: rateSvg },
        { type: 'slide', n: 22, caption: 'Method 1: count the small boxes between two R waves; HR = 1500 ÷ mm. Here 23 mm → 65/min. Best for fast rates.', identify: ['R–R distance in mm', 'HR = 1500 ÷ mm'] },
        { type: 'slide', n: 24, caption: 'Method 2: the count-off sequence 300–150–100–75–60–50 on the heavy lines after an R wave that falls on a heavy line.', identify: ['Start R wave', '300, 150, 100, 75, 60, 50'] },
        { type: 'slide', n: 26, caption: 'Method 3: count QRS complexes between 3-second markers (×20) or over 6 seconds (×10). Most useful for irregular rhythms.', identify: ['3-second markers', 'QRS count'] },
        {
          type: 'table',
          head: ['R–R (mm)', '1500 ÷ mm', 'Rate (/min)'],
          rows: [
            ['25', '1500/25', '**60**'],
            ['20', '1500/20', '**75**'],
            ['18', '1500/18', '**83**'],
            ['12', '1500/12', '**125**'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Where 1500 and 300 come from',
          items: [
            'At 25 mm/s there are **1500 mm per minute** (25 × 60) and **300 large boxes per minute** (1500 ÷ 5).',
            'Rate = beats per minute = (mm per minute) ÷ (mm per beat). So **HR = 1500 ÷ R–R in mm** = **300 ÷ R–R in large boxes**.',
            '6-s method: a 10-second 12-lead strip has 50 large boxes; complexes in 6 s × 10 gives beats per 60 s.',
          ],
        },
      ],
    },
    {
      id: 'intervals',
      title: 'Step 4: Intervals',
      nodes: [
        {
          type: 'table',
          head: ['Interval', 'Measured', 'Normal'],
          rows: [
            ['**PR**', 'Start of P → start of QRS', '**0.12–0.20 s** (3–5 small boxes)'],
            ['**QRS**', 'Start → end of QRS', '**≤ 0.10 s** (≤ 2.5 small boxes)'],
            ['**QT**', 'Start of QRS → end of T', '**< ½ of the R–R interval** if the rate is normal; **QTc = QT/√RR** (s)'],
          ],
        },
        {
          type: 'list',
          items: [
            'Worked example (slide 30): PR 4 small boxes = **0.16 s**; QRS 1.75 boxes = **0.07 s**; QT 8 boxes = **0.32 s**. All normal.',
            'Practice 1 (slide 31): PR 0.16 s (normal); **QRS 0.16 s (wide)**; QT 0.52 s with R–R 1.0 s → **QTc 0.52 s (prolonged)**.',
            'Practice 2 (slide 32): PR 0.14 s; **QRS 0.16 s (wide)**; QT 0.36 s, R–R 0.8 s → QTc = 0.36/√0.8 = **0.40 s (normal)**.',
          ],
        },
        { type: 'slide', n: 31, caption: 'Practice: PR 0.16 s (normal), QRS 0.16 s (wide), QT 0.52 s with R–R 1 s → QTc 0.52 s (prolonged).', identify: ['PR interval', 'Wide QRS', 'QT interval', 'R–R interval'] },
        { type: 'slide', n: 32, caption: 'Practice: PR 0.14 s, QRS 0.16 s (wide), QT 0.36 s, R–R 0.8 s → QTc 0.40 s (normal).', identify: ['PR interval', 'Wide QRS', 'QT interval'] },
        {
          type: 'callout',
          variant: 'note',
          title: 'Wide QRS and QT (beyond lecture)',
          items: [
            'A wide QRS (bundle branch block, ventricular pacing) **adds to the QT** without adding repolarization risk. Many clinicians use the **JT interval** (QT − QRS) or a wide-QRS correction before calling a QT "prolonged" in a bundle branch block.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'axis',
      title: 'Step 5: Mean QRS axis',
      nodes: [
        { type: 'svg', title: 'Axis wheel and the three-step method', svg: axisSvg },
        { type: 'slide', n: 35, caption: 'Normal mean QRS axis is between −30° and +90° (shaded). Left and right axis deviation and their common causes.', identify: ['Normal range', 'Left axis deviation', 'Right axis deviation'] },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Inspect leads I and II.** If the QRS is **mostly upright in both**, the axis is **normal**: you are done.',
            'Otherwise find the **most isoelectric** limb lead (as much positive as negative). The axis is **perpendicular** to that lead.',
            'Look at the lead **perpendicular** to the isoelectric lead: if its QRS is mostly **upright**, the axis points to its **(+) pole**; if mostly **negative**, to its **(−) pole**.',
          ],
        },
        { type: 'slide', n: 38, caption: 'Step 2 and 3: the isoelectric lead (here aVL) means the vector is perpendicular to it; the upright perpendicular lead (II) gives the direction (+60°).', identify: ['Isoelectric lead', 'Perpendicular lead', 'Mean QRS vector'] },
        {
          type: 'table',
          head: ['Example', 'I / II', 'Isoelectric', 'Perpendicular options', 'Decider', 'Axis'],
          rows: [
            ['Practice 1 (slide 39)', '+ / +', 'aVF', '0° or 180°', 'aVL +, aVR −', '**0° (normal)**'],
            ['Practice 2 (slide 40)', '− / +', 'aVR', '−60° or +120°', 'aVF +, aVL −', '**+120° (RAD)**'],
            ['Slide 41', '+ / +', 'III', '−150° or +30°', 'I and II +, aVR −', '**+30° (normal)**'],
            ['Slide 42', '+ / −', 'aVR', '−60° or +120°', 'aVL +, III −', '**−60° (LAD)**'],
            ['Slide 43', '− / −', 'I', '−90° or +90°', 'aVL +, III −', '**−90° (LAD per lecture; border of extreme axis)**'],
            ['Slide 44', '− / +', 'aVR', '−60° or +120°', 'III +, aVL −', '**+120° (RAD)**'],
          ],
        },
        { type: 'slide', n: 39, caption: 'Practice 1: positive in I and II (normal); isoelectric in aVF → 0° or 180°; aVL positive and aVR negative → 0°.', identify: ['Lead I upright', 'aVF isoelectric', 'Axis 0°'] },
        { type: 'slide', n: 40, caption: 'Practice 2: negative in I, positive in II (abnormal); isoelectric aVR → −60° or +120°; aVF positive, aVL negative → +120°, right axis deviation.', identify: ['Lead I negative', 'aVR isoelectric', 'Axis +120°'] },
        { type: 'slide', n: 42, caption: 'Positive in I, negative in II; isoelectric aVR → −60° or +120°; aVL positive, III negative → −60°, left axis deviation.', identify: ['Lead II negative', 'aVR isoelectric', 'Axis −60°'] },
        { type: 'slide', n: 43, caption: 'Negative in I and II; isoelectric lead I → ±90°; aVL positive, III negative → −90°.', identify: ['Lead I isoelectric', 'Axis −90°'] },
        {
          type: 'table',
          head: ['Deviation', 'Common causes'],
          rows: [
            ['**Left axis deviation** (< −30°)', '**Inferior wall MI**, **left anterior fascicular block**, **LVH** (sometimes)'],
            ['**Right axis deviation** (> +90°)', '**RVH**, **acute right heart strain** (e.g., **massive pulmonary embolism**), **left posterior fascicular block**'],
          ],
        },
      ],
    },
    {
      id: 'anomalies',
      title: 'Steps 6–8: Wave anomalies (preview) and lecture corrections',
      nodes: [
        { type: 'slide', n: 46, caption: 'Steps 6–8: inspect P waves (II and V1) for atrial enlargement; QRS for hypertrophy, bundle branch blocks and pathologic Q waves; ST/T for elevation (STEMI, pericarditis) or depression/inversion (ischemia, LVH/BBB, metabolic).', identify: ['P-wave abnormalities', 'QRS abnormalities', 'ST-segment/T-wave abnormalities'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'PR upper limit: 0.20 s, not 0.22 s',
          items: [
            'Slides 13 and 19 use **0.22 s** as the upper limit of normal PR and the cutoff for first-degree AV block. The lecture’s own interval table (slides 29 and 33) and standard references use **0.12–0.20 s**; **first-degree AV block = PR > 0.20 s**. Use 0.20 s on boards.',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'P wave in lead III',
          items: [
            'Slide 13 lists "P upright in leads I, II, and III." The sinus P vector (about +60°) is reliably upright in **I and II** (and aVF), but a normal P wave can be **flat or biphasic in III** when the P axis lies near +30°, because lead III (+120°) is then almost perpendicular to it. Do not call a rhythm non-sinus because of lead III alone.',
            'Slide 43’s axis of **−90°** sits exactly on the border between left axis deviation and **extreme axis** (−90° to ±180°).',
          ],
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'On standard ECG paper, one small box horizontally represents:',
      choices: [
        { text: '0.02 s', why: 'That would be 50 mm/s.' },
        { text: '0.04 s', why: 'Correct. 1 mm at 25 mm/s.' },
        { text: '0.10 s', why: 'No.' },
        { text: '0.20 s', why: 'One large box.' },
        { text: '0.1 mV', why: 'That is the vertical value.' },
      ],
      answer: 1,
      explanation: '25 mm/s → 1 mm = 0.04 s; 5 mm = 0.20 s.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'The standard calibration box measures:',
      choices: [
        { text: '5 mm high, 0.20 s wide', why: 'Half standard.' },
        { text: '10 mm high, 0.20 s wide', why: 'Correct. 1 mV = 10 mm.' },
        { text: '20 mm high, 0.40 s wide', why: 'Double standard.' },
        { text: '10 mm high, 0.04 s wide', why: 'No.' },
        { text: '1 mm high, 1 s wide', why: 'No.' },
      ],
      answer: 1,
      explanation: 'Check calibration first or every measurement is off.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Which finding is NOT a criterion for sinus rhythm?',
      choices: [
        { text: 'Every P wave is followed by a QRS', why: 'Criterion.' },
        { text: 'Identical P-wave morphologies', why: 'Criterion.' },
        { text: 'P upright in leads I and II', why: 'Criterion.' },
        { text: 'QRS duration under 0.10 s', why: 'Correct. A wide QRS (e.g., BBB) can still be sinus rhythm.' },
        { text: 'PR interval at least 0.12 s', why: 'Criterion.' },
      ],
      answer: 3,
      explanation: 'Sinus criteria concern P waves and their relation to the QRS.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'R waves are 15 mm apart on a standard tracing. Heart rate?',
      choices: [
        { text: '60/min', why: '25 mm.' },
        { text: '75/min', why: '20 mm.' },
        { text: '100/min', why: 'Correct. 1500/15.' },
        { text: '150/min', why: '10 mm.' },
        { text: '300/min', why: '5 mm.' },
      ],
      answer: 2,
      explanation: 'HR = 1500 ÷ mm between R waves.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'The next R wave falls on the 4th heavy line after a starting R wave. Using the count-off method, the rate is about:',
      choices: [
        { text: '300/min', why: '1 large box.' },
        { text: '150/min', why: '2 large boxes.' },
        { text: '100/min', why: '3 large boxes.' },
        { text: '75/min', why: 'Correct. 300-150-100-75.' },
        { text: '60/min', why: '5 large boxes.' },
      ],
      answer: 3,
      explanation: '300 ÷ number of large boxes.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which rate method is best for an irregularly irregular rhythm such as atrial fibrillation?',
      choices: [
        { text: '1500 ÷ mm between two R waves', why: 'Any single R–R is unrepresentative.' },
        { text: 'Count-off 300-150-100', why: 'Same problem.' },
        { text: 'Count QRS complexes over 6 s and multiply by 10', why: 'Correct. Averages many beats.' },
        { text: 'Measure the PR interval', why: 'Not a rate method.' },
        { text: 'Count P waves', why: 'No discrete P waves in AF.' },
      ],
      answer: 2,
      explanation: 'Method 3 is for irregular rhythms.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'QT is 0.36 s and R–R is 0.81 s. QTc by Bazett is about:',
      choices: [
        { text: '0.29 s', why: 'Multiplies by 0.81.' },
        { text: '0.36 s', why: 'Uncorrected.' },
        { text: '0.40 s', why: 'Correct. 0.36 ÷ 0.9.' },
        { text: '0.44 s', why: 'Divides by 0.81 without the square root.' },
        { text: '0.52 s', why: 'No.' },
      ],
      answer: 2,
      explanation: 'QTc = QT/√RR; √0.81 = 0.9.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'The QRS is mostly upright in both leads I and II. What can you conclude about the axis?',
      choices: [
        { text: 'Normal (−30° to +90°)', why: 'Correct.' },
        { text: 'Left axis deviation', why: 'II would be negative.' },
        { text: 'Right axis deviation', why: 'I would be negative.' },
        { text: 'Extreme axis', why: 'Both would be negative.' },
        { text: 'Nothing without all 6 leads', why: 'The two-lead check suffices for normal.' },
      ],
      answer: 0,
      explanation: 'Lead I positive covers −90° to +90°; II positive covers −30° to +150°; overlap is −30° to +90°.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'The most isoelectric limb lead is aVL. Along which line does the mean QRS axis lie?',
      choices: [
        { text: '0° / 180° (lead I)', why: 'Perpendicular to aVF.' },
        { text: '+60° / −120° (lead II)', why: 'Correct. II ⟂ aVL.' },
        { text: '+90° / −90° (aVF)', why: 'Perpendicular to lead I.' },
        { text: '+120° / −60° (III)', why: 'Perpendicular to aVR.' },
        { text: '−30° / +150° (aVL itself)', why: 'The axis is perpendicular to the isoelectric lead.' },
      ],
      answer: 1,
      explanation: 'Pairs: I ⟂ aVF, II ⟂ aVL, III ⟂ aVR.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'Lead I is positive, lead II is negative, aVR is isoelectric and aVL is positive. What is the axis?',
      choices: [
        { text: '+120°, right axis deviation', why: 'aVL would be negative.' },
        { text: '−60°, left axis deviation', why: 'Correct.' },
        { text: '+30°, normal', why: 'II would be positive.' },
        { text: '0°, normal', why: 'aVF would be isoelectric.' },
        { text: '−150°, extreme axis', why: 'I would be negative.' },
      ],
      answer: 1,
      explanation: 'Isoelectric aVR → −60° or +120°; aVL upright picks −60°.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'In second-degree AV block, which statement is true?',
      choices: [
        { text: 'Every P wave is conducted with a long PR', why: 'First-degree.' },
        { text: 'Some P waves are not followed by a QRS', why: 'Correct.' },
        { text: 'P waves and QRS complexes are completely independent', why: 'Third-degree.' },
        { text: 'There are no P waves', why: 'Junctional rhythm.' },
        { text: 'The PR is short with a delta wave', why: 'WPW.' },
      ],
      answer: 1,
      explanation: 'Mobitz I: progressive PR lengthening; Mobitz II: constant PR before a dropped beat.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which is a classic cause of right axis deviation?',
      choices: [
        { text: 'Left anterior fascicular block', why: 'LAD.' },
        { text: 'Inferior wall MI', why: 'LAD.' },
        { text: 'Right ventricular hypertrophy', why: 'Correct.' },
        { text: 'Left ventricular hypertrophy', why: 'LAD (sometimes).' },
        { text: 'Hyperkalemia', why: 'Not a classic axis cause.' },
      ],
      answer: 2,
      explanation: 'RAD: RVH, acute right heart strain (massive PE), left posterior fascicular block.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 72-year-old man is dizzy. His ECG shows regular P waves at 80/min and regular wide QRS complexes at 35/min with no consistent relationship between them. Which diagnosis and escape site fit?',
      choices: [
        { text: 'Third-degree AV block with a ventricular escape rhythm', why: 'Correct. AV dissociation, wide slow QRS.' },
        { text: 'Mobitz I with junctional escape', why: 'Mobitz I has grouped beats with progressive PR lengthening.' },
        { text: 'First-degree AV block', why: 'All P waves conducted.' },
        { text: 'Sinus bradycardia', why: 'P and QRS would be linked.' },
        { text: 'Atrial fibrillation', why: 'No discrete P waves; irregular.' },
      ],
      answer: 0,
      explanation: 'Needs a pacemaker.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 25-year-old marathon runner has a resting ECG: upright P waves in I and II before every QRS, PR 0.24 s constant, rate 48/min. Interpretation?',
      choices: [
        { text: 'Sinus bradycardia with first-degree AV block, likely from high vagal tone', why: 'Correct.' },
        { text: 'Third-degree AV block', why: 'Every P conducts.' },
        { text: 'Mobitz II', why: 'No dropped beats.' },
        { text: 'Junctional rhythm', why: 'Upright P waves precede every QRS.' },
        { text: 'Normal sinus rhythm', why: 'Rate < 60 and PR > 0.20 s.' },
      ],
      answer: 0,
      explanation: 'M₂ effects slow the SA node and AV conduction in trained athletes.',
      omm: false,
    },
    {
      id: 'c3',
      stem:
        'A 61-year-old woman’s ECG reads "QRS 0.16 s, QT 0.52 s, R–R 1.0 s" and the machine prints "prolonged QT." What is the best next interpretation step?',
      choices: [
        { text: 'Recognize the QRS is wide (e.g., bundle branch block), so part of the QT is depolarization; interpret QTc cautiously (e.g., JT interval) before stopping drugs', why: 'Correct.' },
        { text: 'Accept the machine read', why: 'Always do your own analysis.' },
        { text: 'Recalculate with Bazett: QTc 0.26 s', why: 'Arithmetic error.' },
        { text: 'Conclude that the calibration is wrong', why: 'No evidence.' },
        { text: 'Diagnose hypercalcemia', why: 'That shortens QT.' },
      ],
      answer: 0,
      explanation: 'The lecture’s practice ECG calls this QTc 0.52 s, prolonged.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c4',
      stem:
        'A 66-year-old man has had an inferior MI. Lead I is upright, lead II is mostly negative, aVR is isoelectric and aVL is upright. What is his axis?',
      choices: [
        { text: '−60°: left axis deviation (consistent with inferior MI or left anterior fascicular block)', why: 'Correct.' },
        { text: '+120°: right axis deviation', why: 'aVL would be negative.' },
        { text: '+60°: normal', why: 'II would be upright.' },
        { text: '±180°: extreme', why: 'I would be negative.' },
        { text: '0°: normal', why: 'aVF would be isoelectric.' },
      ],
      answer: 0,
      explanation: 'Inferior Q waves remove inferior forces, pushing the axis up and left.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 38-year-old woman has sudden dyspnea and pleuritic chest pain 4 days after a long flight. Her ECG shows sinus tachycardia at 115/min, negative QRS in lead I, positive in II and an isoelectric aVR with a positive aVF. Which axis and cause are most likely?',
      choices: [
        { text: '+120° right axis deviation from acute right heart strain (pulmonary embolism)', why: 'Correct.' },
        { text: '−60° left axis deviation from LAFB', why: 'Lead I would be upright.' },
        { text: 'Normal axis', why: 'Lead I is negative.' },
        { text: '+120° from LVH', why: 'LVH causes LAD if anything.' },
        { text: 'Extreme axis from hyperkalemia', why: 'II is positive.' },
      ],
      answer: 0,
      explanation: 'Sinus tachycardia is the most common ECG finding in PE; new RAD points to RV strain.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A 79-year-old woman on metoprolol has a rhythm strip with PR intervals of 0.20, 0.26, 0.32 s, then a P wave with no QRS, and the cycle repeats. Which diagnosis is correct, and where is the block?',
      choices: [
        { text: 'Mobitz I (Wenckebach); block in the AV node', why: 'Correct. Usually benign; review the β-blocker.' },
        { text: 'Mobitz II; His–Purkinje block', why: 'PR would be constant.' },
        { text: 'Third-degree block', why: 'P waves are related to QRS complexes.' },
        { text: 'First-degree block', why: 'A beat is dropped.' },
        { text: 'Sinus arrest', why: 'The P wave is present.' },
      ],
      answer: 0,
      explanation: 'β₁ blockade slows AV nodal conduction.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c7',
      stem:
        'An ECG technician reports that the tracing was recorded at 50 mm/s instead of 25 mm/s. A student measured R–R as 30 mm and called the rate 50/min. What is the true rate?',
      choices: [
        { text: '100/min', why: 'Correct. At 50 mm/s, 30 mm = 0.6 s → 100/min (3000 ÷ 30).' },
        { text: '50/min', why: 'Ignores the paper speed.' },
        { text: '25/min', why: 'Wrong direction.' },
        { text: '150/min', why: 'No.' },
        { text: '200/min', why: 'No.' },
      ],
      answer: 0,
      explanation: 'Always check calibration (step 1) before measuring.',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c8',
      stem:
        'A 55-year-old man has no visible P waves, a regular narrow QRS at 45/min and normal QRS duration. Which rhythm is this?',
      choices: [
        { text: 'AV junctional escape rhythm', why: 'Correct. Narrow QRS, no P, 40–60/min.' },
        { text: 'Ventricular escape rhythm', why: 'Would be wide and slower.' },
        { text: 'Normal sinus rhythm', why: 'No P waves.' },
        { text: 'First-degree AV block', why: 'P waves would be present.' },
        { text: 'Sinus tachycardia', why: 'Rate is 45.' },
      ],
      answer: 0,
      explanation: 'The AV junction’s intrinsic rate (45–50) takes over when the SA node fails.',
      omm: false,
    },
  ],
};
