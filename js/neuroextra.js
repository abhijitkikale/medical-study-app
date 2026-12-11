// Slides lifted from the Final Topic List (shown as images) and past-exam questions from the Pool.
// Captions follow the slide titles. Nothing here is re-drawn: the pictures are the source slides.

export const NFIG = {
  n01: [['p173_x2898', 'The 13 steps of a chemical synapse, with the places drugs can act'], ['p174_x2913', 'The synaptic vesicle cycle, carrier-mediated release, and the Ca²⁺-driven NOS and PLA₂ routes']],
  n02: [['p173_x2899', 'Mechanisms that consume energy at a glutamatergic synapse']],
  n03: [['p174_x2914', 'SNARE proteins and the toxins that cleave them']],
  n04: [['p174_x2915', 'Synthesis of acetylcholine by choline acetyltransferase']],
  n05: [['p175_x2935', 'Model of a cholinergic synapse, with the drug that acts at each step']],
  n06: [['p175_x2934', 'Hydrolysis of acetylcholine, with the kinetics of acetylcholinesterase']],
  n07: [['p176_x2949', 'Cholinergic receptor types, the cholinergic toxidrome and its antidote']],
  n08: [['p176_x2950', 'Muscarinic receptors M1 to M5: location, signal, function']],
  n09: [['p176_x2951', 'Nicotinic receptor subtypes, agonists and antagonists']],
  n10: [['p177_x2971', 'Neuromuscular junction diseases: myasthenia gravis and Lambert-Eaton']],
  n11: [['p177_x2972', 'Depolarisation-induced Ca²⁺ signal in skeletal muscle (Ca<sub>v</sub>1.1 and RyR1)']],
  n12: [['p177_x2973', 'Ryanodine receptor dysfunction in human disorders (slide marked "to be well informed")']],
  n13: [['p178_x2992', 'Acetylcholine and the atrial GIRK channel']],
  n14: [['p178_x2993', 'Reversible cholinesterase inhibitors'], ['p178_x2994', 'Irreversible cholinesterase inhibitors and cholinergic crisis']],
  n15: [['p178_x2996', 'Monoamine nomenclature'], ['p178_x2995', 'Amino acid derivatives: where each amino acid leads']],
  n16: [['p179_x3028', 'Tyrosine synthesis from phenylalanine'], ['p179_x3029', 'The biopterin cycle: dihydrobiopterin reductase'], ['p182_x3105', 'Catecholamine synthesis and tyrosine catabolism on one map']],
  n17: [['p179_x3030', 'Catecholamines: structure'], ['p179_x3031', 'Biosynthesis of catecholamines, rate-limiting step marked (Harper)']],
  n18: [['p180_x3060', 'Uptake of norepinephrine, epinephrine and dopamine into synaptic vesicles (VMAT2)']],
  n19: [['p180_x3061', 'Uptake of catecholamines by presynaptic terminals (NET, DAT)'], ['p181_x3077', 'Trace amines and TAAR1 as a treatment target in schizophrenia']],
  n20: [['p181_x3076', 'Catabolism of catecholamines: MAO and COMT'], ['p181_x3078', 'Case: MAO inhibitor, cheese and red wine, hypertensive crisis']],
  n21: [['p181_x3075', 'The noradrenergic synapse']],
  n22: [['p182_x3102', 'Epinephrine to metanephrine and vanillylmandelic acid']],
  n23: [['p182_x3103', 'Adrenoceptors: α₁'], ['p182_x3104', 'Adrenoceptors: α₂'], ['p183_x3129', 'Adrenoceptors: β₁'], ['p183_x3130', 'Adrenoceptors: β₂'], ['p183_x3131', 'Adrenoceptors: β₃']],
  n24: [['p183_x3132', 'Adrenergic drugs by receptor selectivity and mechanism']],
  n26: [['p184_x3156', 'Dopaminergic receptors and the major CNS neurotransmitter receptors']],
  n27: [['p185_x3172', 'Drugs in the therapy of Parkinson\'s disease'], ['p185_x3173', 'Nigrostriatal dopaminergic pathway, normal and in Parkinson\'s disease']],
  n28: [['p185_x3174', 'Serotonin synthesis from tryptophan']],
  n29: [['p185_x3175', 'Actions and functions of 5-hydroxytryptamine'], ['p185_x3176', 'Clinical conditions linked to disturbed 5-HT function'], ['p185_x3177', 'Serotonergic neurotransmission and drugs I'], ['p185_x3178', 'Serotonergic neurotransmission and drugs II'], ['p185_x3179', 'Serotonergic neurotransmission and drugs III'], ['p185_x3180', 'Serotonergic neurotransmission and drugs IV'], ['p186_x3229', 'Serotonin syndrome']],
  n31: [['p186_x3230', 'The roles of glutamate']],
  n32: [['p187_x3244', 'The glutamatergic synapse and its transporters']],
  n33: [['p187_x3245', 'Ionotropic glutamate receptors: agonists and antagonists']],
  n34: [['p188_x3257', 'GABA, the main inhibitory transmitter'], ['p188_x3259', 'Synthesis of GABA by glutamic acid decarboxylase'], ['p188_x3260', 'Neuron and glia: the GABA and glutamate cycle']],
  n35: [['p188_x3258', 'The GABA<sub>A</sub> receptor is a heteropentamer'], ['p188_x3261', 'GABA receptors: GABA<sub>A</sub> and GABA<sub>B</sub>']],
};

export const nfigs = (list, label = 'Figures from the slides') =>
  `<details class="orig"><summary>${label} (${list.length})</summary>` +
  list.map(([f, c]) => `<figure class="fg"><img src="img/neuro/${f}.webp" alt="" loading="lazy"><figcaption>${c}</figcaption></figure>`).join('') +
  '</details>';

// Past-exam questions (Biochem Final Question Pool). Options are given as the Pool prints them; the key is the Pool's.
const PQ = (n, stem, opts, key, note) => ({
  q: `<b>Past exam question (Pool ${n})</b><br>${stem}<br>` + opts.map((o, i) => `${'abcde'[i]}) ${o}`).join('<br>'),
  a: `<b>Pool key: ${key}</b>` + (note ? `<br>${note}` : ''),
});

export const NPOOL = [
  PQ('Q1487', 'Which statements are valid in neurons? (one or more)', ['Choline is formed from acetylcholine by choline acetyltransferase', 'Choline uptake is mediated by the high-affinity choline transporter', 'Na⁺-cotransporters inactivate acetylcholine in cholinergic synapses', 'ACh uptake into synaptic vesicles is an ATP-dependent process', 'Acetylcholinesterase can be inhibited by atropine'], 'b and d', 'a is backwards (ChAT makes ACh from choline). c: AChE inactivates ACh. e: atropine blocks muscarinic receptors, not AChE. d is ATP-dependent through the V-ATPase proton gradient.'),
  PQ('Q1488', 'Which statements are valid? (one or more)', ['The high-affinity choline transporter is found exclusively in cholinergic nerve terminals', 'All types of cholinergic receptors are seven-transmembrane receptors', 'The nicotinic receptor is an ion channel permeable to Na⁺ and K⁺', 'Inhibiting acetylcholinesterase decreases the ACh content of the synaptic cleft'], 'a and c', 'b is false: nicotinic receptors are channels. d is false: ACh rises.'),
  PQ('Q1489', 'Which enzymes take part in the synthesis of dopamine? (one or more)', ['Tryptophan hydroxylase', 'Dopamine β-hydroxylase', 'Monoamine oxidase', 'Tyrosine hydroxylase', 'Aromatic amino acid decarboxylase'], 'd and e', 'Dopamine β-hydroxylase acts after dopamine (it makes noradrenaline). MAO breaks it down.'),
  PQ('Q1490', 'Which statements are valid for the synthesis of norepinephrine? (one or more)', ['The rate-limiting step is catalysed by dopamine β-hydroxylase', 'All enzymes of the pathway are in the cytoplasm of the noradrenergic terminal', 'The rate-limiting step is catalysed by tyrosine hydroxylase', 'COMT does not participate in the synthesis'], 'a and d', '<b>Check this:</b> the Pool key marks a, but the rate-limiting enzyme is tyrosine hydroxylase (c), as the notes and Harper say. b is false because DBH sits inside the vesicle. d is true.'),
  PQ('Q1491', 'Which metabolite forms in the course of norepinephrine metabolism in the brain?', ['3-methoxy-4-hydroxymandelic acid (VMA)', 'Homovanillic acid', '3-methoxy-4-hydroxyphenylglycol (MHPG)', 'Indoleacetic acid'], 'c', 'MHPG is the main central metabolite. VMA is the peripheral one.'),
  PQ('Q1492', 'Which compounds are substrates of monoamine oxidase? (one or more)', ['Glutamate', 'Serotonin', 'Dopamine', 'Norepinephrine', 'Glutamine'], 'b, c and d'),
  PQ('Q1493', 'Which molecular events contribute to the positive inotropic and chronotropic effects of norepinephrine? (one or more)', ['Activation of cAMP-dependent protein kinase', 'Activation of α₂ receptors', 'Dephosphorylation of phospholamban', 'Increase in intracellular Ca²⁺', 'Increased activity of the SR Ca²⁺-ATPase'], 'a, d and e', 'β₁ → G<sub>s</sub> → cAMP → PKA. PKA phosphorylates phospholamban (c is the wrong direction), which speeds SERCA.'),
  PQ('Q1494', 'Which molecular event contributes to epinephrine-induced lipolysis in adipose tissue?', ['β₃ receptor activation', 'α₂ receptor activation', 'Inhibition of hormone-sensitive lipase', 'Decrease in cAMP'], 'a'),
  PQ('Q1495', 'What is the consequence of α₁-receptor activation in arteriolar smooth muscle?', ['Phosphorylation of myosin light-chain kinase', 'Phosphorylation of voltage-dependent Ca²⁺ channels', 'Decrease in cAMP', 'Activation of myosin light-chain kinase', 'Decrease in intracellular Ca²⁺'], 'd', 'G<sub>q</sub> → IP₃ → Ca²⁺ → calmodulin → MLCK.'),
  PQ('Q1496', 'Which statements are valid for adrenergic receptors? (one or more)', ['All β receptors activate G<sub>s</sub>', 'α₂ receptors act through inhibitory G proteins', 'α₁ receptors act through inhibitory G proteins', 'α₁ receptors lower cytosolic free Ca²⁺'], 'a and b'),
  PQ('Q1501', 'Which enzyme does NOT participate in serotonin synthesis and degradation?', ['MAO', 'Tryptophan hydroxylase', 'Tyrosine hydroxylase', 'Aromatic amino acid decarboxylase'], 'c'),
  PQ('Q1502', 'Which serotonin receptor is a cation-selective member of the pentameric ligand-gated ion channels?', ['5-HT₁', '5-HT₂', '5-HT₃', '5-HT₄', '5-HT₅'], 'c, 5-HT₃', 'All the other 5-HT receptors are G protein-coupled.'),
  PQ('Q1503', 'Which serotonin metabolite can be measured in CSF, blood and urine?', ['5-HIAA (5-hydroxyindoleacetic acid)', 'VMA', 'HVA'], 'a'),
  PQ('Q18', 'Dietary supplementation with which amino acid could counteract the sleep-promoting effect of serotonin?', ['Glu', 'Trp', 'Leu', 'Lys', 'Arg'], 'c, Leu', 'Large neutral amino acids compete with tryptophan at the blood-brain-barrier transporter, so less serotonin is made.'),
  PQ('Q101', 'What is the fate of exocytosed glutamate in the synaptic cleft? (one or more)', ['It can enter the postsynaptic neuron through ionotropic receptors', 'Glutamate dehydrogenase splits it in the cleft and the α-ketoglutarate is taken up', 'Most is taken up by astrocytes at the expense of the Na⁺ gradient', 'It is turned into glutamine in astrocytes', 'It is recycled to neurons as glutamine'], 'c, d and e'),
  PQ('Q940', 'Which statements are true for the nicotinic acetylcholine receptor channel? (one or more)', ['Homopentamer; dysfunction can lead to myasthenia', 'Heteropentamer; dysfunction can lead to myasthenia', 'Tetramer; dysfunction can lead to myotonia', 'The ligand-binding domain is a 4-fold symmetrical gating ring', 'The ligand-binding domain is a 5-fold symmetrical ring'], 'e', '<b>Check this:</b> the muscle receptor is a heteropentamer, (α1)₂β1δε, and myasthenia is its disease, so b is also true. The Pool key looks incomplete.'),
  PQ('Q944', 'Which parameter of the nicotinic receptor channel changes on exposure to acetylcholine?', ['Open probability', 'Single-channel conductance', 'Number of channels in the membrane', 'Extracellular chloride concentration', 'Intracellular chloride concentration'], 'e', '<b>Check this:</b> the channel passes Na⁺ and K⁺, not Cl⁻. ACh raises the open probability (a). The Pool key looks wrong.'),
  PQ('Q1442', 'Which pathway is called the GABA shunt?', ['Fumarate – succinate – GABA – succinate semialdehyde', 'α-Ketoglutarate – GABA – glutamate', 'α-Ketoglutarate – glutamate – GABA – succinate semialdehyde – succinyl-CoA', 'α-Ketoglutarate – succinyl-CoA – succinate semialdehyde – glutamate', 'Succinyl-CoA – succinate semialdehyde – GABA – butyrate'], 'c (as printed)', '<b>Check this:</b> the real shunt runs α-ketoglutarate → glutamate → GABA → succinic semialdehyde → succinate, bypassing succinyl-CoA. The key is the closest of the five.'),
  PQ('Q1413', 'Glutamine is an important fuel in the metabolism of: (one or more)', ['Neurons', 'Striated muscle', 'Adipose tissue', 'Enterocytes', 'Lymphocytes'], 'a, d and e'),
  PQ('Q1431', 'What is true for glucose uptake into the CNS? (one or more)', ['It is insulin dependent', 'It needs GLUT2 and GLUT4 together', 'Only neurons take up glucose; astrocytes live on glutamate', 'GLUT1 and GLUT3 are the CNS glucose transporters', 'CNS glucose transporters are insulin independent'], 'd and e'),
  PQ('Q1432', 'Which statements are true for astroglial metabolism? (one or more)', ['Most brain glycogen is in astrocytes', 'Astrocytes have fewer mitochondria than neurons', 'Astrocytes convert glutamine to glutamate', 'Astrocytes take up lactate produced by neurons', 'Pyruvate carboxylase is in astrocytes'], 'a, b and e', 'Astrocytes make glutamine from glutamate. Neurons turn it back into glutamate.'),
  PQ('Q1433', 'Which statements are true for the metabolism of neurons? (one or more)', ['The pentose phosphate pathway is negligible in neurons', 'Neurons have a highly active glutamine synthetase', 'Neurons are extremely sensitive to oxygen deprivation', 'Glutamine can fuel neuronal metabolism', 'Neurons can produce or consume lactate'], 'c, d and e'),
  PQ('Q1467', 'What metabolic cooperation exists between neurons and astrocytes? (one or more)', ['Astrocytes release glucose for neurons', 'Neurons can metabolise lactate released from astrocytes', 'Neuronal glutamine is taken up by astrocytes', 'Glial glutamine is used by neurons', 'Citrate from glial cells is carried to neurons'], 'b and d'),
].map((c, i) => ({ id: 'pc' + (i + 1), ...c }));
