import { pn, pb, pc, nlead, ntb, Q } from './neurolib.js';
import { msec } from './memlib.js';

// Sections 1 to 12: self-assembly, lipid classes, asymmetry, glycerophospholipids, phospholipases, PIP2, cardiolipin.
export const MS1 = [
  msec(1, 'Lipids self-assemble: bilayer, micelle, liposome',
    nlead('Proteins, nucleic acids and polysaccharides are polymers held together by covalent bonds. Lipids are not. They build ordered, working structures from non-covalent forces alone.') +
    pn('<b>Lipidomics</b> is the analysis of all the lipids in a cell or tissue. Like the genome and the proteome, lipids are treated as their own "-omics" layer.') +
    pn('<b>Why membranes assemble by themselves.</b> A phospholipid is <i>amphipathic</i>: a polar head and hydrophobic tails. In water the tails are pushed together and the heads face the water (the hydrophobic effect). Nothing needs to be catalysed, and a torn sheet reseals because its exposed edges are costly. This is why membranes are self-assembling and self-sealing.') +
    ntb(['Structure', 'Built from', 'Interior', 'Where you meet it'], [
      ['Bilayer', 'Two sheets of lipid, tails inward', 'Hydrophobic slab between two water faces', 'Every biological membrane'],
      ['Micelle', 'A single monolayer sphere, tails inward', 'Solid hydrophobic core, no water', 'Bile, digestion, lipid droplets and lipoproteins (as a monolayer shell)'],
      ['Liposome', 'A closed bilayer vesicle (artificial)', 'An aqueous (fluid) compartment', 'Drug delivery']]) +
    pn('<b>Exam point.</b> Micelle = monolayer. Liposome = bilayer plus an internal water space. These two are easily swapped in questions.') +
    pn('<b>Liposomes as drug carriers.</b> A liposome carries a water-soluble drug in its internal space and a lipid-soluble drug in its bilayer at the same time. A coat of PEG delays clearance by the immune system (a "stealth" liposome). Attaching antibodies raises specificity, which in cancer therapy raises efficacy and lowers side effects.') +
    pb('<b>Why a flat sheet closes.</b> A sheet has free edges where tails touch water. Bending it until the edges meet removes those edges, so a sealed vesicle is the lowest-energy form. The same logic lets a wounded cell membrane reseal.'),
    [Q('A suspension of phospholipids is dispersed in water. What drives the tails to cluster together?', ['Covalent cross-links between tails', 'The hydrophobic effect, which minimises tail contact with water', 'Hydrogen bonds between neighbouring tails', 'Enzymes that join the fatty acids'], 1, 'The hydrophobic effect. Water is excluded from the tails, and the weak non-covalent association of many lipids is enough. No enzyme or covalent bond is involved.'),
     Q('Which statement separates a micelle from a liposome?', ['A micelle is a bilayer, a liposome is a monolayer', 'A micelle is a monolayer with a hydrophobic core, a liposome is a bilayer enclosing water', 'Both are monolayers', 'Only a liposome has polar heads'], 1, 'Micelle: one layer, tails in, no water inside. Liposome: a bilayer vesicle with an aqueous space inside. This pair is the classic exam swap.', true),
     Q('Which drug is carried in the aqueous space of a liposome, and which in its bilayer?', ['Lipid-soluble in the space, water-soluble in the bilayer', 'Water-soluble in the space, lipid-soluble in the bilayer', 'Both in the space', 'Both in the bilayer'], 1, 'The aqueous lumen holds hydrophilic drugs; the hydrocarbon core of the bilayer holds hydrophobic drugs.')]),

  msec(2, 'Micelles and lipoproteins in the body: bile, digestion, VLDL',
    nlead('Three situations in the body use the same trick: a hydrophobic core wrapped in an amphipathic shell.') +
    pn('<b>1. In bile.</b> Phospholipid (mostly phosphatidylcholine) is secreted into bile and forms <i>mixed micelles</i> with bile salts and cholesterol. This does two things: it keeps cholesterol from crystallising (gallstone prevention) and it reduces the detergent action and cytotoxicity of bile salts on the bile duct epithelium.') +
    pn('<b>2. In digestion.</b> Bile salts, dietary lipids and fat-soluble vitamins form mixed micelles in the gut. Pancreatic lipase, with colipase, adopts its active conformation on the surface of these micelles.') +
    pn('<b>3. Lipid droplets and lipoproteins.</b> A hydrophobic core of triacylglycerol and cholesteryl ester is wrapped in a phospholipid monolayer. Adipocytes make lipid droplets from the ER.') +
    pn('<b>Only two organs make lipoproteins:</b> the small-intestinal epithelium (ER → chylomicron, with apoB-48) and the liver (ER → VLDL, with apoB-100). In the blood VLDL becomes IDL and then LDL. Discoidal (nascent) HDL is made by both the liver and the intestine.') +
    pn('<b>Choline matters for the liver.</b> Without enough phosphatidylcholine the liver cannot build the surface of VLDL, so triacylglycerol stays inside the hepatocyte. Choline deficiency therefore causes fatty liver.') +
    ntb(['Particle', 'Made in', 'Scaffold protein'], [['Chylomicron', 'Enterocyte ER', 'apoB-48'], ['VLDL', 'Hepatocyte ER', 'apoB-100'], ['Nascent HDL', 'Liver and intestine', 'apoA-I']]) +
    pb('<b>ABCB4 (MDR3)</b> is the canalicular floppase that moves phosphatidylcholine from the inner to the outer leaflet of the canalicular membrane so it can be picked up into bile. Its loss causes cholestatic liver disease with cholesterol gallstones. It is a different gene from ABCB1 (P-glycoprotein).'),
    [Q('Why does phosphatidylcholine in bile matter?', ['It digests triacylglycerol', 'It forms mixed micelles that keep cholesterol soluble and blunt bile-salt detergent action', 'It is the main bile pigment', 'It activates pancreatic lipase directly'], 1, 'Biliary PC makes mixed micelles with bile salts and cholesterol. Without it cholesterol crystallises and bile salts damage the duct epithelium.'),
     Q('Which two organs can assemble lipoproteins in the ER?', ['Liver and kidney', 'Liver and small intestine', 'Adipose tissue and muscle', 'Pancreas and liver'], 1, 'Only hepatocytes (VLDL, apoB-100) and enterocytes (chylomicrons, apoB-48). Adipocytes make lipid droplets, not lipoproteins.', true),
     Q('A diet deficient in choline leads to fatty liver because:', ['Choline is needed to make VLDL surface phosphatidylcholine, so triacylglycerol cannot be exported', 'Choline is needed for β-oxidation', 'Choline blocks lipolysis', 'Choline carries bile salts'], 0, 'No PC, no VLDL surface, so triacylglycerol accumulates in the hepatocyte.')]),

  msec(3, 'The classes of membrane lipid',
    nlead('Membrane lipids are the "complex" (hydrolysable) lipids. They share one trait: a polar head and a non-polar tail.') +
    pn('<b>Complex (hydrolysable) lipids</b> contain bonds that can be hydrolysed: triacylglycerols, glycerophospholipids, sphingolipids and glycolipids (glycosphingolipids). <b>Cholesterol is non-hydrolysable</b>: it has no ester bond in its free form.') +
    pn('<b>Two backbones.</b> Glycerol gives glycerophospholipids (PA, PE, PC, PS, PG, PI, cardiolipin). Sphingosine gives sphingolipids (ceramide, sphingomyelin, cerebroside, globoside, ganglioside).') +
    pc('<b>Common pitfall: sphingomyelin.</b> It carries phosphate and choline, so it is a phospholipid, but its backbone is sphingosine, so it is also a sphingolipid. It contains <i>no glycerol</i>. It is the only sphingolipid that is a phospholipid.') +
    pn('<b>Triacylglycerol is a storage lipid, not a membrane lipid.</b> It has no polar head, so it is not a structural component of the bilayer. It sits in lipid droplets and in the cores of lipoproteins.') +
    pb('<b>History.</b> Thudichum described sphingolipids in 1884 in his <i>Treatise on the Chemical Constitution of the Brain</i>. He named them after the Sphinx because their nature was a riddle.') +
    ntb(['Lipid', 'Backbone', 'Has phosphate?', 'In the bilayer?'], [
      ['Glycerophospholipid', 'Glycerol', 'Yes', 'Yes, main component'], ['Sphingomyelin', 'Sphingosine', 'Yes (phosphocholine)', 'Yes'], ['Glycosphingolipid', 'Sphingosine', 'No (sugars)', 'Yes, outer leaflet'], ['Cholesterol', 'Sterol rings', 'No', 'Yes, between the tails'], ['Triacylglycerol', 'Glycerol', 'No', 'No, storage']]),
    [Q('Which lipid has a phosphate group but no glycerol?', ['Phosphatidylcholine', 'Sphingomyelin', 'Cardiolipin', 'Phosphatidylserine'], 1, 'Sphingomyelin is ceramide plus phosphocholine. Its backbone is sphingosine.'),
     Q('Which of these is not a major structural lipid of the plasma membrane bilayer?', ['Cholesterol', 'Triacylglycerol', 'Sphingomyelin', 'Phosphatidylethanolamine'], 1, 'Triacylglycerol has no polar head and lives in droplets and lipoprotein cores.', true),
     Q('Which statement about cholesterol is correct?', ['It is a hydrolysable ester lipid', 'It is non-hydrolysable as the free sterol', 'It has a glycerol backbone', 'It is a glycosphingolipid'], 1, 'Free cholesterol has no ester bond to cleave. Only its esterified storage form (cholesteryl ester) can be hydrolysed.')]),

  msec(4, 'Membrane asymmetry and the three lipid translocases',
    nlead('The two leaflets of the plasma membrane are not the same, and the cell spends ATP to keep it that way.') +
    ntb(['Outer leaflet', 'Inner (cytoplasmic) leaflet'], [
      ['Phosphatidylcholine (PC)', 'Phosphatidylethanolamine (PE)'], ['Sphingomyelin (SM)', 'Phosphatidylserine (PS), negatively charged'], ['Glycolipids (sugars always face out)', 'Phosphatidylinositol and its phosphates (PI, PIP, PIP₂)'], ['Choline-containing, net charge 0', 'Aminophospholipids and anionic lipids']]) +
    pn('<b>Three proteins set or erase the asymmetry.</b> Learn them on four axes: direction, protein class, substrate, ATP and Ca²⁺ dependence.') +
    ntb(['', 'Flippase', 'Floppase', 'Scramblase'], [
      ['Direction', 'Outer → inner ("flip in")', 'Inner → outer ("flop out")', 'Both ways, equilibrating'],
      ['Protein class', 'P4-ATPase (ATP11A, B, C)', 'ABC transporter (ABCC1, ABCA1, ABCG2, ABCC5)', 'PLSCR1, PLSCR4, TMEM16F'],
      ['Substrate', 'Aminophospholipids: PS, PE', 'Choline phospholipids: PC, SM', 'Non-specific, all phospholipids'],
      ['ATP', 'Required', 'Required', 'Not needed'],
      ['Ca²⁺', 'Inhibited by Ca²⁺', '—', 'Some are activated by Ca²⁺'],
      ['Job', 'Maintains asymmetry', 'Maintains asymmetry', 'Destroys asymmetry']]) +
    pn('<b>Rule.</b> Flippase and floppase spend ATP to build asymmetry. Scramblase responds to a Ca²⁺ signal and tears it down. A fall in ATP or a rise in intracellular Ca²⁺ switches the flippase off and the scramblase on.') +
    pb('<b>A spontaneous flip-flop of a phospholipid is very slow</b> (hours) because the polar head must cross the hydrophobic core. That is why a protein is needed at all, and why the asymmetry can last for the life of a cell.') +
    pc('<b>Wording.</b> The notes say "flip = into the cell, flop = out of the cell" (the lecture\'s mnemonic). Some textbooks use "flippase" more loosely for any lipid translocase. Follow the lecture definition for this exam.'),
    [Q('Which enzyme moves phosphatidylserine from the outer to the inner leaflet using ATP?', ['Scramblase', 'Floppase (ABC transporter)', 'Flippase (P4-ATPase)', 'Phospholipase C'], 2, 'Flippases are P4-ATPases that move aminophospholipids (PS, PE) inward. Floppases move choline lipids outward. Scramblases need no ATP.'),
     Q('Which statement about the scramblase is correct?', ['It needs ATP and moves PS inward', 'It needs no ATP and is activated by Ca²⁺ in some forms', 'It is an ABC transporter specific for PC', 'It is inhibited by caspases'], 1, 'Scramblases (PLSCR1/4, TMEM16F) equilibrate lipids in both directions without ATP. Some are Ca²⁺-activated. Caspases cleave the flippase, not the scramblase.', true),
     Q('Which pair belongs together?', ['Floppase: P4-ATPase', 'Flippase: ABC transporter', 'Floppase: ABC transporter, choline phospholipids outward', 'Scramblase: ATP-driven pump'], 2, 'Floppases are ABC transporters moving PC and sphingomyelin outward. Flippases are P4-ATPases.'),
     Q('Which lipids sit mainly in the inner leaflet?', ['PC and sphingomyelin', 'PS, PE and phosphoinositides', 'Glycolipids', 'Cholesterol only'], 1, 'The inner leaflet is rich in PE, PS and the phosphoinositides; PC, SM and glycolipids are outer.')]),

  msec(5, 'Phosphatidylserine on the outside: red cells, platelets, apoptosis',
    nlead('When asymmetry collapses, PS appears on the outer face. The cell reads this as a signal. What the signal means depends on who is looking.') +
    pn('<b>The trigger is always the same:</b> ATP falls and/or cytosolic Ca²⁺ rises. Both switch the flippase off and the scramblase on, and PS stays outside.') +
    ntb(['Situation', 'What happens', 'Who reads PS'], [
      ['Ageing red cell', 'No protein synthesis, so glycolytic enzymes decay and cannot be replaced; ATP falls; flippase stops; PS appears', 'Macrophages remove the cell'],
      ['Platelet activation', 'Cytosolic Ca²⁺ rises; flippase inactivated, scramblase activated', 'Coagulation factors assemble on it'],
      ['Apoptosis', 'Caspases cleave and inactivate the flippase; scramblase exposes PS', 'Macrophages ("eat-me" signal)']]) +
    pn('<b>Two faces of exposed PS.</b> <i>Immunological:</i> the PS receptor on phagocytes clears apoptotic bodies silently and even reduces inflammation. Necrosis, in contrast, releases danger signals that act through TLRs and cause inflammation. <i>Coagulation:</i> PS is the negatively charged platform on which clotting complexes assemble.') +
    pn('<b>Link to haemostasis.</b> The prothrombinase complex (FXa + FVa + prothrombin) and the intrinsic tenase (FIXa + FVIIIa) need three things together: PS on the outer face, the Gla domain of the factors, and Ca²⁺. The scramblase is the starting point of haemostasis.') +
    pb('<b>Scott syndrome</b> is a rare bleeding disorder caused by a defective Ca²⁺-activated scramblase (TMEM16F). Platelets cannot expose PS and thrombin generation is poor.') +
    pc('<b>Check this.</b> The note says a platelet makes PS appear by "local rise in Ca²⁺". Sustained, high cytosolic Ca²⁺ is needed for the procoagulant (balloon-like) platelet state; ordinary activation does not always expose PS. The exam answer is the same.'),
    [Q('A senescent red cell exposes PS mainly because:', ['It makes too much PS', 'Falling ATP and rising Ca²⁺ inhibit the flippase and activate the scramblase', 'Its scramblase is cleaved by caspases', 'Cholesterol leaves the membrane'], 1, 'Red cells cannot renew enzymes. ATP falls and Ca²⁺ rises, so the flippase stops and the scramblase acts. Macrophages then remove the cell.'),
     Q('In apoptosis, which event exposes PS?', ['Caspases inactivate the flippase', 'Caspases activate the flippase', 'The floppase is blocked', 'Lysosomal enzymes digest PS'], 0, 'Caspases cleave the flippase; the scramblase then exposes PS, the "eat-me" signal.', true),
     Q('Coagulation complexes need which three things on the platelet surface?', ['PS, Gla domain, Ca²⁺', 'PC, SH2 domain, Mg²⁺', 'PS, EGF domain, Zn²⁺', 'Sphingomyelin, Gla domain, Na⁺'], 0, 'Outer PS, the γ-carboxyglutamate (Gla) domain of the factors, and Ca²⁺ as the bridge.'),
     Q('Why is apoptosis "silent" but necrosis inflammatory?', ['Apoptotic cells show PS and are cleared quietly; necrotic cells release danger signals acting on TLRs', 'Necrotic cells expose PS', 'Apoptotic cells lyse', 'Apoptosis releases cytokines'], 0, 'PS recognition by phagocytes damps inflammation; the contents of necrotic cells trigger it.')]),

  msec(6, 'Glycerophospholipids: head groups, charge and choline',
    nlead('A phosphate sits on carbon 3 of glycerol and a head group X sits on the phosphate. What X is decides charge and function.') +
    ntb(['Lipid', 'Head group X', 'Net charge at pH 7'], [
      ['Phosphatidic acid (PA)', '— (H)', '−1'], ['Phosphatidylethanolamine (PE)', 'Ethanolamine', '0'], ['Phosphatidylcholine (PC)', 'Choline', '0'], ['Phosphatidylserine (PS)', 'Serine', '−1'], ['Phosphatidylglycerol (PG)', 'Glycerol', '−1'], ['Phosphatidylinositol 4,5-bisphosphate (PIP₂)', 'myo-Inositol 4,5-bisP', '−4'], ['Cardiolipin', 'Phosphatidylglycerol', '−2']]) +
    pn('<b>Why PE and PC are neutral.</b> They are zwitterions: the positive ammonium of the head group cancels the negative phosphate. PS has an extra carboxyl group from serine, so it is −1.') +
    pn('<b>Phosphatidylcholine (lecithin)</b> is the most abundant membrane phospholipid and the main lipid of the outer leaflet. Choline is an important nutrient for four reasons: it builds the outer leaflet, it is a choline reservoir, it is the raw material for acetylcholine, and without it the liver cannot export lipid (PC is needed for VLDL, so deficiency gives fatty liver).') +
    pn('<b>PC as acyl donor.</b> In reverse cholesterol transport on HDL (apoA-I), the enzyme LCAT moves a fatty acid from PC onto cholesterol to make cholesteryl ester. The by-product is lysolecithin.') +
    pb('<b>Phosphatidylethanolamine</b> is made by decarboxylation of PS in the mitochondria, and PC can be made from PE by three methylations (PEMT, using SAM). The note shows this PE → PC conversion in its figure.') +
    pb('<b>Ether lipids and plasmalogens</b> are phospholipids with an ether link at sn-1. The note only mentions "ether linkage" in its classification figure; know that they exist, but they are not examined in detail.'),
    [Q('Which phospholipid has a net charge of −1 at pH 7 because of an extra carboxyl group?', ['PC', 'PE', 'PS', 'Sphingomyelin'], 2, 'The carboxyl group of serine adds a negative charge. PC and PE are zwitterions with net 0.'),
     Q('What is the net charge of PIP₂ (phosphatidylinositol 4,5-bisphosphate)?', ['0', '−1', '−2', '−4'], 3, 'About −4 from the phosphates on the inositol ring (plus the phosphodiester). This strong charge lets it bind many proteins at the inner leaflet.', true),
     Q('Which enzyme moves an acyl group from PC to cholesterol on HDL?', ['ACAT', 'LCAT', 'PLA₂', 'HMG-CoA reductase'], 1, 'LCAT (lecithin-cholesterol acyltransferase) makes cholesteryl ester and lysolecithin.'),
     Q('Why does a lack of dietary choline cause fatty liver?', ['PC is needed to assemble VLDL for lipid export', 'Choline is needed for glycogen synthesis', 'Choline blocks fatty acid synthesis', 'Choline is needed for bile salt synthesis'], 0, 'No PC, no VLDL surface, so triacylglycerol cannot leave the liver.')]),

  msec(7, 'Surfactant and the lecithin / sphingomyelin ratio',
    nlead('The lung is the best-known use of phosphatidylcholine as a surface-active substance.') +
    pn('<b>Surfactant</b> is about 90% phospholipid (mainly phosphatidylcholine, lecithin) and 10% protein. As pregnancy proceeds, lecithin in the amniotic fluid rises steeply while sphingomyelin stays about constant.') +
    pn('<b>L/S ratio &gt; 2.0 means a mature fetal lung</b>. It is measured on amniotic fluid obtained by amniocentesis. If the lungs are immature there is a risk of neonatal respiratory distress syndrome (RDS), treated with exogenous surfactant (for example beractant, Survanta). The alternative test is the lamellar body count (LBC).') +
    pn('<b>Why a ratio?</b> Sphingomyelin is the steady reference. Lecithin crosses it at about week 34 of gestation and keeps rising.') +
    pb('<b>How surfactant works.</b> Its main active component is dipalmitoylphosphatidylcholine (DPPC). The film lowers the surface tension at the air-liquid interface of the alveolus. Without it the alveolus collapses on expiration (atelectasis) and each breath needs much more pressure. Type II pneumocytes store it in lamellar bodies.') +
    pb('<b>Antenatal glucocorticoids</b> (betamethasone) given to a mother at risk of preterm delivery speed up surfactant synthesis by the fetal lung.'),
    [Q('A fetal lung is mature when the amniotic L/S ratio is:', ['below 1.0', 'about 1.5', 'above 2.0', 'exactly 1.0'], 2, 'L/S above 2.0 means enough lecithin for adequate surfactant.', true),
     Q('Which phospholipid predominates in surfactant?', ['Phosphatidylserine', 'Phosphatidylcholine', 'Cardiolipin', 'Sphingomyelin'], 1, 'About 90% of surfactant is phospholipid, mainly PC (especially DPPC).'),
     Q('The main function of surfactant is to:', ['Digest inhaled particles', 'Reduce surface tension at the alveolar air-liquid interface', 'Increase surface tension', 'Carry oxygen'], 1, 'It lowers surface tension and keeps alveoli open.')]),

  msec(8, 'Phospholipases: which bond each one cuts',
    nlead('Each phospholipase is named for the bond it cleaves. Learn the cleavage site and the product together.') +
    ntb(['Enzyme', 'Bond cleaved', 'Product and importance'], [
      ['PLA₁', 'Ester bond at sn-1', 'Fatty acid + lysophospholipid'],
      ['PLA₂', 'Ester bond at sn-2', 'Arachidonic acid + lysophospholipid. The start of all eicosanoids'],
      ['PLC', 'Between glycerol and phosphate', 'DAG + phosphorylated head group (IP₃ from PIP₂)'],
      ['PLD', 'Between phosphate and head group', 'Phosphatidic acid + free head group']]) +
    pn('<b>Two kinds of PLA₂.</b> <i>Secreted</i> pancreatic PLA₂ works in digestion. <i>Cytosolic</i> cPLA₂ does signalling. It is the rate-limiting step of eicosanoid production and is activated by Ca²⁺.') +
    pn('<b>Lysophospholipid is a detergent.</b> Removing one tail leaves a molecule with one big head and one tail (a cone). It forms micelles and dissolves membranes. That is why snake and bee venom PLA₂ destroys cells, and why PLA₂ activity must be tightly controlled.') +
    pb('<b>The sn numbering.</b> sn-1 is the top carbon, sn-2 the middle, sn-3 the bottom (the one bearing the phosphate). Position sn-2 usually carries an unsaturated fatty acid, often arachidonate, which is why PLA₂ releases it.') +
    pb('<b>PLD</b> makes phosphatidic acid, itself a signalling lipid. Summary: PLA₁ and PLA₂ cut the two acyl esters, PLC cuts on the glycerol side of the phosphate (DAG stays in the membrane), and PLD cuts on the head-group side.'),
    [Q('Which phospholipase gives diacylglycerol and a phosphorylated head group?', ['PLA₁', 'PLA₂', 'PLC', 'PLD'], 2, 'PLC cuts between glycerol and phosphate. From PIP₂ it yields DAG and IP₃.'),
     Q('Which enzyme releases arachidonic acid from membrane phospholipid?', ['PLA₂', 'PLC', 'PLD', 'Lipoprotein lipase'], 0, 'PLA₂ cuts the sn-2 ester, where arachidonate sits.', true),
     Q('Which product of PLD is a signalling lipid?', ['Diacylglycerol', 'Phosphatidic acid', 'IP₃', 'Ceramide'], 1, 'PLD cleaves after the phosphate: phosphatidic acid plus the free head group.'),
     Q('Why is a lysophospholipid dangerous in a membrane?', ['It is a cone-shaped detergent that disrupts the bilayer', 'It is a strong acid', 'It crosslinks proteins', 'It oxidises cholesterol'], 0, 'One tail short, so its shape promotes micelles and breaks bilayers.')]),

  msec(9, 'PLA₂ and the eicosanoids: glucocorticoids, NSAIDs, aspirin',
    nlead('PLA₂ releases arachidonate. What happens next depends on which enzyme and which cell.') +
    pn('<b>Glucocorticoids inhibit cPLA₂</b> (they induce annexin-1 / lipocortin). Cutting off the supply of arachidonate lowers <i>both</i> the COX and the LOX products. <b>NSAIDs block only COX</b>, so the lipoxygenase products (leukotrienes) remain. This difference is often examined.') +
    ntb(['Branch', 'Enzyme', 'Products'], [['COX pathway', 'Cyclooxygenase', 'Prostaglandins, prostacyclin (PGI₂), thromboxane (TXA₂)'], ['LOX pathway', '5-Lipoxygenase', 'Leukotrienes'], ['Separate', 'PAF acetyltransferase route', 'Platelet-activating factor (PAF)']]) +
    pn('<b>The fate of PGH₂ depends on the cell.</b> PGE₂: inflammation and fever. <b>PGI₂ (prostacyclin)</b> from endothelium: vasodilation, inhibits platelet aggregation (antithrombotic). <b>TXA₂ (thromboxane)</b> from platelets: vasoconstriction and platelet aggregation (prothrombotic).') +
    pn('<b>Low-dose aspirin</b> irreversibly inhibits platelet COX-1. Platelets have no nucleus and cannot make new enzyme, so TXA₂ is abolished for the platelet lifespan. The endothelium renews its COX and keeps making PGI₂.') +
    pb('<b>Why not high-dose aspirin for antithrombosis?</b> Higher doses also block endothelial COX and reduce PGI₂, which cancels the benefit. COX-2 selective drugs (coxibs) spare platelet COX-1 but also lower PGI₂, which explains their cardiovascular risk.') +
    pb('<b>Zileuton</b> blocks 5-lipoxygenase; montelukast blocks the cysteinyl leukotriene receptor. Both treat asthma, where leukotrienes cause bronchoconstriction.'),
    [Q('Which drug lowers both prostaglandins and leukotrienes by blocking their common precursor supply?', ['Ibuprofen', 'Aspirin', 'A glucocorticoid', 'Montelukast'], 2, 'Glucocorticoids inhibit cPLA₂, so arachidonate is not released. NSAIDs act downstream on COX only.', true),
     Q('Why does low-dose aspirin spare endothelial PGI₂?', ['Endothelium has no COX', 'Endothelial cells can make new COX, platelets cannot', 'Aspirin only hits COX-2', 'PGI₂ is made by LOX'], 1, 'Platelets are anucleate and cannot resynthesise COX-1. Nucleated endothelium can.'),
     Q('Which pair is correct?', ['PGI₂: platelet aggregation. TXA₂: vasodilation', 'PGI₂: vasodilation and anti-aggregation. TXA₂: vasoconstriction and aggregation', 'Both are vasodilators', 'Both are made by lipoxygenase'], 1, 'Prostacyclin from endothelium opposes thromboxane from platelets.')]),

  msec(10, 'PIP₂ route 1: phospholipase C, IP₃ and DAG',
    nlead('PIP₂ is under 1% of membrane phospholipid, yet it is the hub of signal transduction. It lives only in the inner leaflet and carries a charge of about −4.') +
    pn('<b>PLC hydrolyses PIP₂</b> and produces two second messengers at once. <b>IP₃</b> (inositol 1,4,5-trisphosphate) is water-soluble and diffuses into the cytosol, where it binds the IP₃ receptor on the ER and releases Ca²⁺. <b>DAG</b> stays in the membrane and, with Ca²⁺, activates protein kinase C (PKC).') +
    pn('<b>Trigger.</b> A Gq-coupled receptor activates PLCβ. Receptor tyrosine kinases activate PLCγ.') +
    pb('<b>Termination.</b> IP₃ is dephosphorylated to inactive forms (or phosphorylated to IP₄). DAG is phosphorylated by DAG kinase to phosphatidic acid or cleaved to give arachidonate. Lithium inhibits inositol monophosphatase, which is why it is thought to blunt PI signalling in the brain.') +
    pb('<b>Other jobs for PIP₂.</b> It regulates ion channels, binds actin-regulating proteins and takes part in endocytosis, exocytosis and phagocytosis. Phosphoinositides act like "address labels" for membranes.'),
    [Q('IP₃ released from PIP₂ acts by:', ['Activating PKC at the membrane', 'Opening IP₃ receptors on the ER to release Ca²⁺', 'Closing K⁺ channels', 'Entering the nucleus'], 1, 'It is water-soluble and diffuses to the ER, where it opens IP₃ receptor channels.'),
     Q('Which messenger stays in the membrane and activates PKC?', ['IP₃', 'DAG', 'cAMP', 'PIP₃'], 1, 'DAG is lipid and stays in the bilayer.', true),
     Q('Which receptor class most commonly activates PLCβ?', ['Gs-coupled', 'Gq-coupled', 'Nuclear receptors', 'Gi-coupled only'], 1, 'Gq → PLCβ → IP₃ + DAG.')]),

  msec(11, 'PIP₂ route 2: PI3K, PIP₃, AKT and PTEN',
    nlead('The second use of PIP₂ is as a substrate for phosphorylation, not hydrolysis.') +
    pn('<b>PI3-kinase</b> adds a phosphate at position 3 of PIP₂ to make <b>PIP₃</b>. PIP₃ recruits PH-domain proteins (PDK1, AKT) to the membrane. Chain: receptor tyrosine kinase (insulin, growth factors, cytokines) → PI3K → PIP₃ → PDK1 and mTORC2 → AKT phosphorylation → survival, growth, proliferation and metabolic changes.') +
    pn('<b>Cancer link.</b> PI3K is an oncogene (activating mutations cause cancer). <b>PTEN</b> is a tumour suppressor: it removes the 3-phosphate from PIP₃ and switches the pathway off. Inactivating PTEN mutations cause cancer.') +
    ntb(['', 'PLC route', 'PI3K route'], [['What happens to PIP₂', 'Cleaved', 'Phosphorylated (to PIP₃)'], ['Products', 'IP₃ + DAG', 'PIP₃'], ['Targets', 'ER Ca²⁺ release, PKC', 'PH-domain proteins: PDK1, AKT'], ['Result', 'Ca²⁺ signal, PKC', 'Survival, growth, proliferation'], ['Brake', 'Degradation of IP₃, DAG', 'PTEN']]) +
    pn('<b>In one line:</b> PLC cuts PIP₂ (IP₃ + DAG, calcium and PKC). PI3K phosphorylates PIP₂ (PIP₃, AKT, survival and proliferation).') +
    pb('<b>Insulin signalling uses this pathway.</b> PIP₃ and AKT promote GLUT4 translocation, glycogen synthesis (AKT inhibits GSK3) and protein synthesis (mTOR). Loss of PTEN or high PI3K activity both raise PIP₃ and keep AKT on. Drugs: alpelisib (PI3Kα inhibitor).'),
    [Q('Which enzyme removes the 3-phosphate from PIP₃ and acts as a tumour suppressor?', ['PI3K', 'PTEN', 'PLC', 'AKT'], 1, 'PTEN dephosphorylates PIP₃ back to PIP₂. Loss of PTEN keeps AKT on.', true),
     Q('Which protein binds PIP₃ through its PH domain?', ['Calmodulin', 'AKT (PKB)', 'Protein kinase A', 'IP₃ receptor'], 1, 'AKT and PDK1 have PH domains that bind PIP₃ at the membrane.'),
     Q('In a cell with high PI3K and low PTEN activity, which is expected?', ['Less PIP₃ and less AKT', 'More PIP₃ and more AKT signalling', 'More IP₃ only', 'No change'], 1, 'PI3K makes PIP₃, PTEN removes it. More PI3K and less PTEN means more PIP₃.'),
     Q('PI3K differs from PLC because it:', ['Cuts PIP₂ in two', 'Adds a phosphate to PIP₂ and does not cleave it', 'Works only on PIP₃', 'Is a phosphatase'], 1, 'PI3K is a lipid kinase.')]),

  msec(12, 'Cardiolipin and the antiphospholipid syndrome',
    nlead('Cardiolipin is an unusual lipid: two phosphatidyl groups on one glycerol (diphosphatidylglycerol). It has four fatty acid tails and a charge of −2.') +
    pn('<b>Where.</b> Inner mitochondrial membrane and bacterial membranes, a trace of the bacterial origin of mitochondria.') +
    pn('<b>What it does.</b> It builds respiratory-chain supercomplexes, holds the cristae shape, supports mitochondrial protein synthesis, and acts as a platform for apoptosis and mitophagy signals.') +
    pn('<b>Antiphospholipid syndrome (APS)</b> is a primary or secondary autoimmune disease (often secondary to SLE). Diagnosis needs a clinical criterion (arterial or venous thrombosis, or recurrent miscarriage) plus a laboratory criterion (lupus anticoagulant, anticardiolipin antibodies, anti-β₂-glycoprotein I antibodies). Treatment is anticoagulation.') +
    pn('<b>Two laboratory traps.</b> (1) Anticardiolipin antibodies cause a <i>false-positive syphilis test</i> (VDRL/RPR) because the VDRL antigen is cardiolipin. (2) Lupus anticoagulant <i>prolongs the PTT</i> and this is <i>not corrected</i> by mixing with normal platelet-free plasma.') +
    pn('<b>The paradox.</b> It is called an "anticoagulant", but in the body it causes thrombosis. The clotting time is prolonged only in the test tube.') +
    pn('Other causes of a false-positive VDRL: pregnancy, viral infection (EBV, hepatitis), drugs (chlorpromazine, procainamide), rheumatic fever, leprosy and lupus.') +
    pb('<b>Seminar addition (reference only).</b> Hexagonal-phase phospholipids formed when the membrane blebs during platelet activation may act as neo-epitopes. The main target β₂-glycoprotein I changes from a closed to an open conformation. The exam is based on the lecture.'),
    [Q('Antiphospholipid syndrome is diagnosed with which combination?', ['A clinical event (thrombosis or pregnancy loss) plus persistent antibodies or lupus anticoagulant', 'Only a prolonged PTT', 'A positive VDRL alone', 'Low platelets alone'], 0, 'Clinical criterion plus laboratory criterion, persistent on repeat testing.', true),
     Q('Why can anticardiolipin antibodies give a false-positive VDRL?', ['The VDRL antigen is cardiolipin', 'They contain treponemal antigens', 'They cross-react with penicillin', 'They activate complement'], 0, 'The VDRL/RPR reagent is cardiolipin-based, so the antibodies bind it.'),
     Q('A prolonged PTT that does not correct when mixed with normal plasma, in a patient with thrombosis, suggests:', ['Haemophilia A', 'Lupus anticoagulant', 'Vitamin K deficiency', 'Factor VIII deficiency'], 1, 'An inhibitor (lupus anticoagulant) is present, so mixing does not correct. It paradoxically causes thrombosis in vivo.'),
     Q('Cardiolipin has how many fatty acid tails and what net charge?', ['Two, −1', 'Four, −2', 'Three, 0', 'Four, 0'], 1, 'Two phosphatidyl groups on one glycerol: four tails and a charge of −2.')]),
];
