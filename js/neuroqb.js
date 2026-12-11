// Extra section questions: Pool exam items (select all that apply) and more basics checks.
// Tricky or exam-heavy sections get more. Explanations say where the Pool key was wrong.
import { Q, QM } from './neurolib.js';

export const NQX = {
  n01: [
    Q('Which step of the synaptic cycle needs Ca²⁺ to enter the terminal?', ['Uptake of the precursor', 'Exocytosis of the transmitter', 'Diffusion across the cleft', 'Binding to the postsynaptic receptor'], 1, 'Depolarisation opens voltage-gated Ca²⁺ channels (steps 5 and 6) and the Ca²⁺ triggers release by exocytosis (step 7).'),
    Q('Transmitter in the terminal that is not packed into vesicles is:', ['Sent back to the cell body', 'Degraded (step 4 of the slide)', 'Released through the nuclear pore', 'Turned into the precursor again at once'], 1, 'Surplus transmitter in the cytoplasm is broken down, for example by MAO for the monoamines.'),
  ],
  n02: [
    Q('Which of these is NOT an energy-consuming mechanism at a glutamatergic synapse?', ['Na⁺/K⁺-ATPase', 'Ca²⁺-ATPase', 'V-type H⁺-ATPase loading vesicles', 'Na⁺ entering through AMPA receptors'], 3, 'Ion entry through a channel runs downhill and costs no ATP. The pumps that remove the Na⁺ and Ca²⁺ afterwards do.'),
    Q('Why does a synapse need so much ATP?', ['To keep the vesicles in a gel', 'To pump out the Na⁺ and Ca²⁺ that came in with every signal, and to refill and recycle vesicles', 'To make the receptors', 'To keep the membrane charge at zero'], 1, 'Pumps, vesicle loading, endocytosis and the actin–myosin machinery all run on ATP from mitochondria.'),
  ],
  n03: [
    Q('Which SNARE is on the vesicle (the v-SNARE)?', ['Syntaxin', 'SNAP-25', 'VAMP / synaptobrevin', 'Synaptotagmin'], 2, 'Syntaxin and SNAP-25 are the t-SNAREs on the target membrane. Synaptotagmin is the Ca²⁺ sensor, not a SNARE.'),
    Q('How do botulinum toxins stop transmission?', ['They block the Ca²⁺ channel', 'They cleave SNARE proteins', 'They block the receptor', 'They inhibit acetylcholinesterase'], 1, 'Different serotypes cut VAMP, SNAP-25 or syntaxin, so vesicles cannot fuse.'),
    Q('The SNARE complex forms from syntaxin, synaptobrevin and SNAP-25 in the ratio:', ['1:1:1', '2:1:1', '1:2:1', '4:4:4'], 0, 'They assemble spontaneously into a stable 1:1:1 complex (four helices in all, two from SNAP-25).'),
  ],
  n04: [
    QM('Which statements are valid in neurons? (Pool Q1487)', ['Choline is formed from acetylcholine by choline acetyltransferase', 'Choline uptake is mediated by the high-affinity choline transporter', 'Na⁺-cotransporters inactivate acetylcholine in cholinergic synapses', 'ACh uptake into synaptic vesicles is an ATP-dependent process', 'Acetylcholinesterase can be inhibited by atropine'], [1, 3], 'ChAT makes ACh from choline. AChE, not a Na⁺ cotransporter, inactivates ACh. Atropine blocks muscarinic receptors. Vesicle loading is driven by the V-ATPase proton gradient.'),
    Q('What limits the rate of ACh synthesis?', ['The amount of choline acetyltransferase', 'Uptake of choline by the high-affinity choline transporter', 'Acetyl-CoA from the Golgi', 'Release of ACh'], 1, 'ChAT itself is not rate-limiting. Hemicholinium blocks the choline transporter.'),
  ],
  n05: [
    Q('Which drug blocks the vesicular ACh transporter?', ['Hemicholinium', 'Vesamicol', 'Physostigmine', 'Atropine'], 1, 'Hemicholinium blocks choline uptake. Vesamicol blocks VAChT.'),
    Q('What drives ACh into the vesicle?', ['ATP directly', 'A proton gradient made by the V-ATPase (H⁺ out, ACh in)', 'The Na⁺ gradient', 'Ca²⁺'], 1, 'VAChT is an antiporter. The V-ATPase pumps H⁺ into the vesicle and ACh enters in exchange.'),
  ],
  n06: [
    Q('Products of acetylcholine hydrolysis by AChE:', ['Choline and acetate', 'Acetyl-CoA and choline', 'Choline and CO₂', 'Glycine and acetate'], 0, 'The choline is taken back up by the terminal to make more ACh.'),
    Q('"Catalytic perfection" for AChE means:', ['It never needs water', 'k<sub>cat</sub>/K<sub>M</sub> is near the diffusion limit (about 10⁸ M⁻¹s⁻¹)', 'It is irreversibly inhibited', 'It works in all synapses'], 1, 'Almost every collision with ACh ends in hydrolysis. AChE is specific for ACh synapses.'),
  ],
  n07: [
    QM('Which statements are valid? (Pool Q1488)', ['The high-affinity choline transporter is found exclusively in cholinergic nerve terminals', 'All cholinergic receptors are seven-transmembrane receptors', 'The nicotinic receptor is an ion channel permeable to Na⁺ and K⁺', 'Inhibiting acetylcholinesterase lowers ACh in the cleft'], [0, 2], 'Nicotinic receptors are channels, so b is false. Blocking AChE raises ACh, so d is false.'),
    Q('Excess muscarinic stimulation gives salivation, lacrimation, urination, diarrhoea, GI cramps and emesis. The antidote is:', ['Curare', 'Atropine', 'Hexamethonium', 'Succinylcholine'], 1, 'Atropine blocks muscarinic receptors and crosses the blood-brain barrier. Curare blocks nicotinic receptors and does not cross.'),
  ],
  n08: [
    Q('The M₂ receptor in the heart signals through:', ['G<sub>q</sub> and IP₃', 'G<sub>i</sub>: lower cAMP and more K⁺ conductance', 'G<sub>s</sub> and cAMP', 'A ligand-gated Na⁺ channel'], 1, 'M2 and M4 are G<sub>i</sub>-coupled. M1, M3 and M5 are G<sub>q</sub>-coupled.'),
    Q('Smooth-muscle contraction and glandular secretion through M₃ use:', ['G<sub>i</sub>', 'G<sub>q</sub>: PLC, IP₃, Ca²⁺', 'G<sub>s</sub>', 'A tyrosine kinase'], 1, 'Gastric and salivary secretion, GI contraction, accommodation, vasodilatation via endothelium.'),
  ],
  n09: [
    QM('Which statements are true for nicotinic ACh receptors?', ['The muscle receptor is a heteropentamer, (α1)₂β1δε', 'The ligand-binding domain is a 5-fold symmetrical ring', 'The channel is a tetramer', 'The neuronal α7 receptor is a homopentamer', 'Its dysfunction in muscle can cause myotonia'], [0, 1, 3], 'Pool Q940 keys only the 5-fold ring, but the heteropentamer statement is also true. Myotonia is a Cl⁻ channel (ClC-1) disease. Myasthenia is the nicotinic receptor disease.'),
    Q('Which parameter changes when ACh binds the nicotinic receptor? (Pool Q944)', ['Open probability', 'Single-channel conductance', 'Number of channels in the membrane', 'Intracellular chloride'], 0, 'ACh raises the open probability. The Pool key (intracellular chloride) is wrong: the channel passes Na⁺ and K⁺.'),
    Q('Which blocker acts on the muscle nicotinic receptor and does NOT cross the blood-brain barrier?', ['Atropine', 'Tubocurarine (curare)', 'Mecamylamine', 'Physostigmine'], 1, 'Tubocurarine and other non-depolarising relaxants work at the neuromuscular junction. Mecamylamine and hexamethonium act on ganglionic receptors.'),
  ],
  n10: [
    Q('In myasthenia gravis the autoantibodies attack:', ['The presynaptic Ca²⁺ channel', 'The postsynaptic nicotinic ACh receptor', 'Acetylcholinesterase', 'The choline transporter'], 1, 'Presynaptic Ca²⁺ channel antibodies cause Lambert-Eaton syndrome.'),
    Q('Which fits Lambert-Eaton, not myasthenia gravis?', ['Worsens with muscle use', 'Improves with repeated use; small cell lung cancer', 'Associated with thymoma', 'Responds well to pyridostigmine'], 1, 'Repeated firing builds up presynaptic Ca²⁺ and release improves. AChE inhibitors do little.'),
    Q('Why do AChE inhibitors help in myasthenia gravis?', ['They make new receptors', 'ACh stays longer in the cleft and competes better for the few remaining receptors', 'They remove the antibodies', 'They block the thymus'], 1, 'Pyridostigmine is the usual drug. It treats symptoms, not the autoimmunity.'),
  ],
  n11: [
    Q('In skeletal muscle the dihydropyridine receptor acts as:', ['The main Ca²⁺ source', 'A voltage sensor that opens RyR1 by direct contact', 'An ACh receptor', 'A Na⁺/Ca²⁺ exchanger'], 1, 'The Ca²⁺ comes from the sarcoplasmic reticulum through RyR1, not through the DHPR.'),
    Q('Order of events in excitation-contraction coupling:', ['RyR1 opens, then the action potential, then ACh release', 'ACh release, endplate potential and action potential, T-tubule DHPR, RyR1 opens, Ca²⁺ rises', 'Ca²⁺ rises, then ACh is released', 'DHPR opens, Ca²⁺ enters from outside, SR is not needed'], 1, 'In skeletal muscle (unlike heart) no extracellular Ca²⁺ is needed.'),
  ],
  n12: [
    Q('Which drug treats malignant hyperthermia?', ['Atropine', 'Dantrolene, a ryanodine receptor antagonist', 'Neostigmine', 'Pralidoxime'], 1, 'Dantrolene blocks RyR1 and stops the Ca²⁺ leak.'),
    Q('Triggers of malignant hyperthermia are:', ['Beta blockers', 'Inhaled anaesthetics and succinylcholine', 'Local anaesthetics only', 'Vitamin K'], 1, 'In susceptible people (often RYR1 mutations) they make the channel release Ca²⁺ without control.'),
    Q('Why does muscle become rigid and hot in malignant hyperthermia?', ['Lack of ATP synthesis only', 'Sustained high cytosolic Ca²⁺ drives contraction and metabolism', 'Failure of the Na⁺/K⁺-ATPase', 'Loss of the ACh receptor'], 1, 'Pumping the Ca²⁺ back burns ATP and generates heat.'),
  ],
  n13: [
    Q('Which part of the G protein opens the atrial GIRK channel?', ['Gα(GTP)', 'Gβγ', 'The receptor', 'cAMP'], 1, 'M₂ activation releases Gβγ, which binds the channel.'),
    Q('Which way does K⁺ move when GIRK opens, and what is the result?', ['K⁺ enters, depolarisation', 'K⁺ leaves, hyperpolarisation and a slower heart rate', 'Na⁺ enters, depolarisation', 'Cl⁻ enters, no change'], 1, 'The slide names it an inwardly rectifying channel, but at the resting potential the K⁺ current is outward.'),
    Q('What switches the signal off?', ['Gα hydrolyses GTP and the subunits re-assemble', 'Phosphorylation of ACh', 'Reuptake of Gβγ', 'Dilution of cAMP'], 0, 'Gα(GDP) re-binds Gβγ and the channel closes.'),
  ],
  n14: [
    Q('Which is a reversible cholinesterase inhibitor?', ['Sarin', 'Physostigmine', 'Parathion', 'Pralidoxime'], 1, 'Sarin and parathion are irreversible organophosphates.'),
    Q('Treatment of organophosphate poisoning:', ['Atropine, plus pralidoxime to reactivate the enzyme', 'Physostigmine', 'Neostigmine', 'Curare'], 0, 'Atropine blocks the muscarinic effects. Pralidoxime works before the enzyme "ages".'),
  ],
  n15: [
    Q('A catecholamine has:', ['An indole ring and an amine', 'A catechol (benzene diol) ring and an amine side chain', 'An imidazole ring', 'No ring'], 1, 'Dopamine, noradrenaline and adrenaline. Serotonin is an indoleamine and histamine an imidazoleamine.'),
    Q('L-DOPA is used in Parkinson\'s disease because:', ['It is a dopamine receptor agonist', 'It crosses the blood-brain barrier and is turned into dopamine', 'It blocks MAO', 'It blocks COMT'], 1, 'Dopamine itself does not cross.'),
  ],
  n16: [
    Q('Phenylalanine hydroxylase needs which cofactor?', ['PLP', 'Tetrahydrobiopterin (BH₄)', 'Biotin', 'FAD'], 1, 'The same cofactor serves tyrosine and tryptophan hydroxylases.'),
    Q('Phenylketonuria can be caused by:', ['Phenylalanine hydroxylase deficiency', 'Defective BH₄ synthesis or dihydrobiopterin reductase deficiency', 'Vitamin B₆ deficiency only', 'Both a and b'], 3, 'Either block stops Phe → Tyr. Tyrosine becomes conditionally essential.'),
    Q('Tyrosine is the precursor of:', ['Melanin, thyroid hormones and catecholamines', 'Serotonin', 'GABA', 'Histamine'], 0, 'Serotonin comes from tryptophan, GABA from glutamate, histamine from histidine.'),
  ],
  n17: [
    QM('Which enzymes take part in the synthesis of dopamine? (Pool Q1489)', ['Tryptophan hydroxylase', 'Dopamine β-hydroxylase', 'Monoamine oxidase', 'Tyrosine hydroxylase', 'Aromatic amino acid decarboxylase'], [3, 4], 'DBH makes noradrenaline from dopamine. MAO breaks dopamine down.'),
    QM('Which statements are valid for noradrenaline synthesis? (Pool Q1490, key corrected)', ['The rate-limiting enzyme is tyrosine hydroxylase', 'The rate-limiting enzyme is dopamine β-hydroxylase', 'All enzymes are in the cytoplasm', 'COMT does not take part in the synthesis', 'The last step (DBH) takes place inside the vesicle'], [0, 3, 4], 'The Pool key marks DBH as rate-limiting. That is wrong: tyrosine hydroxylase is. DBH is vesicular, so b and c are false.'),
    Q('Which cofactor does tyrosine hydroxylase need?', ['PLP', 'BH₄', 'Ascorbate', 'SAM'], 1, 'AADC uses PLP, DBH uses copper and ascorbate, PNMT uses SAM.'),
    Q('Rate-limiting step of catecholamine synthesis is regulated by:', ['Product (end-product) inhibition by catecholamines', 'Insulin', 'Vitamin C', 'AChE'], 0, 'Catecholamines compete with BH₄ and feed back on tyrosine hydroxylase. Phosphorylation raises its activity.'),
  ],
  n18: [
    Q('VMAT2 transports catecholamines into vesicles using:', ['ATP directly', 'A proton gradient made by the V-ATPase', 'The Na⁺ gradient', 'Ca²⁺'], 1, 'VMAT2 is an H⁺ antiporter. Reserpine blocks it and empties the stores.'),
    Q('Which enzyme sits inside the vesicle?', ['Tyrosine hydroxylase', 'Dopamine β-hydroxylase', 'MAO', 'COMT'], 1, 'Dopamine must be taken up first, then DBH makes noradrenaline there.'),
  ],
  n19: [
    Q('Most released noradrenaline is removed from the cleft by:', ['COMT in the cleft', 'NET, the Na⁺-dependent noradrenaline transporter', 'Diffusion', 'AChE'], 1, 'Reuptake ends the signal and recycles the transmitter.'),
    Q('What powers these plasma-membrane transporters?', ['ATP', 'The Na⁺ gradient (secondary active transport)', 'The H⁺ gradient', 'GTP'], 1, 'NET, DAT and SERT cotransport Na⁺ and often Cl⁻.'),
  ],
  n20: [
    QM('Which compounds are substrates of monoamine oxidase? (Pool Q1492)', ['Glutamate', 'Serotonin', 'Dopamine', 'Noradrenaline', 'Glutamine'], [1, 2, 3], 'MAO oxidatively deaminates the monoamines.'),
    Q('A patient on tranylcypromine eats cheese and drinks red wine and gets a hypertensive crisis. Why?', ['Tyramine is not broken down in the gut wall and liver, so it releases noradrenaline', 'Cheese contains dopamine', 'COMT is induced', 'Wine inhibits COMT'], 0, 'MAO-A normally destroys dietary tyramine. With MAO blocked, tyramine displaces noradrenaline from nerve endings.'),
    Q('Which is correct for catecholamine breakdown?', ['MAO is on the outer mitochondrial membrane; COMT is in the cytosol and cleft', 'COMT is mitochondrial; MAO is extracellular', 'Both are vesicular', 'Neither needs a cofactor'], 0, 'COMT uses SAM as the methyl donor. MAO uses FAD.'),
  ],
  n21: [
    Q('The terminal of a noradrenergic neuron stops at noradrenaline because it lacks:', ['Tyrosine hydroxylase', 'PNMT', 'DBH', 'AADC'], 1, 'PNMT, which adds a methyl group from SAM, is found in the adrenal medulla.'),
    Q('Adrenaline is made from noradrenaline by:', ['COMT', 'PNMT with SAM as methyl donor', 'DBH', 'MAO'], 1, 'The methyl donor is S-adenosylmethionine.'),
  ],
  n22: [
    Q('The urinary metabolite of noradrenaline and adrenaline used to test for pheochromocytoma:', ['HVA', '5-HIAA', 'VMA (and metanephrines)', 'MHPG only'], 2, 'MHPG is the main metabolite in the brain.'),
    Q('Which enzyme converts adrenaline to metanephrine?', ['MAO', 'COMT', 'PNMT', 'DBH'], 1, 'The notes attribute this to MAO, which is a mistake: MAO deaminates, COMT methylates.'),
  ],
  n23: [
    QM('Which molecular events contribute to the positive inotropic and chronotropic effects of noradrenaline? (Pool Q1493)', ['Activation of cAMP-dependent protein kinase', 'Activation of α₂ receptors', 'Dephosphorylation of phospholamban', 'Increase in intracellular Ca²⁺', 'Increased activity of the SR Ca²⁺-ATPase'], [0, 3, 4], 'β₁ → G<sub>s</sub> → cAMP → PKA. PKA phosphorylates (not dephosphorylates) phospholamban, which speeds Ca²⁺ re-uptake.'),
    QM('Which statements are valid for adrenergic receptors? (Pool Q1496)', ['All β receptors activate G<sub>s</sub>', 'α₂ receptors act through G<sub>i</sub>', 'α₁ receptors act through G<sub>i</sub>', 'α₁ receptors lower cytosolic Ca²⁺'], [0, 1], 'α₁ is G<sub>q</sub> and raises Ca²⁺.'),
    Q('β₂ receptor activation in bronchial smooth muscle causes:', ['Contraction', 'Relaxation (bronchodilatation)', 'Secretion', 'No effect'], 1, 'G<sub>s</sub>, cAMP, relaxation. Salbutamol and terbutaline are β₂ agonists.'),
    Q('What does presynaptic α₂ activation do?', ['It inhibits further noradrenaline release (negative feedback)', 'It raises release', 'It blocks NET', 'It blocks MAO'], 0, 'Clonidine acts as an α₂ agonist.'),
  ],
  n24: [
    Q('What is the consequence of α₁ activation in arteriolar smooth muscle? (Pool Q1495)', ['Phosphorylation of myosin light-chain kinase', 'Activation of myosin light-chain kinase through Ca²⁺-calmodulin', 'Fall in intracellular Ca²⁺', 'Rise in cAMP'], 1, 'G<sub>q</sub> → PLC → IP₃ → Ca²⁺ → MLCK → vasoconstriction.'),
    Q('Which drug is a selective α₁ agonist?', ['Phenylephrine', 'Clonidine', 'Isoproterenol', 'Terbutaline'], 0, 'Clonidine is α₂, isoproterenol β, terbutaline β₂.'),
  ],
  n25: [
    Q('Which molecular event contributes to adrenaline-induced lipolysis in adipose tissue? (Pool Q1494)', ['β₃ receptor activation', 'α₂ activation', 'Inhibition of hormone-sensitive lipase', 'Fall in cAMP'], 0, 'β₃ → G<sub>s</sub> → cAMP → PKA → hormone-sensitive lipase.'),
    Q('UCP1 in brown fat makes heat by:', ['Splitting ATP', 'Letting protons leak back into the matrix, bypassing ATP synthase', 'Making more NADH', 'Blocking complex I'], 1, 'Respiration then runs without ATP being made, and the energy is released as heat.'),
  ],
  n26: [
    Q('D1-like receptors (D1, D5) signal through:', ['G<sub>s</sub>, raising cAMP', 'G<sub>i</sub>, lowering cAMP', 'G<sub>q</sub>', 'A channel'], 0, 'D2-like receptors (D2, D3, D4) are G<sub>i</sub>-coupled.'),
    Q('Which is a G<sub>i</sub>-coupled receptor?', ['D1', 'D2', 'β₁', 'M₁'], 1, 'D2-like receptors lower cAMP.'),
  ],
  n27: [
    Q('Why is carbidopa given with levodopa?', ['It crosses the barrier and acts in the brain', 'It inhibits peripheral dopa decarboxylase and does not cross the blood-brain barrier', 'It blocks MAO-A', 'It is a dopamine agonist'], 1, 'More levodopa reaches the brain and fewer peripheral side effects follow.'),
    Q('Why is dopamine itself not given in Parkinson\'s disease?', ['It is toxic', 'It does not cross the blood-brain barrier', 'It is unstable in water', 'It is a hormone'], 1, 'Levodopa does cross, through an amino acid transporter.'),
  ],
  n28: [
    Q('The enzyme that does NOT take part in serotonin synthesis or degradation: (Pool Q1501)', ['MAO', 'Tryptophan hydroxylase', 'Tyrosine hydroxylase', 'Aromatic amino acid decarboxylase'], 2, 'Tyrosine hydroxylase is for catecholamines.'),
    Q('Which supplement could counteract the sleep-promoting effect of serotonin? (Pool Q18)', ['Glu', 'Trp', 'Leu', 'Lys'], 2, 'Leucine competes with tryptophan at the blood-brain-barrier transporter, so less serotonin is made.'),
  ],
  n29: [
    Q('The serotonin receptor that is a ligand-gated cation channel: (Pool Q1502)', ['5-HT₁', '5-HT₂', '5-HT₃', '5-HT₄'], 2, 'All other 5-HT receptors are G protein-coupled. 5-HT₃ is linked to nausea and vomiting.'),
    Q('Serotonin syndrome is typically:', ['Tachycardia, hyperthermia and neuromuscular hyperactivity after drugs that raise serotonin', 'Bradycardia and hypothermia', 'Flaccid paralysis', 'A deficiency state'], 0, 'SSRIs, MAO inhibitors and other combinations can cause it.'),
    Q('Which 5-HT receptor class is G<sub>q</sub>-coupled?', ['5-HT₁', '5-HT₂', '5-HT₃', '5-HT₄'], 1, '5-HT₁ is G<sub>i</sub>, 5-HT₄/₆/₇ are G<sub>s</sub>.'),
  ],
  n30: [
    Q('The serotonin metabolite measured in CSF, blood or urine: (Pool Q1503)', ['5-HIAA', 'VMA', 'HVA', 'MHPG'], 0, 'High urinary 5-HIAA suggests a carcinoid tumour.'),
    Q('Which metabolite forms in the brain from noradrenaline? (Pool Q1491)', ['VMA', 'HVA', 'MHPG (3-methoxy-4-hydroxyphenylglycol)', 'Indoleacetic acid'], 2, 'VMA is the peripheral end product and HVA comes from dopamine.'),
  ],
  n31: [
    Q('Excessive NMDA receptor stimulation kills neurons mainly through:', ['Cl⁻ loss', 'A flood of Ca²⁺', 'K⁺ gain', 'cAMP loss'], 1, 'That is excitotoxicity, which underlies stroke and some neurodegenerative diseases.'),
    Q('Glutamate is the precursor of:', ['GABA', 'Dopamine', 'Serotonin', 'Acetylcholine'], 0, 'Glutamate decarboxylase (GAD) makes GABA.'),
  ],
  n32: [
    QM('What is the fate of exocytosed glutamate? (Pool Q101)', ['It enters the postsynaptic neuron through ionotropic receptors', 'Glutamate dehydrogenase splits it in the cleft', 'Most is taken up by astrocytes using the Na⁺ gradient', 'It is turned into glutamine in astrocytes', 'It returns to neurons as glutamine'], [2, 3, 4], 'Glutamine synthetase in astrocytes makes glutamine, which neurons take up and convert back to glutamate (glutaminase).'),
    QM('What metabolic cooperation exists between neurons and astrocytes? (Pool Q1467)', ['Astrocytes release glucose for neurons', 'Neurons can use lactate released from astrocytes', 'Neuronal glutamine is taken up by astrocytes', 'Glial glutamine is used by neurons', 'Citrate from glial cells goes to neurons'], [1, 3], 'The flow is glutamate to astrocyte, glutamine back to neuron.'),
  ],
  n33: [
    Q('NMDA receptors are special because they:', ['Pass only K⁺', 'Need glycine, a depolarisation to remove the Mg²⁺ block, and pass Ca²⁺', 'Are G protein-coupled', 'Close when glutamate binds'], 1, 'They act as coincidence detectors.'),
    Q('Fast excitatory transmission at most glutamate synapses uses:', ['AMPA receptors (Na⁺ entry)', 'mGluR', 'GABA<sub>A</sub>', 'Nicotinic receptors'], 0, 'Metabotropic glutamate receptors are G protein-coupled and slower.'),
    Q('Which is NOT an ionotropic glutamate receptor?', ['AMPA', 'NMDA', 'Kainate', 'mGluR'], 3, 'mGluRs are metabotropic.'),
  ],
  n34: [
    Q('Which is the GABA shunt? (Pool Q1442, corrected)', ['α-Ketoglutarate → glutamate → GABA → succinic semialdehyde → succinate', 'α-Ketoglutarate → GABA → glutamate', 'Fumarate → succinate → GABA', 'Succinyl-CoA → semialdehyde → glutamate'], 0, 'The shunt bypasses the α-ketoglutarate dehydrogenase and succinyl-CoA steps. The Pool\'s answer ends at succinyl-CoA, which is wrong.'),
    Q('Glutamic acid decarboxylase (GAD) needs:', ['PLP (vitamin B₆)', 'Biotin', 'Thiamine', 'BH₄'], 0, 'B₆ deficiency can reduce GABA and lead to seizures.'),
  ],
  n35: [
    Q('The GABA<sub>A</sub> receptor is:', ['A G protein-coupled receptor', 'A ligand-gated Cl⁻ channel, a heteropentamer', 'A Ca²⁺ channel', 'A tyrosine kinase'], 1, 'GABA<sub>B</sub> is the G<sub>i</sub>-coupled one.'),
    Q('Benzodiazepines act on GABA<sub>A</sub> by:', ['Opening the channel without GABA', 'Raising the frequency of opening when GABA is bound', 'Blocking the channel', 'Making it close faster'], 1, 'Barbiturates lengthen opening and can open it without GABA.'),
    Q('The benzodiazepine antidote is:', ['Naloxone', 'Flumazenil', 'Atropine', 'Pralidoxime'], 1, 'Flumazenil does not reverse barbiturates.'),
  ],
  n36: [
    Q('Which purinergic receptors are ion channels?', ['P1', 'P2X', 'P2Y', 'A1'], 1, 'P1 (adenosine) and P2Y receptors are GPCRs.'),
    Q('Caffeine acts by:', ['Blocking adenosine A₁ and A₂A receptors', 'Activating GABA', 'Blocking AChE', 'Opening K⁺ channels'], 0, 'Adenosine promotes sleep and vasodilatation. Blocking it keeps you alert.'),
  ],
};
