// Redrawn synapse diagrams (SVG, theme colours). Boxes hold molecules, numbered arrows are steps; the list under each picture explains the numbers.
const NDEF = '<defs><marker id="ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" class="sh"/></marker></defs>';
// Rounded box with centred lines of text. kind: bx (molecule), br (receptor / target)
const bx = (x, y, w, h, lines, kind = 'bx') => {
  const ls = [].concat(lines), top = y + h / 2 + 4 - (ls.length - 1) * 6.5;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" class="${kind}"/>` +
    ls.map((t, i) => `<text x="${x + w / 2}" y="${top + i * 13}" class="bt">${t}</text>`).join('');
};
// Numbered arrow along an SVG path; the badge sits at (nx, ny).
const ar = (d, n, nx, ny) => `<path d="${d}" class="sa" marker-end="url(#ah)"/>` + (n ? `<circle cx="${nx}" cy="${ny}" r="9" class="sc"/><text x="${nx}" y="${ny + 4}" text-anchor="middle" class="sk">${n}</text>` : '');
const lb = (x, y, t, c = 'sm') => `<text x="${x}" y="${y}" class="${c}">${t}</text>`;
const zone = (x, y, w, h, cls, label, low) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" class="${cls}"/>` + `<text x="${x + w - 14}" y="${low ? y + h - 10 : y + 20}" text-anchor="end" class="sz">${label}</text>`;
const nsvg = (h, body, label, list) =>
  `<figure class="rd"><svg viewBox="0 0 360 ${h}" class="syn" role="img" aria-label="${label}">${NDEF}${body}</svg>` +
  `<figcaption><b>Redrawn for Rounds.</b> ${label}. Boxes are molecules, numbered arrows are the steps.</figcaption><ol class="rdl">${list.map((x) => `<li>${x}</li>`).join('')}</ol></figure>`;

export const NSVG = {
  // Cholinergic synapse (sections 4 to 9)
  cholinergic: nsvg(470,
    zone(12, 10, 336, 216, 'spre', 'PRESYNAPTIC TERMINAL') +
    zone(12, 226, 336, 78, 'scl', 'SYNAPTIC CLEFT', 1) +
    zone(12, 304, 336, 156, 'spost', 'POSTSYNAPTIC CELL', 1) +
    bx(24, 50, 124, 28, 'Choline') +
    ar('M86 78V112', 2, 86, 95) + lb(102, 99, 'ChAT + acetyl-CoA') +
    bx(24, 112, 124, 28, 'ACh (cytosol)') +
    ar('M86 140V174', 3, 86, 157) + lb(102, 161, 'VAChT, H⁺ gradient') +
    bx(24, 174, 124, 28, 'Vesicle with ACh') +
    ar('M86 202V252', 4, 86, 227) + lb(102, 224, 'Ca²⁺ in, SNAREs fuse') +
    bx(24, 252, 124, 28, 'ACh in the cleft') +
    ar('M148 266H190', 5, 169, 258) +
    bx(190, 252, 146, 28, ['AChE: ACh →', 'choline + acetate']) +
    ar('M318 252V64H148', 1, 318, 150) + lb(160, 58, 'CHT, Na⁺-dependent uptake') +
    ar('M60 280V348', 6, 60, 318) +
    ar('M120 280V328H260V348', 7, 190, 328) +
    bx(24, 348, 148, 46, ['Nicotinic receptor', 'cation channel, Na⁺ in'], 'br') +
    bx(188, 348, 148, 46, ['Muscarinic receptor', 'GPCR: Gq M1 M3 M5', 'Gi M2 M4'], 'br'),
    'The cholinergic synapse: make, store, release, sense, clear',
    ['<b>Choline uptake</b> (CHT): high-affinity, Na⁺-dependent, rate-limiting. Blocked by hemicholinium. Choline comes mostly from the breakdown of ACh.',
     '<b>Synthesis</b>: choline acetyltransferase (ChAT) in the cytosol, from acetyl-CoA and choline.',
     '<b>Storage</b>: VAChT loads ACh into vesicles using the H⁺ gradient from the V-ATPase. Blocked by vesamicol.',
     '<b>Release</b>: Ca²⁺ enters and the SNAREs fuse the vesicle. Botulinum toxin cuts the SNAREs. Black widow venom triggers release.',
     '<b>Inactivation</b>: acetylcholinesterase gives choline and acetate. Blocked by physostigmine, neostigmine, donepezil and organophosphates.',
     '<b>Nicotinic receptor</b>: ligand-gated cation channel (curare blocks, varenicline is a partial agonist).',
     '<b>Muscarinic receptor</b>: GPCR (atropine blocks).']),

  // Catecholamine terminal (sections 16 to 22)
  catecholamine: nsvg(560,
    zone(12, 10, 336, 330, 'spre', 'NORADRENERGIC TERMINAL') +
    zone(12, 340, 336, 80, 'scl', 'SYNAPTIC CLEFT', 1) +
    zone(12, 420, 336, 132, 'spost', 'POSTSYNAPTIC CELL', 1) +
    bx(24, 44, 124, 26, 'Tyrosine') +
    ar('M86 70V108', 1, 86, 89) + lb(102, 85, 'tyrosine hydroxylase', 'sx') + lb(102, 99, 'BH₄ · rate-limiting') +
    bx(24, 108, 124, 26, 'L-DOPA') +
    ar('M86 134V172', 2, 86, 153) + lb(102, 157, 'AADC · PLP (vitamin B₆)') +
    bx(24, 172, 124, 26, 'Dopamine (cytosol)') +
    ar('M86 198V236', 3, 86, 217) + lb(102, 213, 'VMAT2 · H⁺ exchange', 'sx') + lb(102, 227, 'blocked by reserpine') +
    bx(24, 236, 124, 26, 'Vesicle: dopamine') +
    ar('M86 262V300', 4, 86, 281) + lb(102, 277, 'DBH · β-hydroxylase', 'sx') + lb(102, 291, 'in vesicle · vitamin C') +
    bx(24, 300, 124, 26, 'Vesicle: noradrenaline') +
    ar('M86 326V368', 5, 86, 347) + lb(102, 351, 'Ca²⁺ in · exocytosis') +
    bx(24, 368, 124, 26, 'Noradrenaline') +
    bx(220, 112, 116, 40, ['MAO', 'outer mitochondrial', 'membrane'], 'bxm') +
    bx(220, 236, 116, 40, ['NET', 'Na⁺ co-transport'], 'bxm') +
    ar('M148 381H278V276', 6, 214, 381) +
    ar('M278 236V152', 7, 278, 194) +
    bx(24, 452, 98, 40, ['α₁', 'Gq'], 'br') + bx(131, 452, 98, 40, ['β₁', 'Gs'], 'br') + bx(238, 452, 98, 40, ['β₂', 'Gs'], 'br') +
    `<path d="M86 394V432M73 432H287M73 432V452M180 432V452M287 432V452" class="sa"/>` + ar('M73 440V450', 0) + ar('M180 440V450', 0) + ar('M287 440V450', 0) +
    `<circle cx="86" cy="420" r="9" class="sc"/><text x="86" y="424" text-anchor="middle" class="sk">8</text>`,
    'Noradrenaline: make, store, release, clear',
    ['<b>Tyrosine hydroxylase</b>: the rate-limiting step, needs tetrahydrobiopterin (BH₄) and O₂. Blocked by α-methyl-tyrosine.',
     '<b>Aromatic L-amino acid decarboxylase</b> (DOPA decarboxylase), vitamin B₆ (PLP). Carbidopa blocks it outside the brain.',
     '<b>VMAT2</b> loads dopamine into vesicles in exchange for H⁺ (V-ATPase). Reserpine blocks it and empties the stores.',
     '<b>Dopamine β-hydroxylase</b> is inside the vesicle and needs vitamin C (ascorbate) and Cu²⁺. In adrenaline cells PNMT then adds a methyl group from SAM.',
     '<b>Release</b>: Ca²⁺ enters and the vesicle fuses. Botulinum toxin blocks the SNAREs.',
     '<b>NET</b> takes noradrenaline back (Na⁺ co-transport). Cocaine and tricyclic antidepressants block it. Reuptake ends most of the signal.',
     '<b>MAO</b> breaks down noradrenaline that stays in the cytosol, and COMT works outside the neuron. MAO-A inhibitors raise terminal stores.',
     '<b>Receptors</b>: α₁ (Gq), β₁ and β₂ (Gs). The presynaptic α₂ receptor (Gi) lowers further release.']),

  // Glutamate and the astrocyte (sections 31 to 33)
  glutamate: nsvg(470,
    zone(12, 10, 168, 206, 'spre', 'NEURON TERMINAL') +
    zone(190, 10, 158, 206, 'sastro', 'ASTROCYTE') +
    zone(12, 216, 336, 70, 'scl', 'SYNAPTIC CLEFT', 1) +
    zone(12, 286, 336, 172, 'spost', 'POSTSYNAPTIC NEURON', 1) +
    bx(24, 44, 100, 26, 'Glutamine') +
    ar('M74 70V102', 1, 74, 86) + lb(88, 90, 'glutaminase') +
    bx(24, 102, 100, 26, 'Glutamate') +
    ar('M74 128V158', 2, 74, 143) + lb(88, 146, 'VGLUT') +
    bx(24, 158, 100, 26, 'Vesicle: Glu') +
    ar('M74 184V234', 3, 74, 209) + lb(88, 206, 'Ca²⁺ · exocytosis') +
    bx(24, 234, 312, 30, 'Glutamate in the cleft') +
    bx(204, 44, 120, 26, 'Glutamine') +
    bx(204, 150, 120, 26, 'Glutamate') +
    ar('M264 234V176', 5, 264, 205) + lb(274, 200, 'EAAT') +
    ar('M264 150V70', 6, 264, 110) + lb(274, 106, 'glutamine') + lb(274, 118, 'synthetase') +
    ar('M204 57H124', 7, 164, 57) +
    ar('M180 264V312H73V330', 0) + ar('M180 312V330', 0) + ar('M180 312H287V330', 0) +
    `<circle cx="120" cy="312" r="9" class="sc"/><text x="120" y="316" text-anchor="middle" class="sk">4</text>` +
    bx(24, 330, 98, 50, ['AMPA', 'kainate', 'Na⁺ in'], 'br') +
    bx(131, 330, 98, 50, ['NMDA', 'Na⁺, Ca²⁺ in', 'Mg²⁺ block'], 'br') +
    bx(238, 330, 98, 50, ['mGluR', 'GPCR', '(Gq, Gi)'], 'br') +
    lb(24, 412, 'AMPA and kainate: fast depolarisation. NMDA opens only when', 'sm') + lb(24, 428, 'depolarised and with glutamate plus glycine/D-serine bound.', 'sm'),
    'The glutamatergic synapse and the astrocyte',
    ['<b>Glutaminase</b> (neuron, mitochondria) makes glutamate from glutamine.',
     '<b>VGLUT</b> fills vesicles with glutamate.',
     '<b>Release</b>: Ca²⁺ entry and fusion put glutamate into the cleft.',
     '<b>Receptors</b>: AMPA and kainate (fast Na⁺ in), NMDA (Na⁺ and Ca²⁺, Mg²⁺-blocked at rest) and metabotropic mGluR.',
     '<b>EAAT</b> (mainly astrocytic EAAT1/2): 1 glutamate comes in together with 3 Na⁺, so the Na⁺ gradient pays for it.',
     '<b>Glutamine synthetase</b> (astrocyte only) makes glutamine from glutamate and NH₃, using ATP. It also traps ammonia.',
     '<b>Glutamine</b> leaves the astrocyte (system N, SN) and enters the neuron (system A, SA). This is the glutamate-glutamine cycle.']),
};
export const NSVGMAP = { n05: 'cholinergic', n17: 'catecholamine', n32: 'glutamate' };
