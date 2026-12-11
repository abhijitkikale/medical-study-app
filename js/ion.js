import { pn, pb, pc, nlead, nsrc, ntb } from './neurolib.js';
import { imore, ifigs } from './ionlib.js';
import { IS1 } from './ion1.js';
import { IS2 } from './ion2.js';
import { IS3 } from './ion3.js';
import { IQ } from './ionq.js';
import { INQ } from './ionnewq.js';
import { IFIG, ICARDS } from './ionextra.js';

const INUMBERED = [...IS1, ...IS2, ...IS3];
INUMBERED.forEach((s) => { if (IQ[s.id]) imore(s, IQ[s.id]); });
INUMBERED.forEach((s) => { if (INQ[s.id]) imore(s, INQ[s.id]); });
INUMBERED.forEach((s) => { if (IFIG[s.id]) s.html += ifigs(IFIG[s.id], 'Figures'); });

const IMAP = {
  id: 'i00', title: 'Start here: the map of this topic', open: true,
  html: nlead('An ion channel is a protein pore that opens and closes and lets one kind of ion fall down its gradient, about 10⁸ ions a second. This topic follows that idea through 29 sections.') +
    ntb(['Part', 'Sections', 'Core idea'], [
      ['Why and how we see channels', '1 to 4', 'Synapse and action potential; patch clamp; four patch configurations; proof that channels are proteins'],
      ['Gating', '5, 6', 'Random opening; ligand and voltage gating; rate constants; open probability'],
      ['Permeation and selectivity', '7 to 9', 'Throughput near the diffusion limit; binding sites and saturation; P-loops and the four architectures'],
      ['Structure', '10 to 12', 'Why channels are hard to crystallise; K⁺ channel teepee, cavity and filter; how K⁺ is chosen over Na⁺'],
      ['Families', '13 to 17', 'Classification; the five to know; Kv, inactivation and long QT; BK, HCN, TRP, IP₃R, ENaC; Kir and GIRK'],
      ['KATP', '18 to 20', 'Kir6 plus SUR; ATP and MgADP; β-cell insulin release; PHHI and sulfonylureas'],
      ['ClC and CFTR', '21 to 25', 'Double-barrelled Cl⁻ channel; myotonia; CFTR as an ABC protein; PKA and ATP gating; cystic fibrosis'],
      ['nAChR', '26 to 28', 'Pentamer; two ACh; desensitisation and drugs; myasthenia gravis'],
      ['Putting it together', '29', 'Channels versus carriers and pumps']]) +
    pb('<b>How to study this.</b> Read one section, then answer its questions at the bottom before you open the next. A wrong answer shows the reason. Many questions end with "oral follow-ups" that the examiner may ask next. The badge on each section turns green when every question is right.') +
    pb('<b>Tags.</b> <i>From the notes</i> is the course source (the red-highlighted items in the note are the exam ones). <i>Beyond the notes</i> is added from textbook knowledge. <i>Check this</i> marks places where the notes look wrong, unclear or disagree with another source. You can hide all the <i>Beyond the notes</i> material with the button at the top of the Note tab.') +
    pb('<b>Where the questions come from.</b> The A.I. set (187 questions, easy and difficult mixed) and the H.I. set (31 corrected Pool-style questions) you supplied are in their sections with the keys as supplied. The A.I. keys are very uneven (about 79% are option B in the original); the app shuffles the options, so that pattern is gone here, but treat each key with care. Some questions were added for tricky sections. Nobody with medical training has reviewed this yet, so check anything that matters against your lectures.'),
};

const ISHEET = {
  id: 'i99', title: 'Exam cheat-sheet: ion channels on a few pages',
  html: ntb(['Channel', 'Architecture', 'Gate / regulator', 'Disease'], [
    ['Kv', '4 subunits × 6 TM; pore S5-S6; TXGYG', 'Voltage (S4, 12 to 16 e₀); N-type ball inactivation', 'Long QT (KCNQ1, HERG)'],
    ['Kir / GIRK', '4 × 2 TM', 'Mg²⁺ and polyamine block; GIRK by βγ', 'Atrial brake via M2'],
    ['KATP', '4 Kir6 + 4 SUR (ABC)', 'ATP closes (Kir6); MgADP and openers open (SUR)', 'PHHI; neonatal diabetes'],
    ['ClC', 'Homodimer, 2 pores', 'Fast gates + common slow gate', 'Myotonia (ClC-1), Bartter, Dent'],
    ['CFTR', 'ABC protein, R domain', 'PKA (accelerator) + ATP dimerisation; hydrolysis closes', 'Cystic fibrosis (ΔF508)'],
    ['nAChR', 'Pentamer, 4 TM each', 'Two ACh; desensitisation', 'Myasthenia; frontal lobe epilepsy']]) +
    ntb(['Number', 'Value'], [['Throughput of an open channel', '≈ 10⁸ ions/s (pump ≈ 10³)'], ['Diffusion limit', 'I = 4DRc ≈ 1.6 × 10⁸ ions/s'], ['K⁺ in filter', '2 at a time; 8 carbonyls each'], ['Kv gating charge', '12 to 16 e₀ (3 to 4 per subunit)'], ['KATP ATP K½', '≈ 14 µM'], ['CFTR ATP K<sub>m</sub>', '≈ 40 µM'], ['ACh lifetime in cleft', '≈ 3 ms'], ['ClC-0: kDa', 'dimer ≈ 200, monomer ≈ 90']]) +
    ntb(['Patch mode', 'Face in bath', 'Use'], [['Cell-attached', 'Intact cell', 'Normal cytosol'], ['Inside-out', 'Cytosolic', 'ATP, cAMP, Ca²⁺ regulators'], ['Outside-out', 'Extracellular', 'Neurotransmitters, toxins'], ['Whole-cell', 'Cytosol via pipette', 'Total macroscopic current']]) +
    pb('<b>Trap list.</b> Po = open ÷ total (not open ÷ closed). Myasthenia = weakness (nAChR); myotonia = stiffness (ClC-1). KATP is 4 + 4, not 4 + 1. Sulfonylureas close KATP; diazoxide opens it. ATP gates CFTR and KATP but does not drive ions.') +
    nsrc('Compiled from the sections above.'),
};

export const ION = {
  topic: {
    id: 'bc-ion', subject: 'Biochemistry', label: 'Block IV', number: 5,
    title: 'Ion channels',
    full: 'Ion channels: patch clamp and single-channel gating, open probability, throughput and selectivity, the K⁺ channel structure, voltage-gated K⁺ channels, inward rectifiers, KATP, ClC, CFTR and the nicotinic acetylcholine receptor, with their diseases.',
    minutes: 200,
    sources: ['Dedicated note: Ion Channels (13 pages, typed and handwritten)', 'H.I. EM II Ion channels question set (32 corrected Pool-style questions)', 'A.I. EM II Ion channels easy-and-difficult question set (187 questions)', 'Biochem Final Question Pool (Recommended), ion-channel items Q921 to 959 and Q1742 to 1745', 'Final Topic List (KATP, nicotinic receptor, ryanodine receptor, GIRK)'],
    sections: [IMAP, ...INUMBERED, ISHEET],
  },
  quiz: INUMBERED.flatMap((s) => s.qb.filter((q) => q.ex)),
  cards: ICARDS,
};
