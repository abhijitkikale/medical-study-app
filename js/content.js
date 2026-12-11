// Topic content. Every paragraph is tagged: n = From the notes, b = Beyond the notes, c = Check this.
// Sources: Final Topic List p.1; Jewish notes p.1; Lynn's notes pp.145-147; Biochem Pool pp.21-22.
const T = (k) => ({ n: 'From the notes', b: 'Beyond the notes', c: 'Check this' }[k]);
const tag = (k) => `<span class="tg ${k}">${T(k)}</span>`;

export const TOPIC = {
  id: 'bc-02',
  subject: 'Biochemistry',
  number: 2,
  title: 'Charge of amino acids',
  full: 'Charge properties of α-amino acids, pH-dependence of protonation, and uncharged, acidic and basic side chains',
  minutes: 20,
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
        <p>${tag('b')}Strictly the rule is "lowest pKa first". Histidine is the exception to the shorthand: its imidazole (pKa about 6.0) gives up its proton before the α-amino group (about 9.2).</p>`,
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
      id: 'env', title: 'The environment moves the pKa',
      html: `<p>${tag('n')}Free amino acids in water only roughly predict pKa values <i>inside proteins</i>. In a non-polar environment the carboxyl pKa <b>rises</b> (weaker acid) and the amino pKa <b>falls</b> (stronger acid). In a protein only the side chains stay ionisable, and a side chain's pKa depends on where it sits, for example in an active site.</p>
        <p class="src">Lynn p.146</p>
        <p>${tag('b')}That is how a histidine in an active site can act as an acid or a base at pH 7 even though free histidine's side chain pKa is about 6.</p>`,
    },
    {
      id: 'bedside', title: 'Why it matters at the bedside',
      html: `<ul>
          <li>${tag('b')}<b>Sickle-cell disease.</b> Glu6 (negative) becomes Val (neutral). HbS carries less negative charge, so it migrates differently from HbA on electrophoresis. That is the principle of the classic test.</li>
          <li>${tag('b')}<b>Haemoglobin buffering.</b> Its histidines (pKa about 6, nearer 7 in proteins) take up H⁺ from CO₂ transport.</li>
          <li>${tag('b')}<b>Cystinuria.</b> A renal transporter defect for cystine and the dibasic amino acids (ornithine, lysine, arginine) causes cystine stones. The shared feature is the positive charge.</li>
          <li>${tag('b')}<b>Solubility.</b> Proteins are least soluble at their pI. Milk curdling when it sours is the everyday example.</li>
        </ul>`,
    },
    {
      id: 'traps', title: 'Exam traps',
      html: `<ul>
          <li>"A neutral amino acid has no charged groups at pH 7": false. It has two and a net charge of zero.</li>
          <li>Asparagine and glutamine are <b>not</b> acidic. Their side chains are amides.</li>
          <li>At its own pI (3.22), glutamate's side chain (pKa 4.25) is mostly <b>protonated</b>, so not negative. Arginine's side chain stays positive at its pI.</li>
          <li>Lysine at its pI (9.74): α-COO⁻, α-NH₂ (mostly deprotonated), ε-NH₃⁺: net 0.</li>
        </ul>
        <p class="src">Biochem Pool pp.21-22. The ticks in the Pool are handwritten and unreliable, so these answers were worked out from the pKa values.</p>`,
    },
    {
      id: 'errors', title: 'Where the notes are wrong',
      html: `<div class="callout c">${tag('c')}<b>Final Topic List p.1</b> says the carboxyl group "becomes protonated under basic conditions and deprotonated under acidic conditions". <b>That is backwards.</b> COOH is protonated in <i>acid</i> and COO⁻ forms in <i>base</i>. The page's own line "at low pH both groups are protonated" contradicts it. Checked on the page image, not just the text.</div>
        <div class="callout c">${tag('c')}The same page puts cysteine with side chains that "do not significantly change charge with pH". True near pH 7, but its thiol (pKa about 8.3) does ionise at higher pH, and tyrosine's phenol ionises near pH 10.</div>`,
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
