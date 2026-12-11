import { pn, pb, pc, nlead, nul, nsrc, ntb } from './neurolib.js';
import { mmore, mfigs } from './memlib.js';
import { MS1 } from './mem1.js';
import { MS2 } from './mem2.js';
import { MS3 } from './mem3.js';
import { MQ } from './memq.js';
import { MNQ } from './memnewq.js';
import { MFIG, MCARDS } from './memextra.js';

const MNUMBERED = [...MS1, ...MS2, ...MS3];
MNUMBERED.forEach((s) => { if (MQ[s.id]) mmore(s, MQ[s.id]); });
MNUMBERED.forEach((s) => { if (MNQ[s.id]) mmore(s, MNQ[s.id]); });
MNUMBERED.forEach((s) => { if (MFIG[s.id]) s.html += mfigs(MFIG[s.id], 'Figures'); });

const MMAP = {
  id: 'm00', title: 'Start here: the map of this topic', open: true,
  html: nlead('The plasma membrane is a lipid bilayer, with proteins in it, that decides what gets in and what stays out. This topic is that one idea followed through 38 sections.') +
    ntb(['Part', 'Sections', 'Core idea'], [
      ['Lipids assemble', '1 to 3', 'Amphipathic lipids self-assemble; micelle, liposome, bilayer; classes of membrane lipid'],
      ['Asymmetry', '4, 5', 'Flippase, floppase and scramblase; PS on the outside in red cells, platelets and apoptosis'],
      ['Glycerophospholipids', '6 to 12', 'Head groups and charge; PC and surfactant; phospholipases; PLA₂ and eicosanoids; PIP₂ by PLC and PI3K; cardiolipin and APS'],
      ['Sphingolipids', '13 to 15', 'Ceramide to ganglioside; sphingolipidoses; Guillain-Barré; the rheostat'],
      ['Cholesterol', '16 to 19', 'Fluidity buffer; rafts; SREBP and statins; LXR, ABCA1, IDOL, HDL'],
      ['Sugar and proteins', '20 to 25', 'Fluid mosaic; glycocalyx; sialic acid; ABO; protein:lipid ratio; endocytosis of LDL and GPCR'],
      ['Transport', '26 to 30', 'Permeability and classes; GLUT and SGLT; aquaporins and diabetes insipidus; ion gradients'],
      ['ATP-powered pumps', '31 to 38', 'P, V, F and ABC classes; Na⁺/K⁺-ATPase; digoxin; calcium handling in the heart; SERCA and phospholamban; proton pumps']]) +
    pb('<b>How to study this.</b> Read one section, then answer its questions at the bottom before you open the next. A wrong answer shows the reason. Many questions end with "oral follow-ups" that the examiner may ask next. The badge on each section turns green when every question is right. Use the pen to mark anything you want to find again.') +
    pb('<b>Tags.</b> <i>From the notes</i> is the course source. <i>Beyond the notes</i> is added from textbook knowledge to fill gaps. <i>Check this</i> marks places where the notes look wrong, unclear or disagree with another source. You can hide all the <i>Beyond the notes</i> material with the button at the top of the Note tab.') +
    pb('<b>Where the questions come from.</b> Some were written for this app. The Easy (96) and Difficult (69) sets you supplied are included in their sections with the keys as supplied. Past-exam questions come from the Biochem Final Question Pool, with the Pool keys as printed. Nobody with medical training has reviewed this yet, so check anything that matters against your lectures.'),
};

const MSHEET = {
  id: 'm99', title: 'Exam cheat-sheet: the plasma membrane on a few pages',
  html: ntb(['Lipid', 'Net charge', 'Side', 'Remember'], [
    ['PC', '0', 'Outer', 'Lecithin; surfactant; VLDL; choline; L/S ratio'],
    ['PE', '0', 'Inner', 'Cone-shaped; H<sub>II</sub> phase'],
    ['PS', '−1', 'Inner (outer when apoptotic, platelet, ageing RBC)', 'Eat-me signal; clotting platform'],
    ['PIP₂', '−4', 'Inner', 'PLC → IP₃ + DAG; PI3K → PIP₃'],
    ['Cardiolipin', '−2', 'Inner mitochondrial', 'APS; false-positive VDRL'],
    ['Sphingomyelin', '0', 'Outer', 'Ceramide + phosphocholine; no glycerol']]) +
    ntb(['', 'Flippase', 'Floppase', 'Scramblase'], [['Class', 'P4-ATPase', 'ABC', 'PLSCR, TMEM16F'], ['Moves', 'PS/PE in', 'PC/SM out', 'Anything, both ways'], ['ATP', 'Yes', 'Yes', 'No (Ca²⁺)']]) +
    ntb(['Disease', 'Enzyme', 'Substrate'], [['Tay-Sachs', 'Hexosaminidase A', 'GM2'], ['Fabry (XR)', 'α-Galactosidase A', 'Globotriaosylceramide'], ['Gaucher', 'Glucocerebrosidase', 'Glucocerebroside'], ['Niemann-Pick', 'Sphingomyelinase', 'Sphingomyelin'], ['Krabbe', 'Galactocerebrosidase', 'Galactocerebroside'], ['Metachromatic', 'Arylsulfatase A', 'Cerebroside sulfate'], ['Farber', 'Ceramidase', 'Ceramide']]) +
    ntb(['', 'SREBP', 'LXR-RXR'], [['Turned on by', 'Low sterol', 'High sterol (oxysterols)'], ['Genes', 'Hmgcr, Ldlr', 'Abca1, Abcg1, Idol'], ['Aim', 'Bring in and build', 'Send out and remove receptor']]) +
    ntb(['Ion', 'Out (mM)', 'In (mM)'], [['Na⁺', '140', '10'], ['K⁺', '4', '140'], ['Ca²⁺ free', '2.5', '0.0001'], ['Cl⁻', '100', '4']]) +
    ntb(['Pump', 'Class', 'Direction', 'Drug'], [['Na⁺/K⁺-ATPase', 'P', '3 Na⁺ out, 2 K⁺ in', 'Digoxin, ouabain'], ['H⁺/K⁺-ATPase', 'P', 'H⁺ into stomach', 'Omeprazole'], ['SERCA', 'P', 'Ca²⁺ into SR', 'Inhibited by phospholamban'], ['V-ATPase', 'V', 'H⁺ into vesicle', '—'], ['ATP synthase', 'F', 'H⁺ into matrix, makes ATP', '—'], ['P-glycoprotein', 'ABC', 'Drugs out', 'Resistance']]) +
    pb('<b>Numbers.</b> Protein:lipid: myelin 0.23, inner mitochondrial membrane 3.2. L/S ratio above 2.0. Na⁺/K⁺ pump uses 30 to 70% of ATP. SERCA removes more than 70% of cytosolic Ca²⁺. Glycophorin: about 60% of RBC charge.') +
    nsrc('Compiled from the sections above.'),
};

export const MEM = {
  topic: {
    id: 'bc-mem', subject: 'Biochemistry', label: 'Block IV', number: 4,
    title: 'Plasma membrane',
    full: 'The plasma membrane: lipid composition and asymmetry, glycerophospholipids, sphingolipids, cholesterol, glycoconjugates, protein:lipid ratio, endocytosis, transporters, the four classes of ATP-powered pumps, Na⁺/K⁺-ATPase, cardiac glycosides and phospholamban',
    minutes: 240,
    sources: ['Dedicated note: Plasma Membrane, Lecture 15, "Biochemistry Midterm 2, Note 1/3" (39 pages)', 'Handwritten student note "6. Plasma Membrane" (9 pages)', 'Final Topic List, "Membranes" (pages 169 to 172), including slides 169 (protein:lipid), 171 (transport classes, ATP pumps) and 172 (phospholamban)', 'Figure book "EM II Plasma membrane figures" (42 pages), shown as pictures', 'Extra question sets: Easy (96) and Difficult (69), keys as supplied', 'Biochem Pool 2020: Q568, Q1329, Q1340, Q1361, Q1484 to Q1486, Q1497 to Q1500, Q1703 to Q1708, Q1714 to Q1717, Q1743, Q1744', 'Korean Notes pages 67 to 69; Jewish notes (SREBP, LXR, miR-33); Metabolic Integration notes pages 31 to 37 (cell membrane)'],
    sections: [MMAP, ...MNUMBERED, MSHEET],
  },
  quiz: MNUMBERED.flatMap((s) => s.qb.filter((q) => q.ex)),
  cards: MCARDS,
};
