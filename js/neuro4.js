import { pn, pb, pc, nlead, nul, nsrc, ntb, nflow, Q, nsec } from './neurolib.js';

export const NS4 = [
  nsec(28, 'Serotonin: synthesis and breakdown',
    nlead('Tryptophan to 5-HTP to serotonin to 5-HIAA. Same pattern as dopamine, with a different amino acid and a different hydroxylase.') +
    nflow([['Tryptophan (essential)', 'From diet; competes for entry into the brain'], ['5-Hydroxytryptophan (5-HTP)', 'Tryptophan hydroxylase (TPH). BH₄, O₂. Rate-limiting.'], ['Serotonin (5-HT)', 'Aromatic L-amino acid decarboxylase (AADC), PLP'], ['Into vesicles', 'VMAT'], ['Release, reuptake by SERT', ''], ['5-HIAA', 'MAO (to the aldehyde), then aldehyde dehydrogenase. Excreted in urine']]) +
    pn('Tryptophan availability limits synthesis and depends on diet and on competition with other amino acids. Tryptophan hydroxylase is the key regulated enzyme. Serotonin acts on postsynaptic receptors or is taken back up by the serotonin transporter SERT, then broken down by MAO to 5-hydroxyindoleacetic acid (5-HIAA), which is excreted in urine. Serotonin regulates mood, sleep, appetite and also gut movement.') +
    pb('<b>Where the serotonin is.</b> About 90% of the body\'s serotonin is in the gut (enterochromaffin cells, made by TPH1). Brain serotonin is made by TPH2 in the raphe nuclei. Platelets do not make serotonin but take it up through SERT and store it in dense granules (link to haemostasis).') +
    pb('<b>Tryptophan and the blood–brain barrier.</b> Tryptophan crosses by LAT1, competing with Leu, Ile, Val, Phe and Tyr. A diet high in branched-chain amino acids lowers brain tryptophan and serotonin. Pool Q18: Leu supplementation counteracts the sleep-promoting effect of serotonin. After a carbohydrate meal insulin removes the competing amino acids into muscle and more tryptophan reaches the brain.') +
    pb('<b>Other fates of tryptophan.</b> Niacin and NAD⁺ via the kynurenine pathway (60 mg tryptophan is worth about 1 mg niacin), and melatonin in the pineal gland: serotonin → N-acetylserotonin (AANAT) → melatonin (a methyl group from SAM).') +
    pb('<b>Carcinoid tumours</b> make large amounts of serotonin, flushing and diarrhoea, and use so much tryptophan that pellagra-like niacin deficiency can follow. Urinary 5-HIAA is the test.') +
    pc('<b>The notes say "MAO converts serotonin into 5-HIAA".</b> It is two steps: MAO-A makes the aldehyde and aldehyde dehydrogenase makes the acid.'),
    [Q('The rate-limiting enzyme of serotonin synthesis is:', ['AADC', 'Tryptophan hydroxylase', 'MAO-A', 'Tyrosine hydroxylase'], 1, 'Tryptophan hydroxylase converts tryptophan to 5-HTP. It needs BH₄, like tyrosine hydroxylase.'),
     Q('Which tissue contains most of the body\'s serotonin?', ['Raphe nuclei', 'Platelets', 'Gut enterochromaffin cells', 'Pineal gland'], 2, 'About 90% is in the gut. Platelets take it up but do not make it.'),
     Q('Dietary supplementation with which amino acid could counteract the sleep-promoting effect of serotonin (Pool Q18)?', ['Trp', 'Leu', 'Glu', 'Lys'], 1, 'Leu competes with Trp for LAT1 at the blood–brain barrier, so less Trp enters and less serotonin is made.'),
     Q('A patient with flushing, watery diarrhoea and a hepatic mass has pellagra-like skin changes. What is the link?', ['The tumour makes histamine only', 'It diverts tryptophan into serotonin, leaving less for niacin', 'It blocks MAO', 'It destroys the vitamin B₆'], 1, 'Carcinoid tumours use large amounts of tryptophan for serotonin, so little goes to niacin. Urinary 5-HIAA is raised.', true)]),

  nsec(29, 'Serotonin receptors and the drugs aimed at them',
    nlead('Fourteen receptors, but you need only the headline ones, with their signalling and their drugs.') +
    ntb(['Family', 'Signal', 'Drug link'], [
      ['5-HT₁ (1A, 1B, 1D)', 'G<sub>i</sub>', '1A: buspirone (anxiety). 1B/1D: triptans for migraine (vasoconstriction)'],
      ['5-HT₂ (2A, 2B, 2C)', 'G<sub>q</sub>', '2A: hallucinogens (LSD); blocked by atypical antipsychotics. 2C: appetite and mood'],
      ['5-HT₃', 'Ligand-gated cation channel', 'Ondansetron and granisetron stop vomiting'],
      ['5-HT₄', 'G<sub>s</sub>', 'Prokinetic agents for gut motility and IBS (prucalopride)'],
      ['5-HT₆, 5-HT₇', 'G<sub>s</sub>', 'Cognition and mood; experimental targets']]) +
    pn('5-HT₃ receptors control nausea and vomiting. 5-HT₄ agonists treat gastrointestinal disorders. 5-HT₂A is implicated in psychiatric disease and in the effect of hallucinogens.') +
    pc('<b>5-HT₂B.</b> The notes say drugs on 5-HT₂B treat pulmonary arterial hypertension. <b>Check this.</b> The better-known fact is the opposite: 5-HT₂B <i>agonists</i> (fenfluramine, pergolide) caused heart-valve damage and pulmonary hypertension, and were withdrawn. Blocking this receptor is an experimental route, not a standard treatment.') +
    pb('<b>The only channel.</b> 5-HT₃ is the only ionotropic serotonin receptor, in the same Cys-loop family as the nicotinic receptor. It sits on vagal afferents and in the area postrema, the vomiting trigger zone, so chemotherapy-induced emesis responds to it.') +
    pb('<b>Serotonin syndrome.</b> SSRIs, MAO inhibitors, tramadol and linezolid together can give agitation, fever, clonus and hyperreflexia. The treatment is stopping the drugs, benzodiazepines and sometimes cyproheptadine (5-HT₂A blocker).') +
    pb('<b>SSRIs.</b> They block SERT and take 2 to 4 weeks to work because receptors and autoreceptors have to adapt.'),
    [Q('Which serotonin receptor is a ligand-gated ion channel?', ['5-HT₁A', '5-HT₂A', '5-HT₃', '5-HT₄'], 2, '5-HT₃ is a cation channel. All other serotonin receptors are G protein-coupled.'),
     Q('Triptans relieve migraine by acting on:', ['5-HT₃', '5-HT₁B/1D', '5-HT₂A', '5-HT₄'], 1, 'They are 5-HT₁B/1D agonists and constrict cranial vessels and reduce CGRP release.'),
     Q('Which drug is an antiemetic acting on a serotonin receptor?', ['Metoclopramide at D2 only', 'Ondansetron', 'Buspirone', 'Sumatriptan'], 1, 'Ondansetron is a 5-HT₃ antagonist.'),
     Q('A depressed patient on an SSRI is started on tramadol and later linezolid, and presents with fever, tremor, clonus and diarrhoea. The likely diagnosis is:', ['Neuroleptic malignant syndrome', 'Serotonin syndrome', 'Malignant hyperthermia', 'Cholinergic crisis'], 1, 'Combining serotonergic drugs gives serotonin syndrome, with clonus and hyperreflexia typical.', true)]),

  nsec(30, 'Neurotransmitter metabolites: MHPG, VMA, HVA, 5-HIAA',
    nlead('Each transmitter leaves a signature metabolite in urine or CSF. Match them and you can read a tumour or a brain.') +
    ntb(['Metabolite', 'From', 'What it tells you'], [
      ['MHPG', 'Noradrenaline (mainly CNS)', 'Noradrenergic turnover, CSF or urine'],
      ['VMA', 'Noradrenaline and adrenaline', 'Overall catecholamine production; raised in phaeochromocytoma and neuroblastoma'],
      ['HVA', 'Dopamine', 'Dopamine turnover (CSF or urine); low in Parkinson\'s disease, raised in neuroblastoma'],
      ['5-HIAA', 'Serotonin', 'Serotonin turnover; urine 24 h for carcinoid tumours']]) +
    pc('<b>The notes say each is "formed by MAO".</b> They are made by MAO and COMT together (section 20). MHPG, VMA and HVA each carry both a methyl group (COMT) and an oxidised side chain (MAO). Only 5-HIAA is MAO alone.') +
    pb('<b>Clinical tests.</b> Phaeochromocytoma: plasma free metanephrines (the most sensitive test) or 24 h urinary fractionated metanephrines and catecholamines. VMA is less sensitive and used less. Neuroblastoma (a child with an abdominal mass): urinary HVA and VMA are raised. Carcinoid tumours: urinary 5-HIAA.') +
    pb('<b>Pitfalls.</b> 5-HIAA is raised by bananas, walnuts, pineapple and avocado, so the patient avoids them before the test. VMA is affected by vanilla-containing foods and drugs such as levodopa and MAO inhibitors.') +
    pb('<b>Chain.</b> Dopamine → noradrenaline → adrenaline. A tumour producing mainly dopamine gives a high HVA with a lower VMA.'),
    [Q('Which metabolite is a marker of serotonin turnover?', ['HVA', 'VMA', '5-HIAA', 'MHPG'], 2, '5-HIAA is the end-product of serotonin.'),
     Q('A 3-year-old has an abdominal mass and raised urinary HVA and VMA. The most likely diagnosis is:', ['Phaeochromocytoma', 'Neuroblastoma', 'Carcinoid tumour', 'Hepatoblastoma'], 1, 'Neuroblastoma arises from sympathetic neuroblasts and secretes dopamine and noradrenaline metabolites.'),
     Q('Which test is the most sensitive for phaeochromocytoma?', ['Urinary 5-HIAA', 'Plasma free metanephrines', 'Urinary HVA', 'Serum chromogranin only'], 1, 'Metanephrines are made continuously inside the tumour cells, so plasma free metanephrines are more sensitive than bursts of catecholamines.'),
     Q('A patient with flushing and diarrhoea has a 24 h urinary 5-HIAA that is high. Before accepting the result, which dietary history matters?', ['A high-protein meal with beef', 'Bananas, walnuts, pineapple or avocado in the last days', 'Fasting', 'Milk'], 1, 'Serotonin-rich foods raise urinary 5-HIAA and can mimic carcinoid.', true)]),

  nsec(31, 'Glutamate in the central nervous system',
    nlead('Glutamate is the main excitatory transmitter of the brain, and also its main route to harm.') +
    pn('<b>Excitation.</b> Glutamate acts on ionotropic receptors (NMDA, AMPA) to let in Na⁺ and Ca²⁺. This causes an EPSP, depolarisation and signal propagation.') +
    pn('<b>Plasticity.</b> Glutamate underlies long-term potentiation (LTP), the strengthening of synapses after repeated activity (learning and memory), and long-term depression (LTD), weakening of synapses.') +
    pn('<b>Metabolism.</b> Glutamate is the precursor of GABA (via glutamate decarboxylase) and is converted to α-ketoglutarate to enter the TCA cycle in neurons and astrocytes.') +
    pn('<b>Excitotoxicity.</b> Too much glutamate over-activates NMDA receptors. Ca²⁺ floods in, enzymes and mitochondria are damaged and neurons die. It underlies stroke, trauma and several neurodegenerative diseases.') +
    pn('Metabotropic receptors (mGluRs) regulate release. Glutamate is used in the cortex, hippocampus, basal ganglia and cerebellum.') +
    nflow([['Neuron releases glutamate', ''], ['Astrocyte takes it up', 'EAAT1/2 (GLAST, GLT-1), driven by the Na⁺ gradient'], ['Glutamine synthetase', 'Glutamate + NH₃ + ATP → glutamine'], ['Glutamine released to the neuron', ''], ['Phosphate-activated glutaminase', 'Glutamine → glutamate'], ['Repacked by VGLUT', '']]) +
    pb('<b>This is the glutamate–glutamine cycle (Pool Q101).</b> Released glutamate is not broken down in the cleft. Astrocytes take most of it up at the expense of the Na⁺ gradient, convert it to glutamine, and the glutamine is recycled to neurons. Glutamine synthetase also detoxifies brain ammonia. In liver failure astrocytes swell with glutamine and this contributes to hepatic encephalopathy.') +
    pb('<b>Disease links.</b> Excess glutamate: ischaemic stroke, epilepsy, traumatic brain injury. Riluzole (reduces glutamate release) is used in ALS. Domoic acid, a kainate agonist, causes amnesic shellfish poisoning. Glutamate cannot cross the blood–brain barrier, so dietary glutamate does not reach neurons.'),
    [Q('Which cell takes up most of the glutamate released at synapses?', ['The presynaptic neuron only', 'Astrocytes, driven by the Na⁺ gradient', 'Microglia', 'Oligodendrocytes'], 1, 'Astrocytes take up glutamate by EAATs, which depend on the Na⁺ gradient.'),
     Q('The product of glutamine synthetase is:', ['GABA', 'α-Ketoglutarate', 'Glutamine', 'Aspartate'], 2, 'Glutamate + NH₃ + ATP → glutamine. It also detoxifies ammonia.'),
     Q('Which statement about released glutamate is correct?', ['It is broken down in the cleft by glutamate dehydrogenase', 'It is recycled to neurons as glutamine', 'It is excreted into blood', 'It is reabsorbed as glutamate only by the postsynaptic neuron'], 1, 'The glutamate–glutamine cycle returns it to neurons as glutamine (Pool Q101).'),
     Q('After a stroke, glutamate accumulates and neurons die from Ca²⁺ overload. Which receptor mediates most of the Ca²⁺ entry?', ['GABA<sub>A</sub>', 'NMDA receptor', 'M1 receptor', 'Nicotinic receptor of muscle'], 1, 'NMDA receptors have high Ca²⁺ permeability. Overactivation is the core of excitotoxicity.', true)]),

  nsec(32, 'The glutamatergic synapse',
    nlead('Presynaptic terminal, a very narrow cleft, a postsynaptic density full of receptors, and an astrocyte wrapped around the outside.') +
    ntb(['Part', 'What happens'], [
      ['Presynaptic terminal', 'Action potential opens Ca²⁺ channels; glutamate stored in vesicles (filled by VGLUT) is released by exocytosis'],
      ['Cleft', 'Glutamate diffuses across in about a millisecond'],
      ['Postsynaptic membrane', 'AMPA receptors: Na⁺ in, fast EPSP. NMDA receptors: Na⁺ and Ca²⁺ in, slow EPSP, key for plasticity'],
      ['Astrocyte', 'Takes up glutamate and converts it to glutamine']]) +
    pn('If depolarisation reaches threshold in the postsynaptic neuron it fires an action potential. The signal ends by reuptake into the presynaptic terminal and glial cells and degradation (see the check below).') +
    pc('<b>Check this.</b> Glutamate is not broken down in the cleft. Its removal is by uptake (EAAT transporters), mainly into astrocytes, and the cell then converts it to glutamine. No enzyme in the cleft destroys it.') +
    pb('<b>The NMDA receptor is a coincidence detector.</b> At rest Mg²⁺ plugs its pore. Glutamate must bind <i>and</i> the postsynaptic cell must already be depolarised (by AMPA receptors, from other inputs) to push Mg²⁺ out. Only then Ca²⁺ flows in.') +
    pb('<b>LTP.</b> Ca²⁺ through NMDA receptors activates CaMKII, which phosphorylates AMPA receptors and inserts more of them into the membrane. The same input now gives a larger EPSP. Modest Ca²⁺ activates calcineurin instead, removes AMPA receptors and gives LTD.') +
    pb('<b>Tripartite synapse.</b> The astrocyte is a full partner: it clears glutamate, supplies glutamine, and releases its own signals. The postsynaptic density is organised by scaffolds such as PSD-95.'),
    [Q('At a glutamatergic synapse, fast EPSPs are due mainly to:', ['NMDA receptors', 'AMPA receptors', 'GABA<sub>A</sub> receptors', 'mGluR1'], 1, 'AMPA receptors open quickly and give the fast Na⁺ current. NMDA receptors are slower and voltage-dependent.'),
     Q('Which structure removes Mg²⁺ block from the NMDA receptor?', ['Glutamate binding alone', 'Depolarisation of the postsynaptic membrane together with glutamate binding', 'Reuptake of glutamate', 'A fall in Ca²⁺'], 1, 'Depolarisation (often by AMPA receptors) expels Mg²⁺. That is why NMDA receptors detect coincident activity.'),
     Q('What is the main molecular step of LTP?', ['More AMPA receptors in the postsynaptic membrane after Ca²⁺ and CaMKII activation', 'Loss of NMDA receptors', 'More GABA release', 'Fewer vesicles'], 0, 'Ca²⁺ through NMDA receptors activates CaMKII, which inserts and phosphorylates AMPA receptors.'),
     Q('The key difference between AMPA and NMDA receptors, apart from speed, is that NMDA receptors:', ['Conduct only Cl⁻', 'Are voltage-dependent through Mg²⁺ block and conduct Ca²⁺', 'Are metabotropic', 'Do not need glutamate'], 1, 'The Mg²⁺ block makes NMDA receptors voltage-dependent and the open channel is highly Ca²⁺-permeable.', true)]),

  nsec(33, 'Glutamate receptors',
    nlead('Three ionotropic families (AMPA, kainate, NMDA) and three groups of metabotropic receptors.') +
    ntb(['Receptor', 'Type', 'Ions or G protein', 'Notes'], [
      ['AMPA', 'Ionotropic', 'Na⁺ (K⁺ out)', 'Fast excitation. Ca²⁺-impermeable if it contains edited GluA2'],
      ['Kainate', 'Ionotropic', 'Na⁺, K⁺', 'Modulates transmission. Domoic acid is an agonist'],
      ['NMDA', 'Ionotropic', 'Na⁺, Ca²⁺ in; K⁺ out', 'Ligand- and voltage-gated; needs glycine or D-serine as co-agonist; Mg²⁺ block at rest'],
      ['Group I mGluR (1, 5)', 'Metabotropic', 'G<sub>q</sub>', 'Postsynaptic, release Ca²⁺'],
      ['Group II mGluR (2, 3)', 'Metabotropic', 'G<sub>i</sub>', 'Pre- and postsynaptic, lower release'],
      ['Group III mGluR (4, 6, 7, 8)', 'Metabotropic', 'G<sub>i</sub>', 'Mostly presynaptic, lower release']]) +
    pn('NMDA receptors need glutamate binding and depolarisation. Calcium entry through them drives LTP. mGluRs modulate transmitter release and neuronal excitability.') +
    pb('<b>NMDA blockers.</b> Ketamine, phencyclidine (PCP) and memantine plug the open channel (use-dependent block). Ketamine gives dissociative anaesthesia and a rapid antidepressant effect. Memantine is used in moderate to severe Alzheimer\'s disease. Dextromethorphan is a weaker blocker.') +
    pb('<b>Co-agonist.</b> NMDA receptors need glycine (or D-serine) at the GluN1 subunit and glutamate at GluN2. Anti-NMDA receptor encephalitis is an autoimmune disease with psychosis, seizures and movement disorder, often with an ovarian teratoma.') +
    pb('<b>RNA editing.</b> The GluA2 subunit of AMPA receptors is edited (Q to R), which makes the channel Ca²⁺-impermeable. Loss of editing contributes to excitotoxicity in ALS.') +
    pb('<b>Structure.</b> Ionotropic glutamate receptors are tetramers, unlike the pentameric Cys-loop receptors.'),
    [Q('Which glutamate receptor needs both ligand and depolarisation, and is Ca²⁺-permeable?', ['AMPA', 'Kainate', 'NMDA', 'mGluR2'], 2, 'NMDA receptors are voltage-dependent through the Mg²⁺ block.'),
     Q('Group II and III mGluRs signal through:', ['G<sub>q</sub>', 'G<sub>i</sub>', 'G<sub>s</sub>', 'Ion channel opening'], 1, 'They are G<sub>i</sub>-coupled and reduce transmitter release.'),
     Q('Memantine, used in Alzheimer\'s disease, acts as:', ['An AMPA agonist', 'A use-dependent NMDA channel blocker', 'A GABA<sub>A</sub> modulator', 'A cholinesterase inhibitor'], 1, 'It enters and blocks the open NMDA channel and limits excitotoxic Ca²⁺ entry.'),
     Q('A young woman has psychosis, seizures, dyskinesias and an ovarian teratoma. Antibodies are directed against which receptor?', ['Muscle nicotinic receptor', 'NMDA receptor (GluN1)', 'GABA<sub>B</sub> receptor', 'Muscarinic M1'], 1, 'Anti-NMDA receptor encephalitis is associated with ovarian teratoma.', true)]),

  nsec(34, 'GABAergic neurotransmission',
    nlead('GABA is made from glutamate in one step and is the main brake of the brain.') +
    nflow([['α-Ketoglutarate', 'From the TCA cycle'], ['Glutamate', 'Transaminase or glutamate dehydrogenase'], ['GABA', 'Glutamate decarboxylase (GAD). PLP (vitamin B₆)'], ['Vesicles', 'VGAT'], ['Release, then reuptake', 'GAT-1 in neurons and astrocytes'], ['Succinic semialdehyde', 'GABA transaminase (GABA-T), PLP; takes the amino group to α-ketoglutarate'], ['Succinate', 'Succinic semialdehyde dehydrogenase; into the TCA cycle']]) +
    pn('<b>Receptors.</b> GABA<sub>A</sub> receptors are ligand-gated Cl⁻ channels: Cl⁻ enters, the membrane hyperpolarises and the neuron is less likely to fire. GABA<sub>B</sub> receptors are G protein-coupled and inhibit transmitter release and open K⁺ channels. Reuptake by transporters into the presynaptic neuron and glia terminates the signal. GABA-T converts GABA back toward glutamate. GABAergic interneurons shape the activity of networks. The balance between excitation and inhibition is essential for normal brain function.') +
    pn('<b>The GABA shunt</b> is a short route that bypasses part of the TCA cycle: α-ketoglutarate → glutamate → GABA → succinic semialdehyde → succinate.') +
    pc('<b>Pool Q on the "GABA shunt".</b> The intended answer is "ketoglutarate–glutamate–GABA–succinate semialdehyde–succinyl-CoA", but the shunt goes on to <b>succinate</b>, not succinyl-CoA. It bypasses α-ketoglutarate dehydrogenase and succinyl-CoA synthetase, so no GTP is made. Pick the option that matches the sequence best.') +
    pb('<b>Drugs.</b> Vigabatrin irreversibly blocks GABA-T (epilepsy). Tiagabine blocks GAT-1. Baclofen is a GABA<sub>B</sub> agonist (spasticity). Valproate raises GABA. Benzodiazepines and barbiturates act at GABA<sub>A</sub> (section 35).') +
    pb('<b>Vitamin B₆.</b> GAD and GABA-T both need PLP. Isoniazid depletes PLP and can cause seizures, treated with pyridoxine. Pyridoxine dependency is a rare cause of neonatal seizures.') +
    pb('<b>Why Cl⁻ is inhibitory.</b> Mature neurons pump Cl⁻ out through KCC2, so E<sub>Cl</sub> is near −70 mV. In newborn neurons NKCC1 keeps Cl⁻ high and GABA can be excitatory; this is one reason neonatal seizures respond poorly to benzodiazepines.'),
    [Q('GABA is synthesised from:', ['Glutamine directly', 'Glutamate by glutamate decarboxylase', 'α-Ketoglutarate directly', 'Aspartate'], 1, 'GAD decarboxylates glutamate to GABA, using PLP.'),
     Q('Which statement about GABA<sub>A</sub> receptors is correct?', ['They are G protein-coupled', 'They are Cl⁻ channels that hyperpolarise the neuron', 'They are Na⁺ channels', 'They are blocked by benzodiazepines'], 1, 'GABA<sub>A</sub> receptors are ligand-gated Cl⁻ channels. Benzodiazepines enhance them.'),
     Q('Vigabatrin works by:', ['Blocking GAD', 'Irreversibly inhibiting GABA transaminase', 'Activating GABA<sub>B</sub>', 'Blocking VGAT'], 1, 'GABA-T inhibition raises brain GABA.'),
     Q('A TB patient on isoniazid develops seizures. Which vitamin deficiency explains this, and why?', ['Vitamin B₆, because GAD needs PLP and GABA falls', 'Vitamin B₁₂, because of methylmalonyl-CoA', 'Vitamin C, because of DBH', 'Folate, because of PNMT'], 0, 'Isoniazid depletes PLP. GAD is PLP-dependent, so less GABA is made.', true)]),

  nsec(35, 'The GABA<sub>A</sub> receptor',
    nlead('A chloride channel built from five subunits, with sites for GABA and for a surprising number of drugs.') +
    pn('<b>Structure.</b> A pentamer around a central pore. Subunit families α, β, γ, δ, ε, θ, π and ρ combine to give many subtypes. The most common in the CNS is two α, two β and one γ subunit.') +
    pn('<b>Action.</b> GABA binding opens the pore, Cl⁻ enters, the membrane hyperpolarises, giving a rapid, short inhibitory postsynaptic potential (IPSP).') +
    pn('<b>Modulation.</b> Benzodiazepines are positive allosteric modulators that increase the frequency of channel opening; certain neurosteroids reduce the effect. Synaptic receptors give brief (phasic) inhibition; extrasynaptic receptors respond to ambient GABA (tonic inhibition).') +
    ntb(['Ligand', 'Site', 'Effect'], [
      ['GABA', 'β/α interface', 'Opens channel'],
      ['Benzodiazepines (diazepam)', 'α/γ interface', 'More frequent opening. Need GABA'],
      ['Barbiturates (phenobarbital)', 'β subunit region', 'Longer opening. At high dose open the channel without GABA'],
      ['Neurosteroids (allopregnanolone), propofol, etomidate, volatile anaesthetics', 'Transmembrane domains', 'Enhance'],
      ['Flumazenil', 'Benzodiazepine site', 'Competitive antagonist (antidote)'],
      ['Picrotoxin, bicuculline', 'Pore, or GABA site', 'Block; cause seizures']]) +
    pc('<b>Neurosteroids.</b> The notes say certain neurosteroids reduce GABA action. True for pregnenolone sulfate, but allopregnanolone (and the drug brexanolone for postpartum depression) <i>enhances</i> it.') +
    pb('<b>Why benzodiazepines are safer than barbiturates.</b> Benzodiazepines can only increase the effect of GABA that is already released, so there is a ceiling to their effect. Barbiturates can open the channel by themselves, so overdose causes respiratory failure. Alcohol adds to both. Dependence and withdrawal (seizures) are the long-term risks.') +
    pb('<b>Subtypes and effects.</b> α1 sedation, α2 and α3 anxiolysis, α5 memory. Tonic inhibition uses δ-containing receptors, which are extrasynaptic and sensitive to ethanol and neurosteroids.'),
    [Q('Benzodiazepines act on the GABA<sub>A</sub> receptor to:', ['Open the channel without GABA', 'Increase the frequency of channel opening when GABA is present', 'Block the pore', 'Reduce Cl⁻ entry'], 1, 'They are positive allosteric modulators and need GABA.'),
     Q('Why is barbiturate overdose more dangerous than benzodiazepine overdose?', ['Barbiturates block the receptor', 'Barbiturates can open the channel directly at high dose', 'Benzodiazepines are more lipid soluble', 'Barbiturates are antagonists of flumazenil'], 1, 'Barbiturates directly gate the channel, so there is no ceiling effect.'),
     Q('Which drug reverses a benzodiazepine overdose?', ['Naloxone', 'Flumazenil', 'Atropine', 'Pralidoxime'], 1, 'Flumazenil competitively blocks the benzodiazepine site.'),
     Q('A patient on long-term diazepam stops it suddenly and has a seizure. What is the best explanation?', ['Too much GABA activity', 'Loss of the enhanced GABA<sub>A</sub> effect after receptor adaptation, so excitation dominates', 'Excess dopamine', 'Excess ACh'], 1, 'With chronic use GABA<sub>A</sub> receptors adapt. When the drug stops, inhibition is lost and seizures can occur.', true)]),

  nsec(36, 'Purinergic neurotransmission',
    nlead('ATP is not only fuel. Released outside the cell, ATP and its breakdown product adenosine are signals.') +
    nflow([['ATP released', 'By neurons, astrocytes and damaged cells; co-released with other transmitters'], ['Ectonucleotidases', 'ATP → ADP → AMP → adenosine'], ['P2 receptors respond to ATP/ADP', 'P2X channels, P2Y G protein-coupled'], ['P1 receptors respond to adenosine', 'A1, A2A, A2B, A3 (all G protein-coupled)']]) +
    ntb(['Receptor', 'Type', 'Notes'], [
      ['P1: A1', 'G<sub>i</sub>', 'Inhibitory, slows heart (AV node), sleepiness'],
      ['P1: A2A', 'G<sub>s</sub>', 'Vasodilation, basal ganglia, arousal'],
      ['P1: A2B, A3', 'G<sub>s</sub>, G<sub>i</sub>', 'Mast cells, inflammation'],
      ['P2X', 'Ligand-gated cation channel', 'Na⁺ and Ca²⁺ in; pain, microglia'],
      ['P2Y', 'G protein-coupled', 'Respond to ATP, ADP, UTP, UDP']]) +
    pn('Purines modulate release of glutamate, GABA and ACh, can act as co-transmitters, drive neuroinflammation through glia (cytokine release, microglial activation), change vascular tone (adenosine is a vasodilator) and contribute to synaptic plasticity.') +
    pb('<b>Link to haemostasis.</b> Platelets use P2Y₁₂ (G<sub>i</sub>) for ADP. Clopidogrel, prasugrel and ticagrelor block it. This is the same receptor family as in this section, and in Block IV you will meet it again.') +
    pb('<b>Caffeine and sleep.</b> Adenosine accumulates when ATP is consumed during wakefulness and acts on A1 and A2A receptors to build sleep pressure. Caffeine and theophylline block A1 and A2A receptors, so we feel awake.') +
    pb('<b>Drugs.</b> IV adenosine (half-life a few seconds) stops supraventricular tachycardia by acting on A1 receptors at the AV node. Dipyridamole blocks adenosine uptake. Regadenoson (A2A agonist) is used for cardiac stress testing. P2X3 antagonists are used for chronic cough. P2X7 activation in microglia releases IL-1β.'),
    [Q('Which enzymes convert ATP to adenosine outside the cell?', ['Phosphodiesterases', 'Ectonucleotidases', 'Adenylyl cyclases', 'Kinases'], 1, 'Ectonucleotidases (CD39 and CD73) remove phosphates sequentially.'),
     Q('P2X receptors are:', ['G protein-coupled', 'Ligand-gated cation channels', 'Adenosine receptors', 'Tyrosine kinases'], 1, 'P2X receptors are ATP-gated cation channels. P2Y receptors are GPCRs.'),
     Q('Caffeine promotes wakefulness by:', ['Blocking adenosine receptors', 'Activating GABA<sub>A</sub> receptors', 'Blocking nicotinic receptors', 'Blocking dopamine reuptake only'], 0, 'Caffeine is an A1 and A2A antagonist.'),
     Q('A drug used to stop supraventricular tachycardia acts on which receptor and has what duration?', ['A1, a few seconds', 'β₁, hours', 'M2, days', 'P2Y₁₂, hours'], 0, 'IV adenosine acts on A1 receptors, opens GIRK channels in the AV node and is cleared in seconds.', true)]),
];
