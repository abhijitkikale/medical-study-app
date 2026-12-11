import { pn, pb, pc, nlead, nul, nsrc, ntb } from './neurolib.js';
import { NS1 } from './neuro1.js';
import { NS2 } from './neuro2.js';
import { NS3 } from './neuro3.js';
import { NS4 } from './neuro4.js';
import { NFIG, nfigs, NPOOL } from './neuroextra.js';
import { NQX } from './neuroqb.js';
import { NSVG, NSVGMAP } from './neurosvg.js';
import { nmore } from './neurolib.js';
import { NSL, KEEP } from './neuroslides.js';
import { NNQ } from './neuronewq.js';
import { NNOTE, NIMGS } from './neuronotes.js';

const NUMBERED = [...NS1, ...NS2, ...NS3, ...NS4];
NUMBERED.forEach((s) => { if (NQX[s.id]) nmore(s, NQX[s.id]); });
NUMBERED.forEach((s) => { if (NNQ[s.id]) nmore(s, NNQ[s.id]); });
NUMBERED.forEach((s) => { if (NSL[s.id]) s.html += NSL[s.id].join(''); });
NUMBERED.forEach((s) => { if (NNOTE[s.id]) s.html += NNOTE[s.id].join(''); });
NUMBERED.forEach((s) => { if (NIMGS[s.id]) s.html += nfigs(NIMGS[s.id], 'Figures from the added notes'); });
NUMBERED.forEach((s) => { if (NSVGMAP[s.id]) s.html += NSVG[NSVGMAP[s.id]]; });
NUMBERED.forEach((s) => { const k = (NFIG[s.id] || []).filter(([f]) => KEEP.has(f)); if (k.length) s.html += nfigs(k); });

const MAP = {
  id: 'n00', title: 'Start here: the map of this topic', open: true,
  html: nlead('Neurochemistry is one story told 36 times: how a neuron makes a chemical, hides it, releases it, listens for it and cleans it up.') +
    ntb(['Part', 'Sections', 'Core idea'], [
      ['The synapse', '1 to 3', 'Make, pack, release, clear. SNAREs and Ca²⁺ do the release'],
      ['Acetylcholine', '4 to 14', 'ChAT, VAChT, AChE; nicotinic and muscarinic receptors; muscle, myasthenia, malignant hyperthermia, the heart, inhibitors'],
      ['Catecholamines', '15 to 27', 'Tyrosine → dopamine → noradrenaline → adrenaline; VMAT2, DAT/NET, MAO/COMT; adrenergic and dopamine receptors; drugs; brown fat; Parkinson\'s'],
      ['Serotonin', '28 to 30', 'Tryptophan → serotonin → 5-HIAA; receptors; urinary metabolites'],
      ['Glutamate, GABA, ATP', '31 to 36', 'The excitatory and inhibitory amino acids, and purinergic signalling']]) +
    pb('<b>How to study this.</b> Read one section, then answer its four questions at the bottom before you open the next. A wrong answer shows you the reason. The badge on each section turns green when you get all four. Use the pen to mark anything you want to find again.') +
    pb('<b>Tags.</b> <i>From the notes</i> is the course source. <i>Beyond the notes</i> is added from textbook knowledge to fill gaps. <i>Check this</i> marks places where the notes look wrong or incomplete. Nobody with medical training has reviewed this yet, so check anything that matters against Harper and your lectures.'),
};

const SHEET = {
  id: 'n99', title: 'Exam cheat-sheet: every transmitter on one page',
  html: ntb(['Transmitter', 'Made from → by', 'Vesicle uptake', 'Cleared by', 'Receptors'], [
    ['Acetylcholine', 'Choline + acetyl-CoA → ChAT', 'VAChT', 'AChE (hydrolysis); choline reuptake', 'Nicotinic (channel), M1-M5 (GPCR)'],
    ['Dopamine', 'Tyr → L-DOPA (TH, BH₄) → DA (AADC, PLP)', 'VMAT2', 'DAT reuptake; MAO, COMT', 'D1, D5 (G<sub>s</sub>); D2, D3, D4 (G<sub>i</sub>)'],
    ['Noradrenaline', 'DA → NA (DBH, Cu, ascorbate)', 'VMAT2', 'NET (uptake-1); MAO, COMT', 'α₁ (G<sub>q</sub>), α₂ (G<sub>i</sub>), β₁-β₃ (G<sub>s</sub>)'],
    ['Adrenaline', 'NA → Epi (PNMT, SAM)', 'VMAT', 'Uptake-2; COMT, MAO', 'Same as noradrenaline'],
    ['Serotonin', 'Trp → 5-HTP (TPH, BH₄) → 5-HT (AADC)', 'VMAT2', 'SERT; MAO-A → 5-HIAA', '5-HT₁ (G<sub>i</sub>), 5-HT₂ (G<sub>q</sub>), 5-HT₃ (channel), 5-HT₄/6/7 (G<sub>s</sub>)'],
    ['Glutamate', 'Glutamine → glutaminase; or from α-KG', 'VGLUT', 'EAATs into astrocytes → glutamine', 'AMPA, kainate, NMDA (channels); mGluR I (G<sub>q</sub>), II, III (G<sub>i</sub>)'],
    ['GABA', 'Glutamate → GAD (PLP)', 'VGAT', 'GAT-1; GABA-T', 'GABA<sub>A</sub> (Cl⁻ channel), GABA<sub>B</sub> (G<sub>i</sub>)'],
    ['ATP / adenosine', 'ATP released; ectonucleotidases → adenosine', 'VNUT', 'Ectonucleotidases; adenosine uptake', 'P2X (channel), P2Y (GPCR), P1 = A1, A2A, A2B, A3']]) +
    ntb(['Metabolite', 'Parent', 'Test for'], [
      ['HVA', 'Dopamine', 'Neuroblastoma; CSF in Parkinson\'s'],
      ['VMA, metanephrines', 'Noradrenaline, adrenaline', 'Phaeochromocytoma, neuroblastoma'],
      ['MHPG', 'Noradrenaline (CNS)', 'Central noradrenergic turnover'],
      ['5-HIAA', 'Serotonin', 'Carcinoid tumour']]) +
    pb('<b>Remember the G proteins:</b> G<sub>q</sub> = α₁, M1, M3, M5, 5-HT₂, mGluR group I. G<sub>i</sub> = α₂, M2, M4, D2-like, 5-HT₁, GABA<sub>B</sub>, mGluR II and III, A1. G<sub>s</sub> = β₁, β₂, β₃, D1-like, 5-HT₄/6/7, A2A. Channels = nicotinic, 5-HT₃, GABA<sub>A</sub>, AMPA, NMDA, kainate, P2X.') +
    pb('<b>Cofactors.</b> BH₄: PAH, tyrosine hydroxylase, tryptophan hydroxylase. PLP (B₆): AADC, GAD, GABA-T, histidine decarboxylase. Copper and ascorbate: DBH. SAM: PNMT and COMT. FAD: MAO.') +
    nsrc('Compiled from the sections above.'),
};

export const NEURO = {
  topic: {
    id: 'bc-neuro', subject: 'Biochemistry', label: 'Block IV', number: 3,
    title: 'Neurochemistry',
    full: 'Neurobiochemistry: how neurotransmitters are made, stored, released, sensed and cleared. Acetylcholine, catecholamines, serotonin, glutamate, GABA and purines, with the receptors and drugs',
    minutes: 240,
    sources: ['Final Topic List, "Neurobiochemistry and Signal Transduction", items 1 to 36', 'Biochem Pool: Q18, Q101, Q940, Q944, Q1413, Q1431 to Q1433, Q1442, Q1467, Q1487 to Q1496, Q1501 to Q1503 (past-exam cards)', 'Slides: Final Topic List PDF pages 173 to 188, shown unchanged as images', 'Sem 2 Notes: official topic numbering 8 to 43 (36 items)', 'Harper\'s Biochemistry, Figure 41-10 (catecholamine synthesis)', 'Requirements: Medical Biochemistry II 2026-27, Block IV'],
    sections: [MAP, ...NUMBERED, SHEET],
  },
  quiz: NUMBERED.flatMap((s) => s.qb.filter((q) => q.ex)),
  cards: [
    ['What triggers vesicle fusion at the nerve terminal?', 'Ca²⁺ entering through voltage-gated Ca²⁺ channels. The sensor is synaptotagmin.'],
    ['What are the SNAREs of the synapse?', 'v-SNARE: VAMP (synaptobrevin). t-SNAREs: syntaxin and SNAP-25. Four helices make the fusion complex.'],
    ['What do botulinum and tetanus toxins do?', 'They cleave SNAREs. Botulinum: no ACh at the NMJ, flaccid paralysis. Tetanus: blocks GABA and glycine release in the cord, spastic paralysis.'],
    ['What is the energy source of transmitter reuptake?', 'The Na⁺ gradient (DAT, NET, SERT), kept up by the Na⁺/K⁺-ATPase.'],
    ['What does NSF do with ATP?', 'Disassembles the used SNARE complex so SNAREs can be reused.'],
    ['How is ACh made? Rate-limiting step?', 'Choline + acetyl-CoA → ACh + CoA by ChAT (cytosol). Choline uptake limits it. Hemicholinium blocks the choline transporter.'],
    ['What loads ACh into vesicles and what blocks it?', 'VAChT, a H⁺/ACh antiporter driven by the V-ATPase. Vesamicol blocks it.'],
    ['Products of AChE?', 'Acetate and choline. Choline is taken back up.'],
    ['Nicotinic versus muscarinic receptors?', 'Nicotinic: ligand-gated cation channel. Muscarinic: GPCR. M1/M3/M5 G<sub>q</sub>; M2/M4 G<sub>i</sub>.'],
    ['Curare, hexamethonium, atropine: what does each block?', 'Curare: muscle nicotinic. Hexamethonium: ganglionic nicotinic. Atropine: muscarinic.'],
    ['Subunits of the adult muscle nicotinic receptor?', '(α1)₂ β1 δ ε, a heteropentamer. Fetal form has γ in place of ε.'],
    ['What does ACh change in the nicotinic channel?', 'Its open probability. Not the single-channel conductance.'],
    ['What is myasthenia gravis?', 'Autoantibodies (IgG) against the nicotinic ACh receptor. Fatiguable weakness. Treat with pyridostigmine, immunosuppression, thymectomy.'],
    ['Skeletal muscle excitation–contraction coupling?', 'Action potential → T-tubule DHPR (voltage sensor) → RyR1 opens → Ca²⁺ from the SR → troponin → contraction. SERCA pumps it back.'],
    ['What is malignant hyperthermia?', 'RYR1 mutation. Triggered by volatile anaesthetics and succinylcholine. Rising CO₂, rigidity, fever. Treat with dantrolene.'],
    ['How does ACh slow the heart?', 'M2 → G<sub>i/o</sub> → Gβγ opens GIRK channels. K⁺ leaves, hyperpolarisation. Also lower cAMP.'],
    ['Reversible versus irreversible cholinesterase inhibitors?', 'Reversible: physostigmine, neostigmine, pyridostigmine, donepezil. Irreversible: organophosphates and nerve agents. Antidotes: atropine and pralidoxime.'],
    ['Classes of monoamine?', 'Catecholamines (DA, NA, Epi), indoleamine (serotonin), imidazoleamine (histamine).'],
    ['What converts phenylalanine to tyrosine?', 'Phenylalanine hydroxylase with BH₄ and O₂. Deficiency is PKU.'],
    ['Catecholamine synthesis steps and cofactors?', 'Tyr →(TH; BH₄) L-DOPA →(AADC; PLP) DA →(DBH; Cu, ascorbate) NA →(PNMT; SAM) Epi.'],
    ['Rate-limiting enzyme of catecholamine synthesis?', 'Tyrosine hydroxylase.'],
    ['Which enzyme works inside the vesicle?', 'Dopamine β-hydroxylase.'],
    ['What fills vesicles with monoamines? Blocked by?', 'VMAT2, a H⁺ antiporter. Reserpine (irreversible); tetrabenazine (reversible).'],
    ['DAT, NET, SERT: what do they do and who blocks them?', 'Na⁺-coupled reuptake. Cocaine blocks all three; SSRIs block SERT; tricyclics block NET and SERT.'],
    ['Where are MAO and COMT?', 'MAO: outer mitochondrial membrane. COMT: cytosol of target tissues and CNS. COMT uses SAM.'],
    ['COMT or MAO product: metanephrine?', 'COMT. (The notes wrongly assign it to MAO.)'],
    ['End products: dopamine, noradrenaline, serotonin?', 'Dopamine: HVA. Noradrenaline: VMA (periphery) or MHPG (CNS). Serotonin: 5-HIAA.'],
    ['MAO-A versus MAO-B?', 'A: serotonin, noradrenaline (moclobemide). B: dopamine (selegiline, rasagiline).'],
    ['Adrenaline: adrenal medulla or synapse?', 'Adrenal medulla chromaffin cells release it into blood, triggered by preganglionic ACh on nicotinic receptors. PNMT is induced by cortisol.'],
    ['Adrenergic receptors and G proteins?', 'α₁: G<sub>q</sub>. α₂: G<sub>i</sub>. β₁, β₂, β₃: G<sub>s</sub>.'],
    ['Effects of β₁, β₂, β₃?', 'β₁: heart rate and force, renin. β₂: bronchodilation, muscle vasodilation, glycogenolysis. β₃: lipolysis and heat.'],
    ['Phenylephrine, clonidine, salbutamol, prazosin, propranolol, metoprolol?', 'α₁ agonist; α₂ agonist; β₂ agonist; α₁ blocker; non-selective β blocker; β₁ blocker.'],
    ['How does brown fat make heat?', 'Noradrenaline → β receptors → cAMP → PKA → lipolysis. Fatty acids activate UCP1, which lets protons leak, so energy becomes heat.'],
    ['D1-like versus D2-like receptors?', 'D1, D5: G<sub>s</sub>. D2, D3, D4: G<sub>i</sub>. D2 block treats psychosis and raises prolactin.'],
    ['Four dopamine pathways?', 'Nigrostriatal (movement), mesolimbic (reward), mesocortical (cognition), tuberoinfundibular (prolactin).'],
    ['Parkinson\'s drugs?', 'Levodopa + carbidopa, dopamine agonists, MAO-B inhibitors, COMT inhibitors, anticholinergics, amantadine.'],
    ['Why carbidopa?', 'Blocks peripheral AADC. More levodopa reaches the brain, less nausea and hypotension.'],
    ['Serotonin synthesis?', 'Trp →(tryptophan hydroxylase; BH₄) 5-HTP →(AADC) serotonin. Metabolised by MAO-A to 5-HIAA.'],
    ['Where is most serotonin?', 'Gut enterochromaffin cells (about 90%). Platelets take it up via SERT.'],
    ['Why can Leu supplements reduce sleepiness?', 'Leu competes with Trp at LAT1 across the blood–brain barrier, so less serotonin is made.'],
    ['5-HT₁, 5-HT₂, 5-HT₃, 5-HT₄ signalling and drugs?', '5-HT₁: G<sub>i</sub>, triptans, buspirone. 5-HT₂: G<sub>q</sub>. 5-HT₃: channel, ondansetron. 5-HT₄: G<sub>s</sub>, prokinetics.'],
    ['Which test for carcinoid? For phaeochromocytoma? For neuroblastoma?', 'Urinary 5-HIAA. Plasma free metanephrines. Urinary HVA and VMA.'],
    ['What is the main excitatory transmitter? Receptors?', 'Glutamate. AMPA, kainate, NMDA (channels) and mGluRs.'],
    ['Glutamate–glutamine cycle?', 'Astrocytes take up glutamate (EAATs, Na⁺ gradient), glutamine synthetase makes glutamine, neurons turn it back with glutaminase.'],
    ['What is special about NMDA receptors?', 'Need glutamate and depolarisation (Mg²⁺ block), glycine/D-serine co-agonist, high Ca²⁺ permeability. Drive LTP. Blocked by ketamine and memantine.'],
    ['mGluR groups and G proteins?', 'Group I (1, 5): G<sub>q</sub>. Groups II and III: G<sub>i</sub>.'],
    ['How is GABA made and broken down?', 'Glutamate →(GAD; PLP) GABA →(GABA-T; PLP) succinic semialdehyde → succinate. That is the GABA shunt.'],
    ['GABA<sub>A</sub> versus GABA<sub>B</sub>?', 'GABA<sub>A</sub>: Cl⁻ channel (benzodiazepines, barbiturates). GABA<sub>B</sub>: G<sub>i</sub> (baclofen).'],
    ['Benzodiazepine versus barbiturate on GABA<sub>A</sub>?', 'Benzodiazepine: more frequent opening, needs GABA. Barbiturate: longer opening, can open without GABA. Antidote: flumazenil (benzodiazepines only).'],
    ['Purinergic receptors?', 'P1 (adenosine): A1, A2A, A2B, A3, all GPCRs. P2X: channels. P2Y: GPCRs.'],
    ['Caffeine and adenosine?', 'Caffeine blocks A1 and A2A receptors, so adenosine-driven sleep pressure is blunted.'],
  ].map(([q, a], i) => ({ id: 'nc' + (i + 1), q, a })).concat(NPOOL),
};
