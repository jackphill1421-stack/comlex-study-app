// Source: FMM2/Physiology_export (1).zip › PHY^N19 - Introduction to ECG Fall 2026 revised.pptx — Fruzsina K. Johnson, MD (39 slides)
// Content marked beyondLecture is board-standard material not on the slides.

const ecgSvg = `<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="One normal ECG beat on standard grid paper. The P wave is atrial depolarization, under 0.12 s. The PR segment is the flat baseline reflecting AV nodal delay; the PR interval runs from P onset to QRS onset, 0.12 to 0.20 s. The QRS complex (Q, R, S) is ventricular depolarization, 0.10 s or less. The ST segment is flat. The T wave is ventricular repolarization; a small U wave may follow. The QT interval runs from QRS onset to the end of T; QTc by Bazett equals QT divided by the square root of RR, normally under 0.45 s in men and 0.46 s in women. One small box is 0.04 s; one large box is 0.20 s.">
<style>.eg-t{fill:var(--ink);font-size:13px;font-weight:700}.eg-l{fill:var(--ink);font-size:13px;font-weight:700}.eg-s{fill:var(--muted);font-size:10.5px}.eg-b{font-size:11px;font-weight:700}.eg-v{fill:var(--ink);font-size:11.5px}.eg-h{fill:var(--ink);font-size:12px;font-weight:700}</style>
<text class="eg-t" x="190" y="18" text-anchor="middle">One beat: waves, segments, intervals</text>
<line x1="28" y1="40" x2="28" y2="280" stroke="var(--line)" stroke-width="1.2" opacity="0.9"/>
<line x1="44" y1="40" x2="44" y2="280" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="60" y1="40" x2="60" y2="280" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="76" y1="40" x2="76" y2="280" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="92" y1="40" x2="92" y2="280" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="108" y1="40" x2="108" y2="280" stroke="var(--line)" stroke-width="1.2" opacity="0.9"/>
<line x1="124" y1="40" x2="124" y2="280" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="140" y1="40" x2="140" y2="280" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="156" y1="40" x2="156" y2="280" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="172" y1="40" x2="172" y2="280" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="188" y1="40" x2="188" y2="280" stroke="var(--line)" stroke-width="1.2" opacity="0.9"/>
<line x1="204" y1="40" x2="204" y2="280" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="220" y1="40" x2="220" y2="280" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="236" y1="40" x2="236" y2="280" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="252" y1="40" x2="252" y2="280" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="268" y1="40" x2="268" y2="280" stroke="var(--line)" stroke-width="1.2" opacity="0.9"/>
<line x1="284" y1="40" x2="284" y2="280" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="300" y1="40" x2="300" y2="280" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="316" y1="40" x2="316" y2="280" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="332" y1="40" x2="332" y2="280" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="348" y1="40" x2="348" y2="280" stroke="var(--line)" stroke-width="1.2" opacity="0.9"/>
<line x1="364" y1="40" x2="364" y2="280" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="28" y1="40" x2="364" y2="40" stroke="var(--line)" stroke-width="1.2" opacity="0.9"/>
<line x1="28" y1="56" x2="364" y2="56" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="28" y1="72" x2="364" y2="72" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="28" y1="88" x2="364" y2="88" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="28" y1="104" x2="364" y2="104" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="28" y1="120" x2="364" y2="120" stroke="var(--line)" stroke-width="1.2" opacity="0.9"/>
<line x1="28" y1="136" x2="364" y2="136" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="28" y1="152" x2="364" y2="152" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="28" y1="168" x2="364" y2="168" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="28" y1="184" x2="364" y2="184" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="28" y1="200" x2="364" y2="200" stroke="var(--line)" stroke-width="1.2" opacity="0.9"/>
<line x1="28" y1="216" x2="364" y2="216" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="28" y1="232" x2="364" y2="232" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="28" y1="248" x2="364" y2="248" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="28" y1="264" x2="364" y2="264" stroke="var(--line)" stroke-width="0.4" opacity="0.6"/>
<line x1="28" y1="280" x2="364" y2="280" stroke="var(--line)" stroke-width="1.2" opacity="0.9"/>
<path d="M28 168 L60 168 C66 168 72 148 80 148 C88 148 94 168 100 168 L124 168 L130 182 L140 52 L150 202 L156 168 L200 168 C220 168 236 118 252 118 C266 118 274 168 284 168 L300 168 C308 168 312 156 318 156 C324 156 328 168 336 168 L364 168" fill="none" stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round"/>
<text class="eg-l" x="80" y="140" text-anchor="middle" style="fill:var(--c4)">P</text>
<text class="eg-l" x="122" y="196" text-anchor="middle">Q</text>
<text class="eg-l" x="152" y="56">R</text>
<text class="eg-l" x="160" y="204">S</text>
<text class="eg-l" x="252" y="110" text-anchor="middle" style="fill:var(--c5)">T</text>
<text class="eg-l" x="318" y="148" text-anchor="middle">U</text>
<line x1="112" y1="166" x2="96" y2="96" stroke="var(--muted)" stroke-width="1"/>
<text class="eg-s" x="98" y="80" text-anchor="end">PR segment</text>
<text class="eg-s" x="98" y="92" text-anchor="end">(AV delay, baseline)</text>
<line x1="178" y1="166" x2="196" y2="96" stroke="var(--muted)" stroke-width="1"/>
<text class="eg-s" x="198" y="92">ST segment</text>
<line x1="60" y1="231" x2="60" y2="241" stroke="var(--c1)" stroke-width="2"/>
<line x1="124" y1="231" x2="124" y2="241" stroke="var(--c1)" stroke-width="2"/>
<line x1="60" y1="236" x2="124" y2="236" stroke="var(--c1)" stroke-width="2"/>
<text class="eg-b" x="92.0" y="229" text-anchor="middle" style="fill:var(--c1)">PR interval</text>
<line x1="124" y1="231" x2="124" y2="241" stroke="var(--c2)" stroke-width="2"/>
<line x1="156" y1="231" x2="156" y2="241" stroke="var(--c2)" stroke-width="2"/>
<line x1="124" y1="236" x2="156" y2="236" stroke="var(--c2)" stroke-width="2"/>
<text class="eg-b" x="140.0" y="229" text-anchor="middle" style="fill:var(--c2)">QRS</text>
<line x1="124" y1="263" x2="124" y2="273" stroke="var(--c3)" stroke-width="2"/>
<line x1="284" y1="263" x2="284" y2="273" stroke="var(--c3)" stroke-width="2"/>
<line x1="124" y1="268" x2="284" y2="268" stroke="var(--c3)" stroke-width="2"/>
<text class="eg-b" x="204.0" y="261" text-anchor="middle" style="fill:var(--c3)">QT interval</text>
<text class="eg-h" x="384" y="52">Normal values (adult)</text>
<text class="eg-v" x="384" y="71">P wave: &lt; 0.12 s (≈ 0.08–0.11 s)</text>
<text class="eg-v" x="384" y="90">PR interval: 0.12–0.20 s (3–5 small boxes)</text>
<text class="eg-v" x="384" y="109">QRS: ≤ 0.10 s (≤ 2.5 small boxes)</text>
<text class="eg-v" x="384" y="128">QTc: &lt; 0.45 s men, &lt; 0.46 s women</text>
<text class="eg-v" x="384" y="147">Bazett: QTc = QT ÷ √RR (seconds)</text>
<text class="eg-h" x="384" y="174">What each part means</text>
<text class="eg-v" x="384" y="193">P = atrial depolarization</text>
<text class="eg-v" x="384" y="212">PR segment = slow AV nodal conduction</text>
<text class="eg-v" x="384" y="231">QRS = ventricular depolarization</text>
<text class="eg-v" x="384" y="250">ST + T = ventricular repolarization</text>
<text class="eg-v" x="384" y="269">SA node firing: too small to see</text>
<text class="eg-s" x="384" y="288">1 small box = 0.04 s · 1 large box = 0.20 s</text>
</svg>`;

const leadSvg = `<svg viewBox="0 0 680 345" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ECG lead map. Left: the frontal-plane hexaxial reference system of the limb leads, with lead I at 0 degrees, aVL at minus 30, II at plus 60, aVF at plus 90, III at plus 120 and aVR at minus 150. Lateral leads I and aVL are blue; inferior leads II, III and aVF are green. Right: a horizontal cross-section of the chest viewed from below, with the right and left ventricles and precordial electrodes V1 and V2 beside the sternum (septal), V3 and V4 over the anterior wall, and V5 and V6 over the lateral wall.">
<defs><marker id="ld-ar" viewBox="0 0 8 8" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 L8 4 L0 8 z" fill="context-stroke"/></marker></defs>
<style>.ld-t{fill:var(--ink);font-size:13px;font-weight:700}.ld-n{font-size:12px;font-weight:700}.ld-s{fill:var(--muted);font-size:10.5px}.ld-k{fill:var(--ink);font-size:11px}</style>
<text class="ld-t" x="185" y="22" text-anchor="middle">Frontal plane: limb leads</text>
<text class="ld-t" x="520" y="22" text-anchor="middle">Horizontal plane: chest leads</text>
<circle cx="185" cy="165" r="108" fill="none" stroke="var(--line)" stroke-width="1.2"/>
<line x1="77.0" y1="165.0" x2="185" y2="165" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3" opacity="0.6"/>
<line x1="185" y1="165" x2="293.0" y2="165.0" stroke="var(--c2)" stroke-width="2.4" marker-end="url(#ld-ar)"/>
<text class="ld-n" x="307.0" y="169.0" text-anchor="start" style="fill:var(--c2)">I <tspan class="ld-s">0°</tspan></text>
<line x1="91.5" y1="219.0" x2="185" y2="165" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3" opacity="0.6"/>
<line x1="185" y1="165" x2="278.5" y2="111.0" stroke="var(--c2)" stroke-width="2.4" marker-end="url(#ld-ar)"/>
<text class="ld-n" x="290.7" y="108.0" text-anchor="start" style="fill:var(--c2)">aVL <tspan class="ld-s">−30°</tspan></text>
<line x1="131.0" y1="71.5" x2="185" y2="165" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3" opacity="0.6"/>
<line x1="185" y1="165" x2="239.0" y2="258.5" stroke="var(--c3)" stroke-width="2.4" marker-end="url(#ld-ar)"/>
<text class="ld-n" x="246.0" y="274.7" text-anchor="start" style="fill:var(--c3)">II <tspan class="ld-s">+60°</tspan></text>
<line x1="185.0" y1="57.0" x2="185" y2="165" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3" opacity="0.6"/>
<line x1="185" y1="165" x2="185.0" y2="273.0" stroke="var(--c3)" stroke-width="2.4" marker-end="url(#ld-ar)"/>
<text class="ld-n" x="185.0" y="297.0" text-anchor="middle" style="fill:var(--c3)">aVF <tspan class="ld-s">+90°</tspan></text>
<line x1="239.0" y1="71.5" x2="185" y2="165" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3" opacity="0.6"/>
<line x1="185" y1="165" x2="131.0" y2="258.5" stroke="var(--c3)" stroke-width="2.4" marker-end="url(#ld-ar)"/>
<text class="ld-n" x="124.0" y="274.7" text-anchor="end" style="fill:var(--c3)">III <tspan class="ld-s">+120°</tspan></text>
<line x1="278.5" y1="219.0" x2="185" y2="165" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3" opacity="0.6"/>
<line x1="185" y1="165" x2="91.5" y2="111.0" stroke="var(--muted)" stroke-width="2.4" marker-end="url(#ld-ar)"/>
<text class="ld-n" x="79.3" y="108.0" text-anchor="end" style="fill:var(--muted)">aVR <tspan class="ld-s">−150°</tspan></text>
<circle cx="185" cy="165" r="3" fill="var(--ink)"/>
<text class="ld-s" x="179" y="115" text-anchor="end">−90°</text>
<text class="ld-s" x="81" y="159">±180°</text>
<ellipse cx="520" cy="190" rx="135" ry="90" fill="none" stroke="var(--line)" stroke-width="1.6"/>
<rect x="511" y="96" width="18" height="12" rx="2" fill="var(--fill5)" stroke="var(--muted)"/>
<text class="ld-s" x="520" y="126" text-anchor="middle">sternum</text>
<text class="ld-s" x="520" y="272" text-anchor="middle">spine (posterior)</text>
<text class="ld-s" x="393" y="194">R</text>
<text class="ld-s" x="639" y="218">L</text>
<ellipse cx="500" cy="168" rx="46" ry="30" fill="var(--fill2)" stroke="var(--c2)" stroke-width="1.4" transform="rotate(-15 500 168)"/>
<ellipse cx="556" cy="194" rx="46" ry="40" fill="var(--fill1)" stroke="var(--c1)" stroke-width="1.6"/>
<ellipse cx="556" cy="194" rx="24" ry="20" fill="var(--paper)" stroke="var(--c1)" stroke-width="1"/>
<text class="ld-n" x="556" y="198" text-anchor="middle" style="fill:var(--ink)">LV</text>
<text class="ld-n" x="482" y="166" text-anchor="middle" style="fill:var(--ink)">RV</text>
<text class="ld-s" x="520" y="226" text-anchor="end">septum</text>
<line x1="522" y1="222" x2="528" y2="186" stroke="var(--muted)" stroke-width="1"/>
<circle cx="498" cy="101.2" r="6" fill="var(--c4)" stroke="var(--paper)" stroke-width="1.5"/>
<text class="ld-n" x="496.2" y="89.3" text-anchor="middle" style="fill:var(--c4)">V1</text>
<circle cx="542" cy="101.2" r="6" fill="var(--c4)" stroke="var(--paper)" stroke-width="1.5"/>
<text class="ld-n" x="543.8" y="89.3" text-anchor="middle" style="fill:var(--c4)">V2</text>
<circle cx="584" cy="110.8" r="6" fill="var(--c1)" stroke="var(--paper)" stroke-width="1.5"/>
<text class="ld-n" x="589.4" y="99.7" text-anchor="start" style="fill:var(--c1)">V3</text>
<circle cx="620" cy="129.5" r="6" fill="var(--c1)" stroke="var(--paper)" stroke-width="1.5"/>
<text class="ld-n" x="629.5" y="120.6" text-anchor="start" style="fill:var(--c1)">V4</text>
<circle cx="646" cy="157.7" r="6" fill="var(--c2)" stroke="var(--paper)" stroke-width="1.5"/>
<text class="ld-n" x="659.9" y="153.7" text-anchor="start" style="fill:var(--c2)">V5</text>
<circle cx="655" cy="190" r="6" fill="var(--c2)" stroke="var(--paper)" stroke-width="1.5"/>
<text class="ld-n" x="665" y="194" style="fill:var(--c2)">V6</text>
<text class="ld-s" x="520" y="296" text-anchor="middle">viewed from the feet</text>
<rect x="20" y="326" width="12" height="12" rx="2" fill="var(--c3)"/>
<text class="ld-k" x="37" y="336">Inferior: II, III, aVF</text>
<rect x="175" y="326" width="12" height="12" rx="2" fill="var(--c2)"/>
<text class="ld-k" x="192" y="336">Lateral: I, aVL (high); V5, V6 (low)</text>
<rect x="420" y="326" width="12" height="12" rx="2" fill="var(--c4)"/>
<text class="ld-k" x="437" y="336">Septal: V1, V2</text>
<rect x="545" y="326" width="12" height="12" rx="2" fill="var(--c1)"/>
<text class="ld-k" x="562" y="336">Anterior: V3, V4</text>
</svg>`;

export default {
  summary: [
    '**Conduction path**: SA node → 3 internodal pathways (+ Bachmann’s interatrial pathway to the LA) → **AV node** (the **only** normal electrical path from atria to ventricles) → His bundle → right and left bundle branches (**left splits into anterior and posterior fascicles**) → **Purkinje fibers**. The **moderator band** carries part of the **right bundle branch** straight to the anterior papillary muscle of the tricuspid valve.',
    '**The SA node is the pacemaker because it is fastest** (60–100/min) and **overdrive-suppresses** latent pacemakers: atrial 55–60, AV node 45–50, His 40–45, bundle branches 40–45, Purkinje 30–40. **Conduction velocity, slowest → fastest: AV node < atrial/ventricular muscle < His bundle < Purkinje fibers**. Speed tracks the size of the **phase 0 inward current** (Na⁺ in fast-response cells, Ca²⁺ through L-type channels in nodal cells).',
    '**AV nodal delay** lets the atria finish filling the ventricles. Because the AV node is nodal tissue, anything that changes SA rate changes AV conduction the same way: **β₁ (NE/Epi) speeds** it; **M₂ (ACh) slows** it; **verapamil and diltiazem** slow it ("**VD will break your heart**"), and too much causes **AV block**.',
    '**The ECG records vectors**: depolarization creates dipoles (cell surface currents) whose sum is the **mean electrical vector**. A vector **parallel to a lead and pointing at its positive electrode → the largest positive deflection**; pointing away → negative; **perpendicular → no deflection**. Limb leads (**I, II, III** bipolar Einthoven; **aVR, aVL, aVF** augmented Goldberger) view the **frontal** plane; **V1–V6** view the **horizontal** plane (V1/V2 at the **4th ICS** beside the sternum, V4 at the **5th ICS, midclavicular line**).',
    '**Lead territories (high-yield for infarct localization)**: **I, aVL high lateral; II, III, aVF inferior; V1–V2 septal; V3–V4 anterior; V5–V6 low lateral**. Normal intervals: **PR 0.12–0.20 s**, **QRS ≤ 0.10 s**, **QTc < 0.45 s (men) / < 0.46 s (women)** by **Bazett (QT/√RR)**. The septum depolarizes **left → right** (small **r in V1**, small **q in V5/V6**). A prolonged QT predisposes to **torsades**.',
  ],
  sections: [
    {
      id: 'conduction',
      title: 'Conduction system and pacemakers',
      nodes: [
        { type: 'slide', n: 4, caption: 'Anatomy of the cardiac conduction system: SA node, internodal and interatrial pathways, AV node, His bundle, bundle branches, fascicles, Purkinje fibers and the moderator band.', identify: ['SA node', 'AV node', 'Bundle of His', 'Left anterior and posterior fascicles', 'Moderator band', 'Purkinje fibers'] },
        {
          type: 'table',
          head: ['Pacemaker site', 'Intrinsic rate (beats/min)'],
          rows: [
            ['**SA node**', '**60–100**'],
            ['Atrial cells', '55–60'],
            ['**AV node**', '**45–50**'],
            ['Bundle of His', '40–45'],
            ['Bundle branches', '40–45'],
            ['**Purkinje cells**', '**30–40**'],
          ],
        },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why the SA node wins: overdrive suppression',
          items: [
            'Every cell in the system **can** pace (latent pacemakers), but the **SA node** has the fastest phase-4 depolarization, so it fires first and depolarizes everything downstream before they reach threshold on their own.',
            'Being driven faster than their own rate actively **suppresses** latent pacemakers (more Na⁺/K⁺-ATPase activity hyperpolarizes them). After sudden SA arrest, a pause precedes the **escape rhythm**.',
            'Clinical correlate: **junctional escape ~45–50/min** (narrow QRS); **ventricular escape ~30–40/min** (wide QRS), as in complete heart block (beyond lecture).',
          ],
        },
        { type: 'slide', n: 6, caption: 'Pacemaker settings: the SA node "beats all other latent pacemakers to the punch" (overdrive suppression).', identify: ['SA node 60–100', 'AV node 45–50', 'Purkinje 30–40'] },
        { type: 'slide', n: 8, caption: 'AV nodal delay and the order of conduction velocity, slowest to fastest: AV node, atrial and ventricular contractile cells, His bundle, Purkinje fibers.', identify: ['AV node (slowest)', 'Purkinje fibers (fastest)'] },
        {
          type: 'table',
          head: ['Influence', 'Receptor / target', 'SA rate (chronotropy)', 'AV conduction (dromotropy)'],
          rows: [
            ['Sympathetic (NE, Epi)', '**β₁**', '↑', '**↑** (PR shortens)'],
            ['Parasympathetic (ACh, vagus)', '**M₂**', '↓', '**↓** (PR lengthens)'],
            ['**Verapamil, diltiazem** (non-DHP CCBs)', 'L-type Ca²⁺ channels (nodal phase 0)', '↓', '**↓**; excess → **AV block**'],
          ],
        },
        {
          type: 'callout',
          variant: 'boards',
          title: 'Boards',
          items: [
            '"**VD will break your heart**": **verapamil + diltiazem** are the cardio-selective CCBs; dihydropyridines (amlodipine, nifedipine) act on vessels and cause **reflex tachycardia**.',
            '**Fastest conduction = Purkinje** (rapid ventricular synchrony); **slowest = AV node** ("Park At Venture Avenue": Purkinje > Atria > Ventricles > AV node is the classic speed order; the lecture groups atria and ventricles together).',
            'AV nodal delay = the **PR segment** on the ECG.',
          ],
          beyondLecture: true,
        },
        {
          type: 'callout',
          variant: 'omm',
          title: 'OMM link: autonomic control of rate and AV conduction (beyond lecture)',
          items: [
            'Cardiac sympathetics: **T1–T5** (upper thoracic chain → cervical ganglia); the **right** side favors the **SA node** (rate), the **left** side the **AV node** and ventricular contractility.',
            'Parasympathetics: **vagus (CN X)**; the right vagus mainly slows the SA node, the left vagus the AV node. Suboccipital/OA treatment and rib raising are used to modulate this balance.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'vectors',
      title: 'Vectors: how the ECG is generated',
      nodes: [
        {
          type: 'list',
          items: [
            'As depolarization spreads, a **dipole** forms between depolarized and resting (not-yet-depolarized) myocardium; the resulting **cell surface current** has a direction and magnitude: the **electrical vector**.',
            'The **mean electrical vector** is the average of all the small vectors at that instant. Each wave has its own: **P-wave**, **QRS**, **ST-segment** and **T-wave** vectors.',
            'Skin electrodes record vectors as they pass under them: that recording is the **ECG**.',
          ],
        },
        { type: 'slide', n: 12, caption: 'The mean electrical vector is the average of all instantaneous small vectors during depolarization.', identify: ['Small vectors', 'Mean vector'] },
        { type: 'slide', n: 14, caption: 'The same vector recorded by three electrodes: parallel and toward (+) = positive; parallel but away = negative; perpendicular = no deflection.', identify: ['Lead A (positive)', 'Lead B (negative)', 'Lead C (flat)'] },
        { type: 'slide', n: 26, caption: 'Lead I recording different vectors: parallel = largest upright deflection; at an angle = smaller; perpendicular = none (or equiphasic); pointing away = negative.', identify: ['Parallel', 'Angled', 'Perpendicular', 'Opposite'] },
        {
          type: 'callout',
          variant: 'mechanism',
          title: 'Why repolarization makes an upright T wave (beyond lecture)',
          items: [
            'A **depolarization** wave moving **toward** a positive electrode gives an upward deflection.',
            'A **repolarization** wave moving toward the electrode would give a **downward** deflection; yet the T wave is upright in most leads because ventricular **repolarization runs epicardium → endocardium** (epicardial APs are shorter), the **opposite** direction to depolarization. Two negatives make a positive.',
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'leads',
      title: 'The 12 leads and what they look at',
      nodes: [
        {
          type: 'table',
          head: ['Lead set', 'Leads', 'Built from', 'Plane'],
          rows: [
            ['**Bipolar limb (Einthoven)**', 'I (LA + / RA −), II (LL + / RA −), III (LL + / LA −)', 'Pairs of limb electrodes: Einthoven’s triangle', 'Frontal'],
            ['**Augmented unipolar (Goldberger)**', 'aVR, aVL, aVF', 'One limb electrode (+) vs a combined central reference', 'Frontal'],
            ['**Precordial (chest)**', 'V1–V6', 'Chest electrode (+) vs central terminal', '**Horizontal**'],
          ],
        },
        { type: 'slide', n: 17, caption: 'Einthoven’s triangle formed by the bipolar limb leads I, II and III.', identify: ['Lead I', 'Lead II', 'Lead III', 'Right arm', 'Left arm', 'Left leg'] },
        { type: 'slide', n: 20, caption: 'Limb and augmented leads combine into the hexaxial reference system used to find the mean QRS axis in the frontal plane.', identify: ['Hexaxial reference', 'aVR', 'aVL', 'aVF'] },
        { type: 'slide', n: 22, caption: 'Precordial (chest) leads look at the heart in the horizontal plane: V1–V2 over the RV/septum, V3–V4 anterior, V5–V6 lateral.', identify: ['V1', 'V2', 'V3', 'V4', 'V5', 'V6', 'LV', 'RV'] },
        { type: 'svg', title: 'Lead geometry and territories', svg: leadSvg },
        {
          type: 'table',
          head: ['Electrode', 'Placement'],
          rows: [
            ['**V1**', '**4th ICS, right sternal border**'],
            ['**V2**', '**4th ICS, left sternal border**'],
            ['V3', 'Midway between V2 and V4'],
            ['**V4**', '**5th ICS, left midclavicular line**'],
            ['V5', 'Same level as V4, left anterior axillary line'],
            ['V6', 'Same level as V4, left midaxillary line'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Finding the 4th intercostal space',
          items: [
            'Palpate the **sternal angle (angle of Louis)**: the 2nd rib attaches there; the space below it is the **2nd ICS**. Count down two more spaces to the **4th ICS** for V1/V2.',
            'Precordial leads must be placed **exactly**; misplacing V1/V2 one space too high can mimic an incomplete RBBB or septal changes.',
          ],
        },
        {
          type: 'table',
          head: ['Territory', 'Leads', 'Usual culprit artery (beyond lecture)'],
          rows: [
            ['**High lateral**', '**I, aVL**', 'LCx or diagonal of LAD'],
            ['**Inferior**', '**II, III, aVF**', '**RCA** (~80–85%), otherwise LCx'],
            ['**Septal**', '**V1, V2**', 'LAD (septal perforators)'],
            ['**Anterior**', '**V3, V4**', '**LAD**'],
            ['**Low lateral**', '**V5, V6**', 'LCx (or LAD)'],
          ],
          beyondLecture: true,
        },
      ],
    },
    {
      id: 'waves',
      title: 'Waves, segments and intervals of the normal ECG',
      nodes: [
        { type: 'svg', title: 'Anatomy of one beat', svg: ecgSvg },
        { type: 'slide', n: 29, caption: 'The classical ECG curve with its waves, segments and intervals, and the J point at the end of the QRS.', identify: ['P wave', 'PR interval', 'QRS complex', 'J point', 'ST segment', 'T wave', 'QT interval', 'U wave'] },
        { type: 'slide', n: 30, caption: 'Conduction mapped to the ECG: SA discharge (invisible) → atrial depolarization (P) → AV delay → ventricular depolarization (QRS); T = ventricular repolarization.', identify: ['SA node', 'AV node', 'Bundle of His', 'P', 'QRS', 'T'] },
        {
          type: 'table',
          head: ['Component', 'Represents', 'Normal / key features'],
          rows: [
            ['**P wave**', 'Atrial depolarization', '**Always upright in II** in sinus rhythm; **negative in aVR**; often **biphasic in V1** (negative part < 1 mm); duration **< 0.12 s** (0.08–0.11 s); amplitude **< 2.5 mm** in limb leads'],
            ['**PR interval**', 'P onset → QRS onset: atria + AV node + His–Purkinje', '**0.12–0.20 s** (3–5 small boxes)'],
            ['**PR segment**', 'End of P → QRS onset: **slow AV nodal conduction**', 'The **isoelectric baseline** used to measure all amplitudes'],
            ['**QRS**', 'Ventricular depolarization', '**≤ 0.10 s** (lecture table; ≤ 0.12 s in many references)'],
            ['**ST segment**', 'Plateau (phase 2): ventricles uniformly depolarized', 'Isoelectric; elevation/depression = injury/ischemia'],
            ['**T wave**', 'Ventricular repolarization', 'Upright in most leads (inverted in aVR)'],
            ['**U wave**', 'Uncertain origin', 'Most prominent **V2–V3**; larger in young people, athletes, slow HR; ~1/3 of T height; **inversion = pathology** (ischemia, HTN)'],
            ['**QT interval**', 'Total ventricular de- + repolarization', 'Rate dependent; correct with **Bazett: QTc = QT/√RR** (s); **QTc < 0.45 s men, < 0.46 s women**'],
          ],
        },
        { type: 'slide', n: 34, caption: 'Vectors of the QRS: septum left → right (r in V1, q in V5), LV free wall leftward and down (S in V1, R in V5), base backward and up (S in V5).', identify: ['Septal vector', 'Free-wall vector', 'Basal vector', 'V1', 'V5'] },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Septal depolarization**: **left → right** because the septum receives Purkinje fibers from the **left** bundle branch → small **r in V1**, small **q in V5/V6** ("septal q waves").',
            '**Free-wall depolarization**: leftward and downward, endocardium → epicardium; the large **LV** vector dominates (RV vector is buried) → **S in V1**, **R in V5**.',
            '**Basal depolarization**: backward and upward → not seen in V1; small **S in V5**.',
          ],
        },
        { type: 'slide', n: 27, caption: 'The four mean electrical vectors of the ECG (P, QRS, ST, T) projected on the frontal and horizontal planes.', identify: ['P vector', 'QRS vector', 'T vector'] },
        { type: 'slide', n: 36, caption: 'QT and corrected QT: measured from QRS onset to the end of T; Bazett’s formula divides QT by the square root of the RR interval.', identify: ['QT interval', 'RR interval', 'Bazett formula'] },
        {
          type: 'list',
          items: [
            '**QT varies inversely with heart rate** (longer at slow rates), so always use the **QTc**.',
            '**Prolonged QT** predisposes to life-threatening ventricular arrhythmias (**torsades de pointes**). Causes: **congenital** (ion channel mutations: long QT syndrome) or **acquired** (drugs, electrolytes).',
          ],
        },
        { type: 'slide', n: 37, caption: 'Summary of ECG intervals: normal values, causes of a short interval and causes of a long interval.', identify: ['PR 0.12–0.20 s', 'QRS ≤ 0.10 s', 'QTc ≤ 0.44 s'] },
        {
          type: 'table',
          head: ['Interval', 'Short', 'Long'],
          rows: [
            ['**PR**', '**Pre-excitation (WPW)**, junctional rhythm', '**First-degree AV block**'],
            ['**QRS**', '—', '**Bundle branch blocks**, ventricular ectopic beats, toxic drug effect (class I antiarrhythmics), **severe hyperkalemia**'],
            ['**QT**', '**Hypercalcemia**, tachycardia', '**Hypocalcemia**, **hypokalemia** (↑ QU with U waves), **hypomagnesemia**, myocardial ischemia, congenital long QT, drugs'],
          ],
        },
        { type: 'slide', n: 38, caption: 'A normal adult 12-lead ECG: upright P in II, narrow QRS, septal q waves laterally, R-wave progression across V1–V6.', identify: ['Lead II P wave', 'Narrow QRS', 'R-wave progression'] },
        {
          type: 'callout',
          variant: 'warn',
          title: 'Inconsistent numbers in the slides',
          items: [
            '**P-wave duration**: slide 32 says it "should be 0.12 seconds," but slide 31 gives **0.08–0.11 s**. The normal P wave is **< 0.12 s**; ≥ 0.12 s suggests **left atrial enlargement** (broad, notched "P mitrale").',
            '**PR interval**: slide 33 says **0.12–0.22 s**; the interval table on slide 37 and standard references say **0.12–0.20 s**. Use **> 0.20 s = first-degree AV block** on boards.',
            '**QTc cutoff**: slide 36 gives **< 0.45 s (men) / < 0.46 s (women)**; the slide 37 table says **≤ 0.44 s**. Both appear in references; know the sex-specific values and that **> 0.50 s** carries a high torsades risk.',
          ],
        },
        {
          type: 'callout',
          variant: 'mnemonic',
          title: 'Electrolytes on the ECG (beyond lecture)',
          items: [
            '**Hypokalemia**: flat T, **U waves**, long QU. **Hyperkalemia**: **peaked T** → wide QRS → sine wave.',
            '**Hypocalcemia**: long QT (long ST segment). **Hypercalcemia**: short QT.',
          ],
          beyondLecture: true,
        },
      ],
    },
  ],
  foundation: [
    {
      id: 'f1',
      stem: 'Why is the SA node normally the pacemaker of the heart?',
      choices: [
        { text: 'It is the only tissue capable of automaticity', why: 'All conduction tissue has latent automaticity.' },
        { text: 'It has the highest intrinsic rate and overdrive-suppresses latent pacemakers', why: 'Correct.' },
        { text: 'It has the fastest conduction velocity', why: 'Purkinje fibers conduct fastest.' },
        { text: 'It uses fast Na⁺ channels for phase 0', why: 'SA phase 0 is an L-type Ca²⁺ current.' },
        { text: 'It is directly innervated only by sympathetic fibers', why: 'It receives both divisions.' },
      ],
      answer: 1,
      explanation: 'SA 60–100/min beats atrial 55–60, AV 45–50, His/bundle branches 40–45, Purkinje 30–40.',
      omm: false,
    },
    {
      id: 'f2',
      stem: 'Which tissue has the slowest conduction velocity?',
      choices: [
        { text: 'Purkinje fibers', why: 'Fastest.' },
        { text: 'His bundle', why: 'Fast.' },
        { text: 'Atrial muscle', why: 'Intermediate.' },
        { text: 'AV node', why: 'Correct. Slow Ca²⁺-dependent phase 0.' },
        { text: 'Ventricular muscle', why: 'Intermediate.' },
      ],
      answer: 3,
      explanation: 'AV nodal delay lets atrial contraction finish ventricular filling.',
      omm: false,
    },
    {
      id: 'f3',
      stem: 'Conduction velocity through cardiac tissue depends mainly on:',
      choices: [
        { text: 'The resting membrane potential alone', why: 'It influences channel availability, but the lecture’s determinant is phase 0 current.' },
        { text: 'The size of the inward current during the phase 0 upstroke', why: 'Correct.' },
        { text: 'Repolarizing K⁺ current', why: 'Affects AP duration.' },
        { text: 'Cell length', why: 'Not the lecture’s point.' },
        { text: 'Heart rate', why: 'Not directly.' },
      ],
      answer: 1,
      explanation: 'Big fast Na⁺ current = fast; small L-type Ca²⁺ current (SA, AV) = slow.',
      omm: false,
    },
    {
      id: 'f4',
      stem: 'Which effect does a β₁ agonist have on the AV node?',
      choices: [
        { text: 'Slows conduction, prolonging PR', why: 'That is M₂.' },
        { text: 'Speeds conduction, shortening PR', why: 'Correct.' },
        { text: 'No effect; β₁ acts only on ventricles', why: 'β₁ affects nodal tissue.' },
        { text: 'Blocks L-type channels', why: 'β₁ increases L-type current.' },
        { text: 'Causes AV block', why: 'Non-DHP CCB or excess vagal tone.' },
      ],
      answer: 1,
      explanation: 'Anything that changes SA rate changes AV conduction the same way.',
      omm: false,
    },
    {
      id: 'f5',
      stem: 'A mean electrical vector runs exactly perpendicular to lead I. What does lead I record?',
      choices: [
        { text: 'Largest positive deflection', why: 'Parallel and toward (+).' },
        { text: 'Largest negative deflection', why: 'Parallel and away.' },
        { text: 'No (or equiphasic) deflection', why: 'Correct.' },
        { text: 'A small positive deflection', why: 'Angled toward (+).' },
        { text: 'A U wave', why: 'Unrelated.' },
      ],
      answer: 2,
      explanation: 'Projection of the vector on the lead axis is zero.',
      omm: false,
    },
    {
      id: 'f6',
      stem: 'Which leads look at the heart in the horizontal plane?',
      choices: [
        { text: 'I, II, III', why: 'Frontal (Einthoven).' },
        { text: 'aVR, aVL, aVF', why: 'Frontal (Goldberger).' },
        { text: 'V1–V6', why: 'Correct.' },
        { text: 'II, III, aVF', why: 'Inferior frontal leads.' },
        { text: 'I and aVL', why: 'High lateral, frontal.' },
      ],
      answer: 2,
      explanation: 'Limb leads → frontal plane and QRS axis; precordial → horizontal plane.',
      omm: false,
    },
    {
      id: 'f7',
      stem: 'Where is V4 placed?',
      choices: [
        { text: '4th ICS, right sternal border', why: 'V1.' },
        { text: '4th ICS, left sternal border', why: 'V2.' },
        { text: '5th ICS, left midclavicular line', why: 'Correct.' },
        { text: '5th ICS, left midaxillary line', why: 'V6 level.' },
        { text: '2nd ICS, left sternal border', why: 'Pulmonic auscultation area.' },
      ],
      answer: 2,
      explanation: 'Find the sternal angle → 2nd rib → count down.',
      omm: false,
    },
    {
      id: 'f8',
      stem: 'Which group of leads looks at the inferior wall?',
      choices: [
        { text: 'I, aVL', why: 'High lateral.' },
        { text: 'II, III, aVF', why: 'Correct.' },
        { text: 'V1, V2', why: 'Septal.' },
        { text: 'V3, V4', why: 'Anterior.' },
        { text: 'V5, V6', why: 'Low lateral.' },
      ],
      answer: 1,
      explanation: 'Inferior MI → usually RCA.',
      omm: false,
    },
    {
      id: 'f9',
      stem: 'What does the PR segment represent?',
      choices: [
        { text: 'Atrial depolarization', why: 'P wave.' },
        { text: 'Slow conduction through the AV node; it also serves as the isoelectric baseline', why: 'Correct.' },
        { text: 'Ventricular repolarization', why: 'T wave.' },
        { text: 'SA node discharge', why: 'Too small to record.' },
        { text: 'Atrial repolarization only', why: 'Atrial repolarization is hidden in the QRS.' },
      ],
      answer: 1,
      explanation: 'PR interval = P onset to QRS onset; PR segment = end of P to QRS onset.',
      omm: false,
    },
    {
      id: 'f10',
      stem: 'A normal person’s V1 shows a small initial r wave and V6 shows a small initial q wave. Which depolarization produces these?',
      choices: [
        { text: 'LV free wall, right to left', why: 'Produces S in V1, R in V6.' },
        { text: 'Interventricular septum, left to right', why: 'Correct. Septum is supplied by the left bundle.' },
        { text: 'Ventricular base', why: 'Produces S in V5.' },
        { text: 'Atria', why: 'P wave.' },
        { text: 'RV free wall', why: 'Buried by the LV vector.' },
      ],
      answer: 1,
      explanation: 'Loss of septal q waves can follow LBBB.',
      omm: false,
    },
    {
      id: 'f11',
      stem: 'Heart rate is 60/min (RR = 1.0 s) and measured QT is 0.40 s. What is the QTc by Bazett’s formula?',
      choices: [
        { text: '0.40 s', why: 'Correct. QT ÷ √1.0 = 0.40.' },
        { text: '0.20 s', why: 'Divides by RR × 2.' },
        { text: '0.63 s', why: 'Uses √0.40.' },
        { text: '0.80 s', why: 'Multiplies.' },
        { text: 'Cannot be calculated', why: 'It can.' },
      ],
      answer: 0,
      explanation: 'At 60/min, QTc = QT; at faster rates QTc > QT.',
      omm: false,
    },
    {
      id: 'f12',
      stem: 'Which finding is consistent with a normal sinus P wave?',
      choices: [
        { text: 'Negative in lead II', why: 'Sinus P is always upright in II.' },
        { text: 'Upright in aVR', why: 'Normally negative in aVR.' },
        { text: 'Biphasic in V1 with a negative portion < 1 mm', why: 'Correct.' },
        { text: 'Duration 0.14 s', why: 'Too long (≥ 0.12 s).' },
        { text: 'Amplitude 3.5 mm in II', why: 'Normal < 2.5 mm.' },
      ],
      answer: 2,
      explanation: 'P > 2.5 mm in II = right atrial enlargement (P pulmonale); ≥ 0.12 s = left atrial enlargement.',
      omm: false,
    },
  ],
  clinical: [
    {
      id: 'c1',
      stem:
        'A 64-year-old man with hypertension and atrial fibrillation is started on diltiazem. Two days later his HR is 38/min and he is lightheaded; the ECG shows P waves not followed by QRS complexes. Which mechanism explains this?',
      choices: [
        { text: 'Blockade of L-type Ca²⁺ channels that produce the nodal phase 0 upstroke, slowing AV conduction into AV block', why: 'Correct. "VD will break your heart."' },
        { text: 'Blockade of fast Na⁺ channels in Purkinje fibers', why: 'Class I antiarrhythmic effect.' },
        { text: 'β₁ agonism', why: 'Would speed AV conduction.' },
        { text: 'Peripheral vasodilation causing reflex bradycardia', why: 'Vasodilation causes reflex tachycardia.' },
        { text: 'Hyperkalemia', why: 'Not the drug’s mechanism.' },
      ],
      answer: 0,
      explanation: 'Non-DHP CCBs slow SA rate and AV conduction.',
      omm: false,
    },
    {
      id: 'c2',
      stem:
        'A 58-year-old woman has crushing chest pain. Her ECG shows ST elevation in II, III and aVF with reciprocal depression in I and aVL. Which territory is injured, and which artery is most likely occluded?',
      choices: [
        { text: 'Inferior wall; right coronary artery', why: 'Correct.' },
        { text: 'Anterior wall; LAD', why: 'V3–V4.' },
        { text: 'High lateral; left circumflex', why: 'I and aVL would be elevated.' },
        { text: 'Septum; LAD septal branches', why: 'V1–V2.' },
        { text: 'Posterior; PDA only', why: 'Posterior MI shows ST depression V1–V3.' },
      ],
      answer: 0,
      explanation: 'Inferior MI: check right-sided leads (RV infarct) and watch for AV block (RCA supplies the AV node in most people).',
      omm: false,
      beyondLecture: true,
    },
    {
      id: 'c3',
      stem:
        'A 22-year-old woman faints after starting a new antibiotic. Her ECG shows HR 75/min (RR 0.8 s) and a QT of 0.50 s. Calculate her QTc and name the arrhythmia she is at risk for.',
      choices: [
        { text: 'QTc ≈ 0.56 s; torsades de pointes', why: 'Correct. 0.50/√0.8 = 0.50/0.894 ≈ 0.56 s (> 0.46).' },
        { text: 'QTc ≈ 0.40 s; normal', why: 'Multiplies by 0.8.' },
        { text: 'QTc ≈ 0.63 s; atrial fibrillation', why: 'Divides by 0.8 without the square root.' },
        { text: 'QTc ≈ 0.45 s; first-degree AV block', why: 'Wrong arithmetic and wrong interval.' },
        { text: 'QTc ≈ 0.56 s; WPW', why: 'WPW shortens PR.' },
      ],
      answer: 0,
      explanation: 'Macrolides and fluoroquinolones prolong QT; check K⁺ and Mg²⁺.',
      omm: false,
    },
    {
      id: 'c4',
      stem:
        'A 19-year-old man with palpitations has a PR interval of 0.09 s, a slurred upstroke of the QRS and a QRS of 0.12 s. Which explanation fits the short PR?',
      choices: [
        { text: 'An accessory pathway bypasses the AV node, removing the AV nodal delay (pre-excitation)', why: 'Correct. WPW (delta wave).' },
        { text: 'First-degree AV block', why: 'Long PR.' },
        { text: 'Hypercalcemia', why: 'Shortens QT.' },
        { text: 'Increased vagal tone', why: 'Lengthens PR.' },
        { text: 'Left atrial enlargement', why: 'Widens P.' },
      ],
      answer: 0,
      explanation: 'The PR segment is the AV nodal delay; skip the node and it vanishes.',
      omm: false,
    },
    {
      id: 'c5',
      stem:
        'A 70-year-old woman with complete heart block has regular P waves at 80/min and regular, wide QRS complexes at 34/min, unrelated to the P waves. Where is the escape pacemaker?',
      choices: [
        { text: 'Ventricular (Purkinje) tissue', why: 'Correct. Rate 30–40, wide QRS.' },
        { text: 'SA node', why: 'It drives the P waves but is blocked.' },
        { text: 'AV junction', why: 'Rate 45–50 with a narrow QRS.' },
        { text: 'Atrial cells', why: 'Would make P waves.' },
        { text: 'His bundle', why: '40–45 and usually narrow.' },
      ],
      answer: 0,
      explanation: 'Latent pacemakers take over below the block at their own intrinsic rate.',
      omm: false,
    },
    {
      id: 'c6',
      stem:
        'A student places V1 and V2 in the 2nd intercostal space instead of the 4th. Which landmark should she have used to count correctly?',
      choices: [
        { text: 'Sternal angle (angle of Louis) at the 2nd rib; the space below is the 2nd ICS; count down two more spaces', why: 'Correct.' },
        { text: 'The nipple', why: 'Unreliable, especially in women.' },
        { text: 'Xiphoid process, counting upward', why: 'Not the standard method.' },
        { text: 'Count down from the clavicle', why: 'The first rib sits behind the clavicle and is hard to feel; counting from the clavicle is error-prone.' },
        { text: 'Suprasternal notch = 2nd ICS', why: 'No.' },
      ],
      answer: 0,
      explanation: 'High V1/V2 can mimic RBBB patterns or septal changes.',
      omm: false,
    },
    {
      id: 'c7',
      stem:
        'A 45-year-old woman with chronic diarrhea feels weak. Her ECG shows flattened T waves, prominent U waves in V2–V3 and an apparently long QT. Which electrolyte disturbance is most likely?',
      choices: [
        { text: 'Hypokalemia', why: 'Correct. U waves; the "long QT" is really a long QU.' },
        { text: 'Hyperkalemia', why: 'Peaked T, wide QRS.' },
        { text: 'Hypercalcemia', why: 'Short QT.' },
        { text: 'Hypernatremia', why: 'No characteristic ECG.' },
        { text: 'Hypermagnesemia', why: 'Not this pattern.' },
      ],
      answer: 0,
      explanation: 'Lecture table: hypokalemia lengthens the QT (↑ QU, U waves).',
      omm: false,
    },
    {
      id: 'c8',
      stem:
        'A 30-year-old woman has palpitations after high-velocity cervicothoracic manipulation elsewhere. Exam shows tissue texture changes at T2–T4 on the left. Her ECG shows sinus tachycardia at 110/min with a PR of 0.11 s. Which autonomic change best explains both ECG findings?',
      choices: [
        { text: 'Increased sympathetic (β₁) drive to the SA and AV nodes, raising rate and speeding AV conduction', why: 'Correct. Upper thoracic facilitation → ↑ chronotropy and dromotropy.' },
        { text: 'Increased vagal tone', why: 'Would slow rate and lengthen PR.' },
        { text: 'L-type channel blockade', why: 'Slows both.' },
        { text: 'An accessory pathway', why: 'A PR of 0.11 s at 110/min with a normal QRS fits sympathetic shortening; no delta wave is described.' },
        { text: 'Hyperkalemia', why: 'Not consistent.' },
      ],
      answer: 0,
      explanation: 'Cardiac sympathetics arise from T1–T5; viscerosomatic/somatovisceral reflexes link this region to the heart.',
      omm: true,
      beyondLecture: true,
    },
  ],
};
