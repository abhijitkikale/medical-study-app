// The Final Topic List slides, typed out as text (From the notes). A picture is kept only where the figure itself carries the information (KEEP).
import { pn, nul, ntb } from './neurolib.js';

const sl = (title, ...parts) => `<div class="sld"><h4 class="slh">From the slide: ${title}</h4>${parts.join('')}</div>`;

export const NSL = {};
export const KEEP = new Set(); // slide ids whose picture stays under the text

NSL.n01 = [
  sl('The main processes in synthesis, storage and release of neurotransmitters',
    nul(['Uptake of precursors', 'Synthesis of the transmitter', 'Uptake and transport of the transmitter into vesicles', 'Degradation of surplus transmitter', 'Depolarisation by the propagated action potential', 'Influx of Ca²⁺ in response to depolarisation', 'Release of the transmitter by exocytosis', 'Diffusion to the postsynaptic membrane', 'Interaction with postsynaptic receptors', 'Inactivation of the transmitter', 'Reuptake of the transmitter or its degradation products by nerve terminals', 'Uptake and release of the transmitter by non-neuronal cells', 'Interaction with presynaptic receptors']).replace('<ul>', '<ol>').replace('</ul>', '</ol>'),
    pn('<b>Pharmacologic interventions.</b> Agonists activate the receptors (a given receptor subtype). Antagonists inactivate them. A <i>direct</i> effect means the drug binds the receptor. An <i>indirect</i> effect means, for example, that the drug enhances release or inhibits the breakdown of the transmitter.')),
  sl('Synaptic vesicle cycle',
    pn('Ca²⁺ stimulates three things: vesicle exocytosis, nitric oxide synthase (NOS: arginine → NO) and phospholipase A₂ (phospholipids → arachidonic acid → prostaglandins). NO and prostaglandins leave the terminal by diffusion. The vesicle cycle runs loading → docking → exocytosis → endocytosis → endosome. A transmitter can also leave by carrier-mediated release.')),
];
KEEP.add('p173_x2898').add('p174_x2913');

NSL.n02 = [
  sl('Mechanisms that consume energy at (glutamatergic) synapses',
    ntb(['Where', 'ATP-consuming mechanisms shown'], [
      ['Presynaptic terminal', 'Na⁺/K⁺-ATPase, Ca²⁺-ATPase, Na⁺/Ca²⁺ exchanger (driven by the Na⁺ gradient), H⁺-ATPase that loads vesicles with glutamate, actin–myosin movement of vesicles, endocytosis. Na⁺ and Ca²⁺ enter through their channels. A mitochondrion supplies the ATP.'],
      ['Postsynaptic spine', 'Na⁺/K⁺-ATPase, Ca²⁺-ATPases, Na⁺/Ca²⁺ exchanger, refilling of Ca²⁺ stores (IP₃ receptor, mGluR), actin cytoskeleton. Na⁺ enters through AMPA receptors and Ca²⁺ through NMDA receptors.'],
      ['Astrocyte', 'Na⁺/K⁺-ATPase and ATP-driven glutamine synthesis. Glutamate is taken up together with Na⁺ and H⁺, and glutamine goes back to the terminal.']])),
];
KEEP.add('p173_x2899');

NSL.n03 = [
  sl('Proteins involved in exocytosis',
    nul(['Several bacterial toxins that cause neurological symptoms were shown to inhibit exocytosis by cleaving specific SNARE proteins.', 'Mutation of the yeast homologues of the SNAREs causes defects in membrane trafficking.', 'Syntaxin, synaptobrevin and SNAP-25 form a thermodynamically stable 1:1:1 complex spontaneously.']),
    ntb(['Toxin', 'Cuts'], [
      ['BotT/B, BotT/D, BotT/F, BotT/G, tetanus toxin (TetT)', 'VAMP / synaptobrevin (the v-SNARE)'],
      ['BotT/A, BotT/C1, BotT/E', 'SNAP-25 (t-SNARE)'],
      ['BotT/C1', 'Syntaxin (t-SNARE)']]),
    pn('v-SNARE = VAMP on the vesicle. t-SNAREs = SNAP-25 and syntaxin on the target (plasma) membrane.')),
];
KEEP.add('p174_x2914');

NSL.n04 = [
  sl('Synthesis of acetylcholine',
    pn('<b>Reaction:</b> acetyl-CoA + choline ⇌ CoA + acetylcholine, catalysed by choline acetyltransferase (ChAT).'),
    nul(['ChAT is used to map cholinergic neurons by immunohistochemistry.', 'It works in the cytoplasm.', 'It is not rate-limiting.', 'The rate-limiting step in ACh synthesis is the transport of choline into the nerve terminal by the high-affinity choline transporter.'])),
];

NSL.n05 = [
  sl('Model of a cholinergic synapse',
    ntb(['Step', 'What happens', 'Drug that acts there'], [
      ['1. High-affinity choline uptake', 'Choline enters the terminal', 'Hemicholinium inhibits the choline transporter'],
      ['2. ACh synthesis', 'Choline acetyltransferase', '—'],
      ['3. ACh storage', 'VAChT loads ACh into vesicles', 'Vesamicol inhibits VAChT'],
      ['4. ACh release', 'Exocytosis', 'Botulinus and tetanus toxins inhibit release (as the slide has it). Black widow spider toxin stimulates release'],
      ['5. ACh inactivation', 'Acetylcholinesterase', 'Tacrine, galantamine and physostigmine inhibit AChE']]),
    nul(['Postsynaptic nicotinic receptor (Na⁺, Ca²⁺): curare and mecamylamine are antagonists. Varenicline is a partial agonist.', 'Muscarinic receptors: M₂ and M₄ couple to G<sub>i</sub>, M₁, M₃ and M₅ to G<sub>q</sub> (second messengers cAMP, IP₃, DAG, Ca²⁺). Arecoline is an agonist. Atropine and benztropine are antagonists.', 'A presynaptic M₂ receptor feeds back on release.'])),
];
KEEP.add('p175_x2935');

NSL.n06 = [
  sl('Hydrolysis of acetylcholine',
    pn('<b>Reaction:</b> acetylcholine + H₂O → choline + acetate, catalysed by acetylcholinesterase. It is specific for ACh synapses.'),
    ntb(['Enzyme', 'Substrate', 'K<sub>M</sub>', 'k<sub>cat</sub>', 'k<sub>cat</sub>/K<sub>M</sub>'], [['Acetylcholinesterase', 'Acetylcholine', '9.5 × 10⁻⁵ M', '1.4 × 10⁴ s⁻¹', '1.5 × 10⁸ M⁻¹s⁻¹']]),
    pn('Its catalytic efficiency approaches the diffusion limit. The enzyme cannot do the reaction any better and is said to have reached "catalytic perfection".')),
];

NSL.n07 = [
  sl('Cholinergic receptor types',
    ntb(['', 'Nicotinic receptor', 'Muscarinic receptor'], [
      ['Type', 'Ligand-gated ion channel', 'G protein-coupled receptor (heterotrimeric G protein, adenylyl cyclase, cAMP shown)'],
      ['Poisoning / overstimulation', 'Nausea, vomiting, headache, dizziness, weakness, tremor, pale face, collapse', 'Salivation, Lacrimation, Urinary frequency, Diarrhoea, GI cramping, Emesis, Miosis (the SLUDGE-M mnemonic)'],
      ['Antagonist', 'Curare. It does not cross the blood-brain barrier', 'Atropine. It crosses the blood-brain barrier and is the antidote'],
      ['Plant example', 'Nicotine (tobacco)', 'Muscarine from the fly agaric, <i>Amanita muscaria</i>']]),
    pn('<b>Atropine overdose</b> gives increased antimuscarinic effects: dilated pupils, warm dry skin, tachycardia, tremor, ataxia, delirium and coma.')),
];
KEEP.add('p176_x2949');

NSL.n08 = [
  sl('Cholinergic muscarinic receptors',
    ntb(['Receptor', 'Main locations', 'Cellular response', 'Functional response'], [
      ['M₁ (neural), G<sub>q</sub>', 'Autonomic ganglia (HCl and intrinsic factor secretion), glands (salivary, lacrimal), cerebral cortex', 'PLC↑, IP₃↑, [Ca²⁺]<sub>i</sub>↑', 'CNS excitation (? improved cognition), gastric secretion'],
      ['M₂ (cardiac), G<sub>i</sub>', 'Heart (atria), CNS widely', 'G<sub>i</sub>: adenylate cyclase↓. Gβγ: K⁺ conductance↑', 'Cardiac inhibition, neural inhibition, central effects (tremor, hypothermia)'],
      ['M₃ (glandular / smooth muscle), G<sub>q</sub>', 'Exocrine glands, smooth muscle (GI tract, eye, airways, bladder), blood-vessel endothelium', 'PLC↑, IP₃↑, [Ca²⁺]<sub>i</sub>↑', 'Gastric and salivary secretion, GI smooth-muscle contraction, ocular accommodation, vasodilatation'],
      ['M₄, G<sub>i</sub>', 'CNS', 'Adenylate cyclase↓, K⁺ conductance↑', '—'],
      ['M₅, G<sub>q</sub>', 'CNS (very localised, substantia nigra), salivary glands, iris and ciliary muscle', 'PLC↑, IP₃↑, [Ca²⁺]<sub>i</sub>↑', '—']]),
    pn('<b>Antagonist: atropine</b>, a natural alkaloid from <i>Atropa belladonna</i>.')),
];

NSL.n09 = [
  sl('Nicotinic receptor subtypes',
    pn('All nAChRs are pentameric ligand-gated ion channels (ionotropic). They raise cation permeability (Na⁺ and K⁺). Competitive inhibitor: tubocurarine, a muscle relaxant. The slide is marked "to be well informed".'),
    ntb(['', 'Muscle type', 'Ganglion type', 'CNS (α4)₂(β2)₃', 'CNS (α7)₅'], [
      ['Molecular form', '(α1)₂β1δε (adult)', '(α3)₂(β2)₃', '(α4)₂(β2)₃', '(α7)₅'],
      ['Main location', 'Skeletal neuromuscular junction, postsynaptic', 'Autonomic ganglia, mainly postsynaptic', 'Many brain regions, pre- and postsynaptic', 'Many brain regions, pre- and postsynaptic'],
      ['Membrane response', 'Excitatory, ↑ cation permeability (mainly Na⁺, K⁺)', 'Excitatory, ↑ cation permeability (mainly Na⁺, K⁺)', 'Pre- and postsynaptic excitation, ↑ cation permeability (mainly Na⁺, K⁺)', 'Pre- and postsynaptic excitation. Large Ca²⁺ entry, which evokes transmitter release'],
      ['Agonists', 'Acetylcholine, carbachol, succinylcholine', 'ACh, carbachol, nicotine, epibatidine, dimethylphenylpiperazinium', 'Nicotine, epibatidine, ACh, cytisine, varenicline', 'Epibatidine, dimethylphenylpiperazinium, varenicline'],
      ['Antagonists', 'Tubocurarine, pancuronium, atracurium, vecuronium, α-bungarotoxin, α-conotoxin', 'Mecamylamine, trimetaphan, hexamethonium, α-conotoxin', 'Mecamylamine, methyllycaconitine', 'α-Bungarotoxin, α-conotoxin, methyllycaconitine']])),
];

NSL.n10 = [
  sl('Neuromuscular junction diseases',
    ntb(['', 'Myasthenia gravis', 'Lambert-Eaton myasthenic syndrome'], [
      ['Frequency', 'Most common NMJ disorder', 'Uncommon'],
      ['Pathophysiology', 'Autoantibodies to the postsynaptic ACh receptor', 'Autoantibodies to the presynaptic Ca²⁺ channel, so less ACh is released'],
      ['Clinical', 'Fatiguable muscle weakness: ptosis, diplopia, proximal weakness. Respiratory muscles: dyspnoea. Bulbar muscles: dysphagia, difficulty chewing. Reflexes spared. Worsens with muscle use', 'Proximal muscle weakness, autonomic symptoms (dry mouth, constipation, impotence). Hyporeflexia. Improves with muscle use'],
      ['Associated with', 'Thymoma, thymic hyperplasia', 'Small cell lung cancer'],
      ['AChE inhibitor', 'Reverses symptoms (pyridostigmine is the treatment)', 'Minimal effect']]),
    pn('Seronegative myasthenia gravis means no antibody (biomarker) can be detected. Ptosis (a drooping eyelid) is the typical symptom. An ice pack on the eyelid can improve it and is used as a bedside test (N Engl J Med 2016; 375:e39).')),
];

NSL.n11 = [
  sl('Depolarisation-induced Ca²⁺ signal in striated muscle',
    nul(['<b>L-type channel (Ca<sub>v</sub>1.1)</b>: four repeats (I to IV). The loop between repeats II and III binds the ryanodine receptor (RYR binding). Protein kinase A, driven by cAMP, phosphorylates the channel.', '<b>Dihydropyridine receptor (DHPR):</b> an L-type voltage-dependent calcium channel that functions in skeletal muscle as a voltage sensor.', 'Sequence: neuron releases ACh → nicotinic receptor (Na⁺ in) → depolarisation of the T-tubule → DHPR → RYR1 in the sarcoplasmic reticulum opens → Ca²⁺ out → contraction.', 'RYR1 mutations change the kinetics of the Ca²⁺ channel. A persistent large increase in cytosolic Ca²⁺ gives malignant hyperthermia.'])),
];
KEEP.add('p177_x2972');

NSL.n12 = [
  sl('Ryanodine receptor mutation: malignant hyperthermia',
    pn('Malignant hyperthermia is a rare, life-threatening condition in which inhaled anaesthetics or succinylcholine cause severe muscle contraction and hyperthermia. Treatment: dantrolene, a ryanodine receptor antagonist.')),
  sl('Ryanodine receptor dysfunction in human disorders (marked "to be well informed")',
    ntb(['Isoform', 'Disorders on the slide'], [
      ['RyR1 (skeletal muscle)', 'Heart-failure-related myopathy, <b>malignant hyperthermia</b>, RyR1-related myopathies, sarcopenia, fatigue, myasthenia gravis'],
      ['RyR2 (heart, pancreas)', 'Heart failure, atrial fibrillation, CPVT (catecholaminergic polymorphic ventricular tachycardia), diabetes mellitus'],
      ['RyR3 (brain)', 'Cognitive dysfunction, Alzheimer\'s disease'],
      ['Lung', 'Asthma']])),
];
KEEP.add('p177_x2973');

NSL.n13 = [
  sl('Acetylcholine effect on atrial GIRK channels',
    pn('Binding of ACh to its receptor (M₂) releases G protein βγ subunits. They diffuse to neighbouring GIRK channels and open them. The resulting increase in <b>outward K⁺ current</b> hyperpolarises the cardiac cell and lowers the heart rate. GTP hydrolysis by Gα(GTP) lets Gα(GDP) re-bind Gβγ.')),
];
KEEP.add('p178_x2992');

NSL.n14 = [
  sl('Reversible cholinesterase inhibitors',
    nul(['Therapy of myasthenia gravis', 'Therapy of Alzheimer\'s disease', 'Eye drops (glaucoma)', 'Diagnostic test of myasthenia gravis: short-acting cholinesterase inhibitors can be used, but the presence of abnormal antibodies is what is measured today']),
    pn('Structures shown: physostigmine and neostigmine (both carbamates). The picture shows antibodies blocking or damaging some receptors at the neuromuscular junction while others are still stimulated by ACh.')),
  sl('Irreversible cholinesterase inhibitors',
    pn('<b>Cholinergic crisis.</b> Organophosphate molecules, for example diisopropyl fluorophosphate (DFP). The phosphorus is attacked by the hydroxyl of <b>Ser-195</b> in the active site. Fluoride leaves and the serine is phosphorylated, so the enzyme stays blocked.')),
];

NSL.n15 = [
  sl('Nomenclature',
    ntb(['Name', 'Chemical name / note'], [
      ['L-DOPA', '3,4-<u>D</u>ihydr<u>o</u>xy-L-<u>p</u>henyl<u>a</u>lanine. Can cross the blood-brain barrier. Used in Parkinson\'s therapy'],
      ['Dopamine', '3,4-dihydroxyphenethylamine'],
      ['Noradrenaline = norepinephrine', 'Has a β-hydroxyl on the side chain and a primary amine'],
      ['Adrenaline = epinephrine', 'As noradrenaline, with a methylated amine (–NHCH₃)']])),
  sl('Amino acid derivatives',
    ntb(['Amino acid', 'Becomes', 'Cofactor on the slide'], [
      ['Phenylalanine → tyrosine', 'Thyroxine; melanin (from tyrosine)', 'BH₄'],
      ['Tyrosine → Dopa → dopamine → NE → Epi', 'Catecholamines', 'BH₄ (tyrosine hydroxylase), vitamin B₆ (Dopa decarboxylase), vitamin C (DBH), SAM (PNMT)'],
      ['Tryptophan', 'Niacin → NAD⁺/NADP⁺; serotonin → melatonin', 'B₆; BH₄'],
      ['Histidine', 'Histamine', 'B₆'],
      ['Glycine', 'Porphyrin → heme', 'B₆'],
      ['Glutamate', 'GABA (B₆); glutathione', 'B₆'],
      ['Arginine', 'Creatine, urea, nitric oxide', 'BH₄ for NO synthase']]),
    pn('Note on the slide: tyrosine hydroxylase can also catalyse the phenylalanine → tyrosine conversion. A melanocyte-specific isoenzyme exists.')),
];
KEEP.add('p178_x2995');

NSL.n16 = [
  sl('Tyrosine synthesis',
    pn('<b>Reaction:</b> phenylalanine + O₂ + tetrahydrobiopterin → tyrosine + H₂O + dihydrobiopterin, by phenylalanine hydroxylase (PAH), a monooxygenase / mixed-function oxygenase that can make free radicals. The cofactor is regenerated: 7,8-dihydrobiopterin (quinoid form) → tetrahydrobiopterin by dihydropteridine (dihydrobiopterin) reductase (NAD(P)H). Pterin-4a-carbinolamine dehydratase removes water from the intermediate. Dihydrofolate reductase can also reduce 7,8-dihydrobiopterin (NADPH).'),
    ntb(['Defect', 'Facts on the slide'], [
      ['PAH deficiency: classic PKU', 'About 1 in 8,000 to 9,000. Phenylalanine competes with aromatic amino acids at blood-brain-barrier transporters. Phenylpyruvate, phenyllactate and phenylacetate rise. Therapy: diet.'],
      ['Tetrahydrobiopterin deficiency (not a vitamin)', '1–2% of PKU cases. Dopamine, noradrenaline and serotonin are low as well. Therapy: BH₄ and neurotransmitter precursors.']])),
  sl('Catecholamine synthesis and tyrosine catabolism',
    pn('On the same map: phenylalanine → tyrosine (BH₄; PKU if blocked). Tyrosine → homogentisate → maleylacetoacetate → fumarate (homogentisate oxidase; alkaptonuria if blocked). Tyrosinase makes melanin (albinism if absent). Tyrosine → DOPA → dopamine → noradrenaline → adrenaline (cortisol raises PNMT). Carbidopa blocks the decarboxylase in the periphery and does not cross the blood-brain barrier. COMT acts with SAM.')),
];
KEEP.add('p179_x3029').add('p182_x3105');

NSL.n17 = [
  sl('Catecholamines',
    nul(['<b>Structure:</b> catechol (benzene diol) plus an amine-containing side chain. Synthesised from tyrosine (phenylalanine).', 'Poorly absorbed, and degraded in the stomach. Given i.v., i.m. or s.c. Subcutaneously they constrict blood vessels, which is useful with local anaesthetics.', 'They cannot cross the blood-brain barrier.']),
    ntb(['Catecholamine', 'Role'], [
      ['Dopamine', 'Neurotransmitter in the brain. Modulator in the periphery (kidney)'],
      ['Noradrenaline (norepinephrine)', 'Neurotransmitter in the brain and in postganglionic sympathetic neurons. A small amount circulates as a hormone'],
      ['Adrenaline (epinephrine)', 'Hormone from the adrenal medulla. Also in a small portion of CNS neurons. Intramuscular adrenaline is used in anaphylaxis (EpiPen)']])),
  sl('Biosynthesis of catecholamines (Harper 30th p. 509/510, 31st p. 491; Figure 41-10)',
    ntb(['Step', 'Enzyme', 'Note on the slide'], [
      ['Tyrosine → Dopa', 'Tyrosine hydroxylase', 'Rate limiting. Tetrahydrobiopterin (BH₄)'],
      ['Dopa → dopamine', 'Dopa decarboxylase', 'PLP (vitamin B₆)'],
      ['Dopamine → norepinephrine', 'Dopamine β-hydroxylase', 'Vesicular. Vitamin C'],
      ['Norepinephrine → epinephrine', 'PNMT (phenylethanolamine N-methyltransferase)', 'SAM']]),
    pn('<b>α-Methyldopa.</b> Compounds that resemble L-dopa, such as α-methyldopa, are competitive inhibitors of the decarboxylase step. α-Methyldopa gives rise to a false transmitter (α-methylnoradrenaline), a potent α₂ agonist, which produces strong presynaptic inhibitory feedback (and central actions). Its use as an antihypertensive is now limited mainly to pregnancy.')),
];
KEEP.add('p179_x3031');

NSL.n18 = [
  sl('Uptake of norepinephrine, epinephrine and dopamine into synaptic vesicles',
    nul(['Nomenclature: VMAT2, the vesicular monoamine transporter 2 (also written VMTA2, vesicular membrane transporter 2).', 'A V-type H⁺-ATPase uses ATP to pump H⁺ into the vesicle (inside about pH 6). The proton gradient drives the amine in, in exchange for H⁺. The vesicle holds catechol at about 0.5 mol/l as an ATP complex.', 'Broad substrate specificity for biogenic amines. Tryptamine, tyramine and amphetamine compete with the endogenous catecholamines.', 'High affinity for <b>reserpine</b>, an irreversible inhibitor, which depletes the vesicles.', 'Altered VMAT2 expression has been reported in bipolar disease (lithium has an effect).'])),
];
KEEP.add('p180_x3060');

NSL.n19 = [
  sl('Uptake of catecholamines by presynaptic terminals',
    nul(['<b>NET</b>: Na⁺-dependent norepinephrine (noradrenaline) transporter (SLC6A2). DAT is the dopamine equivalent.', 'Uptake is Na⁺ cotransport (secondary active transport) and reversible. A high intracellular transmitter concentration makes it run in reverse.', '12 transmembrane segments. Specific for each transmitter, but with a large homology between the NA and DA transporters.', 'Inhibitors: cocaine; tricyclic antidepressants (less selective); reuptake inhibitors.', 'Some psychostimulants (amphetamine) are transported, reverse the carrier and increase release of catecholamines (mainly dopamine).'])),
  sl('Trace amines and TAAR1 (Trends in Neurosciences, January 2023)',
    ntb(['Starting amino acid', 'Route (enzyme)', 'Product'], [
      ['Phenylalanine', 'AADC; then PNMT; then MAO', 'β-phenylethylamine → N-methylphenylethylamine → phenylacetic acid'],
      ['Tyrosine', 'AADC → tyramine; DBH → octopamine; PNMT → synephrine; MAO', 'p-hydroxyphenylacetic acid, p-hydroxymandelic acid'],
      ['Dopamine', 'COMT → 3-methoxytyramine; MAO', 'Homovanillic acid'],
      ['Tryptophan', 'AADC → tryptamine; INMT → N-methyltryptamine; MAO', 'Indoleacetic acid (serotonin route: TH → 5-hydroxytryptophan → AADC → serotonin)']]),
    pn('Foods with tyramine: aged cheeses, alcoholic beverages, cured or processed meats, pickled or fermented vegetables, citrus and tropical fruits.')),
];
KEEP.add('p181_x3077');

NSL.n20 = [
  sl('Catabolism of catecholamines (most released noradrenaline is recaptured by NET)',
    nul(['<b>MAO</b> (monoamine oxidase) does oxidative deamination and makes free radicals (H₂O₂). It is anchored to the outer mitochondrial membrane.', '<b>COMT</b> (catechol-<i>O</i>-methyltransferase) adds a methyl group, donor SAM. It breaks down adrenaline, noradrenaline and dopamine. It is found in several places: brain, liver, kidney.', '<b>MAO-A:</b> brain, gut and liver. It stops ingested indirectly acting amines (for example tyramine) reaching the general circulation. People on MAO inhibitors (especially MAO-A inhibitors or non-selective ones) are advised to avoid tyramine-rich foods: the "cheese and wine effect" gives hypertensive crises.', '<b>MAO-B:</b> mainly in brain, dopamine catabolism. Cigarette smoking leads to MAO inhibition and a sympathomimetic effect (the slide adds: not a direct inhibitory effect; CNS plasticity).'])),
  sl('Case: MAO inhibitor, cheese and red wine',
    pn('A 50-year-old man with depression for some years was treated with tranylcypromine, an inhibitor of MAO types A and B. He developed a severe throbbing headache and a blood pressure of 200/110 mmHg. He had been to a cocktail party the evening before, eating cheese and drinking several glasses of red wine. <b>Explanation:</b> hypertensive crisis (peripheral sympathomimetic effect) from an interaction between food and a MAO inhibitor. The drug blocks the main enzyme that breaks down catecholamines. Cheese, pickled herring and red wine contain tyramine, which resembles the natural amine transmitters and is broken down by MAO. When MAO does not work, tyramine rises and acts as a transmitter.')),
];

NSL.n21 = [
  sl('The noradrenergic synapse and the adrenal medulla',
    nul(['<b>Terminal:</b> tyrosine enters by an Na⁺-coupled aromatic L-amino acid transporter. Tyrosine hydroxylase → L-DOPA; aromatic L-amino acid decarboxylase → dopamine; VMAT (H⁺ exchange) takes dopamine into the vesicle; dopamine β-hydroxylase → NE. An action potential opens Ca²⁺ channels and the vesicle fuses. The NE transporter (Na⁺) takes NE back. MAO in mitochondria makes metabolites. The α₂ autoreceptor on the terminal gives feedback. Postsynaptic receptors: α₁, β₁, β₂.', '<b>Adrenal medulla (chromaffin cells, pheochromocytes):</b> release adrenaline and noradrenaline into the bloodstream. In the cell: L-tyrosine → (TH) → L-Dopa → (AADC) → dopamine; VMAT1 takes dopamine into the chromaffin granule; DBH makes NE there; NE leaves to the cytosol, where PNMT makes epinephrine; VMAT1 takes epinephrine back into the granule. Granules also hold chromogranin, ATP and Ca²⁺ in a storage complex. Exocytosis releases epinephrine and norepinephrine. Chromogranin can be measured in serum.', '<b>PNMT is activated by glucocorticoids</b> (corticosterone acts through the glucocorticoid receptor on the GRE of the PNMT gene; EGR1 and SP1 sites also help).'])),
];
KEEP.add('p181_x3075');

NSL.n22 = [
  sl('Degradation of noradrenaline and adrenaline',
    ntb(['Starting amine', 'Via COMT', 'Via MAO', 'End product'], [
      ['Epinephrine', 'Metanephrine', 'Dihydroxymandelic acid', 'Vanillylmandelic acid (VMA), in urine'],
      ['Norepinephrine', 'Normetanephrine', 'Dihydroxymandelic acid', 'Vanillylmandelic acid (VMA), in urine']]),
    pn('Each end product needs both enzymes. Epinephrine: COMT → metanephrine → MAO → VMA, or MAO → dihydroxymandelic acid → COMT → VMA. Norepinephrine: COMT → normetanephrine → MAO → VMA, or MAO → dihydroxymandelic acid → COMT → VMA. The slide marks metanephrine.')),
];
KEEP.add('p182_x3102');

NSL.n23 = [
  sl('Adrenoceptors: α₁ receptor',
    pn('G protein: G<sub>q</sub> → phospholipase C → ↑ IP₃, ↑ DAG, ↑ Ca²⁺. <b>Main effect:</b> constriction / contraction of blood vessels, bronchi, uterus, sphincters (GI, bladder) and the iris radial muscle (→ mydriasis). Liver hepatocytes: glycogenolysis (through Ca²⁺ and glycogen phosphorylase kinase).'),
    nul(['Agonist, clinical use: hypotension, nasal congestion, a vasoconstrictor in local anaesthetics to slow their absorption.', 'Antagonist, clinical use: hypertension; benign prostatic hypertrophy.'])),
  sl('Adrenoceptors: α₂ receptor',
    pn('G protein: G<sub>i</sub>/G<sub>o</sub> → ↓ cAMP, ↓ Ca²⁺ channels, ↑ K⁺ channels.'),
    nul(['<b>Presynaptic:</b> feedback, inhibits NE release; inhibits sympathetic (adrenergic) outflow.', '<b>Postsynaptic:</b> vasoconstriction. Pancreatic β cells: decrease insulin secretion. Platelets: aggregation.', 'Agonist, clinical use: hypertension; (opiate) withdrawal; vasomotor instability ("hot flushes").', 'Antagonist: not used clinically (claimed to be an aphrodisiac).', 'Slide example: in the basolateral amygdala, acute alcohol lowers NE signalling and is anxiolytic. Chronic alcohol and withdrawal increase NE signalling, desensitise β-receptors and raise excitability, with withdrawal anxiety and relapse.'])),
  sl('Adrenoceptors: β₁ receptor',
    nul(['<b>Main effects:</b> increased heart rate and force of contraction; renin release; lipolysis.', 'Agonist, clinical use: severe cardiac failure.', 'Antagonist (beta blockers): heart ischaemia, hypertension, social phobia.']),
    pn('<b>Renin release</b> is raised by renal sympathetic nerve activity, low renal perfusion pressure and β-agonists or PGI₂. It is lowered by atrial natriuretic peptide. Renin makes angiotensin I from angiotensinogen; ACE makes angiotensin II (ACE inhibitors act here); angiotensin II acts on AT₁ receptors (AT₁ blockers act here) to cause vascular growth (hyperplasia, hypertrophy), vasoconstriction (direct, and by more noradrenaline release from sympathetic nerves) and salt retention (aldosterone, tubular Na⁺ reabsorption).')),
  sl('Adrenoceptors: β₂ receptor',
    nul(['<b>Main effect:</b> dilate / relax blood vessels, bronchi, uterus, GI, bladder sphincter; ciliary muscle (→ miosis). Liver, muscle: glycogenolysis. Mast cells: inhibition of histamine release.', 'Agonist, clinical use: bronchodilators in asthma (they also inhibit mediator release from mast cells).']),
    pn('<b>Mechanism in smooth muscle:</b> adrenaline → receptor → G<sub>s</sub> → adenylyl cyclase → cAMP↑ → protein kinase A → phosphorylates myosin light chain kinase (MLCK) → MLCK is less sensitive to the Ca²⁺-calmodulin complex → less myosin light chain phosphorylation → <b>smooth muscle relaxation</b>. (Active MLCK gives contraction.)')),
  sl('Adrenoceptors: β₃ receptor',
    nul(['<b>Main effects:</b> relax the bladder; lipolysis; thermogenesis (?).', 'Agonist, clinical use: overactive bladder.']),
    pn('<b>Adipocyte pathway:</b> cAMP↑ → PKA↑ → (1) phosphorylation of perilipin and activation of adipocyte triglyceride lipase and hormone-sensitive lipase → <b>lipolysis</b>; (2) glycogen phosphorylase kinase → glycogenolysis; (3) glycogen synthase inhibited → glycogen synthesis inhibited.')),
];
KEEP.add('p182_x3103').add('p182_x3104').add('p183_x3129');

NSL.n24 = [
  sl('Adrenergic agonists by type',
    ntb(['Type', 'Subgroup', 'Examples on the slide'], [
      ['Direct-acting', 'Selective', 'α₁: phenylephrine · α₂: clonidine · β₁: dobutamine · β₂: terbutaline'],
      ['Direct-acting', 'Non-selective', 'α₁α₂: oxymetazoline · β₁β₂: isoproterenol · α₁α₂β₁β₂: epinephrine · α₁α₂β₁: norepinephrine'],
      ['Mixed-acting', '—', 'Ephedrine (α₁ α₂ β₁ β₂ and a releasing agent)'],
      ['Indirect-acting', 'Releasing agents', 'Amphetamine, tyramine'],
      ['Indirect-acting', 'Uptake inhibitors', 'Cocaine'],
      ['Indirect-acting', 'MAO inhibitors', 'Selegiline'],
      ['Indirect-acting', 'COMT inhibitors', 'Entacapone (increases dopamine levels)']]),
    pn('"Selective" means about 50 to 100 fold. The MAO-inhibitor and COMT-inhibitor classes act by raising dopamine levels.')),
];

NSL.n26 = [
  sl('Dopaminergic receptors',
    nul(['All dopamine receptors are G-protein coupled (D₁ to D₅). Splice variants exist (alternative splicing).', '<b>D₁ type (D₁, D₅):</b> G<sub>s</sub> coupled, activate adenylyl cyclase.', '<b>D₂ type (D₂, D₃, D₄):</b> G<sub>i</sub>/G<sub>o</sub> coupled: inhibit adenylyl cyclase, activate K⁺ channels, inhibit Ca²⁺ channels, may also activate phospholipase C.', '<b>DARPP-32</b> (dopamine-regulated phosphoprotein): D₁ → G<sub>s</sub> → cAMP → PKA phosphorylates DARPP-32 at Thr34, which then inhibits protein phosphatase-1 (PP1, a highly conserved Ser/Thr phosphatase). Relevant to cognition, Parkinson\'s disease, schizophrenia, addiction.']),
    ntb(['Region', 'Role', 'D₁', 'D₅', 'D₂', 'D₃', 'D₄'], [
      ['Cortex', 'Arousal, mood', '+++', '—', '++', '—', '+'],
      ['Limbic system', 'Emotion, stereotypic behaviour', '+++', '+', '++', '+', '+'],
      ['Striatum', 'Prolactin secretion (as printed)', '+++', '+', '++', '+', '+'],
      ['Ventral hypothalamus, anterior pituitary', 'Prolactin secretion', '—', '—', '++', '+', '—']])),
];

NSL.n27 = [
  sl('Drugs in therapy of Parkinson\'s disease',
    pn('Dopamine itself does not cross the blood-brain barrier, so <b>levodopa</b> is given. Sites of action:'),
    ntb(['Place', 'Enzyme or target', 'Drug class'], [
      ['Periphery', 'Dopa decarboxylase (DDC), turns levodopa into dopamine', 'Dopa decarboxylase inhibitors'],
      ['Periphery', 'COMT, turns levodopa into 3-O-methyldopa (3-MDopa)', 'COMT inhibitors'],
      ['Brain', 'MAO-B, turns dopamine into DOPAC', 'MAO-B inhibitors'],
      ['Brain', 'COMT, turns dopamine into 3-methoxytyramine (3-MT)', 'COMT inhibitors'],
      ['Brain', 'D₁ and D₂ receptors', 'Dopamine agonists act directly on the receptors']]),
    pn('Dopaminergic medications can cause a delirium-like state with visual hallucinations (schizophrenia-like symptoms).')),
  sl('Nigrostriatal dopaminergic pathways: healthy and Parkinson\'s disease',
    nul(['Functions of the dopaminergic pathways divide broadly into <b>motor control</b> (nigrostriatal system), <b>behavioural effects</b> (mesolimbic and mesocortical systems) and <b>endocrine control</b> (tuberoinfundibular, tuberohypophyseal system).', 'Parkinson\'s disease: the central element is degeneration of the nigrostriatal pathway, which accounts for about 75% of the dopamine in the brain.', 'In the diagram red arrows suppress the target and blue arrows stimulate it. Structures: putamen, globus pallidus externus and internus, substantia nigra, subthalamic nucleus, thalamus.', 'Inhibiting dopamine receptors (antipsychotic drugs) causes hyperprolactinaemia. D₂ receptor agonists treat hyperprolactinaemia.'])),
];
KEEP.add('p185_x3173');

NSL.n28 = [
  sl('Serotonin synthesis',
    pn('Tryptophan + tetrahydrobiopterin + O₂ → 5-hydroxytryptophan + dihydrobiopterin (<b>tryptophan hydroxylase</b>). Then aromatic amino acid decarboxylase (PLP dependent) removes CO₂ → serotonin (5-HT, 5-hydroxytryptamine). The slide sets this beside catecholamine synthesis, which has the same two steps (hydroxylase, then aromatic L-amino acid decarboxylase) from tyrosine.'),
    nul(['Tryptophan hydroxylase: only in serotoninergic neurons; <b>rate limiting</b>; <b>not saturated</b> (so tryptophan supply changes the rate); sensitive to hypoxia.']),
    ntb(['Where serotonin is found', 'Detail'], [
      ['Gastrointestinal tract', 'About 90%. Chromaffin cells and enteric neurons'],
      ['Platelets', 'Accumulate it from plasma and release it when they aggregate'],
      ['Central nervous system', 'Serotonergic neurons']])),
];

NSL.n29 = [
  sl('Actions and functions of 5-hydroxytryptamine (serotonin)',
    nul(['Increased gastrointestinal motility (direct excitation of smooth muscle and indirect action via enteric neurons).', 'Contraction of other smooth muscle (bronchi, uterus).', 'A mixture of vascular constriction (direct, and via sympathetic innervation) and dilatation (endothelium dependent).', 'Platelet aggregation.', 'Stimulation of peripheral nociceptive nerve endings.', 'Excitation or inhibition of central nervous system neurons.'])),
  sl('Serotonergic neurotransmission and pharmacological interventions',
    pn('<b>Terminal:</b> tryptophan → (Tph2) → 5-HTP → (AAAD) → 5-HT → VMAT into vesicles. An action potential releases 5-HT. The presynaptic 5-HT₁A autoreceptor gives inhibitory feedback. The serotonin transporter (SERT) takes 5-HT back; VMAT refills vesicles and MAO breaks down the rest to 5-HIAA.'),
    ntb(['Receptor family', 'Coupling and signal'], [
      ['5-HT₁ (A, B, D, E, F)', 'G<sub>i</sub> → adenylyl cyclase down → cAMP ↓'],
      ['5-HT₂ (A, B, C)', 'G<sub>q</sub> → phospholipase C → PIP₂ → IP₃ + DAG'],
      ['5-HT₃', 'Ligand-gated cation channel → cation influx'],
      ['5-HT₄, 6, 7', 'G<sub>s</sub> → adenylyl cyclase → cAMP ↑'],
      ['5-HT₅ (A, B)', 'Shown on the slide without a named coupling']]),
    ntb(['Use', 'Drug or idea on the slide'], [
      ['Depression', 'MAO inhibitors; tricyclic antidepressants; serotonin and noradrenaline uptake inhibitors (SNRIs); selective serotonin reuptake inhibitors (SSRIs)'],
      ['Schizophrenia', 'Dopamine theory (amphetamine, D₂ agonists give similar symptoms, but not every symptom); glutamate theory (NMDA antagonists, phencyclidine); hallucinogens (LSD) are 5-HT₂ agonists; 5-HT₂ inhibitors (with effects on DA receptors too)'],
      ['Nausea and vomiting', '5-HT₃ receptor antagonists: postoperative, after radiation, or after cytotoxic drugs such as cisplatin. Primary site: vagus? chemoreceptor trigger zone?'],
      ['Migraine', 'Acute attack: 5-HT₁D agonists. Prophylaxis: 5-HT₁D and 5-HT₂ drugs (as printed on the slide)']])),
  sl('Clinical conditions and the melatonin / 5-HIAA pathway',
    nul(['Conditions linked with disturbed 5-HT function: migraine, mood disorders, anxiety, pulmonary hypertension (SSRI), valvular heart disease (5-HT₂B receptor agonists), serotonin toxicity, carcinoid syndrome.', '<b>Pineal gland:</b> serotonin → N-acetylserotonin (serotonin N-acetyltransferase) → melatonin (5-hydroxyindole-<i>O</i>-methyltransferase).', '<b>Catabolism:</b> serotonin → (monoamine oxidase + aldehyde dehydrogenase) → 5-hydroxyindoleacetic acid (5-HIAA).', 'The 5-HIAA assay is used in neuroendocrine neoplasms, to detect carcinoid tumours and follow their progression.'])),
  sl('Serotonin syndrome',
    nul(['<b>Causes:</b> medications (SSRIs) let high levels of serotonin build up; a higher dose of a drug that affects serotonin metabolism; drug interactions; some illicit drugs and dietary supplements.', '<b>Signs:</b> altered mental status, tachycardia, hyperthermia, neuromuscular hyperactivity. Symptoms range from mild (shivering, diarrhoea) to severe (muscle rigidity, fever, seizures).', 'Severe serotonin syndrome can be fatal if untreated. Milder forms may go away within a day of stopping the medicines that cause it.', '<b>Therapy:</b> 5-HT receptor blocker.'])),
];
KEEP.add('p185_x3177').add('p185_x3178').add('p185_x3179').add('p185_x3180');

NSL.n31 = [
  sl('The roles of glutamate',
    nul(['Glutamate comes from α-ketoglutarate of the TCA cycle (glutamate dehydrogenase, GDH, or an aminotransferase, A-T, which needs PLP). Aminotransferase: amino acid + α-ketoglutarate ⇌ keto acid + glutamate.', 'GDH (glutamate dehydrogenase): in vivo probably irreversible (high K<sub>m</sub> towards ammonia), as the slide states.', 'Glutamate → glutamine in glia (glutamine synthetase uses NH₃); glutamine returns to neurons (phosphate-activated glutaminase, PaG) to make glutamate again.', 'Glutamate → vesicular glutamate (VGLUT). Glutamate → GABA in GABAergic neurons (GAD, PLP, with loss of CO₂). Glutamate → glutathione and protein.', 'Pyruvate carboxylase (astrocytes) makes oxaloacetate from pyruvate and HCO₃⁻/CO₂. Aspartate aminotransferase (Asp-T) links oxaloacetate and aspartate.', 'Neurotransmitters cannot cross the blood-brain barrier. Amino acids that cross readily: essential amino acids; arginine (made from citrulline in the kidney cortex); tyrosine.'])),
];
KEEP.add('p186_x3230');

NSL.n32 = [
  sl('Glutamatergic synapse',
    nul(['<b>Glutamine transporters:</b> system N / A (sodium-coupled neutral amino acid transporters): SN in astrocytes releases Gln, SA in neurons takes it up.', '<b>Glutamate transporters, EAAT:</b> 1 glutamate enters with 3 sodium (and the cycle needs 1 ATP per glutamate). EAAT2 on neurons and astrocytes; EAAT1 on astrocytes.', '<b>Ionotropic receptors:</b> NMDA, AMPA, kainate (AMPA and kainate are the "non-NMDA receptors").', '<b>Metabotropic receptors:</b> mGluR (pre- and postsynaptic).', 'Cycle: astrocyte glutamine synthetase (GS) makes Gln from Glu; Gln goes to the presynaptic neuron; glutaminase gives Glu; VGLUT puts it into vesicles; release acts on receptors; EAATs clear it.'])),
];

NSL.n33 = [
  sl('Ionotropic glutamate receptors: agonists and antagonists',
    ntb(['Class', 'Subunit genes', 'Ions', 'Agonists and blockers on the slide'], [
      ['AMPA', 'GluA1–4', 'Na⁺, K⁺ (Ca²⁺)', 'Specific agonist AMPA (α-amino-3-hydroxy-5-methyl-4-isoxazole propionic acid); NBQX blocks; (S)-5-fluorowillardiine; farampator; NASPM'],
      ['Kainate', 'GluK1–5', 'Na⁺, K⁺ (Ca²⁺)', 'Kainate (2-carboxy-3-carboxymethyl-4-isopropenylpyrrolidine); domoic acid; CNQX blocks'],
      ['NMDA', 'GluN1, GluN2A–D, GluN3A–B', 'Na⁺, K⁺, Ca²⁺', 'Glutamate and aspartate; NMDA (N-methyl-D-aspartate); blockers D-AP5 (D-APV), MK-801, phencyclidine, ketamine, 2R-CPPene; ifenprodil, eliprodil (subunit-selective)']]),
    nul(['<b>Phencyclidine (PCP, "angel dust")</b> and <b>ketamine</b>: dissociative anaesthetics, characterised by distorted sensory perceptions and feelings of detachment from the environment and self. They are NMDA channel blockers; PCP is a hallucinogen.', 'Ketamine at a subanaesthetic dose is used for therapy-resistant depression.'])),
];

NSL.n34 = [
  sl('GABA: the major inhibitory transmitter',
    nul(['GABA (γ-aminobutyrate) is the major inhibitory neurotransmitter in the CNS (glycine mainly in the brainstem).', '<b>Toxins that destroy synaptic SNARE proteins:</b> tetanus toxin acts selectively to prevent glycine release from inhibitory interneurons in the spinal cord, causing excessive reflex hyperexcitability and violent muscle spasms (lockjaw). Botulinum toxin prevents acetylcholine release and so contraction: a muscle relaxant; toxin-induced paralysis.'])),
  sl('GABA synthesis and degradation',
    pn('<b>Synthesis:</b> glutamate → GABA by glutamic acid decarboxylase (GAD, PLP/B₆). GAD is cytosolic and expressed only in GABAergic neurons (some in non-neuronal tissues?). Two isoforms, GAD₆₅ and GAD₆₇. Inhibiting it causes convulsions.'),
    pn('<b>Degradation:</b> GABA + α-ketoglutarate → succinic semialdehyde (SSA) + glutamate, by GABA transaminase (GABA-T, PLP/B₆). SSA → succinate. GABA-T is mitochondrial. The GABA analogue <b>vigabatrin</b> (γ-vinyl GABA) binds GABA-T covalently and irreversibly, raising synaptic GABA: an antiepileptic effect.')),
  sl('Neuron–glia interaction in the metabolism of GABA and glutamate',
    nul(['<b>GABA transporters (GATs):</b> in neurons and astrocytes. About 20% of the released GABA is taken up by astrocytes.', 'Na⁺-dependent; work against a GABA concentration gradient; bidirectional.', 'GABA taken up by neurons is re-used in transmission. In glia it is metabolised.', 'GAT1: mainly on presynaptic GABAergic terminals. GAT3: astrocytic processes. GAT2: extrasynaptic region.', 'GAT inhibitors are anticonvulsants.', 'Glutamatergic and GABAergic neurons both depend on astrocytic glutamine. Astrocytes take up glutamate (EAAT) and GABA (GAT), make glutamine (glutamine synthetase), and send it back; neurons convert it with glutaminase to glutamate (and GAD makes GABA).'])),
];
KEEP.add('p188_x3260');


NSL.n35 = [
  sl('The GABA<sub>A</sub> receptor is a heteropentamer',
    nul(['Besides the Cl⁻ pore it has separate binding sites for GABA and for several classes of channel modulators: benzodiazepines, barbiturates and steroids; there are also phosphorylation sites.', 'The chloride equilibrium potential is more negative than the resting membrane potential, so chloride flows in and the cell <b>hyperpolarises</b>.', 'Each of the five subunits has four transmembrane domains (M1 to M4); the M2 domain of each subunit presumably lines the central pore.'])),
  sl('GABA receptors',
    nul(['<b>GABA<sub>A</sub> receptor:</b> ligand-gated chloride channel. Produces fast phasic (synaptic) and tonic (extrasynaptic) inhibitory currents. Targets of benzodiazepines (anxiolytics, e.g. diazepam/Valium), anaesthetics and ethanol.', '<b>GABA<sub>B</sub> receptor:</b> dimeric G-protein-coupled receptor. Some activate K⁺ channels (slow inhibitory currents); others reduce Ca²⁺ conductance and/or inhibit cAMP production. Mediates pre- and postsynaptic inhibition.'])),
];
KEEP.add('p188_x3258');
