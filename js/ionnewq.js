// Extra questions written for this app, for sections where the supplied sets are thin or the ideas are tricky.
import { Q, QM } from './neurolib.js';
export const INQ = {
  i01: [
    Q('The membrane current in the Hodgkin-Huxley description is the sum of:', ['A capacitive current and the ionic currents through channels', 'Only Na⁺ current', 'Only pump current', 'A leak current and ATP hydrolysis'], 0, 'I<sub>m</sub> = C<sub>m</sub>·dV/dt + I<sub>ion</sub>.', true),
    Q('At the reversal potential of an ion, the net current through its open channels is:', ['Maximal inward', 'Maximal outward', 'Zero', 'Equal to the capacitive current'], 2, 'Driving force V − E is zero, so i = γ(V − E) = 0.'),
    Q('Which disease is NOT a channelopathy?', ['Cystic fibrosis', 'Myotonia congenita', 'Long QT syndrome', 'Phenylketonuria'], 3, 'PKU is an enzyme (phenylalanine hydroxylase) deficiency.'),
  ],
  i02: [
    Q('The unitary conductance of a channel is estimated from:', ['The height of the current step when the channel opens', 'The time between openings', 'The number of subunits', 'The seal resistance'], 0, 'γ = i / (V − E).', true),
    Q('Which is the main technical requirement of a patch-clamp recording of single channels?', ['A gigaohm seal between pipette and membrane', 'A cold room', 'Isolated organelles', 'Fluorescent labels'], 0, 'Without a very high resistance seal the leak noise would hide the single-channel steps.'),
    Q('Erwin Neher and Bert Sakmann were honoured for:', ['Cloning the nAChR', 'Developing the patch-clamp technique', 'Solving the K⁺ channel structure', 'Discovering CFTR'], 1, 'Nobel Prize 1991.'),
  ],
  i03: [
    Q('A patch is pulled off a whole-cell recording and reseals with its outer face towards the bath. This is:', ['Inside-out', 'Outside-out', 'Cell-attached', 'Perforated patch'], 1, 'Whole-cell → pull away → outside-out.', true),
    Q('A channel is opened by cytosolic cAMP. Which configuration lets you apply cAMP to the cytosolic face of a single patch?', ['Inside-out', 'Outside-out', 'Cell-attached with cAMP in the bath', 'None of them'], 0, 'The cytosolic face is in the bath.'),
  ],
  i06: [
    Q('A channel opens 5 times in 40 s of recording, for 2 s each time. Its open probability is:', ['0.05', '0.25', '0.5', '5'], 1, '10 s open / 40 s = 0.25.'),
    Q('Which does NOT change the number of open channels on the milliseconds time scale?', ['Depolarisation', 'ACh application', 'The unitary conductance of an open pore', 'A change in rate constants'], 2, 'The unitary conductance is a property of the open pore.'),
  ],
  i07: [
    Q('A BK channel carries 10 pA. If the current is carried by monovalent ions, how many ions cross per millisecond?', ['About 60', 'About 6 × 10³', 'About 6 × 10⁴', 'About 6 × 10⁷'], 2, '6 × 10⁷ per second = 6 × 10⁴ per millisecond.'),
    Q('Compared with the Na⁺/K⁺-ATPase, an open K⁺ channel moves ions about:', ['Equally fast', '10 times faster', '10⁵ times faster', '10⁹ times faster'], 2, '10⁸ versus 10³ ions per second.'),
  ],
  i08: [
    Q('A cation-selective pore contains a negatively charged binding site. This site mainly:', ['Repels cations', 'Attracts cations and replaces their hydration shell during passage', 'Hydrolyses ATP', 'Closes the gate'], 1, 'It lowers the dehydration barrier and favours cations over anions.'),
  ],
  i09: [
    Q('Which residues of the four P-loops form the selectivity ring of a voltage-gated Ca²⁺ channel?', ['Four Glu', 'Four Lys', 'Four Gly', 'Four Tyr'], 0, 'EEEE locus.', true),
    Q('The Ca²⁺ channel of the heart conducts Na⁺ when external Ca²⁺ is removed because:', ['The sites are then empty and no longer block Na⁺', 'Na⁺ is larger', 'The channel is a pump', 'The gate opens wider'], 0, 'Ca²⁺ binding in the filter is what excludes Na⁺ at physiological concentrations.'),
  ],
  i10: [
    Q('Cryo-electron microscopy has an advantage over X-ray crystallography for channels because:', ['It needs no ordered crystal', 'It needs no purification', 'It measures current', 'It works on living cells'], 0, 'Single particles are frozen in ice and imaged.'),
    Q('Which two scientists shared the 2003 Nobel Prize in Chemistry for channel work?', ['Neher and Sakmann', 'MacKinnon and Agre', 'Hodgkin and Huxley', 'Kyte and Doolittle'], 1, 'MacKinnon (K⁺ channel structure) and Agre (aquaporin).'),
  ],
  i11: [
    Q('The central cavity of a K⁺ channel is:', ['Dry and hydrophobic', 'Water-filled, with a K⁺ ion stabilised by pore-helix dipoles', 'Positively charged', 'Closed to the cytosol'], 1, 'The cavity is a hydrated waiting room below the filter.'),
  ],
  i12: [
    Q('Single-file movement of K⁺ in the filter means that:', ['Ions are sequential in the pore and repel each other', 'Only one ion per hour passes', 'K⁺ binds covalently', 'Water cannot enter'], 0, 'Two K⁺ at a time, alternating with water.'),
    Q('The filter carbonyls that bind K⁺ are donated by:', ['Peptide backbone atoms of TXGYG', 'Glu side chains', 'Lipid heads', 'Water only'], 0, 'Backbone carbonyl oxygens.'),
  ],
  i13: [
    Q('Which pair is correctly matched?', ['IP₃R - plasma membrane Cl⁻ channel', 'HCN - cyclic-nucleotide regulated cation channel', 'ENaC - ligand-gated K⁺ channel', 'GABA<sub>A</sub> - voltage-gated Ca²⁺ channel'], 1, 'HCN opens on hyperpolarisation and is modulated by cAMP.'),
    Q('The two fundamental parts that define a channel functionally are:', ['A pore and a gate', 'A pump and a carrier', 'A kinase and a phosphatase', 'A receptor and a G protein'], 0, 'Pore selectivity and gating signal.'),
    QM('Which channels contain an ABC-protein module?', ['KATP', 'CFTR', 'Kv', 'nAChR'], [0, 1], 'SUR is an ABC protein; CFTR is itself an ABC protein.'),
  ],
  i14: [
    Q('Which part of a Kv subunit forms the pore domain?', ['S1-S2', 'S3-S4', 'S5-S6 with the P-loop', 'N-terminus'], 2, 'The voltage sensor is S1-S4; the pore is S5-S6.'),
  ],
  i16: [
    Q('HCN channels differ from most voltage-gated channels because they open on:', ['Depolarisation', 'Hyperpolarisation', 'Stretch', 'ATP'], 1, 'The cardiac I<sub>f</sub> current.', true),
    Q('A drug that raises intracellular cAMP in the sinoatrial node speeds the heart partly by acting on:', ['HCN channels', 'KATP', 'ClC-1', 'nAChR'], 0, 'cAMP binds HCN and shifts its activation.'),
    Q('Ryanodine and IP₃ receptors are both:', ['Plasma-membrane K⁺ channels', 'Intracellular Ca²⁺ release channels', 'Cl⁻ pumps', 'ABC proteins'], 1, 'On the ER/SR membrane.'),
  ],
  i23: [
    Q('The pore of CFTR is formed by:', ['The NBDs', 'The R domain', 'The transmembrane domains', 'ATP'], 2, 'The NBDs and R domain regulate; the TMDs form the pathway.'),
  ],
  i28: [
    Q('A patient has muscle weakness that worsens with repeated use and improves with an acetylcholinesterase inhibitor. The most likely target of the autoantibodies is:', ['ClC-1', 'The nicotinic receptor α subunit', 'CFTR', 'Kir6.2'], 1, 'Myasthenia gravis.', true),
  ],
  i29: [
    Q('Which of these is a passive process?', ['Na⁺/K⁺-ATPase action', 'Ion flow through an open Kv channel', 'SERCA pumping Ca²⁺ into the SR', 'H⁺ pumping by the V-ATPase'], 1, 'Channels dissipate gradients; pumps build them.', true),
    QM('Which statements about channels versus pumps are correct?', ['Channels are about 10⁵-fold faster', 'Channels can saturate', 'Channels can create the gradient they use', 'Gating by ATP does not make a channel a pump'], [0, 1, 3], 'Gradients are built by pumps.'),
  ],
};
