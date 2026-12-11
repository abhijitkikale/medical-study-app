import { pn, pb, pc, nlead, nul, nsrc, ntb, nflow, Q, nsec } from './neurolib.js';

export const NS1 = [
  nsec(1, 'Making, storing and releasing a neurotransmitter',
    nlead('Every chemical synapse runs the same five-step loop: make it, pack it, release it, let it act, clear it.') +
    pn('<b>Synthesis.</b> The neuron takes up precursors (often amino acids, or choline) from the extracellular fluid. Enzymes in the nerve terminal turn them into the transmitter. Tyrosine is the precursor of dopamine, noradrenaline and adrenaline.') +
    pn('<b>Storage.</b> Vesicular transporters pack the transmitter into synaptic vesicles. The vesicles wait, docked at the presynaptic membrane. After release the vesicle membrane is recycled and refilled.') +
    pn('<b>Release.</b> The action potential depolarises the terminal. Voltage-gated Ca²⁺ channels open and Ca²⁺ flows in. Ca²⁺ makes vesicles fuse with the membrane, and the transmitter leaves by exocytosis.') +
    pn('<b>Termination.</b> Three ways: reuptake by transporters, enzymatic breakdown (ACh by acetylcholinesterase), or simple diffusion away.') +
    pn('<b>Postsynaptic response.</b> Receptors produce an excitatory (EPSP) or inhibitory (IPSP) postsynaptic potential. The postsynaptic neuron adds up all the inputs it receives and fires only if the threshold is reached.') +
    ntb(['Step', 'What happens', 'Key players'], [
      ['Make', 'Precursor → transmitter in the terminal', 'Enzymes such as ChAT, tyrosine hydroxylase'],
      ['Pack', 'Active uptake into vesicles', 'VAChT, VMAT2, VGLUT, VGAT'],
      ['Release', 'Ca²⁺-triggered exocytosis', 'Voltage-gated Ca²⁺ channel, SNAREs'],
      ['Act', 'Binding gives EPSP or IPSP', 'Ionotropic or metabotropic receptors'],
      ['Clear', 'Stops the signal', 'Reuptake transporters, AChE, MAO/COMT']]) +
    pb('<b>Peptide transmitters are different.</b> Small-molecule transmitters are made in the terminal. Peptides (substance P, enkephalins) are made in the cell body, packed into dense-core vesicles and carried down the axon. The terminal cannot make more quickly.') +
    pb('<b>Where the sum is made.</b> EPSPs and IPSPs are added (summation) and the decision to fire is taken at the axon hillock, the region with the most voltage-gated Na⁺ channels.'),
    [Q('Which event directly triggers fusion of synaptic vesicles with the presynaptic membrane?', ['Depolarisation of the postsynaptic cell', 'Entry of Ca²⁺ through voltage-gated channels', 'Binding of transmitter to its receptor', 'Reuptake of the transmitter'], 1, 'Ca²⁺ entering through voltage-gated channels is the trigger. The action potential only matters because it opens those channels.'),
     Q('Which transmitter is cleared from the cleft mainly by enzymatic breakdown rather than reuptake of itself?', ['Dopamine', 'Noradrenaline', 'Acetylcholine', 'Serotonin'], 2, 'Acetylcholinesterase hydrolyses ACh in the cleft. Only the choline is taken back up. Dopamine, noradrenaline and serotonin are mainly cleared by reuptake.'),
     Q('A transmitter that is a peptide differs from a classical small-molecule transmitter because it:', ['Is made in the terminal from tyrosine', 'Is made in the cell body and carried to the terminal in vesicles', 'Is cleared by reuptake into the terminal', 'Does not need Ca²⁺ for release'], 1, 'Peptides are synthesised on ribosomes in the soma and transported down the axon. Small-molecule transmitters are made locally in the terminal.'),
     Q('A neuron receives many EPSPs and IPSPs at once. What decides whether it fires?', ['Only the largest single input', 'Whether the summed potential reaches threshold at the axon hillock', 'The number of vesicles in its own terminal', 'The reuptake rate of the transmitter'], 1, 'Summation of all inputs determines whether threshold is reached at the axon hillock.', true)]),

  nsec(2, 'What costs energy at a synapse',
    nlead('Almost everything about synaptic signalling is paid for with ATP, directly or through an ion gradient.') +
    ntb(['Process', 'Energy source (notes)', 'What it does'], [
      ['Making the transmitter', 'ATP', 'Enzyme reactions from the precursor'],
      ['Filling vesicles', 'ATP, through the H⁺ gradient', 'Vesicular transporters swap H⁺ for transmitter'],
      ['Na⁺/K⁺ pump', 'ATP', 'Keeps the resting potential and recovers after every action potential'],
      ['Action potential', 'ATP (indirectly)', 'Channels are passive, the pump pays for the gradients'],
      ['Reuptake', 'Na⁺ gradient', 'DAT, NET, SERT use the sodium gradient'],
      ['Vesicle recycling', 'ATP', 'Endocytosis and refilling'],
      ['Postsynaptic currents', 'Ionic gradients', 'Ions flow down the gradients the pump built']]) +
    pn('The Na⁺/K⁺ pump is the biggest consumer. Each action potential lets Na⁺ in and K⁺ out, and the pump must put them back.') +
    pc('<b>The notes list "calcium ions" as the energy source for exocytosis.</b> This is wrong. Ca²⁺ is the trigger, not fuel. ATP is needed afterwards: the enzyme NSF uses ATP to pull the used SNARE complex apart so the proteins can be reused. Ca²⁺ is also pumped out again with ATP (PMCA) or the Na⁺ gradient (NCX).') +
    pb('<b>Vesicle filling uses a proton gradient.</b> The V-type H⁺-ATPase on the vesicle membrane pumps protons in using ATP. VAChT and VMAT2 then exchange H⁺ going out for transmitter coming in.') +
    pb('The brain is about 2% of body weight but uses about 20% of resting oxygen. This is why a few minutes without blood flow causes damage: the pumps stop, gradients collapse and glutamate floods the cleft (see section 31).'),
    [Q('Which statement about energy at the synapse is correct?', ['Ca²⁺ is the energy source for exocytosis', 'The Na⁺/K⁺-ATPase restores the gradients after action potentials and uses ATP', 'Reuptake transporters use ATP directly', 'Vesicle filling needs no energy'], 1, 'The pump uses ATP. Ca²⁺ only triggers fusion. Reuptake transporters use the Na⁺ gradient and vesicle filling uses a proton gradient built by an ATPase.'),
     Q('Dopamine reuptake through DAT is powered directly by:', ['ATP hydrolysis by DAT', 'The Na⁺ gradient', 'The vesicle proton gradient', 'The Ca²⁺ gradient'], 1, 'DAT is a Na⁺/Cl⁻-coupled symporter. It is secondary active transport: the pump pays for the gradient and DAT uses it.'),
     Q('What does NSF do with ATP at the end of the release cycle?', ['Loads the vesicle with transmitter', 'Disassembles the used SNARE complex', 'Opens Ca²⁺ channels', 'Recaptures choline'], 1, 'NSF and α-SNAP use ATP to unwind the cis-SNARE complex after fusion so SNAREs can be reused.'),
     Q('A drug blocks the Na⁺/K⁺-ATPase in nerve terminals. Which effect follows first?', ['More transmitter is made', 'Gradients run down, so reuptake slows and the neuron can no longer fire properly', 'Vesicles fuse more easily', 'GABA receptors close'], 1, 'Without the pump the Na⁺ gradient falls. Reuptake (which depends on it) slows and the resting potential and action potential recovery fail.', true)]),

  nsec(3, 'Vesicle fusion: the SNARE proteins',
    nlead('Fusion is driven by four helices zipping together: one from the vesicle, three from the target membrane.') +
    ntb(['Protein', 'Type', 'Where', 'Notes'], [
      ['VAMP (synaptobrevin)', 'v-SNARE', 'Synaptic vesicle', 'One helix'],
      ['Syntaxin', 't-SNARE', 'Presynaptic membrane', 'One helix, transmembrane anchor'],
      ['SNAP-25', 't-SNARE', 'Presynaptic membrane', 'Soluble, supplies two helices']]) +
    pn('<b>Sequence.</b> VAMP on the vesicle meets syntaxin and SNAP-25 on the membrane. They twist into a stable four-helix bundle (the SNARE complex) that pulls the vesicle against the membrane. The membranes fuse, a fusion pore opens and the transmitter escapes. Afterwards the complex is taken apart and the SNAREs are reused.') +
    nflow([['Docking', 'Vesicle held near the membrane'], ['SNARE complex forms', 'VAMP + syntaxin + SNAP-25'], ['Ca²⁺ enters', 'Synaptotagmin senses it'], ['Fusion pore opens', 'Transmitter released'], ['NSF + ATP', 'Complex taken apart, SNAREs reused']]) +
    pb('<b>The Ca²⁺ sensor is not in the notes.</b> It is <b>synaptotagmin</b> on the vesicle. The SNARE complex is partly assembled and held by complexin. When Ca²⁺ binds synaptotagmin the clamp is released and fusion completes in under a millisecond.') +
    pb('<b>Toxins cut SNAREs.</b> Botulinum toxin cleaves SNAREs at the neuromuscular junction (type A cuts SNAP-25; B, D, F, G cut VAMP). ACh is not released and the result is flaccid paralysis. Tetanus toxin travels to the spinal cord and cuts VAMP in inhibitory interneurons, so GABA and glycine are not released. The result is spastic paralysis.'),
    [Q('Which pair are the t-SNAREs?', ['VAMP and synaptotagmin', 'Syntaxin and SNAP-25', 'VAMP and syntaxin', 'SNAP-25 and NSF'], 1, 'Syntaxin and SNAP-25 sit on the target (presynaptic) membrane. VAMP is the v-SNARE on the vesicle.'),
     Q('Botulinum toxin causes flaccid paralysis because it:', ['Blocks nicotinic receptors', 'Cleaves SNARE proteins so ACh is not released', 'Inhibits acetylcholinesterase', 'Blocks Na⁺ channels in muscle'], 1, 'It is a protease that cleaves SNAREs, so the vesicles cannot fuse and no ACh is released.'),
     Q('Which protein detects the Ca²⁺ rise and triggers fusion?', ['Syntaxin', 'Synaptotagmin', 'SNAP-25', 'VAMP'], 1, 'Synaptotagmin on the vesicle binds Ca²⁺ and releases the clamp. The notes do not name it.'),
     Q('Tetanus toxin causes spastic rather than flaccid paralysis. Why?', ['It acts on muscle directly', 'It cuts VAMP in inhibitory interneurons, so inhibition of motor neurons is lost', 'It blocks acetylcholinesterase', 'It increases GABA release'], 1, 'Tetanus toxin acts in the spinal cord. It stops GABA and glycine release, so motor neurons are no longer inhibited and the muscles stay contracted.', true)]),

  nsec(4, 'How acetylcholine is made',
    nlead('Choline plus an acetyl group from acetyl-CoA, joined by one cytosolic enzyme, ChAT.') +
    nflow([['Choline in', 'High-affinity choline transporter (Na⁺-dependent). Rate-limiting step.'], ['Acetyl-CoA', 'From mitochondria in the terminal'], ['ACh + CoA', 'Choline acetyltransferase (ChAT), in the cytosol'], ['Into vesicles', 'VAChT'], ['Release', 'Ca²⁺-triggered exocytosis'], ['Hydrolysis', 'AChE: choline + acetate'], ['Choline recycled', 'Back through the choline transporter']]) +
    pn('Choline comes from the diet or from body synthesis. The reaction is: choline + acetyl-CoA → acetylcholine + CoA, catalysed by choline acetyltransferase. ACh binds nicotinic receptors at the neuromuscular junction and muscarinic receptors at parasympathetic targets. AChE ends the signal and the choline is taken back up.') +
    pc('<b>The notes say VAChT packaging "occurs in the Golgi apparatus".</b> That is wrong for ACh. ChAT is in the cytosol of the nerve terminal and VAChT loads the vesicles there. The Golgi is where the vesicle and transporter proteins are made, not where ACh is loaded.') +
    pb('<b>Uptake of choline is the rate-limiting step.</b> Hemicholinium-3 blocks the choline transporter and depletes ACh. The acetyl-CoA is made inside mitochondria, which it cannot leave. It is exported as citrate and converted back to acetyl-CoA in the cytosol by ATP-citrate lyase.') +
    pb('ChAT is the marker of cholinergic neurons. Its loss in the basal forebrain is a feature of Alzheimer\'s disease.'),
    [Q('Which enzyme makes ACh, and where?', ['AChE in the cleft', 'ChAT in the cytosol of the nerve terminal', 'ChAT in the Golgi apparatus', 'Choline oxidase in the vesicle'], 1, 'Choline acetyltransferase is a cytosolic enzyme in the terminal. The notes\' Golgi statement is wrong.'),
     Q('The rate-limiting step in ACh synthesis is generally considered to be:', ['Acetyl-CoA formation', 'Uptake of choline', 'Packaging into vesicles', 'Calcium influx'], 1, 'The high-affinity choline transporter limits supply of choline. Hemicholinium-3 blocks it.'),
     Q('What are the products of the ChAT reaction?', ['Acetate and choline', 'ACh and CoA', 'ACh and acetate', 'Choline and acetyl-CoA'], 1, 'Choline + acetyl-CoA → ACh + CoA. Acetate and choline are the products of the reverse step done by AChE (hydrolysis).'),
     Q('A toxin blocks the high-affinity choline transporter. Which would follow?', ['Faster ACh breakdown in the cleft', 'Gradual fall in ACh stores, worse with high firing rates', 'More vesicular loading', 'Increased ChAT activity'], 1, 'Without choline uptake the terminal cannot replace the ACh it releases, so transmission fails first at high firing rates.', true)]),

  nsec(5, 'Loading ACh into vesicles: VAChT',
    nlead('VAChT swaps a proton for an ACh molecule, using a pH gradient built by the vesicle proton pump.') +
    pn('<b>Where.</b> VAChT is a transmembrane protein in the synaptic vesicle membrane of cholinergic neurons. It belongs to the vesicular amine transporter family, the same family as VMAT.') +
    pn('<b>How.</b> The V-type H⁺-ATPase pumps protons into the vesicle, making the inside acidic. VAChT is an antiporter: protons go out, ACh comes in, against its concentration gradient. The energy comes from the proton-motive force.') +
    pb('<b>Why it matters.</b> Loading packs thousands of ACh molecules into each vesicle, so one vesicle gives a standard "quantum" of response. After exocytosis the vesicle is recycled and VAChT reloads it.') +
    ntb(['Vesicular transporter', 'Fills vesicles with', 'Blocked by'], [
      ['VAChT', 'Acetylcholine', 'Vesamicol'],
      ['VMAT2', 'Dopamine, noradrenaline, serotonin, histamine', 'Reserpine, tetrabenazine'],
      ['VGLUT', 'Glutamate', '—'],
      ['VGAT', 'GABA and glycine', '—']]) +
    pc('<b>Golgi again.</b> As in section 4, the notes say loading happens in the Golgi apparatus. It happens in the nerve terminal. The Golgi builds the vesicle and the transporter.') +
    pb('The VAChT gene sits inside the first intron of the ChAT gene, so the two are made together as the "cholinergic locus".'),
    [Q('VAChT moves ACh into vesicles by:', ['Passive diffusion', 'Exchanging it for H⁺, using the proton gradient', 'Using the Na⁺ gradient', 'Direct ATP hydrolysis by VAChT'], 1, 'It is an H⁺/ACh antiporter. The V-ATPase builds the proton gradient and VAChT uses it.'),
     Q('Which drug blocks VAChT?', ['Reserpine', 'Vesamicol', 'Atropine', 'Neostigmine'], 1, 'Vesamicol blocks VAChT. Reserpine blocks VMAT (monoamines).'),
     Q('Why is the inside of a synaptic vesicle acidic?', ['ACh is an acid', 'The V-ATPase pumps H⁺ into the vesicle', 'ChAT releases protons', 'Calcium displaces H⁺'], 1, 'The vesicular H⁺-ATPase uses ATP to pump protons in. That gradient is the energy source for transmitter loading.'),
     Q('Which transporter family do VAChT and VMAT2 belong to?', ['SLC6 Na⁺/Cl⁻-coupled transporters', 'Vesicular amine transporters (H⁺-coupled)', 'ABC transporters', 'Aquaporins'], 1, 'Both are vesicular amine transporters. SLC6 transporters (DAT, NET, SERT) are the plasma-membrane reuptake transporters.', true)]),

  nsec(6, 'Acetylcholinesterase and the end of the signal',
    nlead('AChE splits ACh in the cleft in less than a millisecond, so each release gives a short, sharp signal.') +
    pn('ACh binds the active site of AChE. The enzyme hydrolyses the ester bond using water and releases <b>acetate</b> and <b>choline</b>. Choline goes back into the terminal through the high-affinity choline transporter and is reused.') +
    pn('<b>Why speed matters.</b> If ACh stayed, the postsynaptic cell would be stimulated continuously and could not recover. Fast hydrolysis also lets choline be recycled for the next round.') +
    nflow([['ACh in the cleft', ''], ['Enzyme binds ACh', 'Quaternary N sits in the anionic site'], ['Serine is acetylated', 'Choline leaves first'], ['Water removes the acetyl group', 'Acetate released, enzyme free'], ['Choline taken up', 'Reused for ACh synthesis']]) +
    pb('<b>Mechanism.</b> AChE is a serine hydrolase with a Ser–His–Glu catalytic triad. Serine attacks the ester, choline is released, and the acetyl-enzyme is hydrolysed by water. It turns over about 10,000 times a second, close to the diffusion limit.') +
    pb('<b>Two enzymes.</b> AChE is anchored in the synaptic basal lamina and in red cell membranes. <b>Butyrylcholinesterase</b> (pseudocholinesterase) is in plasma and liver. It breaks down succinylcholine, so a person with a faulty enzyme stays paralysed far longer after the drug.') +
    nsrc('Notes: Final Topic List item 6. The mechanism and butyrylcholinesterase are beyond the notes.'),
    [Q('Hydrolysis of ACh by AChE gives:', ['Choline and acetyl-CoA', 'Acetate and choline', 'ACh and water', 'Acetate and CoA'], 1, 'Water splits the ester bond, giving acetate and choline.'),
     Q('What happens to the choline after hydrolysis?', ['It is excreted in urine', 'It is taken back into the presynaptic terminal for new ACh synthesis', 'It is broken down by MAO', 'It binds nicotinic receptors'], 1, 'The high-affinity choline transporter returns it to the terminal.'),
     Q('After succinylcholine, a patient stays paralysed for hours. Which enzyme is the most likely cause?', ['Faulty butyrylcholinesterase in plasma', 'Excess AChE', 'Deficient ChAT', 'A VAChT mutation'], 0, 'Succinylcholine is broken down by plasma butyrylcholinesterase. A deficient or atypical enzyme prolongs its action.'),
     Q('Which statement about AChE is correct?', ['It is a serine hydrolase located in the synaptic cleft', 'It is a transferase using acetyl-CoA', 'It is found only inside vesicles', 'It is inhibited by atropine'], 0, 'AChE is a serine hydrolase in the cleft. Atropine blocks muscarinic receptors, not the enzyme.', true)]),

  nsec(7, 'Cholinergic receptors: the two families',
    nlead('Same transmitter, two completely different receptor types: an ion channel and a G protein-coupled receptor.') +
    ntb(['', 'Nicotinic', 'Muscarinic'], [
      ['Type', 'Ligand-gated cation channel', 'G protein-coupled receptor'],
      ['Speed', 'Milliseconds', 'Seconds'],
      ['Where', 'Neuromuscular junction, autonomic ganglia, CNS', 'Parasympathetic targets (heart, smooth muscle, glands), CNS'],
      ['Agonists', 'Nicotine, ACh', 'Muscarine, ACh, pilocarpine'],
      ['Antagonists', 'Curare (muscle), hexamethonium (ganglia)', 'Atropine, scopolamine'],
      ['Subtypes', 'Muscle (N<sub>M</sub>) and neuronal (N<sub>N</sub>)', 'M1 to M5']]) +
    pn('Nicotinic receptors on skeletal muscle cause contraction when activated. Neuronal nicotinic receptors in the CNS take part in cognition and modulate other transmitters. Atropine is used to treat poisoning with cholinergic agonists.') +
    pn('M1, M3 and M5 couple to G<sub>q</sub> (PLC, Ca²⁺ release). M2 and M4 couple to G<sub>i</sub> (adenylyl cyclase inhibited, cAMP falls).') +
    pb('<b>Parasympathetic or sympathetic?</b> Every autonomic ganglion, both branches, uses nicotinic receptors. Muscarinic receptors are the target-organ receptors of the parasympathetic system, plus sweat glands (sympathetic but cholinergic).') +
    pb('<b>Recall:</b> muscarinic stimulation gives SLUDGE (salivation, lacrimation, urination, defecation, GI cramps, emesis) plus a slow heart rate and small pupils.'),
    [Q('Which receptor is a ligand-gated ion channel?', ['M1', 'M2', 'Nicotinic', 'β₁-adrenergic'], 2, 'Nicotinic receptors are pentameric cation channels. All muscarinic receptors are G protein-coupled.'),
     Q('Curare paralyses muscle by blocking:', ['Muscarinic M3 receptors', 'Nicotinic receptors at the neuromuscular junction', 'Acetylcholinesterase', 'VAChT'], 1, 'Curare is a competitive antagonist of the muscle-type nicotinic receptor.'),
     Q('Which pairing is correct?', ['M1, M3, M5 with G<sub>q</sub>', 'M2, M4 with G<sub>q</sub>', 'M1, M3, M5 with G<sub>i</sub>', 'All muscarinic receptors with G<sub>s</sub>'], 0, 'Odd-numbered subtypes use G<sub>q</sub>. M2 and M4 use G<sub>i</sub>.'),
     Q('A farmer is brought in after exposure to an insecticide: salivation, tears, slow pulse, small pupils, and muscle twitching. Which drug treats the muscarinic part?', ['Neostigmine', 'Atropine', 'Hexamethonium', 'Curare'], 1, 'Atropine blocks muscarinic receptors. Twitching is the nicotinic part, which atropine does not touch (pralidoxime helps there).', true)]),

  nsec(8, 'Muscarinic receptors in detail',
    nlead('Five subtypes, two signalling routes, and each tissue has its favourite.') +
    ntb(['Subtype', 'G protein', 'Main sites', 'Effect'], [
      ['M1', 'G<sub>q</sub>', 'Cortex, hippocampus, some peripheral tissues', 'Excitatory, learning and memory'],
      ['M2', 'G<sub>i</sub>', 'Heart, smooth muscle, presynaptic terminals', 'Slows heart rate'],
      ['M3', 'G<sub>q</sub>', 'Smooth muscle, exocrine glands, endothelium', 'Contraction, secretion'],
      ['M4', 'G<sub>i</sub>', 'Striatum (CNS), also heart', 'Inhibitory'],
      ['M5', 'G<sub>q</sub>', 'Substantia nigra and a few CNS regions', 'Modulates dopamine']]) +
    pn('G<sub>q</sub> subtypes activate phospholipase C, which splits PIP₂ into IP₃ and DAG. IP₃ releases Ca²⁺ from the ER and DAG activates PKC. G<sub>i</sub> subtypes inhibit adenylyl cyclase and cAMP falls.') +
    pb('<b>Why M3 relaxes vessels.</b> Blood vessels have no parasympathetic nerves, but their endothelium carries M3. ACh given in the blood stimulates M3, endothelial nitric oxide synthase makes NO, and the smooth muscle relaxes.') +
    pb('<b>Clinical uses.</b> Atropine: bradycardia, dilates the pupil. Oxybutynin and tolterodine (M3): overactive bladder. Ipratropium and tiotropium: COPD. Pilocarpine (agonist): glaucoma and dry mouth. Scopolamine: motion sickness.') +
    pb('Muscarinic antagonists give "dry as a bone, red as a beet, hot as a hare, blind as a bat, mad as a hatter".'),
    [Q('Which subtype slows the heart?', ['M1', 'M2', 'M3', 'M5'], 1, 'M2 is the cardiac subtype, coupled to G<sub>i</sub> (see section 13).'),
     Q('Activation of M3 in smooth muscle leads to:', ['Fall in cAMP and relaxation', 'IP₃-mediated Ca²⁺ release and contraction', 'Opening of Cl⁻ channels', 'cAMP rise and relaxation'], 1, 'M3 is G<sub>q</sub>-coupled: PLC, IP₃, Ca²⁺ and contraction.'),
     Q('Which drug is an M3 antagonist used for an overactive bladder?', ['Pilocarpine', 'Oxybutynin', 'Propranolol', 'Neostigmine'], 1, 'Oxybutynin blocks M3 in the bladder smooth muscle.'),
     Q('How does β₁-adrenergic stimulation of the heart differ from M2 stimulation?', ['Both lower cAMP', 'β₁ raises cAMP (G<sub>s</sub>), M2 lowers it (G<sub>i</sub>)', 'Both act through ion channels directly', 'β₁ lowers cAMP, M2 raises it'], 1, 'The sympathetic β₁ receptor is G<sub>s</sub>-coupled (adenylyl cyclase up, heart faster). The parasympathetic M2 receptor is G<sub>i</sub>-coupled (cAMP down, heart slower).', true)]),

  nsec(9, 'Nicotinic receptors: structure and function',
    nlead('A ring of five subunits around a central cation pore. ACh opens the pore, and Na⁺ rushes in.') +
    pn('<b>Structure.</b> Nicotinic receptors are pentamers built from α, β, γ, δ and ε subunits. The mix of subunits decides the receptor subtype.') +
    pn('<b>Two main kinds.</b> The muscle type sits at the neuromuscular junction and gives contraction. The neuronal type is found in the CNS and autonomic ganglia and is involved in attention, learning, memory and in modulating the release of dopamine, serotonin and noradrenaline.') +
    pn('<b>Blockers.</b> Curare blocks the muscle receptor and causes paralysis. Hexamethonium blocks autonomic ganglia.') +
    ntb(['Receptor', 'Subunits', 'Site'], [
      ['Adult muscle', '(α1)₂ β1 δ ε', 'Neuromuscular junction'],
      ['Fetal muscle', '(α1)₂ β1 δ γ', 'Developing and denervated muscle'],
      ['Neuronal α4β2', 'α4 and β2', 'CNS, high affinity for nicotine'],
      ['Neuronal α7', 'Five α7', 'CNS, high Ca²⁺ permeability']]) +
    pb('<b>How it opens.</b> Two ACh molecules bind at the α–δ and α–ε interfaces. The pore opens and Na⁺ enters and K⁺ leaves, with a reversal potential near 0 mV. The result is a depolarising end-plate potential. ACh changes the <b>open probability</b> of the channel, not its single-channel conductance.') +
    pb('<b>Family.</b> Nicotinic, GABA<sub>A</sub>, glycine and 5-HT₃ receptors are the Cys-loop pentameric channels. Succinylcholine keeps the muscle receptor depolarised and blocks transmission that way.') +
    nsrc('Pool Q940 and Q944 ask for the heteropentamer with a 5-fold ring and for open probability.'),
    [Q('The muscle nicotinic receptor is best described as:', ['A homopentamer, with a 4-fold ring', 'A heteropentamer around a central pore', 'A tetramer', 'A G protein-coupled receptor'], 1, 'It is a heteropentamer (α1)₂βδε with a 5-fold symmetrical ring. Dysfunction (autoantibodies) causes myasthenia gravis.'),
     Q('ACh binding changes which property of the nicotinic channel?', ['Single-channel conductance', 'Open probability', 'Number of channels in the membrane', 'Intracellular chloride'], 1, 'ACh makes the channel open more often. Each opening has the same conductance.'),
     Q('Hexamethonium blocks:', ['The neuromuscular junction', 'Nicotinic receptors in autonomic ganglia', 'M2 receptors in the heart', 'AChE'], 1, 'Hexamethonium is a ganglion blocker. Curare acts at the neuromuscular junction.'),
     Q('Which receptor class does the 5-HT₃ receptor belong to, structurally?', ['G protein-coupled', 'Cys-loop pentameric ion channel, like the nicotinic receptor', 'Receptor tyrosine kinase', 'Tetrameric glutamate channel'], 1, 'The 5-HT₃, nicotinic, GABA<sub>A</sub> and glycine receptors form the Cys-loop family of pentameric ion channels.', true)]),
];
