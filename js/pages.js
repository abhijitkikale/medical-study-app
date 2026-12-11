// Handwritten-style copies of the original note pages. Each keeps the scan one tap away.
const scan = (file, w, h, alt) => `<details class="orig"><summary>See the original scan</summary><img src="img/${file}" alt="${alt}" loading="lazy" width="${w}" height="${h}"></details>`;
const page = (html, label, sc) => `<div class="pgwrap"><div class="pg" role="group" aria-label="${label}">${html}</div>${sc}</div>`;

/* ---------- amino acid drawing ---------- */
const INK = '#3b4252', PUR = '#a24fd8';
function aa({ chain = [], hl = -1, hlc = '#dbe9ff', ring = null, ringTxt = '' } = {}) {
  const cx = 100; let o = '';
  const T = (x, y, s, a = 'middle', c = '') => `<text x="${x}" y="${y}" text-anchor="${a}"${c ? ` fill="${c}"` : ''}>${s}</text>`;
  o += T(cx, 16, 'COO⁻') + `<path d="M${cx} 22V42"/>` + T(cx, 56, 'C') + T(44, 56, 'H₃N⁺') + T(158, 56, 'H') + `<path d="M64 52H91M109 52H144"/>`;
  let y = 60;
  chain.forEach((s, i) => {
    if (i === hl) o += `<rect x="${cx - 38}" y="${y + 14}" width="76" height="24" rx="4" fill="${hlc}" stroke="none"/>`;
    o += `<path d="M${cx} ${y}V${y + 14}"/>` + T(cx, y + 32, s);
    y += 36;
  });
  if (ring) {
    const hx = (r, k) => [cx + r * Math.cos(Math.PI / 6 + k * Math.PI / 3 - Math.PI / 2 + Math.PI / 6 * 0), 0];
    const hexPts = (px, py, r) => [0, 1, 2, 3, 4, 5].map((k) => { const a = -Math.PI / 2 + k * Math.PI / 3; return [px + r * Math.cos(a), py + r * Math.sin(a)]; });
    const poly = (p, c = INK, f = 'none') => `<polygon points="${p.map((q) => q.map((n) => n.toFixed(1)).join(',')).join(' ')}" stroke="${c}" fill="${f}"/>`;
    if (ring === 'benzene' || ring === 'phenol') {
      const cy = y + 14 + 28; o += `<path d="M${cx} ${y}V${y + 14}"/>` + poly(hexPts(cx, cy, 28)) + `<circle cx="${cx}" cy="${cy}" r="15" fill="#d9d9de" stroke="${INK}"/>`;
      if (ring === 'phenol') o += `<path d="M${cx} ${cy + 28}v12"/>` + T(cx, cy + 56, 'OH');
      y = cy + (ring === 'phenol' ? 62 : 34);
    } else if (ring === 'indole') {
      const hxc = cx - 42.8, cy = y + 34;
      o += `<path d="M${cx} ${y}V${y + 14}"/>`;
      o += poly(hexPts(hxc, cy, 24).map(([a, b]) => [a, b]).map(([a, b], i) => [a, b - 0]), PUR);
      // rotate hexagon to flat-sided: use pointy-side hex but pentagon on right
      const A = [hxc + 20.8, cy - 12], B = [hxc + 20.8, cy + 12], D = [hxc + 42.8, cy - 20], E = [hxc + 51, cy + 6], F = [hxc + 33, cy + 24];
      o += poly([A, D, E, F, B], PUR) + T(F[0] - 2, cy + 42, 'N', 'middle', PUR) + T(F[0] - 2, cy + 58, 'H', 'middle', PUR);
      y = cy + 62;
    } else if (ring === 'imidazole') {
      const cy = y + 14 + 26; o += `<path d="M${cx} ${y}V${y + 14}"/>`;
      const p = [0, 1, 2, 3, 4].map((k) => { const a = -Math.PI / 2 + k * 2 * Math.PI / 5; return [cx + 26 * Math.cos(a), cy + 26 * Math.sin(a)]; });
      o += poly(p, PUR) + T(p[4][0] - 10, p[4][1] + 6, 'N', 'middle', PUR) + T(p[3][0] - 2, p[3][1] + 20, 'N', 'middle', PUR) + T(p[3][0] - 2, p[3][1] + 36, 'H', 'middle', PUR);
      y = cy + 64;
    }
  }
  return `<svg class="aa" viewBox="0 0 200 ${Math.max(y + 8, 120)}" aria-hidden="true"><g fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" font-family="Patrick Hand,cursive" font-size="20" fill="${INK}" style="fill:${INK}">${o.replace(/<(path|polygon|circle|rect)/g, (m) => m)}</g></svg>`;
}
const pro = () => `<svg class="aa" viewBox="0 0 200 150" aria-hidden="true"><g stroke="${INK}" stroke-width="1.6" stroke-linecap="round" font-family="Patrick Hand,cursive" font-size="20" fill="none"><text x="100" y="22" text-anchor="middle" style="fill:${INK}" stroke="none">COO⁻</text><path d="M100 28V44"/><text x="100" y="62" text-anchor="middle" stroke="none" style="fill:${INK}">C</text><text x="156" y="62" stroke="none" style="fill:${INK}" text-anchor="middle">H</text><path d="M110 58H142"/><text x="52" y="62" text-anchor="middle" stroke="none" style="fill:${INK}">H₂N⁺</text><path d="M44 70L34 108L72 132L104 108L100 68"/></g></svg>`;
const aaGrid = (...items) => `<div class="agrid">${items.join('')}</div>`;
const cell = (head, svg, notes) => `<div class="acell"><p class="ah">${head}</p>${svg}<div class="notes">${notes}</div></div>`;
const banner = (t) => `<p class="gh">→ ${t}</p>`;

/* ---------- Lynn p.141 ---------- */
const p141 = page(`
  ${banner('side chains containing sulfur atoms')}
  ${aaGrid(
    cell('1) cysteine (Cys, C)', aa({ chain: ['CH₂', 'SH'], hl: 1, hlc: '#f8dcdc' }), `<p class="blu">thiol group</p><p class="red"><mark>polar</mark> side-chain but not as much as serine (lower ΔEN)</p><p class="box2">2 × cysteine → oxidation, −2H⁺ −2e⁻ → Cys–S–S–Cys = <b>cystine</b></p>`),
    cell('2) methionine (Met, M)', aa({ chain: ['CH₂', 'CH₂', 'S', 'CH₃'], hl: 2, hlc: '#f8dcdc' }), `<p class="red">entirely <mark>non-polar</mark> side-chain</p>`))}
  ${banner('Aromatic side chains')}
  ${aaGrid(
    cell('1) Phenylalanine (Phe, F)', aa({ chain: ['CH₂'], ring: 'benzene' }), `<p class="red"><mark>Non-polar</mark> side-chain</p><p class="blu">benzene</p>`),
    cell('2) Tyrosine (Tyr, Y)', aa({ chain: ['CH₂'], ring: 'phenol' }), `<p class="red"><mark>polar</mark> side-chain</p>`),
    cell('3) Tryptophan (Trp, W)', aa({ chain: ['CH₂'], ring: 'indole' }), `<p class="red"><mark>Non-polar</mark> side chain</p>`))}
  <p class="blu big">all three of these amino acids absorb UV light at <mark>280 nm</mark></p>
  <p class="src2">(The original page also has a graph of UV absorbance: tryptophan highest, then tyrosine, then phenylalanine.)</p>
  <div class="agrid one">${cell('4) Histidine (His, H)', aa({ chain: ['CH₂'], ring: 'imidazole' }), `<p class="grn">basic amino-acid</p><p class="blu">imidazole group</p><p class="red">electrically charged ∴ <mark>polar</mark> side-chain</p><p class="red">can serve as a protein buffer</p><p class="grn">close to the physiological pH</p><p class="pur">side-chain pKa = 6</p>`)}</div>
`, 'Retyped copy of Lynn notes page 141', scan('lynn-141.jpg', 729, 941, 'Lynn notes page 141 original scan'));

/* ---------- Lynn p.143 ---------- */
const p143 = page(`
  <p class="gh">2) π-π stacking interactions</p>
  <ul class="arr"><li>orbital overlap between the pi bonds of aromatic rings</li><li>can be protein-protein or protein-ligand (such as ATP)</li><li class="red">usually between <mark>polar side-chains</mark></li></ul>
  <p class="src2">(The original page has pictures of the sandwich, T-shaped and parallel-displaced stacking, and of ATP stacked on tyrosine and tryptophan.)</p>
  ${banner('Acidic side-chains and their Amides')} <p class="grn">[acidic amino acids → Asp, Glu]</p>
  ${aaGrid(
    cell('1) Aspartic Acid (Asp, D) <span class="red">= Aspartate</span>', aa({ chain: ['CH₂', 'COO⁻'], hl: 1 }), `<p class="blu">carboxyl group side-chain</p><p class="red">electrically charged (negative) → <mark>polar</mark> side chain</p>`),
    cell('2) Asparagine (Asn, N)', aa({ chain: ['CH₂', 'C=O', 'NH₂'] }), `<p class="blu">amide form of aspartic acid</p><p class="red">highly <mark>polar</mark></p>`),
    cell('3) Glutamic Acid (Glu, E) <span class="red">= Glutamate</span>', aa({ chain: ['CH₂', 'CH₂', 'COO⁻'] }), `<p class="blu">propionic acid side-chain</p><p class="red">electrically charged (negative) → <mark>polar</mark> side chain</p>`),
    cell('4) Glutamine (Gln, Q)', aa({ chain: ['CH₂', 'CH₂', 'C=O', 'NH₂'] }), `<p class="blu">amide form of glutamic acid</p><p class="red">highly <mark>polar</mark></p>`))}
`, 'Retyped copy of Lynn notes page 143', scan('lynn-143.jpg', 729, 941, 'Lynn notes page 143 original scan'));

/* ---------- Lynn p.144 ---------- */
const p144 = page(`
  ${banner('Basic side-chains')}
  ${aaGrid(
    cell('1) Lysine (Lys, K)', aa({ chain: ['CH₂', 'CH₂', 'CH₂', 'CH₂', 'NH₃⁺'], hl: 4 }), `<p class="blu">amino group side-chain</p><p class="red">located very far from chiral center</p>`),
    cell('2) Arginine (Arg, R)', aa({ chain: ['CH₂', 'CH₂', 'CH₂', 'NH', 'C=N⁺H₂', 'NH₂'] }), `<p class="blu">guanidino group side-chain</p><p class="red">longest amino acid side-chain</p>`))}
  <p class="red">both <mark>polar</mark> [(+) charged]</p>
  <p>* experience cationic-π interactions with amino acids with aromatic side-chains</p>
  ${aaGrid(
    cell('An α-Imino acid', pro(), `<p>proline (Pro, P)</p>`),
    cell('An α-Amino acid that contains selenium <span class="grn">(a metal)</span>', aa({ chain: ['CH₂', 'SeH'], hl: 1, hlc: '#eed9f3' }), `<p>selenocysteine (Sec, U)</p><ul class="dots"><li>"21st amino acid"</li><li><mark>extremely rare</mark> (0.1% of proteins)</li><li><mark>not codon-encoded:</mark> UGA (stop codon) + regulatory elements</li></ul>`))}
`, 'Retyped copy of Lynn notes page 144', scan('lynn-144.jpg', 729, 941, 'Lynn notes page 144 original scan'));

/* ---------- Lynn p.145 ---------- */
const p145 = page(`
  <div class="ess"><p>the following amino acids are ESSENTIAL (must be obtained from the diet):</p><ul class="dash"><li>valine</li><li>leucine</li><li>isoleucine</li><li>phenylalanine</li><li>tryptophan</li><li>histidine</li><li>lysine</li></ul></div>
  <p class="hd">Electrochemical Properties of Amino Acids</p>
  <p class="b1">at physiological pH, amino acids form <mark class="pk">zwitterions</mark></p>
  <p class="b2">a zwitterion is an ion carry both + and − charges, but has a ZERO net charge</p>
  <div class="pair" aria-hidden="true">
    <div><svg viewBox="0 0 230 130"><g font-family="Patrick Hand,cursive" font-size="22" fill="${PUR}" text-anchor="middle"><text x="115" y="22">COOH</text><text x="30" y="72">H₂N</text><text x="115" y="72">C</text><text x="198" y="72">H</text><text x="115" y="122">R</text></g><path d="M115 30v26M115 82v26M52 66h50M126 66h58" stroke="${PUR}" stroke-width="2" fill="none"/></svg><p class="sal">– overall net charge = 0<br>– no charges present</p></div>
    <div><svg viewBox="0 0 230 130"><g font-family="Patrick Hand,cursive" font-size="22" fill="${PUR}" text-anchor="middle"><text x="115" y="22">COO⁻</text><text x="30" y="72">H₃N⁺</text><text x="115" y="72">C</text><text x="198" y="72">H</text><text x="115" y="122">R</text></g><path d="M115 30v26M115 82v26M56 66h46M126 66h58" stroke="${PUR}" stroke-width="2" fill="none"/></svg><p class="sal">– overall net charge = 0<br>– charges are present</p></div>
  </div>
  <p class="b1">in aqueous solution, the ionizable groups are in dynamic protonic equilibrium</p>
  <div class="eq">
    <svg viewBox="0 0 120 130" aria-hidden="true"><g font-family="Patrick Hand,cursive" font-size="19" fill="#1d2130" text-anchor="middle"><text x="60" y="18">COOH</text><text x="18" y="70">H₂N</text><text x="60" y="70">C</text><text x="104" y="70">H</text><text x="60" y="120">R</text></g><path d="M60 24v26M60 78v26M34 64h18M70 64h22" stroke="#1d2130" stroke-width="1.8" fill="none"/></svg>
    <div class="rows"><p class="blu">protonated forms → weak acids (donate H⁺ partly)</p>
      <p>→ <span class="u">COOH</span> ⇌ COO⁻ + H⁺ <span class="grn">pKa = 2</span></p>
      <p>→ <span class="u">NH₃⁺</span> ⇌ NH₂ + H⁺ <span class="grn">pKa = 9–10</span></p>
      <p class="grn">weaker weak acid than COOH</p></div>
  </div>
  <p class="b2 plain">some amino acids have additional protonizable groups ex. lysine</p>
  <ul class="print"><li><span>Such a mixture of weak acid (AH) and its conjugate base (A⁻) can act as a <b>pH buffer</b>.</span></li><li><span>At a pH matching the pK<sub>a</sub> of the weak acid, half of the total acid is deprotonated (A⁻).</span></li><li><span>Each ionizable group in the amino acid has its own pK<sub>a</sub> value and acts as a weak acid.</span></li><li><span>At a certain pH (called the <i>isoelectric pH</i>, <b>pI</b>), the amino acid has no net charge (<b>zwitterion</b>).</span></li></ul>
  <div class="arrows"><div>↙<br>for acidic amino acids, it will be at <b>acidic</b> pH</div><div>↘<br>for basic amino acids, it will be at <b>basic</b> pH</div></div>
  <div class="hh"><div class="t">Henderson–Hasselbalch equation:</div>pH = pK<sub>a</sub> + log<sub>10</sub> <span class="frac"><span>[A⁻]</span><i>[HA]</i></span> <span class="hs">[A⁻] deprotonated · [HA] protonated</span>
    <div class="hn">→ when pH = pK<sub>a</sub>, [A⁻] = [HA] <b>(symmetrical buffer)</b><br><span class="grn ink">most stable · highest buffer capacity</span><br>half of total acid (quantity) is deprotonated</div></div>
`, 'Retyped copy of Lynn notes page 145', scan('lynn-145.jpg', 729, 941, 'Lynn notes page 145 original scan'));

/* ---------- Lynn p.146 ---------- */
const p146 = page(`
  <ul class="arr"><li>different pKa for ionizable groups:
    <p class="ind">COOH ~ 2–4</p><p class="ind">NH₃⁺ ~ 9–12</p></li>
  <li>proton removable sequence with inc. pH:
    <div class="seq"><span>α·COOH</span><b>→</b><span>R·COOH<br><i class="blu">for acidic amino acids</i></span><b>→</b><span>α·NH₃⁺</span><b>→</b><span>R·NH₃⁺<br><i class="blu">for basic amino acids</i></span></div>
    <p class="grn">imp. for amino acid titrations</p></li></ul>
  <p>* the pKa values of the dissociable groups of an amino acid are influenced by the environment the amino acid is in:</p>
  <ul class="arr"><li>in <mark>non-polar solution</mark>
      <p class="ind">– pKa of carboxyl group <mark class="gr">increases</mark></p><p class="ind red">↳ making it a weaker acid</p>
      <p class="ind">– pKa of amino group <mark class="gr">decreases</mark></p><p class="ind red">↳ making it a stronger acid</p></li>
    <li>in <mark>proteins</mark> <span class="grn">[only R groups are dissociable]</span>
      <p class="ind">↳ the α groups take part in the peptide bond which forms between adjacent amino acids</p></li></ul>
  <p class="gry">thus: the pKa values of free amino acids in aqueous solutions provide only an approximate guide to their pKa in proteins</p>
  <p class="gry"><span class="red">↳</span> the pKa of an amino acid's side chain will depend upon its location in a protein</p>
  <ul class="arr"><li>in <mark>active site of enzyme</mark></li></ul>
`, 'Retyped copy of Lynn notes page 146', scan('lynn-146.jpg', 729, 941, 'Lynn notes page 146 original scan'));

/* ---------- Lynn p.147: titrations ---------- */
const fr = (pK, pH) => 1 / (1 + Math.pow(10, pK - pH));
function glyCurve() {
  const L = 52, R = 336, T = 14, B = 262, X = (x) => L + (x / 2) * (R - L), Y = (y) => B - (y / 13) * (B - T);
  let pts = ''; for (let pH = 0; pH <= 13.001; pH += 0.05) pts += `${X(fr(2.34, pH) + fr(9.6, pH)).toFixed(1)},${Y(pH).toFixed(1)} `;
  let g = `<rect x="${X(0.1)}" y="${Y(3.34)}" width="${X(0.9) - X(0.1)}" height="${Y(1.34) - Y(3.34)}" fill="#bcd9f7"/><rect x="${X(1.1)}" y="${Y(10.6)}" width="${X(1.9) - X(1.1)}" height="${Y(8.6) - Y(10.6)}" fill="#bcd9f7"/>`;
  g += `<path d="M${L} ${T}V${B}H${R}" fill="none" stroke="#222" stroke-width="1.5"/>`;
  [0, 7, 13].forEach((v) => (g += `<text x="${L - 8}" y="${Y(v) + 5}" text-anchor="end">${v}</text>`));
  [0, 0.5, 1, 1.5, 2].forEach((v) => (g += `<text x="${X(v)}" y="${B + 20}" text-anchor="middle">${v}</text>`));
  g += `<g stroke="#222" stroke-dasharray="5 4" fill="none"><path d="M${L} ${Y(2.34)}H${X(0.5)}V${B}M${L} ${Y(9.6)}H${X(1.5)}V${B}M${L} ${Y(5.97)}H${X(1)}"/></g>`;
  g += `<polyline points="${pts}" fill="none" stroke="#111" stroke-width="3.2" stroke-linejoin="round"/>`;
  g += `<text x="${X(0.55)}" y="${Y(2.34) + 22}" fill="#d23b3b" font-weight="700">pK₁ = 2.34</text><text x="${X(1.12)}" y="${Y(9.6) - 18}" fill="#222" font-weight="700">pK₂ = 9.60</text><text x="${X(1) + 8}" y="${Y(5.97) + 18}" font-weight="700">pI = 5.97</text>`;
  g += `<text x="${L + 6}" y="${T + 18}" font-weight="700">Glycine</text><text x="${(L + R) / 2}" y="${B + 42}" text-anchor="middle" font-weight="700">OH⁻ (equivalents)</text><text x="14" y="${(T + B) / 2}" transform="rotate(-90 14 ${(T + B) / 2})" text-anchor="middle" font-weight="700">pH</text>`;
  return `<svg class="gcurve" viewBox="0 0 350 310" role="img" aria-label="Titration curve of glycine: plateaus at pH 2.34 and 9.60, pI 5.97" font-family="system-ui,sans-serif" font-size="13" fill="#222">${g}</svg>`;
}
const p147 = page(`
  <p class="hd">Titrations of Amino Acids</p>
  <p class="print one"><span>Sequential deprotonation: <b>α•COOH → R•COOH → α•NH₃⁺ → R•NH₃⁺</b></span></p>
  <div class="tri" aria-hidden="true">
    <div><b class="ch">+</b><p class="chem">COOH<br>NH₃⁺ – C – H<br>R <span class="red sm">CATION</span></p><p class="grn sm">every group is fully protonated</p></div>
    <div><b class="ch">0</b><p class="chem">COO⁻<br>NH₃⁺ – C – H<br>R</p><p class="red sm">ZWITTERION ①</p></div>
    <div><b class="ch">−</b><p class="chem">COO⁻<br>NH₂ – C – H<br>R</p><p class="grn sm">each group is fully deprotonated ANION ②</p></div>
  </div>
  <div class="phbar"><span>Low pH (&lt;1)</span><span>pI</span><span>High pH (&gt;13)</span></div>
  <p class="cap">The amino acid has no net charge at the pI (Zwitterion).</p>
  <p class="print one"><span><i>Example:</i> sequential extraction of protons from <b>Aspartate (Asp, D)</b> with increasing pH.</span></p>
  <div class="asp">
    <div><b>A</b><p class="chem">HOOC–CH₂–CH(NH₃⁺)–COOH</p><p class="sm">In strong acid (below pH 1); net charge = +1</p></div><span class="step">pK₁ = 2.09<br>(α-COOH)</span>
    <div><b>B</b><p class="chem">HOOC–CH₂–CH(NH₃⁺)–COO⁻</p><p class="sm">Around pH 3; net charge = 0</p><p class="blu sm">① the α-COOH goes first (lowest pKa)</p></div><span class="step">pK₂ = 3.86<br>(β-COOH)</span>
    <div><b>C</b><p class="chem">⁻OOC–CH₂–CH(NH₃⁺)–COO⁻</p><p class="sm">Around pH 6–8; net charge = −1</p></div><span class="step">pK₃ = 9.82<br>(−NH₃⁺)</span>
    <div><b>D</b><p class="chem">⁻OOC–CH₂–CH(NH₂)–COO⁻</p><p class="sm">In strong alkali (above pH 11); net charge = −2</p><p class="blu sm">③ the amino group goes last</p></div>
  </div>
  <p class="print one"><span>A <b>diprotic</b> (neutral) amino acid (<i>e.g.</i> <b>Glycine</b>) has <mark>2 ionizable groups and thus 2 pK<sub>a</sub> values.</mark></span></p>
  <p class="grn">deprotonation sequence: <span class="red">+1</span> fully protonated ⇌(pK₁) zwitterion, net charge 0 ⇌(pK₂) fully deprotonated, net charge −1</p>
  <div class="gly">${glyCurve()}
    <div class="glist"><p class="blu">the pI (isoelectric pH) is calculated as the average of the two pKa values: (pKa₁ + pKa₂)/2 = (2.34 + 9.60)/2 = <b>5.97</b></p>
      <ol class="print"><li><span>Fully protonated at very low pH.</span></li><li><span>The α-COOH is buffering at low pH, close to its pK<sub>a</sub> value (2.34).</span></li><li><span>The amino acid is a <span class="red">zwitterion</span> (has no net charge) at its <b>pI</b> (5.97), calculated as the average of the two pK<sub>a</sub> values. Note that the amino acid practically has no buffering capacity around its <b>pI</b>.</span></li><li><span>The α-NH<sub>2</sub> is buffering at high pH, close to its pK<sub>a</sub> value (9.60).</span></li><li><span>Fully deprotonated at very high pH.</span></li></ol>
      <p class="print one"><span>Charge sequence: +1 → <b class="red">0</b> → −1</span></p></div></div>
`, 'Retyped copy of Lynn notes page 147', scan('fig-titration.png', 820, 1058, 'Lynn notes page 147 original scan'));

/* ---------- Jewish p.2: ladder ---------- */
const chip = (t, c = '') => `<b class="chipn ${c}">${t}</b>`;
const j02 = page(`
  <p class="gh">Isoelectric point:</p>
  <ul class="dots"><li>a pH value, where there is no net charge</li><li>pI</li></ul>
  <p class="boxp">pI = (pK₁ + pK₂) / 2</p>
  <p class="lbl">Glycine: charge as the pH rises (0 → 14)</p>
  <div class="lad">${chip('+1')}<span>2.3</span>${chip('0')}<span>9.6</span>${chip('−1')}</div>
  <p class="grn">Zwitter ion: (2.3 + 9.6) / 2</p>
  <p class="lbl">Lysine (pK 2.18, 8.95, 10.5)</p>
  <div class="lad">${chip('+2')}<span>2.18</span>${chip('+1')}<span>8.95</span>${chip('0')}<span>10.5</span>${chip('−1')}</div>
  <p class="grn">Zwitter ion: (8.95 + 10.5) / 2</p>
  <div class="slide"><p class="st">Side chain physicochemical properties</p>
    <ul><li><b class="nv">non-polar (hydrophobic):</b><br>(Gly), Ala, Val, Leu, Ile, Met, Phe, Tyr, Trp, Pro</li>
    <li><b class="nv">polar (hydrophilic) uncharged:</b><br>Ser, Thr, (Cys), Asn, Gln, (His) <span class="red hw">cysteine · asparagine · glutamine</span></li>
    <li><b class="nv">polar (hydrophilic) positively charged:</b><br>Lys⁺, Arg⁺, (His⁺) <span class="red hw">lysine · arginine</span></li>
    <li><b class="nv">polar (hydrophilic) negatively charged:</b><br>Asp⁻, Glu⁻ <span class="red hw">aspartic acid · glutamic acid</span></li></ul>
    <p class="yb">Relevant for protein folding: see Lecture 2!</p></div>
`, 'Retyped copy of Jewish notes page 2', scan('jewish-02-ladder.jpg', 882, 870, 'Jewish notes page 2 original scan'));

/* ---------- Jewish p.3: structures table ---------- */
const j03 = page(`
  <div class="jt">
    <div class="jr"><p class="jl">Contain aromatic</p><div class="jc">${aaGrid(
      cell('phenylalanine (Phe, F)', aa({ chain: ['CH₂'], ring: 'benzene' }), ''), cell('tyrosine (Tyr, Y)', aa({ chain: ['CH₂'], ring: 'phenol' }), ''),
      cell('tryptophan (Trp, W)', aa({ chain: ['CH₂'], ring: 'indole' }), ''), cell('histidine (His, H)', aa({ chain: ['CH₂'], ring: 'imidazole' }), `<p class="pur">imidazole group: pK<sub>a-R</sub> ≈ 6</p>`))}<p>Aromatic rings are non-polar but have a strong quadrupole moment</p></div></div>
    <div class="jr"><p class="jl">Acidic side chain (amides)</p><div class="jc">${aaGrid(
      cell('aspartic acid (Asp, D)', aa({ chain: ['CH₂', 'COO⁻'], hl: 1 }), `<p class="pur">side chain carboxyl group: pK<sub>a-R</sub> ≈ 4</p>`), cell('asparagine (Asn, N)', aa({ chain: ['CH₂', 'C=O', 'NH₂'] }), ''),
      cell('glutamic acid (Glu, E)', aa({ chain: ['CH₂', 'CH₂', 'COO⁻'] }), `<p class="pur">side chain carboxyl group: pK<sub>a-R</sub> ≈ 4</p>`), cell('glutamine (Gln, Q)', aa({ chain: ['CH₂', 'CH₂', 'C=O', 'NH₂'] }), ''))}</div></div>
    <div class="jr"><p class="jl">Basic side chains</p><div class="jc">${aaGrid(
      cell('lysine (Lys, K)', aa({ chain: ['CH₂', 'CH₂', 'CH₂', 'CH₂', 'NH₃⁺'], hl: 4 }), `<p class="pur">side chain amino group: pK<sub>a-R</sub> ≈ 10.5</p>`),
      cell('arginine (Arg, R)', aa({ chain: ['CH₂', 'CH₂', 'CH₂', 'NH', 'C=N⁺H₂', 'NH₂'] }), `<p class="pur">side chain guanidino group: pK<sub>a-R</sub> ≈ 12.5</p>`))}</div></div>
    <div class="jr"><p class="jl">α-imino acid</p><div class="jc">${aaGrid(cell('proline (Pro, P)', pro(), `<p class="sm">N<sub>α</sub> – C<sub>α</sub> free rotation restricted!</p>`))}</div></div>
    <div class="jr"><p class="jl">Contain Selenium</p><div class="jc">${aaGrid(cell('selenocysteine (Sec, U)', aa({ chain: ['CH₂', 'SeH'], hl: 1, hlc: '#eed9f3' }), `<ul class="dots"><li>"21st amino acid"</li><li>extremely rare (0.1% of proteins)</li><li>not codon-encoded: UGA (stop codon) + regulatory elements</li></ul>`))}</div></div>
  </div>
`, 'Retyped copy of Jewish notes page 3', scan('jewish-03.jpg', 980, 951, 'Jewish notes page 3 original scan'));

export const P = { p141, p143, p144, p145, p146, p147, j02, j03 };
