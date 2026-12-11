import { pn, pb, pc, nlead, ntb, Q, QM } from './neurolib.js';
import { msec } from './memlib.js';

// Sections 13 to 25: sphingolipids, cholesterol, rafts, sterol sensing, glycoconjugates, protein:lipid ratio, endocytosis.
export const MS2 = [
  msec(13, 'Sphingolipids: the ladder from ceramide to ganglioside',
    nlead('The backbone is not glycerol but sphingosine, a long-chain amino alcohol. The first discriminator of a sphingolipid is that it has no glycerol.') +
    ntb(['Name', 'Head group X', 'Composition'], [
      ['Sphingosine', '—', 'Long-chain amino alcohol (the backbone)'],
      ['Ceramide', '—(H)', 'Sphingosine + fatty acid joined by an amide bond'],
      ['Sphingomyelin', 'Phosphocholine', 'Ceramide + phosphatidylcholine (the only sphingo-phospholipid)'],
      ['Cerebroside', 'One sugar (glucose or galactose)', 'Ceramide + UDP-sugar: glucosylcerebroside, galactocerebroside'],
      ['Globoside', 'Di-, tri-, tetrasaccharide', 'Ceramide + neutral oligosaccharide (e.g. lactosylceramide)'],
      ['Ganglioside', 'Complex oligosaccharide + sialic acid', 'Ceramide + sugars + NeuAc']]) +
    pn('<b>One-sentence discrimination.</b> Add phosphate and choline to ceramide: sphingomyelin. Add one sugar: cerebroside. Add several sugars: globoside. Add sialic acid on top: ganglioside.') +
    pn('<b>To be well informed: ganglioside names.</b> G = ganglioside. M, D, T, Q = the number of sialic acids (mono, di, tri, quad). The following number and letter record the order of migration on thin-layer chromatography. GM2 = one sialic acid, second to migrate.') +
    pb('<b>Where sphingomyelin comes from.</b> Ceramide is made in the ER; in the Golgi sphingomyelin synthase moves phosphocholine from PC to ceramide (releasing DAG). Glucosylceramide is made on the cytosolic side of the Golgi from UDP-glucose. Sphingomyelin is rich in the outer leaflet and in myelin.'),
    [Q('Which statement distinguishes a ganglioside from a cerebroside?', ['A ganglioside contains sialic acid in an oligosaccharide chain', 'A ganglioside has no sugar', 'A cerebroside has phosphocholine', 'A ganglioside has glycerol'], 0, 'Cerebroside: one neutral sugar on ceramide. Ganglioside: an oligosaccharide with one or more sialic acids.', true),
     Q('Ceramide consists of:', ['Glycerol + two fatty acids', 'Sphingosine + a fatty acid (amide bond)', 'Cholesterol + a fatty acid', 'Sphingosine + phosphocholine'], 1, 'The fatty acid is attached to the amino group of sphingosine through an amide bond.'),
     Q('The ganglioside "GM2" has how many sialic acid residues?', ['None', 'One', 'Two', 'Three'], 1, 'M = mono (one sialic acid). The 2 is the migration order.')]),

  msec(14, 'Sphingolipidoses: the lysosomal storage diseases',
    nlead('A missing lysosomal hydrolase leaves its sphingolipid substrate undegraded, so it accumulates. Symptoms appear where that substrate is normally abundant.') +
    pn('<b>Tissue logic.</b> The nervous system is rich in glycolipids, so neurological signs follow. The liver and spleen are rich in macrophages, so hepatosplenomegaly follows.') +
    ntb(['Disease', 'Deficient enzyme', 'Accumulated substance', 'Key features'], [
      ['Tay-Sachs', 'Hexosaminidase A', 'GM2 ganglioside', 'Developmental delay, weakness, blindness; cherry-red spot; <b>no</b> hepatosplenomegaly (unlike Niemann-Pick). Onion-skin lysosomes'],
      ['Fabry', 'α-Galactosidase A', 'Globotriaosylceramide (ceramide trihexoside)', 'Angiokeratomas, hypohidrosis, painful neuropathy, renal failure; <b>X-linked recessive</b>, fully in males'],
      ['Metachromatic leukodystrophy', 'Arylsulfatase A', 'Cerebroside sulfate', 'Demyelination; ataxia, dementia, psychiatric signs in adults'],
      ['Krabbe', 'β-Galactosidase (galactocerebrosidase)', 'Galactocerebroside, psychosine', 'Developmental delay, almost no myelin; globoid cells; optic atrophy'],
      ['Gaucher', 'β-Glucosidase (glucocerebrosidase)', 'Glucocerebroside', 'Most common. Hepatosplenomegaly, bone erosion, avascular necrosis of femoral head, pancytopenia; "crumpled tissue paper" macrophages'],
      ['Niemann-Pick', 'Sphingomyelinase', 'Sphingomyelin', 'Hepatosplenomegaly, foam cells; cherry-red spot; neurodegeneration'],
      ['Farber', 'Ceramidase', 'Ceramide', 'Hoarse voice, dermatitis, skeletal deformity']]) +
    pn('<b>Inheritance.</b> Most are autosomal recessive. Only Fabry is X-linked recessive, a perennial exam point.') +
    pn('<b>Treatment.</b> Enzyme replacement therapy (ERT) was first used in Gaucher disease in 1991. The intravenous enzyme is endocytosed through the mannose-6-phosphate receptor (and the macrophage mannose receptor) and delivered to the lysosome. Gene therapy with AAV vectors is under development.') +
    pn('<b>Two diseases with a cherry-red spot.</b> Tay-Sachs (no organomegaly) and Niemann-Pick (with hepatosplenomegaly). This is how they are told apart.') +
    pb('<b>How M6P targeting works.</b> New lysosomal hydrolases get a mannose-6-phosphate tag in the cis-Golgi. M6P receptors bind them in the trans-Golgi network, carry them in vesicles to the acidic late endosome, where the lower pH lowers the receptor\'s affinity and the cargo is released. The empty receptor recycles. If the tag is missing (I-cell disease), the enzymes are secreted instead.') +
    pb('<b>Gaucher therapy.</b> Imiglucerase (ERT) and the substrate-reduction drugs eliglustat and miglustat.') +
    pc('<b>Check this.</b> The note labels Gaucher "splice-site mutation" and Tay-Sachs "frameshift mutation". These are the common founder mutations in Ashkenazi Jewish patients, not the only mutations. Many different alleles exist.'),
    [Q('Which sphingolipidosis is X-linked recessive?', ['Gaucher', 'Fabry', 'Tay-Sachs', 'Krabbe'], 1, 'Fabry (α-galactosidase A) is the only X-linked one in this group.', true),
     Q('A child has a cherry-red macular spot, neurodegeneration and <b>no</b> hepatosplenomegaly. Which enzyme is missing?', ['Sphingomyelinase', 'Hexosaminidase A', 'Glucocerebrosidase', 'Ceramidase'], 1, 'Tay-Sachs: hexosaminidase A, GM2 accumulates. Niemann-Pick has the same eye sign but with organomegaly.'),
     Q('"Crumpled tissue paper" macrophages and avascular necrosis of the femoral head suggest:', ['Tay-Sachs', 'Fabry', 'Gaucher', 'Farber'], 2, 'Gaucher cells store glucocerebroside.'),
     Q('How does infused enzyme reach the lysosome in enzyme replacement therapy?', ['By simple diffusion', 'Through mannose-6-phosphate (and mannose) receptor-mediated endocytosis', 'By crossing the nuclear pore', 'By a P-glycoprotein pump'], 1, 'The M6P tag on the enzyme is recognised by receptors that carry it into the cell and on to the lysosome.'),
     Q('A boy has angiokeratomas, painful neuropathy and renal failure. Which substance accumulates?', ['GM2', 'Globotriaosylceramide', 'Sphingomyelin', 'Galactocerebroside'], 1, 'Fabry disease.')]),

  msec(15, 'Gangliosides, Guillain-Barré syndrome and bioactive sphingolipids',
    nlead('Neuronal membranes are rich in gangliosides. Some bacteria carry sugar chains that look just like them.') +
    pn('<b>Molecular mimicry.</b> The lipo-oligosaccharide (LOS) of some bacteria, especially <i>Campylobacter jejuni</i>, resembles human gangliosides. Infection (or vaccination) raises antibodies against bacterial LOS. These cross-react with neuronal gangliosides (for example anti-GM1), activate complement, damage the nodes of Ranvier and cause demyelination, giving ascending paralysis. This is Guillain-Barré syndrome (GBS).') +
    pn('<b>Two forms.</b> The axonal form (AMAN) and the demyelinating form (AIDP).') +
    pn('<b>Sphingolipids also signal (to be well informed).</b> The balance of three molecules, the "sphingolipid rheostat", decides cell fate.') +
    ntb(['Molecule', 'Effect'], [['Ceramide', 'Senescence, differentiation, apoptosis, cell-cycle arrest'], ['Sphingosine', 'Apoptosis, cell-cycle arrest'], ['Sphingosine-1-phosphate (S1P)', 'Proliferation, migration, angiogenesis, inflammation, protection from apoptosis. Acts through S1P receptors']]) +
    pb('<b>S1P in practice.</b> S1P receptors steer lymphocytes out of lymph nodes. Fingolimod (a S1P receptor modulator) traps lymphocytes in the nodes and is used in multiple sclerosis.') +
    pb('<b>GBS treatment and hallmark.</b> Albuminocytological dissociation in CSF (high protein, normal cells). Treatment is IVIG or plasma exchange.') +
    pb('<b>GM1 as a toxin receptor.</b> The cholera toxin B subunit binds GM1 on intestinal cells; this is also why a ganglioside is "a way into the cell" for pathogens.'),
    [Q('Why does Campylobacter jejuni infection sometimes lead to Guillain-Barré syndrome?', ['The bacterium infects Schwann cells directly', 'Antibodies against bacterial LOS cross-react with nerve gangliosides (molecular mimicry)', 'The bacterium produces a neurotoxin', 'It deletes myelin genes'], 1, 'Shared glycan structures between bacterial LOS and gangliosides such as GM1.', true),
     Q('Which sphingolipid promotes proliferation and protects from apoptosis?', ['Ceramide', 'Sphingosine', 'Sphingosine-1-phosphate', 'Sphingomyelin'], 2, 'S1P pushes towards survival; ceramide and sphingosine push towards apoptosis.'),
     Q('The "sphingolipid rheostat" refers to:', ['The balance of ceramide, sphingosine and S1P deciding cell fate', 'The temperature at which sphingolipids melt', 'The rate of ganglioside degradation', 'The ratio of GM1 to GM2'], 0, 'Relative levels of these three messengers set the cell\'s decision.')]),

  msec(16, 'Cholesterol: structure and the fluidity buffer',
    nlead('A small, flat, amphipathic molecule that wedges itself between phospholipids: a steroid ring system, a 3-hydroxyl group as polar head, and a short hydrocarbon tail.') +
    pn('<b>A two-way buffer.</b> At <i>high</i> temperature cholesterol restricts the movement of phospholipid tails and lowers fluidity. At <i>low</i> temperature it stops the tails packing into a regular crystalline array and keeps the membrane fluid. So cholesterol neither solidifies nor melts a membrane: it is a fluidity buffer.') +
    pn('<b>Position.</b> The hydroxyl group sits at the water surface among the phospholipid heads; the rings lie alongside the upper part of the tails.') +
    ntb(['Form', 'Hydrolysable?', 'Where'], [['Free cholesterol', 'No (no ester bond)', 'Membranes'], ['Cholesteryl ester', 'Yes (ester at C3)', 'Lipid droplets, lipoprotein cores (storage and transport)']]) +
    pb('<b>Transition temperature.</b> A membrane of pure saturated lipids "freezes" sharply at its transition temperature. Cholesterol widens and smooths that transition, which is why cells that rely on membrane function stay functional across temperature changes.') +
    pb('<b>Where cholesterol is high and low.</b> The plasma membrane is cholesterol-rich (about 30 to 40 mol%); the ER is poor in it, which is why the ER can sense small changes (see SREBP).') +
    pc('<b>Check this.</b> A student summary may say cholesterol "makes the membrane rigid". That is true only at high temperature or for the ordered raft domains; at low temperature it fluidises. The exam answer is "buffer".'),
    [Q('At low temperature, cholesterol in a membrane:', ['Freezes it solid', 'Prevents tight crystalline packing of fatty acid tails and so preserves fluidity', 'Dissolves the bilayer', 'Has no effect'], 1, 'It disrupts regular packing at low temperature, and restricts motion at high temperature.', true),
     Q('Which description of cholesterol in the bilayer is correct?', ['Its hydroxyl group faces the hydrophobic core', 'Its hydroxyl sits near the phospholipid heads, its rings beside the upper tails', 'It spans the whole bilayer like a protein', 'It sits only in the outer leaflet'], 1, 'The polar OH is at the surface; the rigid rings alongside the tails.'),
     Q('Cholesteryl ester differs from free cholesterol because it:', ['Has an ester at C3 and is the storage form', 'Is more polar', 'Is a membrane component', 'Has glycerol'], 0, 'An acyl group on the 3-OH makes it very hydrophobic, for droplets and lipoprotein cores.')]),

  msec(17, 'Lipid rafts and caveolae',
    nlead('A raft is a small, ordered patch of membrane enriched in sphingolipids and cholesterol.') +
    pn('<b>Properties.</b> A raft is thicker and less fluid than its surroundings and drifts across the membrane "like a raft". Cholesterol fits between the straight, saturated tails of sphingolipids and orders them.') +
    pn('<b>Proteins that gather there:</b> GPI-linked proteins (outer face), caveolin, doubly acylated proteins (palmitoyl, myristoyl) and prenylated proteins (inner face).') +
    pn('<b>Why they matter.</b> Concentrating signalling molecules into one place makes a signalling platform. Rafts are also routes for endocytosis (caveolae) and entry points for some pathogens and toxins.') +
    pb('<b>Caveolae</b> are flask-shaped invaginations of 50 to 100 nm, built around caveolin. They hold eNOS, insulin-receptor signalling components and are involved in GLUT4 translocation in adipocytes and muscle, in a pathway inside rafts.') +
    pb('<b>Insulin receptor example.</b> Cholesterol content affects the way the insulin receptor works, an example of how raft composition tunes signalling.') +
    pc('<b>Check this.</b> The Final Topic List wording says sphingomyelin has a "glycolipid role of protein degradation via rafts". This line is unclear. The lecture states only that rafts are enriched in sphingolipids and cholesterol and act as signalling and endocytic platforms.'),
    [Q('Lipid rafts are enriched in:', ['Phosphatidylserine and PIP₂', 'Cholesterol and sphingolipids', 'Cardiolipin', 'Triacylglycerol'], 1, 'Ordered domains of sphingolipid and cholesterol.', true),
     Q('Which proteins are typical raft residents?', ['GPI-anchored proteins and caveolin', 'Only the cytochrome c oxidase subunits', 'Histones', 'Ribosomal proteins'], 0, 'Outer-leaflet GPI-linked proteins and inner-leaflet acylated proteins and caveolin.'),
     Q('A raft compared with the surrounding membrane is:', ['Thinner and more fluid', 'Thicker and less fluid', 'Free of protein', 'Made of cardiolipin'], 1, 'Cholesterol orders the long saturated tails.')]),

  msec(18, 'How cholesterol controls itself: SREBP, SCAP, INSIG and statins',
    nlead('In the ER, cholesterol inhibits its own synthesis in two ways at once.') +
    pn('<b>1. Direct.</b> Cholesterol inhibits HMG-CoA reductase (and promotes its degradation), the rate-limiting enzyme of cholesterol synthesis.') +
    pn('<b>2. Transcriptional.</b> It blocks the activation of SREBP (sterol regulatory element-binding protein).') +
    ntb(['', 'ER cholesterol LOW', 'ER cholesterol HIGH'], [
      ['Complex', 'SCAP-SREBP leaves the ER', 'INSIG-SCAP-SREBP is retained in the ER'],
      ['Route', 'ER → Golgi; cut by S1P and S2P proteases', 'No transport; SREBP not cleaved'],
      ['Nucleus', 'Active N-terminal SREBP enters and switches on target genes', 'No activation'],
      ['Genes', '<b>Hmgcr</b> (synthesis ↑) and <b>Ldlr</b> (LDL uptake ↑)', 'Off']]) +
    pn('<b>SCAP</b> is the sterol sensor and escort. When cholesterol binds SCAP, SCAP binds <b>INSIG</b>, an ER anchor, and the complex stays put. When cholesterol falls, INSIG lets go and SCAP takes SREBP to the Golgi.') +
    pn('<b>Statins</b> inhibit HMG-CoA reductase. Intracellular cholesterol falls, SREBP is activated, LDL receptors rise, and clearance of LDL from the blood increases. Much of the drug effect comes from this receptor upregulation, not from "blocking synthesis" alone.') +
    pb('<b>Insulin and SREBP.</b> Insulin raises SREBP-1c (fatty acid and triglyceride genes) and lowers Insig-2a in liver, tying cholesterol and lipogenesis to feeding. SREBP-2 is the cholesterol isoform; SREBP-1c the fatty-acid one. mTOR also modulates SREBP.') +
    pb('<b>miR-33a</b> sits in an intron of the SREBP-2 gene. When SREBP is active, miR-33 rises and blocks ABCA1, so cholesterol is kept rather than exported.'),
    [Q('When ER cholesterol is <b>high</b>, what happens to SCAP-SREBP?', ['It travels to the Golgi', 'It binds INSIG and is retained in the ER', 'It enters the nucleus', 'It is degraded by statins'], 1, 'Cholesterol binds SCAP, SCAP binds INSIG, the complex is retained, SREBP is not activated.', true),
     Q('Which genes does active SREBP switch on?', ['Abca1 and Idol', 'Hmgcr and Ldlr', 'Only Ldlr', 'Cyp7a1 and Abcg5'], 1, 'HMG-CoA reductase (synthesis) and the LDL receptor (uptake): "bring in and build".'),
     Q('Which protein is the sterol sensor that escorts SREBP to the Golgi?', ['INSIG', 'SCAP', 'LXR', 'Caveolin'], 1, 'SCAP binds cholesterol and, when sterol is low, carries SREBP out of the ER.'),
     Q('How does a statin lower plasma LDL-cholesterol?', ['It blocks LDL receptors', 'It lowers cellular cholesterol, so SREBP raises LDL-receptor numbers and clears more LDL', 'It blocks ABCA1', 'It increases IDOL'], 1, 'Inhibit HMG-CoA reductase → low cholesterol → SREBP active → more LDLR → more LDL cleared.'),
     QM('Which are proteolytic steps or compartments needed to activate SREBP?', ['Golgi', 'S1P protease', 'S2P protease', 'Nuclear pore import of the N-terminal fragment', 'Lysosome'], [0, 1, 2, 3], 'SREBP goes ER → Golgi, is cut by S1P and S2P, and the released N-terminal domain enters the nucleus. The lysosome is not involved.')]),

  msec(19, 'LXR, ABCA1 and IDOL: the "send it out" system; HDL formation',
    nlead('A second transcriptional system works in the opposite direction. When cholesterol is high, oxysterols switch on LXR.') +
    pn('<b>LXR-RXR</b> is inactive without ligand. <b>Oxysterols</b> (oxidised cholesterol) bind LXR and activate it. Target genes: <b>Abca1</b> and <b>Abcg1</b> (export cholesterol to HDL) and <b>Idol</b> (a ubiquitin ligase that tags the LDL receptor for degradation).') +
    pn('<b>Four genes to memorise.</b> Hmgcr (made by SREBP): synthesis. Ldlr (SREBP): LDL uptake. Abca1 (LXR): exports cholesterol to HDL. Idol (LXR): degrades the LDL receptor. SREBP = bring in and build. LXR = send out and remove the receptor.') +
    ntb(['', 'SREBP system', 'LXR-RXR system'], [['Switched on by', 'Low cholesterol', 'High cholesterol (oxysterols)'], ['Genes', 'Hmgcr, Ldlr', 'Abca1, Abcg1, Idol'], ['Net effect', 'More cholesterol made and taken up', 'Cholesterol exported, fewer LDL receptors']]) +
    pn('<b>ABCA1</b> is activated by apoA-I. It exports cholesterol and phospholipid to <i>lipid-poor apoA-I</i>, forming nascent HDL. This is the first step of reverse cholesterol transport.') +
    pb('<b>HDL maturation.</b> On the HDL surface LCAT esterifies cholesterol (taking the acyl group from PC), so cholesteryl ester moves to the HDL core and the particle becomes spherical. HDL then delivers cholesterol to the liver through SR-B1, or passes it to other lipoproteins through CETP.') +
    pb('<b>Tangier disease</b> is caused by loss-of-function mutations in ABCA1: very low HDL and cholesterol accumulation in macrophages (orange tonsils).'),
    [Q('IDOL is an:', ['ATPase', 'E3 ubiquitin ligase that promotes LDL-receptor degradation', 'Kinase', 'Cholesterol transporter'], 1, 'LXR induces IDOL, which ubiquitinates the LDL receptor so there are fewer receptors on the surface.', true),
     Q('Which lipid derivatives activate LXR?', ['Oxysterols', 'Phosphatidylserine', 'Ceramides', 'Free fatty acids'], 0, 'Oxysterols are the natural LXR ligands.'),
     Q('ABCA1 transfers cholesterol and phospholipid to which acceptor?', ['Chylomicron', 'Lipid-poor apoA-I', 'LDL', 'Albumin'], 1, 'This makes nascent HDL.'),
     Q('A cell has high cholesterol. Which combined response is expected?', ['SREBP active, LXR inactive', 'SCAP-SREBP retained, LXR active, more ABCA1 and IDOL', 'More HMG-CoA reductase', 'More LDL receptors'], 1, 'High cholesterol: stop making and importing, start exporting.')]),

  msec(20, 'The fluid mosaic model and kinds of membrane protein',
    nlead('Proteins float like a mosaic in the fluid sea of the lipid bilayer.') +
    pn('<b>Key rule.</b> Any sugar chain on a membrane protein or lipid faces the outside of the cell (the extracellular or lumenal face).') +
    ntb(['Type', 'How it sits', 'How to remove it'], [
      ['Integral', 'Embedded in the bilayer; some span it (transmembrane), others are in one leaflet only', 'Needs detergent'],
      ['Peripheral', 'Loosely bound to the surface by ionic or protein-protein contacts', 'Change ionic strength or pH'],
      ['Lipid-linked', 'Attached by a lipid anchor, e.g. GPI (outer face)', 'Phospholipase C releases GPI proteins']]) +
    pb('<b>Why glycans face out.</b> Proteins are glycosylated in the lumen of the ER and Golgi. When a vesicle fuses with the plasma membrane its lumen becomes the outside, so the sugar chains end up on the extracellular face. Orientation is therefore fixed at synthesis.') +
    pb('<b>Lateral versus transverse movement.</b> Lipids and proteins diffuse laterally in the plane quickly, but flip-flop across the bilayer is rare without a translocase.'),
    [Q('In the fluid mosaic model, carbohydrate chains of glycoproteins and glycolipids lie:', ['On the cytosolic face', 'On the extracellular face', 'In the hydrophobic core', 'On both faces equally'], 1, 'Sugar chains face the outside.', true),
     Q('An integral membrane protein is removed from the membrane by:', ['High salt', 'A detergent', 'Changing pH slightly', 'Dilution'], 1, 'It sits in the hydrophobic core, so a detergent is needed.')]),

  msec(21, 'The glycocalyx and glycophorin',
    nlead('Our cells are coated in sugar. The coat is built in four ways.') +
    ntb(['Type', 'What it is'], [['Proteoglycan', 'Core protein with long glycosaminoglycan (GAG) chains'], ['Glycoprotein', 'Protein with short oligosaccharides: N-linked (to Asn) or O-linked (to Ser/Thr)'], ['GPI-anchored protein', 'Protein hung from the outer face by a glycophosphatidylinositol anchor'], ['Glycosphingolipid', 'Sugar attached directly to ceramide']]) +
    pn('<b>N-linked</b> glycans attach to the amide nitrogen of asparagine. <b>O-linked</b> glycans attach to the hydroxyl of serine or threonine.') +
    pn('<b>Glycophorin</b> is the major transmembrane protein of the red cell and is very rich in negatively charged sialic acid. It accounts for about 60% of the red cell\'s negative surface charge. Red cells therefore repel each other and the vessel wall, and do not aggregate. When glycophorin sialic acid falls, aggregation rises.') +
    pb('<b>Why this matters clinically.</b> Rouleaux (stacked red cells) form when surface charge falls or plasma fibrinogen and globulins rise, which is also the basis of the ESR.') +
    pb('<b>Glycans do more than coat.</b> They shield the surface, mediate cell-cell recognition (selectins, siglecs), and in the gut form a barrier. Pathogens such as influenza bind sialic acids, and the drug oseltamivir blocks the viral neuraminidase.'),
    [Q('Which amino acid carries N-linked glycans?', ['Serine', 'Threonine', 'Asparagine', 'Tyrosine'], 2, 'N-glycans are linked to the amide N of asparagine; O-glycans to Ser/Thr hydroxyls.', true),
     Q('A proteoglycan is defined as:', ['A protein with short branched oligosaccharides', 'A core protein with long glycosaminoglycan chains', 'A lipid with sugars', 'A GPI-anchored enzyme'], 1, 'Core protein plus GAG chains.'),
     Q('The strong negative surface charge of red cells comes mostly from:', ['Phosphatidylserine', 'Sialic acid on glycophorins', 'Cardiolipin', 'Spectrin'], 1, 'Glycophorin sialic acid, about 60% of the charge.'),
     Q('If red-cell sialic acid is reduced, expect:', ['Less aggregation', 'More aggregation', 'No change', 'Faster glucose uptake'], 1, 'Less repulsion, so cells stick together more.')]),

  msec(22, 'Sialic acid: the clock for plasma proteins, and CSF leaks',
    nlead('Sialic acid (N-acetylneuraminic acid, NANA, Neu5Ac) is an acidic sugar at the very end of the glycan chains of many plasma glycoproteins.') +
    pn('<b>How an old protein is tagged.</b> (1) Over time <i>sialidase</i> (neuraminidase) removes the terminal sialic acid, exposing galactose. (2) The lectin <i>asialoglycoprotein receptor</i> (ASGPR) on hepatocytes recognises the exposed galactose. (3) The complex is endocytosed and degraded. Losing sialic acid means being labelled "an old protein".') +
    pn('<b>Clinical use: CSF leak.</b> Asialotransferrin (β₂-transferrin) is found in cerebrospinal fluid but not in normal serum or secretions. Finding it in fluid from the nose or ear points to a CSF leak after skull injury.') +
    pn('<b>To be well informed.</b> Cancer cells often show hypersialylation: immune escape, metastasis, reduced inflammatory signalling and better survival. Platelet P-selectin, pathogens, toxins and immune cells with siglecs also interact through sialic acid.') +
    pb('<b>Why β₂-transferrin only in CSF?</b> Neuraminidase activity in the brain removes sialic acid from transferrin, so CSF carries the desialylated form. Serum carries the sialylated form. The test compares the nasal sample against a paired serum.') +
    pb('<b>Reduced ASGPR activity</b> (or a block of uptake) means desialylated proteins stay longer in the plasma.'),
    [Q('After the terminal sialic acid is removed from a glycoprotein, which sugar is exposed?', ['Mannose', 'Galactose', 'Fucose', 'Glucose'], 1, 'Galactose, which the hepatic ASGPR recognises.', true),
     Q('Which receptor clears desialylated glycoproteins in the liver?', ['LDL receptor', 'Asialoglycoprotein receptor', 'Mannose-6-phosphate receptor', 'Scavenger receptor'], 1, 'A hepatocyte lectin that binds terminal galactose.'),
     Q('β₂-transferrin in clear nasal discharge after a head injury suggests:', ['Allergic rhinitis', 'A CSF leak', 'Sinusitis', 'Iron deficiency'], 1, 'Asialotransferrin is a CSF marker.'),
     Q('If hepatic ASGPR activity falls while production is unchanged:', ['Desialylated glycoproteins are cleared faster', 'They persist longer in plasma', 'They are secreted in bile', 'No effect'], 1, 'Less uptake means longer plasma half-life.')]),

  msec(23, 'ABO blood groups: which sugar does each enzyme add?',
    nlead('All start from the same H (O) substance. The sugar added decides the group.') +
    ntb(['Group', 'Enzyme', 'Added to H substance'], [['A', 'GalNAc transferase', 'N-acetylgalactosamine'], ['B', 'Gal transferase', 'Galactose'], ['AB', 'Both enzymes', 'One A chain and one B chain'], ['O', 'Neither', 'H substance unchanged']]) +
    pn('<b>Exam scope.</b> The lecture said the detailed structure of the complex oligosaccharide chain will not be asked. Be sure of which enzyme adds which sugar.') +
    pb('<b>Why the antibodies exist.</b> A person lacking A or B makes antibodies against it (anti-A, anti-B), probably triggered by gut bacteria that carry similar sugars. So group O people have both antibodies, AB people have none.') +
    pb('<b>Where the antigens sit.</b> The same carbohydrate determinants are on glycoproteins and glycolipids of red cells; the handwritten note adds that carbohydrate surface antigens can affect susceptibility to some pathogens (cholera is reported to be more severe in group O).') +
    pb('<b>Bombay phenotype.</b> Absence of the H (FUT1) enzyme gives no H substance at all, so A and B cannot be built. These people react as group O but have anti-H and cannot receive ordinary O blood.'),
    [Q('The A determinant is made by a glycosyltransferase that adds:', ['Galactose', 'N-acetylgalactosamine', 'Fucose', 'Sialic acid'], 1, 'GalNAc transferase gives A; galactose transferase gives B.', true),
     Q('What is on the red cell surface of a group O person with a normal H gene?', ['A antigen', 'B antigen', 'H substance without A or B additions', 'Nothing'], 2, 'Neither enzyme works, so the H substance remains.'),
     Q('A and B antigens differ because:', ['They are made from different precursors', 'Different glycosyltransferases add different terminal sugars to the same H substance', 'One is a protein, the other a lipid', 'They are made in different cells'], 1, 'Same precursor, different terminal sugar.')]),

  msec(24, 'Protein-to-lipid ratio of different membranes',
    nlead('The more complex the membrane\'s job, the more protein it carries.') +
    ntb(['Membrane', 'Protein : lipid (by mass)', 'Why'], [
      ['Myelin', '0.23 (lowest)', 'An electrical insulator: lipid overwhelmingly predominates'],
      ['Mouse hepatocyte plasma membrane', '≈ 0.85', ''],
      ['Human erythrocyte plasma membrane', '≈ 1.1', ''],
      ['HeLa cell plasma membrane', '≈ 1.3 to 1.5', ''],
      ['Sarcoplasmic reticulum', '≈ 2.0', 'Densely packed Ca²⁺-ATPase'],
      ['Inner mitochondrial membrane', '3.2 (highest)', 'Respiratory chain complexes and ATP synthase']]) +
    pn('<b>Myelin and conduction.</b> Myelin raises the resistance and lowers the capacitance of an axon segment, so less current leaks and the action potential jumps node to node (saltatory conduction). Change in charge ΔQ = C × ΔV, so lower capacitance means less charge to move for the same voltage change.') +
    pb('<b>The exception is the rule.</b> Proteins equal or exceed lipid in nearly all membranes. Myelin is the outstanding exception.') +
    pc('<b>Check this.</b> The Final Topic List text lists lysosomal and Golgi membranes with approximate ratios ("1:2 to 1:4"). These are not in the lecture and are not reliable. For the exam use the bar chart: myelin 0.23 lowest, inner mitochondrial membrane 3.2 highest.'),
    [Q('Which membrane has the lowest protein-to-lipid ratio?', ['Inner mitochondrial membrane', 'Myelin', 'Sarcoplasmic reticulum', 'Red cell plasma membrane'], 1, 'Myelin, about 0.23.', true),
     Q('Which membrane has the highest?', ['Myelin', 'Mitochondrial inner membrane', 'Hepatocyte plasma membrane', 'Sarcoplasmic reticulum'], 1, 'About 3.2: it carries the electron-transport chain and ATP synthase.'),
     Q('Why does myelin speed up conduction?', ['It increases effective membrane resistance and lowers capacitance', 'It adds Na⁺ channels', 'It pumps K⁺', 'It lowers the axon diameter'], 0, 'Less current leaks and less charge is needed per voltage change.')]),

  msec(25, 'Endocytosis: the LDL receptor and GPCR desensitisation',
    nlead('The Final Topic List asks for two examples of endocytosis: the LDL receptor and the G-protein-coupled receptor. Both begin in a clathrin-coated pit.') +
    pn('<b>The LDL receptor cycle.</b> LDL (apoB-100) binds the LDL receptor on the cell surface. The receptor-LDL complex gathers into a <b>clathrin-coated pit</b> (using the adaptor AP2), is pinched off by <b>dynamin</b>, and becomes an endosome. The endosome acidifies, so the lower pH makes LDL <i>let go</i> of the receptor (the binding is pH-dependent). The receptor recycles to the surface, while LDL goes on to the lysosome.') +
    pn('<b>The fate of LDL cholesterol.</b> In the lysosome lysosomal acid lipase hydrolyses the cholesteryl esters. Free cholesterol enters the cell pool, suppresses HMG-CoA reductase and the SREBP pathway, lowers LDL-receptor synthesis, and is re-esterified by <b>ACAT</b> for storage.') +
    pn('<b>Familial hypercholesterolaemia (FH).</b> Defective LDL receptors (or apoB-100, or PCSK9 gain-of-function) leave LDL in the blood, which gives tendon xanthomas, corneal arcus and early atherosclerosis.') +
    pn('<b>GPCR desensitisation.</b> After an agonist activates a GPCR, a <b>G-protein receptor kinase (GRK)</b> phosphorylates the receptor. <b>β-arrestin</b> binds the phosphorylated receptor, uncouples it from the G protein and recruits clathrin and AP2. Dynamin pinches the vesicle off. In the endosome a phosphatase (PP2A) can dephosphorylate the receptor so it recycles to the surface (resensitisation); otherwise it goes to the lysosome and is degraded (down-regulation).') +
    pb('<b>Sources.</b> The handwritten student note (page 6) and the Korean notes (pages 67 to 69) give the LDL receptor cycle and the GRK/arrestin cycle as outlines; the lecture slide set does not detail them.') +
    pc('<b>Check this.</b> These two cycles are written in the course notes as short outlines. The step details above (AP2, dynamin, PP2A, ACAT) are standard textbook knowledge added to complete them.'),
    [Q('Why does LDL release from its receptor in the endosome?', ['The endosome is acidic, which lowers the binding', 'The receptor is degraded', 'Calcium rises', 'ATP is hydrolysed'], 0, 'LDL-receptor binding is pH-dependent: the acidic endosome releases LDL, and the receptor recycles.', true),
     Q('What happens to the receptor after LDL is released?', ['It is degraded in the lysosome with LDL', 'It recycles to the plasma membrane', 'It enters the nucleus', 'It is secreted'], 1, 'The LDL receptor is reused many times (the lysosome gets the LDL).'),
     Q('Which enzyme re-esterifies free cholesterol inside the cell for storage?', ['LCAT', 'ACAT', 'HMG-CoA reductase', 'Lysosomal acid lipase'], 1, 'ACAT (acyl-CoA:cholesterol acyltransferase) makes cholesteryl ester. LCAT works in plasma on HDL.'),
     Q('Which protein binds a phosphorylated GPCR and uncouples it from its G protein?', ['Dynamin', 'β-Arrestin', 'Clathrin', 'PP2A'], 1, 'GRK phosphorylates, β-arrestin binds, then clathrin and dynamin do the internalising.'),
     Q('Dynamin\'s role in endocytosis is to:', ['Phosphorylate the receptor', 'Pinch the coated vesicle off the membrane (a GTPase)', 'Acidify the endosome', 'Esterify cholesterol'], 1, 'Dynamin is the scission GTPase.')]),
];
