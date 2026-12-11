// Topic content. Every paragraph is tagged: n = From the notes, b = Beyond the notes, c = Check this.
// Sources: Final Topic List p.1; Jewish notes p.1; Lynn's notes pp.145-147; Biochem Pool pp.21-22.
const T = (k) => ({ n: 'From the notes', b: 'Beyond the notes', c: 'Check this' }[k]);
const fig = (file, w, h, alt, cap) => `<figure><img src="img/${file}" alt="${alt}" loading="lazy" width="${w}" height="${h}"><figcaption>Original page: ${cap}. Pinch to zoom.</figcaption></figure>`;
const tag = (k) => `<span class="tg ${k}">${T(k)}</span>`;

export const TOPIC = {
  id: 'bc-02',
  subject: 'Biochemistry',
  number: 2,
  title: 'Charge of amino acids',
  full: 'Charge properties of α-amino acids, pH-dependence of protonation, and uncharged, acidic and basic side chains',
  minutes: 35,
  sources: [
    "Final Topic List p.1",
    "Jewish notes p.1",
    "Lynn's notes pp.145-147",
    "Biochem Pool pp.21-22",
  ],
  sections: [
    {
      id: 'idea', title: 'The one idea', open: true,
      html: `<p class="lead">An amino acid is a small set of weak acids. Compare the pH with each group's pKa and you know its charge.</p>
        <p>${tag('b')}pH <b>below</b> the pKa: the group is mostly protonated. pH <b>above</b> the pKa: mostly deprotonated. The net charge is the sum over all groups, and the pH where that sum is zero is the <b>isoelectric point (pI)</b>.</p>`,
    },
    {
      id: 'ionise', title: 'What can ionise',
      html: `<p>${tag('n')}Every α-amino acid has an α-carboxyl group (pKa about 2) and an α-amino group (pKa about 9 to 10). Some have an ionisable side chain too. At physiological pH a free amino acid is a <b>zwitterion</b>: one positive and one negative charge, net charge zero.</p>
        <div class="eq" role="img" aria-label="Charge sequence from low pH to high pH"><span>pH under 1</span><b>+1</b><i></i><span>at the pI</span><b>0</b><i></i><span>pH over 13</span><b>−1</b></div>
        <p class="src">Final Topic List p.1 · Jewish notes p.1 · Lynn p.145, 147</p>
        <div class="callout c">${tag('c')}A zwitterion is <b>not</b> uncharged. Two charged groups cancel. Exam options often hinge on this.</div>
        <p>${tag('n')}Protons leave in order of rising pKa: α-COOH, then side-chain COOH (acidic amino acids), then α-NH₃⁺, then side-chain NH₃⁺ (basic amino acids).</p>
        <p>${tag('b')}Strictly the rule is "lowest pKa first". Histidine is the exception to the shorthand: its imidazole (pKa about 6.0) gives up its proton before the α-amino group 
        ${fig('lynn-145.jpg',729,941,'Lynn notes page 145: zwitterion, ionisable groups and pKa, Henderson-Hasselbalch','Lynn p.145')}(about 9.2).</p>`,
    },
    {
      id: 'classes', title: 'Uncharged, acidic and basic side chains',
      html: `<p>${tag('n')}The Topic List sorts side chains into three groups by what they do to charge: <b>uncharged</b> (Gly, Ala, Ser, Thr, Cys), <b>acidic</b> (Asp, Glu) and <b>basic</b> (Lys, Arg, His). Acidic side chains are deprotonated (negative) at high pH. Basic side chains are protonated (positive) at low pH.</p>
        <p class="src">Rows are from the notes unless marked.</p><div class="tw"><table><thead><tr><th>Class</th><th>Amino acid</th><th>Ionisable group</th><th>Side-chain pKa</th><th>At pH 7.4</th></tr></thead><tbody>
          <tr><td rowspan="2">Acidic</td><td>Asp (D)</td><td>β-carboxyl</td><td>about 4 (3.86 in Lynn)</td><td>−</td></tr>
          <tr><td>Glu (E)</td><td>γ-carboxyl</td><td>about 4 (4.25 textbook)</td><td>−</td></tr>
          <tr><td rowspan="3">Basic</td><td>Lys (K)</td><td>ε-amino</td><td>about 10.5</td><td>+</td></tr>
          <tr><td>Arg (R)</td><td>guanidinium</td><td>about 12.5</td><td>+</td></tr>
          <tr><td>His (H)</td><td>imidazole</td><td>about 6</td><td>mostly 0 (about 4% +)</td></tr>
          <tr><td rowspan="2">Uncharged, but ionisable at high pH</td><td>Cys (C)</td><td>thiol</td><td>8.3</td><td>mostly 0</td></tr>
          <tr><td>Tyr (Y) ${tag('b')}</td><td>phenol</td><td>about 10.1</td><td>0</td></tr>
          <tr><td>Uncharged, polar</td><td>Ser, Thr, Asn, Gln</td><td>none in the physiological range</td><td>none</td><td>0</td></tr>
          <tr><td>Uncharged, non-polar</td><td>Gly, Ala, Val, Leu, Ile, Met, Pro, Phe, Trp</td><td>none</td><td>none</td><td>0</td></tr>
        </tbody></table></div>
        <ul>
          <li>${tag('n')}Asp and Glu are the carboxylic acids. Their amides Asn and Gln are <b>polar but uncharged</b> (Lynn pp.143, Pool Q164).</li>
          <li>${tag('n')}Lysine's amino group sits far from the chiral centre. Arginine has the longest side chain, ending in the guanidino group. Both are positively charged and polar (Lynn p.144).</li>
          <li>${tag('n')}Histidine's imidazole (pKa about 6) can act as a buffer close to physiological pH (Lynn p.141, Jewish p.3). The Jewish slide lists His in brackets under both "uncharged" and "positively charged" for this reason.</li>
          <li>${tag('n')}Pool Q153 and Q154: the positively charged side chains at neutral pH are Arg and Lys. The negatively charged ones are Asp and Glu.</li>
        </ul>
        <p class="src">Final Topic List p.1 · Jewish notes pp.2–4 · Lynn pp.140–144 · Pool Q152–165</p>
        <div class="callout c">${tag('c')}"Uncharged" does not mean "never ionises". Cys (8.3) and Tyr (about 10) lose a proton at higher pH. Near pH 7 they behave as uncharged, so the Topic List line is fine for exam questions at neutral pH but 
        ${fig('jewish-03.jpg',980,951,'Jewish notes page 3: structures of aromatic, acidic, basic amino acids with side-chain pKa','Jewish notes p.3')}
        ${fig('lynn-143.jpg',729,941,'Lynn notes page 143: aspartic acid, asparagine, glutamic acid, glutamine','Lynn p.143')}
        ${fig('lynn-144.jpg',729,941,'Lynn notes page 144: lysine and arginine','Lynn p.144')}
        ${fig('lynn-141.jpg',729,941,'Lynn notes page 141: sulfur-containing, aromatic amino acids and histidine','Lynn p.141')}is not strictly true across the whole scale.</div>`,
    },
    {
      id: 'hh', title: 'Henderson–Hasselbalch, worked',
      html: `<p>${tag('b')}<span class="code">pH = pKa + log([deprotonated] / [protonated])</span></p>
        <p>Glycine at pH 7.0, using the course values pKa₁ 2.34 and pKa₂ 9.60:</p>
        <ul>
          <li>Carboxyl: 7.0 − 2.34 = 4.66, so COO⁻ : COOH is about 46,000 : 1. Effectively all COO⁻.</li>
          <li>Amino: 7.0 − 9.60 = −2.60, so NH₂ : NH₃⁺ is about 1 : 400. About 99.75% is NH₃⁺.</li>
          <li>So glycine at pH 7 is H₃N⁺–CH₂–COO⁻: a zwitterion, net 0.</li>
        </ul>
        <p>Shortcut: at pH = pKa a group is 50% ionised. One unit away it is 90% or 10%.</p>`,
    },
    {
      id: 'ladder', title: 'The charge ladder: step by step',
      html: `<p>${tag('n')}Start at very low pH, where every group is protonated, and raise the pH. Groups lose their proton <b>in order of rising pKa</b>, and each loss lowers the net charge by one. The Jewish notes draw this as a ladder, for example lysine +2, +1, 0, −1 (Lysine pKa 2.18, 8.95, 10.5).</p>
        <div class="tw"><table><thead><tr><th>Amino acid</th><th>Net charge as pH rises</th><th>Steps at pKa</th><th>pI</th></tr></thead><tbody>
          <tr><td>Glycine</td><td>+1 → 0 → −1</td><td>2.34, 9.60</td><td>5.97</td></tr>
          <tr><td>Aspartate</td><td>+1 → 0 → −1 → −2</td><td>2.09, 3.86, 9.82</td><td>2.98</td></tr>
          <tr><td>Glutamate</td><td>+1 → 0 → −1 → −2</td><td>2.19, 4.25, 9.67</td><td>3.22</td></tr>
          <tr><td>Histidine</td><td>+2 → +1 → 0 → −1</td><td>1.82, 6.00, 9.17</td><td>7.59</td></tr>
          <tr><td>Lysine</td><td>+2 → +1 → 0 → −1</td><td>2.18, 8.95, 10.53</td><td>9.74</td></tr>
          <tr><td>Arginine</td><td>+2 → +1 → 0 → −1</td><td>2.17, 9.04, 12.48</td><td>10.76</td></tr>
        </tbody></table></div>
        <p>${tag('b')}Lysine in full: below pH 2.18 it is +2 (COOH, NH₃⁺, NH₃⁺). Between 2.18 and 8.95 it is +1 (COO⁻, NH₃⁺, NH₃⁺). Between 8.95 and 10.53 it is 0 (COO⁻, NH₂, NH₃⁺): this is the pI zone. Above 10.53 it is −1.</p>
        <p>${tag('n')}Pool Q172 and Q173 test this: at pH 1 lysine has no charge on the α-carboxyl and two positive amino groups. At its pI it has a deprotonated α-carboxyl, a deprotonated α-amino and a protonated ε-amino group.</p>
        
        ${fig('jewish-02-ladder.jpg',882,870,'Jewish notes page 2: handwritten isoelectric point and lysine charge ladder','Jewish notes p.2')}<p class="src">Jewish notes p.2 (handwritten ladder) · Lynn p.146 · Pool Q172–173</p>`,
    },
    {
      id: 'pi', title: 'Finding the pI',
      html: `<p>${tag('n')}Lynn's notes calculate glycine's pI as the average of its two pKa values: (2.34 + 9.60) / 2 = <b>5.97</b>. Near the pI an amino acid barely buffers.</p>
        <p>${tag('b')}Average the <b>two pKa values on either side of the neutral form</b>:</p>
        <table><thead><tr><th>Type</th><th>Average of</th><th>pI is</th></tr></thead><tbody>
          <tr><td>Neutral side chain</td><td>pK₁ and pK₂</td><td>about 6</td></tr>
          <tr><td>Acidic (Asp, Glu)</td><td>the two lowest</td><td>about 3</td></tr>
          <tr><td>Basic (Lys, Arg, His)</td><td>the two highest</td><td>7.6 to 10.8</td></tr>
        </tbody></table>
        <div class="callout c">${tag('c')}The Pool offers "average of the <i>three</i> pKa values" for acidic amino acids. It is wrong. Only the two flanking the neutral form count.</div>
        <table><thead><tr><th>Amino acid</th><th>pK₁</th><th>pK<sub>R</sub></th><th>pK₂</th><th>pI</th></tr></thead><tbody>
          <tr><td>Glycine ${tag('n')}</td><td>2.34</td><td>none</td><td>9.60</td><td>5.97</td></tr>
          <tr><td>Aspartate ${tag('n')}</td><td>2.09</td><td>3.86</td><td>9.82</td><td>2.98</td></tr>
          <tr><td>Glutamate ${tag('b')}</td><td>2.19</td><td>4.25</td><td>9.67</td><td>3.22</td></tr>
          <tr><td>Histidine ${tag('b')}</td><td>1.82</td><td>6.00</td><td>9.17</td><td>7.59</td></tr>
          <tr><td>Lysine ${tag('b')}</td><td>2.18</td><td>10.53</td><td>8.95</td><td>9.74</td></tr>
          <tr><td>Arginine ${tag('b')}</td><td>2.17</td><td>12.48</td><td>9.04</td><td>10.76</td></tr>
        </tbody></table>
        <div class="callout c">${tag('c')}Sources use slightly different pKa values (Lynn's aspartate 2.09 / 3.86 / 9.82 versus many textbooks 1.88 / 3.65 / 9.60). Use the table your lecturer gave you. The rule never changes, only the numbers.</div>
        <figure><img src="img/fig-titration.png" alt="Lynn's notes page 147: sequential deprotonation, aspartate, glycine titration curve" loading="lazy" width="410" height="529"><figcaption>Original page: Lynn's notes p.147</figcaption></figure>`,
    },
    {
      id: 'titration', title: 'Reading a titration curve and buffering',
      html: `<p>${tag('n')}Lynn's notes use titration curves to show the proton-removal sequence (p.146 to 147): you add base to the fully protonated form and watch the pH.</p>
        <ul>
          <li>${tag('b')}Each flat plateau is a <b>buffer region</b>. The pH there barely moves as base is added.</li>
          <li>${tag('b')}The <b>middle of each plateau is a pKa</b>, because there pH = pKa and the group is half protonated.</li>
          <li>${tag('b')}A group buffers best within <b>pKa ± 1</b> (from 10 : 1 to 1 : 10 protonated to deprotonated).</li>
          <li>${tag('b')}The <b>steep jump between plateaus</b> is where no group is changing. The pI is the point on the curve where net charge is 0. For glycine that is halfway between the two plateaus, at pH 5.97.</li>
          <li>${tag('b')}Glycine has two plateaus (pH 2.34 and 9.60). Aspartate, lysine, histidine and arginine have three.</li>
        </ul>
        <p>${tag('n')}At the pI an amino acid buffers poorly, because there is no group near its pKa. Histidine is the exception among the side chains: its pKa (about 6) lies close to physiological pH, so histidine side chains are the main protein buffers in the body (Lynn p.141).</p>
        <p>Try it in the Sketch tab: drag the pH and watch the dot move on the curve.</p>
        <p class="src">Lynn pp.141, 146–147</p>`,
    },
    {
      id: 'env', title: 'The environment moves the pKa',
      html: `<p>${tag('n')}Free amino acids in water only roughly predict pKa values <i>inside proteins</i>. In a non-polar environment the carboxyl pKa <b>rises</b> (weaker acid) and the amino pKa <b>falls</b> (stronger acid). In a protein only the side chains stay ionisable, and a side chain's pKa depends on where it sits, for example in an active site.</p>
        <p class="src">Lynn p.146</p>
        <p>${tag('b')}That is how a histidine in an active site can act as an acid or a base at pH 7 even though 
        ${fig('lynn-146.jpg',729,941,'Lynn notes page 146: pKa ranges, proton removal sequence, environment effects','Lynn p.146')}free histidine's side chain pKa is about 6.</p>`,
    },
    {
      id: 'peptides', title: 'Charge of a peptide',
      html: `<p>${tag('n')}In a protein only the <b>R groups</b> stay ionisable, because the α-amino and α-carboxyl groups form the peptide bond (Lynn p.146). A peptide keeps just <b>one free N-terminus (+)</b> and <b>one free C-terminus (−)</b>, plus every ionisable side chain.</p>
        <p>To count a peptide's charge at a given pH:</p>
        <ol style="padding-left:20px">
          <li>Count the N-terminus as +1 and the C-terminus as −1 (at neutral pH).</li>
          <li>Add +1 for each Lys and Arg, and −1 for each Asp and Glu. Treat His as about 0.</li>
          <li>Add them up. If the total at pH 7 is positive, the pI is above 7. If negative, the pI is below 7.</li>
        </ol>
        <div class="tw"><table><thead><tr><th>Peptide at pH 7</th><th>Charges</th><th>Result</th></tr></thead><tbody>
          <tr><td>Gly-Ala-Arg-Glu ${tag('n')}</td><td>N-term +, Arg +, Glu −, C-term −</td><td>2 positive, 2 negative, net 0 (Pool Q175)</td></tr>
          <tr><td>Arg-Lys-Asp ${tag('n')}</td><td>N-term +, Arg +, Lys +, Asp −, C-term −</td><td>3 positive, 2 negative, net +1. The pI is at basic pH (Pool Q176)</td></tr>
        </tbody></table></div>
        <p>${tag('n')}At the isoelectric pH of a tetrapeptide the total net charge is zero. It does not mean the ends are uncharged or that no side chain is ionised (Pool Q183).</p>
        <p class="src">Lynn p.146 · Pool Q175, Q176, Q183</p>`,
    },
    {
      id: 'pool', title: 'Pool questions, worked',
      html: `<p>Every question on this topic from the Pool, with the reasoning. The handwritten ticks in the Pool are unreliable, so each answer here is worked out from the pKa values.</p>
        <div class="tw"><table><thead><tr><th>Q</th><th>Question</th><th>Answer and why</th></tr></thead><tbody>
          <tr><td>153</td><td>Positively charged side chain at neutral pH</td><td>Arg, Lys</td></tr>
          <tr><td>154</td><td>Negatively charged side chain at neutral pH</td><td>Asp, Glu</td></tr>
          <tr><td>164</td><td>Acidic amino acids</td><td>Net negative at pH 7: true. pI at acidic pH: true. Average of <i>three</i> pKa values: false. Asn is acidic: false.</td></tr>
          <tr><td>165</td><td>Neutral amino acids</td><td>Net 0 at pH 7: true. A + and a −: true. pI = average of the two pKa values: true. Gln is neutral: true.</td></tr>
          <tr><td>167</td><td>Arg at pH 6 (2.2, 9.0, 12.5)</td><td>COO⁻, NH₃⁺, guanidinium⁺: two positive, one negative (net +1)</td></tr>
          <tr><td>168</td><td>Glu at pH 7 (2.2, 5.6, 9.2)</td><td>Both carboxyls ionised, NH₃⁺ intact: one positive, two negative (net −1)</td></tr>
          <tr><td>169</td><td>His at pH 8 (1.8, 6.0, 9.2)</td><td>Imidazole is deprotonated above 6, so one positive (NH₃⁺) and one negative (COO⁻)</td></tr>
          <tr><td>170</td><td>Gly at pH 1</td><td>⁺H₃N–CH₂–COOH</td></tr>
          <tr><td>171</td><td>Side-chain charge</td><td>Glu is negative at neutral pH. Arg is positive at both neutral and isoelectric pH. Glu at its own pI is mostly protonated, so not negative.</td></tr>
          <tr><td>172</td><td>Lys at its pI</td><td>Deprotonated α-COO⁻, deprotonated α-NH₂, protonated ε-NH₃⁺</td></tr>
          <tr><td>173</td><td>Lys at pH 1</td><td>No charge on the carboxyl, two positive amino groups</td></tr>
          <tr><td>175 / 176</td><td>Peptide charges</td><td>See "Charge of a peptide" above</td></tr>
          <tr><td>181</td><td>Neutral amino acid below its pI</td><td>Net positive charge</td></tr>
          <tr><td>183</td><td>Tetrapeptide at its pI</td><td>Total net charge is zero</td></tr>
        </tbody></table></div>
        <div class="callout c">${tag('c')}Pool Q168 gives glutamate's side-chain pKa as 5.6. The textbook and most notes give about 4.1 to 4.25. The answer at pH 7 is the same either way, but use the number your question gives you.</div>`,
    },
    {
      id: 'bedside', title: 'Why it matters at the bedside',
      html: `<ul>
          <li>${tag('b')}<b>Sickle-cell disease.</b> Glu6 (negative) becomes Val (neutral). HbS carries less negative charge, so it migrates differently from HbA on electrophoresis. That is the principle of the classic test.</li>
          <li>${tag('b')}<b>Haemoglobin buffering.</b> Its histidines (pKa about 6, nearer 7 in proteins) take up H⁺ from CO₂ transport.</li>
          <li>${tag('b')}<b>Cystinuria.</b> A renal transporter defect for cystine and the dibasic amino acids (ornithine, lysine, arginine) causes cystine stones. The shared feature is the positive charge.</li>
          <li>${tag('n')}<b>Precipitation at the pI.</b> Adjusting a protein solution to its isoelectric point makes it less soluble, so it precipitates (Final Topic List p.4). Milk curdling when it sours is the everyday example.</li>
          <li>${tag('n')}<b>Denaturation by pH.</b> Extreme pH changes the charge of ionisable side chains and breaks the ionic interactions that hold a protein folded (Final Topic List p.4).</li>
          <li>${tag('b')}<b>Electrophoresis.</b> At a pH above its pI a protein is net negative and moves to the anode (+). Below its pI it is net positive and moves to the cathode (−). At the pI it does not move.</li>
          <li>${tag('b')}<b>Salt bridges.</b> Ionic bonds between oppositely charged side chains, for example Lys⁺ with Asp⁻, help stabilise tertiary structure (Final Topic List p.4).</li>
        </ul>`,
    },
    {
      id: 'traps', title: 'Exam traps',
      html: `<ul>
          <li>"A neutral amino acid has no charged groups at pH 7": false. It has two and a net charge of zero.</li>
          <li>Asparagine and glutamine are <b>not</b> acidic. Their side chains are amides.</li>
          <li>At its own pI (3.22), glutamate's side chain (pKa 4.25) is mostly <b>protonated</b>, so not negative. Arginine's side chain stays positive at its pI.</li>
          <li>Lysine at its pI (9.74): α-COO⁻, α-NH₂ (mostly deprotonated), ε-NH₃⁺: net 0.</li>
          <li>"The pI of an acidic amino acid is acidic and of a basic amino acid is basic." True: Asp 2.98, Glu 3.22, Lys 9.74, Arg 10.76.</li>
          <li>Never average all three pKa values. Average the two on either side of the zero-charge form.</li>
          <li>Histidine is "basic" on the Topic List, but at pH 7.4 it is only about 4% protonated. Don't count it as +1 in a peptide at neutral pH.</li>
          <li>A zwitterion's charges are on the α-groups. A side chain's charge is separate: Asp at pH 7 has a zwitterionic backbone <i>and</i> a negative side chain, so net −1.</li>
        </ul>
        <p class="src">Biochem Pool pp.21-22. The ticks in the Pool are handwritten and unreliable, so these answers were worked out from the pKa values.</p>`,
    },
    {
      id: 'errors', title: 'Where the notes are wrong',
      html: `<div class="callout c">${tag('c')}<b>Final Topic List p.1</b> says the carboxyl group "becomes protonated under basic conditions and deprotonated under acidic conditions". <b>That is backwards.</b> COOH is protonated in <i>acid</i> and COO⁻ forms in <i>base</i>. The page's own line "at low pH both groups are protonated" contradicts it. Checked on the page image, not just the text.</div>
        <div class="callout c">${tag('c')}The same page puts cysteine with side chains that "do not significantly change charge with pH". True near pH 7, but its thiol (pKa about 8.3) does ionise at higher pH, and tyrosine's phenol ionises near pH 10.</div>
        <div class="callout c">${tag('c')}The sources group a few amino acids differently. The Jewish slide puts Tyr under non-polar, while the Topic List lists Tyr under both hydrophobic and hydrophilic. Cys and His appear in brackets under two groups on the slide. For charge questions the rule is simple: only Asp, Glu, Lys, Arg and His change charge near physiological pH.</div>
        <div class="callout c">${tag('c')}Lynn gives the carboxyl pKa range as 2 to 4 and the amino range as 9 to 12 (p.146). These ranges include the side chains. The α-carboxyl is about 2 and the α-amino about 9 to 10 (p.145).</div>`,
    },
  ],
};

export const CARDS = [
  { id: 'c1', q: 'Net charge of a neutral amino acid at pH 1?', a: '+1. Both groups protonated: –NH₃⁺ and –COOH.' },
  { id: 'c2', q: 'Which pKa values do you average for an acidic amino acid\'s pI?', a: 'pK₁ and pK<sub>R</sub>, the two lowest. Never all three.' },
  { id: 'c3', q: 'Below its pI, which electrode does a protein move toward?', a: 'The cathode (−). Net positive. Above the pI it goes to the anode (+).' },
  { id: 'c4', q: 'A non-polar environment does what to a carboxyl pKa?', a: 'Raises it (weaker acid). The amino pKa falls. (Lynn p.146)' },
  { id: 'c5', q: 'Why is a zwitterion not "uncharged"?', a: 'It carries a + and a − charge. They cancel to net 0.' },
  { id: 'c6', q: 'At pH = pKa, how much of the group is ionised?', a: '50%. One pH unit away: 90% or 10%.' },
  { id: 'c7', q: 'Which amino acid is the pH-7 buffer, and why?', a: 'Histidine: imidazole pKa about 6, so it accepts and donates protons near neutral.' },
  { id: 'c8', q: 'Order of proton loss as pH rises?', a: 'Lowest pKa first: α-COOH, side-chain COOH, α-NH₃⁺, side-chain NH₃⁺ (His imidazole comes before α-NH₃⁺).' },
  { id: 'c9', q: 'Name the acidic and the basic amino acids.', a: 'Acidic: Asp, Glu. Basic: Lys, Arg, His.' },
  { id: 'c10', q: 'Asn and Gln: acidic, basic or neutral?', a: 'Neutral (polar, uncharged). They are the amides of Asp and Glu.' },
  { id: 'c11', q: 'Side-chain pKa values: Asp/Glu, His, Cys, Tyr, Lys, Arg?', a: 'Asp/Glu about 4. His about 6. Cys 8.3. Tyr about 10. Lys about 10.5. Arg about 12.5.' },
  { id: 'c12', q: 'Net charge ladder of lysine from low to high pH?', a: '+2, +1, 0, −1, with steps at pKa 2.18, 8.95 and 10.53. pI 9.74.' },
  { id: 'c13', q: 'Net charge ladder of aspartate from low to high pH?', a: '+1, 0, −1, −2, with steps at pKa 2.09, 3.86 and 9.82. pI 2.98.' },
  { id: 'c14', q: 'How do you count the charge of a peptide at pH 7?', a: 'N-terminus +1, C-terminus −1, Lys and Arg +1 each, Asp and Glu −1 each. His about 0.' },
  { id: 'c15', q: 'Why can only R groups ionise in a protein?', a: 'The α-amino and α-carboxyl groups are used up in peptide bonds. Only the two ends stay free.' },
  { id: 'c16', q: 'Which amino acid side chain buffers near pH 7, and what is its pKa?', a: 'Histidine, imidazole pKa about 6.' },
  { id: 'c17', q: 'What does the middle of a titration plateau tell you?', a: 'A pKa, because pH = pKa there and the group is half protonated.' },
  { id: 'c18', q: 'Over what pH range does a group buffer well?', a: 'pKa ± 1.' },
  { id: 'c19', q: 'Which way does a protein move in an electric field above its pI?', a: 'Toward the anode (+), because it is net negative.' },
  { id: 'c20', q: 'What happens to a protein at its pI?', a: 'Net charge 0, lowest solubility, so it precipitates easily. It does not move in electrophoresis.' },
  { id: 'c21', q: 'Do Cys and Tyr ever ionise?', a: 'Yes. Cys thiol (8.3) and Tyr phenol (about 10) ionise at higher pH. Near pH 7 they are uncharged.' },
  { id: 'c22', q: 'Net charge of a neutral amino acid below its pI?', a: 'Positive. Above its pI it is negative.' },
];

export const QUIZ = [
  { id: 'q1', q: 'Which describes glycine at pH 7?', o: ['Net charge +1, because the amino group is protonated', 'A zwitterion: –NH₃⁺ and –COO⁻, net charge 0', 'Net charge −1, because the carboxyl is deprotonated', 'Uncharged: it has no ionised groups'], a: 1,
    e: 'pH 7 is above pK₁ (2.34) and below pK₂ (9.60), so both groups are ionised, +1 and −1, cancelling. The last option is the trap: net zero is not the same as no charge.' },
  { id: 'q2', q: 'Using the course values for aspartate (2.09, 3.86, 9.82), its pI is closest to:', o: ['2.98', '5.26', '5.96', '6.84'], a: 0,
    e: '(2.09 + 3.86) / 2 = 2.98. The two lowest values flank the neutral form of an acidic amino acid. 5.26 averages all three. 5.96 averages the outer two. 6.84 averages the two highest, the rule for basic amino acids.' },
  { id: 'q3', q: 'Net charge of lysine at pH 7?', o: ['−1', '0', '+1', '+2'], a: 2,
    e: 'Both amino groups are protonated (+2) and the carboxyl is deprotonated (−1): net +1. Its pI is 9.74, so pH 7 is below it and the molecule is net positive. +2 would need the carboxyl protonated, below about pH 2.' },
  { id: 'q4', q: 'Why is histidine special near physiological pH?', o: ['Its imidazole side chain has a pKa near 6, so it can accept and donate protons around neutral', 'Its side chain pKa is about 12.5 and it is always protonated', 'It has no ionisable side chain', 'It carries a permanent positive charge at pH 7.4'], a: 0,
    e: 'The second option describes arginine. The fourth is false: for free histidine about 4% of side chains are protonated at pH 7.4 (about 9% at pH 7.0), and that fraction changes steeply with pH. That is what makes it a buffer.' },
  { id: 'q5', q: 'A classmate writes: "Carboxyl groups are protonated under basic conditions." What is wrong?', o: ['Nothing, that is correct', 'It is reversed: COOH forms in acid, COO⁻ in base', 'Carboxyl groups are never protonated', 'It only applies to side chains'], a: 1,
    e: 'This is the error in the Final Topic List p.1. A carboxyl group is COOH (protonated) at low pH and COO⁻ (deprotonated) at high pH. Always check a note against the pKa logic.' },
  { id: 'q6', q: 'Dominant form of arginine at pH 6.0? (pKa 2.2, 9.0, 12.5)', o: ['Two positive and one negative charge', 'One positive and two negative charges', 'One negative charge', 'One positive charge only'], a: 0,
    e: 'pH 6 is above 2.2, so the carboxyl is COO⁻ (−1). It is below 9.0 and 12.5, so the α-amino and guanidinium are both still positive. Result: two positive, one negative, net +1. (Pool Q167)' },
  { id: 'q7', q: 'Dominant form of glutamate at pH 7.0? (pKa 2.2, 5.6, 9.2)', o: ['One negative charge', 'One positive and one negative charge', 'One positive and two negative charges', 'Two positive and one negative charge'], a: 2,
    e: 'Both carboxyls are above their pKa and so ionised (two negative). The amino group is below 9.2 and stays NH₃⁺ (one positive). Net −1. (Pool Q168)' },
  { id: 'q8', q: 'Dominant form of histidine at pH 8.0? (pKa 1.8, 6.0, 9.2)', o: ['One positive and one negative charge', 'One positive charge only', 'Two negative and one positive charge', 'One negative charge'], a: 0,
    e: 'The imidazole (pKa 6.0) is deprotonated and neutral at pH 8. The carboxyl is COO⁻ and the α-amino (pKa 9.2) is still NH₃⁺. One positive, one negative, net 0. (Pool Q169)' },
  { id: 'q9', q: 'Dominant form of glycine at pH 1?', o: ['NH₂–CH₂–COO⁻', 'NH₃⁺–CH₂–COOH', 'NH₃⁺–CH₂–COO⁻', 'NH₂–CH₂–COOH'], a: 1,
    e: 'pH 1 is below both pKa values (2.34 and 9.60), so both groups are protonated: NH₃⁺ and COOH. Net +1. (Pool Q170)' },
  { id: 'q10', q: 'Lysine at pH 1 has:', o: ['No charge on the carboxyl and two positive amino groups', 'A negative carboxyl and two positive amino groups', 'A negative carboxyl and one positive amino group', 'No charge on any group'], a: 0,
    e: 'At pH 1 everything is protonated: COOH (neutral), α-NH₃⁺ and ε-NH₃⁺. Net +2. (Pool Q173)' },
  { id: 'q11', q: 'Lysine at its isoelectric point has:', o: ['COO⁻, α-NH₂ and ε-NH₃⁺', 'COOH, α-NH₃⁺ and ε-NH₂', 'COO⁻, α-NH₃⁺ and ε-NH₃⁺', 'COO⁻, α-NH₂ and ε-NH₂'], a: 0,
    e: 'The pI (9.74) lies between the two amino pKa values (8.95 and 10.53). The α-amino (8.95) has lost its proton, the ε-amino (10.53) has not. Net 0. (Pool Q172)' },
  { id: 'q12', q: 'What is the net charge of Gly-Ala-Arg-Glu at neutral pH?', o: ['+2', '+1', '0', '−1'], a: 2,
    e: 'N-terminus +1, Arg +1, Glu −1, C-terminus −1: two positive, two negative, net 0. (Pool Q175)' },
  { id: 'q13', q: 'The tripeptide Arg-Lys-Asp at neutral pH has:', o: ['Three positive and two negative charges, and a pI at basic pH', 'Two positive and two negative charges, and a pI at acidic pH', 'One positive and three negative charges', 'No net charge'], a: 0,
    e: 'N-terminus +, Arg +, Lys +, Asp −, C-terminus −: three positive, two negative, net +1. A net positive peptide needs a higher pH to lose that charge, so its pI is basic. (Pool Q176)' },
  { id: 'q14', q: 'A neutral amino acid in a solution below its pI will, as a population:', o: ['Have a net positive charge', 'Have no charged groups', 'Have no net charge', 'Have equal positive and negative groups'], a: 0,
    e: 'Below the pI there is extra H⁺ around, so the carboxyl groups are partly protonated and the positive amino groups dominate. Net positive. (Pool Q181)' },
  { id: 'q15', q: 'Which side chains are acidic?', o: ['Asp and Glu', 'Asn and Gln', 'Ser and Thr', 'Asp and Asn'], a: 0,
    e: 'Asp and Glu carry a carboxyl. Asn and Gln are their amides: polar, but uncharged. (Pool Q162–164)' },
  { id: 'q16', q: 'Which amino acids have a positively charged side chain at neutral pH?', o: ['Arg and Lys', 'Asp and Glu', 'Gly and Ala', 'Cys and Met'], a: 0,
    e: 'Lys (pKa about 10.5) and Arg (about 12.5) stay protonated at pH 7. His (pKa 6) is mostly neutral. (Pool Q153)' },
  { id: 'q17', q: 'What is the net charge of aspartate at pH 6?', o: ['+1', '0', '−1', '−2'], a: 2,
    e: 'pH 6 is above pK₁ (2.09) and pK<sub>R</sub> (3.86) but below pK₂ (9.82). Both carboxyls are ionised (−2), the amino group is still NH₃⁺ (+1). Net −1.' },
  { id: 'q18', q: 'Which side chain has a thiol with pKa 8.3?', o: ['Cysteine', 'Methionine', 'Serine', 'Tyrosine'], a: 0,
    e: 'The thiol (–SH) of cysteine has a pKa of 8.3. Methionine has a thioether, not a thiol. Tyrosine has a phenol (about 10).' },
  { id: 'q19', q: 'The pI of lysine is closest to (use 2.18, 8.95, 10.53):', o: ['9.74', '7.22', '5.57', '4.81'], a: 0,
    e: 'Basic amino acid: average the two highest pKa values, (8.95 + 10.53) / 2 = 9.74. 7.22 averages all three. The other options mix the wrong pair.' },
  { id: 'q20', q: 'In an electric field, a protein at a pH above its pI moves toward:', o: ['The anode (+)', 'The cathode (−)', 'It does not move', 'Both electrodes'], a: 0,
    e: 'Above its pI the protein has lost protons and is net negative, so it moves toward the positive anode.' },
  { id: 'q21', q: 'Why does a protein precipitate most easily at its pI?', o: ['Net charge is zero, so the molecules repel less and aggregate', 'The peptide bonds break', 'The disulfide bonds reform', 'The α-helix unwinds'], a: 0,
    e: 'With no net charge there is little electrostatic repulsion between molecules, and solubility is lowest. (Final Topic List p.4)' },
  { id: 'q22', q: 'Where does glycine buffer best?', o: ['Around pH 2.34 and pH 9.60', 'Only at its pI, 5.97', 'At pH 7.4', 'It cannot buffer'], a: 0,
    e: 'A group buffers within about ±1 pH unit of its pKa. Glycine has two: 2.34 and 9.60. At the pI (5.97) it buffers poorly.' },
  { id: 'q23', q: 'On a titration curve, the pH at the middle of a plateau equals:', o: ['A pKa of that group', 'The pI', 'The pH of 50% charge', 'The equivalence point'], a: 0,
    e: 'At the midpoint half the group is protonated and half deprotonated, so pH = pKa by the Henderson–Hasselbalch equation.' },
  { id: 'q24', q: 'Which statement about acidic amino acids is true?', o: ['They are net negative at pH 7 and have a pI in the acid range', 'Their pI is the average of all three pKa values', 'They are net positive at pH 7', 'Asn is the second acidic amino acid'], a: 0,
    e: 'Asp and Glu are net −1 at pH 7 and have pI values near 3 (2.98 and 3.22). The pI uses only the two lowest pKa values. Asn is an amide. (Pool Q164)' },
  { id: 'q25', q: 'The Topic List says uncharged side chains "do not significantly change charge with pH". The best correction is:', o: ['Cys (pKa 8.3) and Tyr (about 10) do ionise at higher pH', 'Gly is charged at pH 7', 'Ser is acidic', 'Nothing, it is exactly right'], a: 0,
    e: 'Near neutral pH the statement works. Strictly, Cys and Tyr lose a proton above pH 8 to 10, so they do change charge at the high end of the scale.' },
];

// pKa data for the interactive sketch: [type, pKa, label]
export const AA = {
  'Glycine': [['acid', 2.34, 'α-COOH'], ['base', 9.60, 'α-NH₃⁺']],
  'Aspartate': [['acid', 2.09, 'α-COOH'], ['acid', 3.86, 'β-COOH'], ['base', 9.82, 'α-NH₃⁺']],
  'Glutamate': [['acid', 2.19, 'α-COOH'], ['acid', 4.25, 'γ-COOH'], ['base', 9.67, 'α-NH₃⁺']],
  'Histidine': [['acid', 1.82, 'α-COOH'], ['base', 6.00, 'imidazolium'], ['base', 9.17, 'α-NH₃⁺']],
  'Lysine': [['acid', 2.18, 'α-COOH'], ['base', 8.95, 'α-NH₃⁺'], ['base', 10.53, 'ε-NH₃⁺']],
  'Arginine': [['acid', 2.17, 'α-COOH'], ['base', 9.04, 'α-NH₃⁺'], ['base', 12.48, 'guanidinium']],
};

export const NEXT_TOPICS = [
  { n: 1, t: 'Nomenclature and stereochemistry of amino acids' },
  { n: 3, t: 'Amino acid grouping by side-chain chemistry' },
  { n: 4, t: 'Grouping by physicochemical properties' },
];
