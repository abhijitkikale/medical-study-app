import { pn, pb, pc, nlead, nul, nsrc, ntb, nflow, Q, nsec } from './neurolib.js';

export const NS3 = [
  nsec(19, 'Reuptake of catecholamines',
    nlead('The main way a catecholamine signal ends is by being pumped back into the terminal that released it.') +
    ntb(['Transporter', 'Substrate', 'Driven by'], [
      ['DAT (dopamine transporter)', 'Dopamine', 'Na⁺ (and Cl⁻) gradient, built by the Na⁺/K⁺-ATPase'],
      ['NET (noradrenaline transporter)', 'Noradrenaline, also adrenaline and dopamine', 'Na⁺ gradient'],
      ['SERT (serotonin transporter)', 'Serotonin', 'Na⁺ gradient']]) +
    pn('Reuptake terminates the signal, so receptors are not stimulated continuously. It recycles the transmitter, which can be repacked into vesicles or broken down. The transporters are regulated and are the target of many drugs.') +
    pn('Adrenaline reuptake is less studied. NET is presumed to take it up, but most adrenaline is cleared from blood.') +
    pn('SSRIs and tricyclic antidepressants raise transmitter levels by blocking reuptake.') +
    pb('<b>Uptake-1 and uptake-2.</b> Uptake-1 is the neuronal NET and takes up most released noradrenaline. Uptake-2 is a low-affinity, high-capacity system in non-neuronal cells (heart muscle, liver, smooth muscle: OCT3). It is the main clearance route for circulating adrenaline.') +
    pb('<b>Drugs.</b> Cocaine blocks DAT, NET and SERT. Methylphenidate blocks DAT. Amphetamine enters through DAT and NET and makes them run backwards, releasing amines. Tricyclics block NET and SERT. SSRIs (fluoxetine, sertraline) block SERT. SNRIs (venlafaxine) block SERT and NET. Bupropion blocks DAT and NET.') +
    pb('In the striatum DAT is the main route of dopamine clearance. In the prefrontal cortex DAT is sparse, so NET and COMT do more of the work.'),
    [Q('Reuptake of dopamine by DAT depends on:', ['ATP hydrolysis by DAT', 'The Na⁺ gradient', 'The vesicle pH gradient', 'The K⁺ gradient only'], 1, 'DAT is a Na⁺-coupled symporter, secondary active transport.'),
     Q('Which drug blocks DAT, NET and SERT?', ['Fluoxetine', 'Cocaine', 'Reserpine', 'Selegiline'], 1, 'Cocaine blocks all three. Fluoxetine blocks only SERT.'),
     Q('Amphetamine raises synaptic dopamine because it:', ['Blocks MAO only', 'Enters through DAT and reverses the transporter, releasing dopamine', 'Blocks D2 receptors', 'Inhibits tyrosine hydroxylase'], 1, 'It is a substrate of DAT and VMAT2 and causes reverse transport, so dopamine and noradrenaline spill out.'),
     Q('Which transporter takes up most circulating adrenaline in tissues?', ['DAT', 'SERT', 'Uptake-2 (extraneuronal)', 'VMAT2'], 2, 'Uptake-2 (OCT/EMT) in non-neuronal cells clears circulating adrenaline, followed by COMT.', true)]),

  nsec(20, 'Breaking down catecholamines: MAO, COMT and the metabolites',
    nlead('Two enzymes, in either order, give every urinary metabolite you will be asked to recognise.') +
    pn('<b>MAO</b> (monoamine oxidase) is on the outer mitochondrial membrane. It removes the amine group (oxidative deamination), producing an aldehyde, NH₃ and H₂O₂. <b>COMT</b> (catechol-O-methyltransferase) puts a methyl group on the catechol ring (from SAM). COMT is in the CNS and in peripheral tissues.') +
    ntb(['Parent', 'MAO first', 'COMT first', 'End product (both)'], [
      ['Dopamine', 'DOPAC', '3-methoxytyramine (3-MT)', 'HVA (homovanillic acid)'],
      ['Noradrenaline', 'DHPG in the CNS, DHMA outside', 'Normetanephrine', 'MHPG (CNS), VMA (outside)'],
      ['Adrenaline', 'DHMA', 'Metanephrine', 'VMA (vanillylmandelic acid)'],
      ['Serotonin', '5-HIAA', '—', '5-HIAA']]) +
    pc('<b>The notes put metanephrine under MAO for adrenaline.</b> This is wrong. Metanephrine is the <b>COMT</b> product (the methylated amine). MAO acting on adrenaline gives DHMA (3,4-dihydroxymandelic acid), and COMT then turns that into VMA.') +
    pb('<b>Two isoforms.</b> MAO-A prefers serotonin and noradrenaline (inhibited by moclobemide) and dominates in the gut, so MAO-A inhibitors cause the "cheese reaction": tyramine in cheese and wine is no longer broken down, releases noradrenaline and gives hypertensive crisis. MAO-B prefers dopamine and phenylethylamine (inhibited by selegiline, rasagiline, safinamide), used in Parkinson\'s disease.') +
    pb('<b>Testing.</b> Plasma free metanephrines (or 24 h urinary fractionated metanephrines) are the best test for phaeochromocytoma. Urinary VMA and HVA are raised in neuroblastoma. Section 30 gives the tests.'),
    [Q('Which metabolite is made by COMT alone from adrenaline?', ['DHMA', 'Metanephrine', 'VMA', 'DOPAC'], 1, 'Metanephrine is the O-methylated adrenaline. VMA needs both enzymes.'),
     Q('Which statement is correct?', ['MAO is a methyltransferase using SAM', 'COMT is a methyltransferase using SAM', 'COMT is in the outer mitochondrial membrane only', 'MAO acts only outside the nervous system'], 1, 'COMT uses SAM to put a methyl group on the catechol ring. MAO is a flavin-dependent oxidase.'),
     Q('The final urinary product of dopamine is:', ['VMA', 'HVA', '5-HIAA', 'MHPG'], 1, 'Dopamine → DOPAC or 3-MT → HVA.'),
     Q('A patient on an MAO-A inhibitor eats mature cheese and develops a severe headache and blood pressure 240/130. What explains this?', ['Tyramine is not broken down in the gut and releases noradrenaline from nerve terminals', 'Cheese contains dopamine that blocks COMT', 'Cheese contains reserpine', 'Cheese inhibits VMAT2'], 0, 'Tyramine normally destroyed by gut MAO-A enters the circulation and displaces noradrenaline from vesicles.', true)]),

  nsec(21, 'Noradrenaline and adrenaline: from nerve terminal and adrenal medulla',
    nlead('The same chemistry, two places: noradrenaline is a local nerve signal, adrenaline is a hormone.') +
    ntb(['', 'Sympathetic nerve terminal', 'Adrenal medulla'], [
      ['Made', 'Noradrenaline, from tyrosine, by DBH', 'Adrenaline, by PNMT from noradrenaline'],
      ['Stored', 'Vesicles, via VMAT2', 'Chromaffin granules, via VMAT'],
      ['Released by', 'Nerve action potential; Ca²⁺-triggered exocytosis into the cleft', 'Preganglionic ACh (nicotinic) stress signal; exocytosis into the blood'],
      ['Cleared', 'Uptake-1 (NET)', 'Uptake-2 in tissues'],
      ['Broken down', 'MAO and COMT', 'MAO and COMT']]) +
    pn('Stress or sympathetic activation stimulates the adrenal medulla and adrenaline enters the bloodstream directly rather than a synaptic cleft. Both catecholamines are finally inactivated by MAO and COMT.') +
    pb('<b>The adrenal medulla is a modified ganglion.</b> Chromaffin cells are post-ganglionic sympathetic neurons without axons. They are driven by preganglionic cholinergic neurons through nicotinic receptors (NN). Secretion is about 80% adrenaline and 20% noradrenaline.') +
    pb('<b>Cortisol feeds PNMT.</b> Blood from the adrenal cortex drains through the medulla and cortisol induces PNMT, so stress hormones are linked.') +
    pb('<b>Co-transmitters.</b> Sympathetic nerves also release ATP and neuropeptide Y. Noradrenaline acts back on presynaptic α₂ receptors to inhibit its own release (negative feedback).') +
    pb('<b>Tumours.</b> A phaeochromocytoma (adrenal medulla) or paraganglioma releases catecholamines in bursts: headache, sweating, palpitations, hypertension. The "10% tumour" rule is old; many are hereditary (VHL, RET, NF1, SDHx).'),
    [Q('Adrenaline reaches its targets mainly by:', ['Release into a synaptic cleft', 'Release into the blood from the adrenal medulla', 'Axonal transport', 'Gap junctions'], 1, 'Chromaffin cells release it into the bloodstream, so adrenaline is a hormone.'),
     Q('What stimulates release from the adrenal medulla?', ['Preganglionic ACh acting on nicotinic receptors', 'ACTH directly', 'Dopamine', 'Glutamate'], 0, 'Splanchnic preganglionic neurons release ACh onto nicotinic receptors of the chromaffin cells.'),
     Q('Which enzyme is present in adrenal medullary cells but not in most sympathetic neurons?', ['DBH', 'PNMT', 'AADC', 'MAO'], 1, 'PNMT turns noradrenaline into adrenaline, and it is mostly confined to chromaffin cells.'),
     Q('Which statement about presynaptic α₂ receptors on sympathetic terminals is correct?', ['They increase noradrenaline release', 'They inhibit noradrenaline release (negative feedback)', 'They make adrenaline', 'They take up noradrenaline'], 1, 'α₂ is G<sub>i</sub>-coupled and the autoreceptor lowers further release.', true)]),

  nsec(22, 'Degradation of noradrenaline and adrenaline',
    nlead('Follow the molecule through the two enzymes and you arrive at VMA in the urine.') +
    nflow([['Noradrenaline', ''], ['MAO', 'Oxidative deamination (aldehyde)'], ['DHPG', 'Reduced in the CNS; in the periphery the aldehyde is oxidised to DHMA'], ['COMT adds a methyl group', ''], ['MHPG (CNS) or VMA (periphery)', 'The liver makes VMA, most of what appears in urine']]) +
    pn('<b>Noradrenaline.</b> MAO in the outer mitochondrial membrane deaminates noradrenaline to 3,4-dihydroxyphenylglycol (DHPG), which is converted to MHPG. COMT also methylates noradrenaline directly to normetanephrine.') +
    pn('<b>Adrenaline.</b> COMT methylates adrenaline to metanephrine. MAO deaminates it as well.') +
    pc('<b>The notes say MAO makes metanephrine from adrenaline.</b> It does not (see section 20). COMT makes metanephrine. MAO acting on adrenaline, or on metanephrine, gives DHMA then VMA.') +
    pb('<b>Why two end products.</b> Noradrenaline in the brain mostly goes to MHPG (CSF and urine). Peripheral noradrenaline and adrenaline mostly go through the aldehyde to the acid and to VMA, which is why VMA is the main urinary metabolite. MHPG and VMA are then conjugated (sulfate or glucuronide).') +
    pb('<b>Where it happens.</b> MAO is inside the neuron, protecting the cytosol from amines that leak from vesicles. COMT acts in the target tissue and liver after uptake-2.') +
    pb('<b>Drug links.</b> MAO inhibitors raise noradrenaline and serotonin and treat depression and Parkinson\'s disease. COMT inhibitors (entacapone) extend the action of levodopa.'),
    [Q('The enzymatic route from noradrenaline to normetanephrine uses:', ['MAO', 'COMT', 'PNMT', 'AADC'], 1, 'COMT methylates the catechol ring.'),
     Q('Which is the main end-product of peripheral noradrenaline and adrenaline in urine?', ['MHPG', 'VMA', 'HVA', '5-HIAA'], 1, 'VMA is the main peripheral end-product. MHPG is mainly central.'),
     Q('Where is MAO located?', ['Cytosol', 'Outer mitochondrial membrane', 'Synaptic cleft', 'Inside vesicles'], 1, 'MAO sits on the outer mitochondrial membrane.'),
     Q('Why does a drug that blocks COMT lengthen the effect of levodopa?', ['It increases tyrosine hydroxylase', 'It stops levodopa being methylated to 3-O-methyldopa in the periphery', 'It blocks AADC', 'It opens the blood–brain barrier'], 1, 'COMT turns levodopa into 3-O-methyldopa. Blocking it leaves more levodopa available to cross into the brain.', true)]),

  nsec(23, 'Adrenergic receptors: signals and functions',
    nlead('Five receptors, three G proteins. If you remember which G protein each uses, the effects follow.') +
    ntb(['Receptor', 'G protein', 'Second messenger', 'Main effects'], [
      ['α₁', 'G<sub>q</sub>', 'PLC → IP₃ (Ca²⁺ up) and DAG (PKC)', 'Vasoconstriction (BP up), mydriasis, smooth muscle contraction in gut sphincters and bladder neck'],
      ['α₂', 'G<sub>i</sub>', 'Adenylyl cyclase inhibited, cAMP down; K⁺ channels open', 'Less noradrenaline release, less insulin release, lower sympathetic outflow from the brainstem'],
      ['β₁', 'G<sub>s</sub>', 'Adenylyl cyclase up, cAMP up, PKA', 'Heart: faster, stronger, faster conduction. Kidney: renin release'],
      ['β₂', 'G<sub>s</sub>', 'cAMP up, PKA', 'Bronchodilation, vasodilation in skeletal muscle, liver and muscle glycogenolysis, gut relaxation'],
      ['β₃', 'G<sub>s</sub>', 'cAMP up, PKA', 'Lipolysis in fat, heat in brown fat']]) +
    pn('Activation of α₁ raises intracellular Ca²⁺ and activates PKC. α₂ also opens K⁺ channels so the cell hyperpolarises. β receptors raise cAMP and PKA phosphorylates many proteins.') +
    pb('<b>Order of potency.</b> At α receptors adrenaline ≥ noradrenaline ≫ isoprenaline. At β receptors isoprenaline > adrenaline > noradrenaline (at β₂, adrenaline is much stronger than noradrenaline). This is why noradrenaline raises blood pressure with a reflex fall in heart rate, while adrenaline raises the heart rate and can lower diastolic pressure.') +
    pb('<b>What PKA does in the heart.</b> It phosphorylates L-type Ca²⁺ channels (more Ca²⁺ in), phospholamban (faster SERCA, faster relaxation), troponin I (faster off-rate) and RyR2. Contraction is stronger and relaxation is quicker.') +
    pb('Dose and receptor: low doses of adrenaline favour β₂ (vasodilation in muscle); high doses add α₁ (vasoconstriction).'),
    [Q('Which receptor works through G<sub>q</sub>, IP₃ and DAG?', ['β₁', 'α₁', 'α₂', 'β₂'], 1, 'α₁ is the G<sub>q</sub>-coupled adrenergic receptor.'),
     Q('Which effect is mediated by β₂ receptors?', ['Increased heart contractility', 'Bronchodilation', 'Pupil dilation', 'Renin inhibition'], 1, 'β₂: bronchial smooth muscle relaxes. β₁ is the cardiac receptor.'),
     Q('Presynaptic α₂ activation:', ['Raises cAMP', 'Lowers cAMP and reduces noradrenaline release', 'Opens Na⁺ channels', 'Activates PLC'], 1, 'α₂ is G<sub>i</sub>-coupled, so cAMP falls and release is inhibited.'),
     Q('A patient with anaphylaxis is given adrenaline. Which mix of receptor effects explains the benefit?', ['α₁ vasoconstriction (BP up), β₂ bronchodilation, β₁ raised cardiac output', 'α₂ and M3', 'β₃ and D2', 'α₁ and β₂ vasodilation only'], 0, 'α₁ restores blood pressure, β₂ opens the airways and also stabilises mast cells, β₁ supports cardiac output.', true)]),

  nsec(24, 'Adrenergic drugs: where pharmacology starts',
    nlead('If you know the receptor, you can predict the drug, the use and the side effect.') +
    ntb(['Drug', 'Action', 'Uses'], [
      ['Phenylephrine', 'α₁ agonist', 'Hypotension, nasal decongestant'],
      ['Clonidine', 'α₂ agonist (central)', 'Hypertension, ADHD, opioid withdrawal'],
      ['Isoprenaline (isoproterenol)', 'Non-selective β agonist', 'Bradycardia, acute bronchospasm'],
      ['Salbutamol (albuterol)', 'β₂ agonist', 'Asthma, COPD, exercise-induced bronchoconstriction'],
      ['Prazosin', 'α₁ antagonist', 'Hypertension, benign prostatic hyperplasia'],
      ['Yohimbine', 'α₂ antagonist', 'Erectile dysfunction (more noradrenaline release)'],
      ['Propranolol', 'Non-selective β blocker', 'Hypertension, angina, migraine, performance anxiety'],
      ['Metoprolol', 'β₁-selective blocker', 'Hypertension, angina, heart failure, atrial fibrillation']]) +
    pb('<b>Other drugs to know.</b> Dobutamine (β₁): acute heart failure. Dopamine: dose-dependent (low: D1 renal vasodilation; medium: β₁; high: α₁). Mirabegron (β₃): overactive bladder. Tamsulosin (α₁A): prostate. Carvedilol and labetalol: α₁ + β blockers. Adrenaline: anaphylaxis and cardiac arrest.') +
    pb('<b>Cautions.</b> Non-selective β blockers can trigger bronchospasm in asthma (β₂), hide the warning signs of hypoglycaemia in insulin-treated diabetes, and must not be stopped abruptly (rebound tachycardia and angina). Stopping clonidine suddenly gives rebound hypertension. α₁ blockers cause postural hypotension, so the first dose is taken lying down.') +
    pb('<b>Why β₁-selective drugs?</b> They help the heart while sparing the airways. Selectivity is lost at high doses.'),
    [Q('A drug selective for β₂ receptors, used in asthma, is:', ['Propranolol', 'Salbutamol', 'Metoprolol', 'Prazosin'], 1, 'Salbutamol (albuterol) is a β₂ agonist and relaxes bronchial smooth muscle.'),
     Q('Which drug is a centrally acting α₂ agonist?', ['Phenylephrine', 'Clonidine', 'Yohimbine', 'Prazosin'], 1, 'Clonidine lowers sympathetic outflow from the brainstem.'),
     Q('A hypertensive man with benign prostatic hyperplasia would benefit from which drug?', ['Propranolol', 'Prazosin (α₁ blocker)', 'Phenylephrine', 'Isoprenaline'], 1, 'α₁ blockade relaxes vascular and prostatic smooth muscle.'),
     Q('A patient with asthma and hypertension should avoid which drug?', ['Metoprolol at a low dose', 'Propranolol', 'Prazosin', 'Amlodipine'], 1, 'Non-selective β blockade of β₂ in bronchi can precipitate bronchospasm.', true)]),

  nsec(25, 'Heat from brown fat',
    nlead('Brown fat burns fuel without making ATP. The proton gradient leaks through UCP1 and the energy comes out as heat.') +
    nflow([['Cold', 'Sympathetic nervous system fires'], ['Noradrenaline on β-receptors of the brown adipocyte', ''], ['G<sub>s</sub> → adenylyl cyclase → cAMP', ''], ['PKA', 'Phosphorylates proteins including CREB'], ['Lipolysis and UCP1 gene expression', ''], ['UCP1 uncouples the respiratory chain from ATP synthase', 'Protons leak back into the matrix'], ['Heat', 'Fatty acid oxidation speeds up to supply fuel']]) +
    pn('UCP1 (thermogenin) is in the inner mitochondrial membrane of brown adipocytes. Cold activates the sympathetic nervous system. Noradrenaline binds β receptors, cAMP rises, PKA is activated and phosphorylates proteins including the transcription factor CREB. CREB turns on the UCP1 gene. UCP1 uncouples the electron-transport chain from ATP synthesis, so the energy is lost as heat. Fatty acid oxidation increases to keep up.') +
    pc('<b>The notes give only the slow route (gene expression).</b> The fast route works within minutes: PKA phosphorylates hormone-sensitive lipase, so triglycerides are broken down and the released <b>fatty acids activate UCP1 directly</b>. Purine nucleotides (ATP, GDP) inhibit UCP1 when the tissue is at rest. The CREB–PGC-1α route increases UCP1 and mitochondria over days to weeks.') +
    pb('<b>Why it is brown.</b> Many mitochondria (rich in iron and cytochromes) and small lipid droplets. White fat stores energy as one big droplet.') +
    pb('<b>Who has it.</b> Newborns (interscapular, to avoid shivering) and, as PET-CT shows, adults in the neck and shoulder region. Thyroid hormone (T₃, made locally by deiodinase 2) works together with noradrenaline. β₃ receptors dominate in rodents, β₁ and β₂ contribute in humans. It is non-shivering thermogenesis.') +
    pb('<b>Link to bioenergetics.</b> UCP1 is a natural version of the chemical uncoupler 2,4-dinitrophenol. Uncoupling does not stop oxygen use, it increases it.'),
    [Q('UCP1 produces heat by:', ['Blocking the electron transport chain', 'Letting protons re-enter the matrix without driving ATP synthase', 'Hydrolysing ATP', 'Pumping protons out faster'], 1, 'Protons leak through UCP1, so the proton gradient is dissipated as heat and oxygen consumption rises.'),
     Q('Which receptor and messenger link noradrenaline to lipolysis in brown fat?', ['α₁ and IP₃', 'β-adrenergic receptors and cAMP', 'M3 and Ca²⁺', 'D2 and cGMP'], 1, 'The β-adrenergic G<sub>s</sub>-cAMP-PKA pathway activates lipase and UCP1 expression.'),
     Q('Which activates UCP1 within minutes?', ['Fatty acids released by lipolysis', 'GDP', 'ATP', 'High proton-motive force alone'], 0, 'Free fatty acids bind UCP1 and activate it. Purine nucleotides inhibit it.'),
     Q('What happens to oxygen consumption of brown adipocytes when UCP1 is activated?', ['It falls, because ATP is not made', 'It rises, because the respiratory chain is no longer held back by the gradient', 'It stays the same', 'It stops'], 1, 'Without back-pressure from the gradient, electron transport and substrate oxidation speed up.', true)]),

  nsec(26, 'Dopamine receptors',
    nlead('Two families: D1-like raise cAMP, D2-like lower it.') +
    ntb(['Family', 'Receptors', 'G protein', 'Notes'], [
      ['D1-like', 'D1, D5', 'G<sub>s</sub> (cAMP up)', 'D1 is the most abundant, especially in the striatum: motor control, reward, cognition'],
      ['D2-like', 'D2, D3, D4', 'G<sub>i</sub> (cAMP down)', 'D2: striatum, motor activity, prolactin inhibition, antipsychotic target. D3: limbic areas, emotion, addiction. D4: prefrontal cortex, ADHD']]) +
    pn('Dopamine regulates motor control, reward and pleasure, mood, and hormone release. D2 receptor blockade is the basis of antipsychotic drugs.') +
    pb('<b>Four pathways.</b> Nigrostriatal (movement; lost in Parkinson\'s disease). Mesolimbic (reward and motivation; too active in psychosis). Mesocortical (cognition and emotion). Tuberoinfundibular (dopamine inhibits prolactin release from the pituitary).') +
    pb('<b>Why antipsychotics cause side effects.</b> D2 block in the mesolimbic pathway treats psychosis. In the nigrostriatum the same block causes parkinsonism and dystonia. In the tuberoinfundibular pathway it raises prolactin, giving galactorrhoea and amenorrhoea. Clozapine and other "atypical" agents bind D2 less tightly and also block 5-HT₂A.') +
    pb('<b>Basal ganglia.</b> D1 receptors on the "direct" pathway facilitate movement, D2 receptors on the "indirect" pathway reduce its inhibition: both effects of dopamine push toward movement. Loss of dopamine leaves the brakes on, which is bradykinesia.') +
    pb('<b>Other drugs.</b> Bromocriptine and cabergoline (D2 agonists) lower prolactin in prolactinoma. Metoclopramide (D2 blocker) is an antiemetic and prokinetic and raises prolactin. Aripiprazole is a partial D2 agonist.'),
    [Q('Which dopamine receptors inhibit adenylyl cyclase?', ['D1 and D5', 'D2, D3 and D4', 'Only D1', 'None'], 1, 'D2-like receptors are G<sub>i</sub>-coupled. D1-like receptors are G<sub>s</sub>-coupled.'),
     Q('Dopamine inhibits prolactin through which receptor, in which pathway?', ['D1 in the nigrostriatum', 'D2 in the tuberoinfundibular pathway', 'D4 in the cortex', 'D5 in the hippocampus'], 1, 'Pituitary lactotrophs have D2 receptors. Blocking D2 raises prolactin.'),
     Q('A woman on haloperidol develops milk discharge and absent periods. The best explanation is:', ['D2 block in the tuberoinfundibular pathway', 'D1 activation', 'α₁ stimulation', 'MAO inhibition'], 0, 'Dopamine normally inhibits prolactin. Blocking D2 raises prolactin.'),
     Q('Which pairing is correct?', ['D1: G<sub>i</sub>', 'D2: G<sub>i</sub>', 'D5: G<sub>q</sub> only', 'D3: G<sub>s</sub>'], 1, 'D2-like (D2, D3, D4) are G<sub>i</sub>; D1-like (D1, D5) are G<sub>s</sub>.', true)]),

  nsec(27, 'Treating Parkinson\'s disease',
    nlead('Replace the lost dopamine, mimic it, or stop it being destroyed. Each drug class attacks one step of what you have just learned.') +
    pn('Parkinson\'s disease is a progressive loss of dopaminergic neurons in the substantia nigra. It gives tremor, rigidity, bradykinesia and postural instability.') +
    ntb(['Drug class', 'Examples', 'How it works'], [
      ['Levodopa + carbidopa', 'Sinemet, Madopar', 'L-DOPA crosses the blood–brain barrier and is turned into dopamine. Carbidopa blocks AADC outside the brain'],
      ['Dopamine agonists', 'Pramipexole, ropinirole, rotigotine', 'Stimulate dopamine receptors directly'],
      ['MAO-B inhibitors', 'Selegiline, rasagiline', 'Slow the breakdown of dopamine'],
      ['COMT inhibitors', 'Entacapone, tolcapone', 'Stop peripheral breakdown of levodopa so more reaches the brain'],
      ['Anticholinergics', 'Trihexyphenidyl, benztropine', 'Reduce tremor and dystonia']]) +
    pb('<b>Why levodopa and not dopamine.</b> Dopamine does not cross the blood–brain barrier. Levodopa uses the LAT1 transporter for large neutral amino acids, so a high-protein meal reduces its effect. In the brain AADC makes dopamine; in the body AADC would make it where it causes nausea and low blood pressure, hence carbidopa.') +
    pb('<b>Why anticholinergics.</b> Striatal dopamine and ACh balance each other. Losing dopamine leaves relative cholinergic excess, so blocking muscarinic receptors helps tremor.') +
    pb('<b>Problems with long-term levodopa.</b> "Wearing off", sudden "on–off" swings, dyskinesias and hallucinations. Amantadine, an NMDA antagonist, treats dyskinesias. The classic toxin model is MPTP, converted by MAO-B to MPP⁺, which poisons mitochondrial complex I in dopaminergic neurons.') +
    pb('Pathology: α-synuclein deposits (Lewy bodies). Symptoms appear after about 60% to 80% of nigral neurons are lost.'),
    [Q('Why is carbidopa given with levodopa?', ['It crosses into the brain and makes dopamine', 'It blocks AADC outside the brain, so more levodopa reaches the CNS and side effects fall', 'It blocks D2', 'It blocks MAO-B'], 1, 'Carbidopa does not cross the blood–brain barrier, so it inhibits peripheral AADC only.'),
     Q('Why is dopamine not given orally for Parkinson\'s disease?', ['It is destroyed in the gut only', 'It cannot cross the blood–brain barrier', 'It blocks D2', 'It has no effect on movement'], 1, 'Dopamine cannot enter the brain. Levodopa can, through the LAT1 amino acid transporter.'),
     Q('Selegiline helps in Parkinson\'s disease because it:', ['Blocks COMT', 'Inhibits MAO-B, slowing dopamine breakdown', 'Activates D2', 'Blocks AADC'], 1, 'MAO-B inhibitors reduce dopamine degradation in the brain.'),
     Q('A patient on levodopa has worse symptoms after a large steak dinner. Which is the best explanation?', ['Protein causes more MAO-B activity', 'Dietary large neutral amino acids compete with levodopa for transport into the brain', 'Meat contains dopamine antagonists', 'Steak blocks carbidopa'], 1, 'Levodopa and dietary amino acids share the LAT1 transporter, so protein lowers brain entry.', true)]),
];
