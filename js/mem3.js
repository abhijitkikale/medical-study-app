import { pn, pb, pc, nlead, ntb, Q, QM } from './neurolib.js';
import { msec } from './memlib.js';

// Sections 26 to 38: permeability, transporters, aquaporins, ion gradients, the four ATP pump classes, Na/K-ATPase, cardiac glycosides, Ca pumps.
export const MS3 = [
  msec(26, 'The membrane as a selective semipermeable barrier; classes of transport',
    nlead('A protein-free lipid bilayer lets molecules cross at a rate set by size and polarity. Real membranes add proteins to change that.') +
    ntb(['Class', 'Examples', 'Permeability of a pure bilayer'], [
      ['Hydrophobic molecules', 'O₂, CO₂, N₂, steroid hormones', 'Very high'],
      ['Small uncharged polar molecules', 'H₂O, urea, glycerol', 'High'],
      ['Large uncharged polar molecules', 'Glucose', 'Low'],
      ['Ions', 'H⁺, Na⁺, HCO₃⁻, K⁺, Ca²⁺, Cl⁻, Mg²⁺', 'Effectively impossible']]) +
    pn('<b>Classification of transport.</b>') +
    ntb(['Mode', 'Needs protein?', 'Direction', 'Energy'], [
      ['Passive (simple) diffusion', 'No', 'Down the gradient', 'None'],
      ['Facilitated diffusion (carrier or channel)', 'Yes', 'Down the gradient', 'None'],
      ['Primary active transport (ATPase pumps, ABC transporters)', 'Yes', 'Against the gradient', 'ATP directly'],
      ['Secondary active transport (cotransporters)', 'Yes', 'Against the gradient for one solute', 'Borrows the gradient of another ion']]) +
    pn('<b>By direction.</b> Uniporter: one substance, one direction. Symporter: two substances, same direction. Antiporter: two substances, opposite directions.') +
    pn('<b>Four properties of a transporter.</b> Unlike channels, transporters behave like enzymes: substrate specificity, saturability (a V<sub>max</sub> exists), regulation and inhibition. A channel is a pore and does not saturate in the same way.') +
    pb('<b>Competitive inhibition.</b> A structurally related molecule that occupies the binding site lowers apparent affinity but not V<sub>max</sub>. Maximum uptake depends on the number of carriers and the cycle rate per carrier.') +
    pb('<b>Ions and charge.</b> For an ion, the driving force is the electrochemical gradient: concentration difference plus membrane voltage, not concentration alone.'),
    [Q('Which solute crosses a pure phospholipid bilayer most readily?', ['Na⁺', 'Glucose', 'A small nonpolar molecule such as O₂', 'Ca²⁺'], 2, 'Small, uncharged and lipid-soluble molecules diffuse through the hydrophobic core.', true),
     Q('Facilitated diffusion differs from simple diffusion because it:', ['Needs ATP', 'Needs a specific membrane protein and shows saturation', 'Moves solutes uphill', 'Works only for ions'], 1, 'It is still downhill and passive, but a protein with a finite number of sites is needed.'),
     Q('Primary active transport is characterised by:', ['Use of another ion gradient', 'Direct coupling to ATP hydrolysis', 'No protein', 'Movement down the gradient'], 1, 'Pumps and ABC transporters use ATP directly.'),
     Q('Define symport.', ['One solute, one direction', 'Two solutes moved in the same direction', 'Two solutes in opposite directions', 'A pore for water'], 1, 'Both solutes go the same way.'),
     Q('Which property do carriers have that simple diffusion does not?', ['Dependence on concentration gradient', 'A V<sub>max</sub> set by a finite number of binding sites', 'Movement of hydrophobic molecules', 'Lack of specificity'], 1, 'Saturability, as with enzymes.')]),

  msec(27, 'Glucose carriers: GLUT (uniport) and SGLT (symport)',
    nlead('The GLUT family moves glucose down its gradient by facilitated diffusion. The SGLT family moves it uphill by borrowing the Na⁺ gradient.') +
    ntb(['Transporter', 'Where', 'Notes'], [
      ['GLUT1 (SLC2A1)', 'Red cells, blood-brain barrier, placenta', 'Basal glucose uptake; low K<sub>m</sub> (about 3 mM)'],
      ['GLUT2 (SLC2A2)', 'Liver, pancreatic β-cell, intestine (basolateral), kidney', 'High K<sub>m</sub> (about 17 mM): removes excess glucose after a meal; glucose sensing for insulin release'],
      ['GLUT3 (SLC2A3)', 'Neurons, testis', 'Low K<sub>m</sub>, high turnover number: efficient basal uptake'],
      ['GLUT4 (SLC2A4)', 'Muscle, fat, heart', '<b>Insulin-stimulated</b>'],
      ['GLUT5 (SLC2A5)', 'Intestine, testis, kidney', '<b>Fructose</b> transport'],
      ['GLUT9', 'Liver, kidney, intestine, lung, placenta', 'Transports <b>urate</b> and glucose']]) +
    pn('<b>Gene name.</b> GLUTs are encoded by the <i>SLC</i> (solute carrier) gene family; each gene encodes a membrane-bound transporter.') +
    pn('<b>Facilitated diffusion in a red cell.</b> GLUT1 alternates between an outward-facing and an inward-facing conformation. Glucose only moves down the gradient, and the carrier shows saturation, specificity and competition by sugar analogues.') +
    pn('<b>SGLT1</b> in the intestinal brush border and renal tubule is a Na⁺-glucose <b>symporter</b>. The downhill entry of Na⁺ drives glucose in against its gradient (secondary active transport). The Na⁺/K⁺-ATPase on the basolateral membrane keeps cytosolic Na⁺ low. Glucose then leaves the cell through GLUT2.') +
    pb('<b>The key trap.</b> GLUT1 is a <i>uniporter</i>; SGLT1 is a <i>symporter</i>. Na⁺ entry is not needed for GLUT1.') +
    pb('<b>SGLT2 inhibitors</b> (empagliflozin, dapagliflozin) block most renal glucose reabsorption and treat type 2 diabetes. <b>Oral rehydration therapy</b> works because SGLT1 brings Na⁺ and glucose in together, and water follows.'),
    [Q('Which glucose transporter is insulin-responsive?', ['GLUT1', 'GLUT2', 'GLUT3', 'GLUT4'], 3, 'GLUT4 in muscle and fat moves to the surface with insulin.', true),
     Q('In red cells GLUT1 is a:', ['Symporter', 'Uniporter of facilitated diffusion', 'ATPase', 'Antiporter'], 1, 'Glucose crosses alone and downhill.'),
     Q('What directly drives glucose uphill through SGLT1?', ['ATP bound to SGLT1', 'The downhill movement of Na⁺ into the cell', 'GLUT2', 'Insulin'], 1, 'Secondary active transport: Na⁺ gradient energy.'),
     Q('Which transporter carries fructose?', ['GLUT1', 'GLUT2', 'GLUT4', 'GLUT5'], 3, 'GLUT5 is the fructose transporter.'),
     Q('Which GLUT, with a high K<sub>m</sub>, senses glucose in the pancreatic β-cell?', ['GLUT1', 'GLUT2', 'GLUT3', 'GLUT5'], 1, 'GLUT2 with high K<sub>m</sub> follows blood glucose over a wide range.')]),

  msec(28, 'Aquaporins: a pore for water alone',
    nlead('Water crosses a bilayer slowly. Where large volumes must move fast, as in the renal collecting duct, a dedicated pore is needed.') +
    pn('<b>Aquaporins</b> are channels for fast water transport by facilitated diffusion. They pass no ions.') +
    pn('<b>Why ions are blocked.</b> Ions travel with a hydration shell and cannot physically enter the narrow pore. A positively charged side chain (Arg) in the middle repels cations. Stripping the shell would cost too much energy.') +
    pn('<b>Why protons (H⁺) are blocked: the subtler point.</b> In bulk water protons move extremely fast by <i>proton hopping</i> (the Grotthuss mechanism) along a chain of hydrogen-bonded waters. Inside aquaporin, the Asn residues of the NPA motif reorient each water molecule so the waters cannot line up in a hydrogen-bonded chain. Water passes in single file, but the proton cannot follow. A positive charge in the pore also stops H₃O⁺ from entering.') +
    pn('<b>Aquaglyceroporins</b> are the subset that also passes larger neutral molecules: glycerol (adipocytes, liver) and urea (liver).') +
    pn('<b>Clinical.</b> AQP2 in the kidney: failure of water reabsorption, polyuria and polydipsia (nephrogenic diabetes insipidus). AQP0 in the lens: mutations cause cataract.') +
    pb('<b>Osmosis by numbers.</b> Cells shrink in hypertonic, swell in hypotonic and stay the same in isotonic solution. The <i>rate</i> of the volume change depends on membrane water permeability, i.e. on how many functional aquaporins are present; the final volume does not.') +
    pb('<b>AQP1</b> (red cells, proximal tubule) is the prototype; the 2003 Chemistry Nobel recognised the discovery of aquaporins.'),
    [Q('Why cannot protons hop through the aquaporin pore?', ['The pore is too wide', 'Specific residues (NPA Asn) reorient the water dipoles and break the hydrogen-bond chain', 'Protons are too large', 'The pore is plugged with Na⁺'], 1, 'Proton hopping needs an aligned hydrogen-bonded water chain; the pore breaks it.', true),
     Q('Why can hydrated Na⁺ not pass through?', ['It is neutral', 'Stripping its hydration shell costs energy, and the pore is narrow and positively charged', 'It is too light', 'It has no charge'], 1, 'Ion dehydration cost and electrostatic repulsion.'),
     Q('Aquaglyceroporins also transport:', ['Glycerol and urea', 'Na⁺ and K⁺', 'Glucose', 'Protons'], 0, 'Glycerol in adipocytes and liver, urea in liver.'),
     Q('Two cell types have the same membrane area and osmotic gradient. The one with more functional aquaporins will:', ['Reach a different final volume', 'Change volume faster', 'Not change volume', 'Lose Na⁺'], 1, 'Water permeability sets the speed, not the final equilibrium.'),
     Q('A cataract can result from mutation of which aquaporin?', ['AQP1', 'AQP2', 'AQP0', 'AQP4'], 2, 'AQP0 (MIP) is the lens aquaporin.')]),

  msec(29, 'Vasopressin, AQP2 and diabetes insipidus',
    nlead('Vasopressin (AVP) is released from the posterior pituitary and acts on the collecting duct to insert AQP2 into the apical membrane.') +
    pn('<b>The pathway.</b> AVP binds the V2 receptor (Gs) on the basolateral membrane → adenylyl cyclase → cAMP → PKA → AQP2-containing vesicles fuse with the apical membrane → water is reabsorbed down the osmotic gradient → concentrated urine.') +
    ntb(['Type', 'Cause', 'AVP level'], [
      ['Central DI', 'Deficient production or release of AVP in the hypothalamo-neurohypophyseal system (acquired damage or AVP gene mutation)', 'Low'],
      ['Nephrogenic DI', 'Kidney cannot respond: drugs, electrolyte disorder, or AVPR2 or AQP2 mutation', 'Normal or high'],
      ['Primary polydipsia', 'Excess water intake with normal AVP and renal response', 'Appropriately low'],
      ['Gestational DI', 'Increased vasopressinase in pregnancy degrades AVP', 'Low']]) +
    pn('<b>Shared outcome.</b> Less water reabsorbed, a large volume of dilute urine (polyuria), even when the patient is dehydrated.') +
    pb('<b>Telling central from nephrogenic DI.</b> Give desmopressin (a V2 agonist). Urine concentrates in central DI; it does not in nephrogenic DI. Lithium is a common drug cause of nephrogenic DI.') +
    pb('<b>The most frequent inherited form</b> is X-linked (AVPR2 mutations), so it affects mostly males; AQP2 mutations are autosomal.'),
    [Q('A patient has marked polyuria. AVP secretion is normal, but there is an AQP2 mutation. This is:', ['Central diabetes insipidus', 'Nephrogenic diabetes insipidus', 'Primary polydipsia', 'SIADH'], 1, 'The kidney cannot respond to normal AVP.', true),
     Q('After injury to the posterior pituitary, polyuria develops. What is reduced?', ['V2 signalling and apical AQP2 insertion', 'Aldosterone', 'SGLT2', 'Na⁺/K⁺-ATPase'], 0, 'Less AVP, less V2-cAMP-PKA signalling, fewer apical AQP2 channels.')]),

  msec(30, 'Ion distribution, the electrochemical gradient and the resting potential',
    nlead('The pumps produce a characteristic distribution of ions across the plasma membrane. Everything excitable depends on it.') +
    ntb(['Substance', 'Extracellular', 'Intracellular'], [['Na⁺', '140 mmol/L', '10 mmol/L'], ['K⁺', '4 mmol/L', '140 mmol/L'], ['Ca²⁺ (free)', '2.5 mmol/L', '≈ 0.1 µmol/L (100 nM)'], ['Mg²⁺', '1.5 mmol/L', '30 mmol/L (mostly bound)'], ['Cl⁻', '100 mmol/L', '4 mmol/L'], ['HCO₃⁻', '27 mmol/L', '10 mmol/L'], ['PO₄³⁻', '2 mmol/L', '60 mmol/L'], ['Glucose', '5.5 mmol/L', '0 to 1 mmol/L'], ['Protein', '2 g/dL', '16 g/dL']]) +
    pn('<b>The single most important number.</b> Free Ca²⁺ is millimolar outside and sub-micromolar inside, a gradient of roughly 20,000-fold. That is what makes Ca²⁺ an ideal second messenger: a brief channel opening raises cytosolic Ca²⁺ many-fold.') +
    pn('<b>Electrochemical gradient.</b> For K⁺ the chemical force points out and the electrical force (negative inside) points in. At rest K⁺ channels are open, so K⁺ leaves until the two balance. Na⁺ and Ca²⁺ are pulled in by both forces when their channels open, which depolarises the cell.') +
    pn('<b>Gibbs-Donnan effect.</b> Large, fixed, negatively charged proteins inside the cell attract diffusible cations (K⁺) and hold them in. Together with the Na⁺/K⁺ pump this sets the resting state and prevents the cell swelling.') +
    pb('<b>Why the pump matters for volume.</b> Intracellular proteins and other impermeant anions draw water in osmotically; the pump keeps net intracellular osmolarity in check by extruding Na⁺. If the pump stops, Na⁺ enters, water follows, and the cell swells.') +
    pb('<b>Resting potential</b> of a neuron is about −70 mV, close to the K⁺ equilibrium potential (about −90 mV) because the resting membrane is mainly K⁺-permeable.'),
    [Q('Which ion is present at a much higher concentration outside than inside the cell?', ['K⁺', 'Na⁺', 'Mg²⁺', 'Phosphate'], 1, 'Na⁺ is about 140 outside and 10 mmol/L inside.', true),
     Q('Free cytosolic Ca²⁺ is compared with extracellular Ca²⁺:', ['Much higher', 'About equal', 'Roughly 20,000-fold lower', 'Slightly lower'], 2, 'About 0.1 µM inside versus 2.5 mM outside.'),
     Q('At rest, K⁺ is held inside partly because:', ['K⁺ channels are closed', 'The pump and fixed intracellular anions (Gibbs-Donnan) retain it', 'There is no K⁺ outside', 'ATP is bound to K⁺'], 1, 'Pump activity and impermeant negative proteins keep intracellular K⁺ high.'),
     Q('Why does a brief Ca²⁺ channel opening act as a strong signal?', ['The gradient is huge, so cytosolic Ca²⁺ rises many-fold', 'Ca²⁺ is a hydrophobic molecule', 'Ca²⁺ is abundant in the cytosol', 'ATP is released'], 0, 'The ~20,000-fold gradient amplifies a small influx.'),
     Q('Why can large intracellular anions not simply leave the cell?', ['They are impermeant and attract cations (Gibbs-Donnan)', 'They are positively charged', 'They are lipids', 'They are pumped in'], 0, 'Impermeant intracellular anions (mostly proteins) trap diffusible cations.')]),

  msec(31, 'The four classes of ATP-powered pumps: P, V, F and ABC',
    nlead('Remember them by their letters. P for phosphorylation; V for vacuole; F for factor (ATP synthase); ABC for ATP-binding cassette.') +
    ntb(['Class', 'Key feature', 'Examples'], [
      ['<b>P-class</b>', 'Forms a phosphorylated (aspartyl-P) intermediate', 'Na⁺/K⁺ pump (all animal plasma membranes); H⁺/K⁺ pump (apical membrane of gastric parietal cells); Ca²⁺ pump PMCA (all eukaryotic plasma membranes); SERCA (sarcoplasmic reticulum of muscle); H⁺ pump of plants and fungi'],
      ['<b>V-class</b>', 'Proton pump that acidifies compartments', 'Endosomes and lysosomes of animal cells; synaptic vesicles; osteoclast plasma membrane and some kidney tubule cells; vacuoles of plants and yeast'],
      ['<b>F-class</b>', 'ATP synthase; runs in reverse, using the gradient to make ATP', 'Inner mitochondrial membrane; bacterial plasma membrane; chloroplast thylakoid'],
      ['<b>ABC</b>', 'ATP-binding cassette; many substrates', 'ABCA1, P-glycoprotein (ABCB1), MRP1, MRP2, ABCG5/G8, CFTR']]) +
    pn('<b>Direction of the arrows.</b> P, V and ABC <i>consume</i> ATP to move solutes. The F-class pump normally <i>makes</i> ATP, using the proton gradient.') +
    pn('<b>Mnemonic.</b> F is for "phosphorylation Factor" in the lecture slide: the F-class pump is the ATP synthase, "the one that makes ATP".') +
    pb('<b>V-ATPase in neurons.</b> The V-ATPase acidifies synaptic vesicles. The resulting H⁺ gradient (and membrane potential) then drives the vesicular transporters that load neurotransmitters (VAChT, VMAT2, VGLUT).') +
    pb('<b>Oxidative phosphorylation direction.</b> Protons flow from the intermembrane space back into the matrix through F-type complex V; that flow drives ATP formation.'),
    [Q('Which class of ATP-powered transporter includes the Na⁺/K⁺ pump?', ['V-class', 'F-class', 'P-class', 'ABC'], 2, 'It forms a phosphorylated aspartate intermediate.', true),
     Q('Where is the F-type ATP synthase located in mitochondria?', ['Outer membrane', 'Inner membrane', 'Matrix', 'Cristae lumen only'], 1, 'Complex V sits in the inner mitochondrial membrane.'),
     Q('Which pump acidifies synaptic vesicles for neurotransmitter loading?', ['P-class', 'V-class', 'F-class', 'ABC'], 1, 'The V-ATPase.'),
     Q('Which class normally uses a proton gradient to <b>make</b> ATP?', ['P-class', 'V-class', 'F-class', 'ABC'], 2, 'F-type ATP synthase.')]),

  msec(32, 'ABC transporters and hyperbilirubinaemia',
    nlead('This table is easy to set as an exam question exactly as it stands. Memorise the alternative name together with the clinical link.') +
    ntb(['Gene', 'Also called', 'Function and clinical link'], [
      ['ABCA1', '—', 'Activated by apoA-I. Exports cholesterol to HDL: reverse cholesterol transport. An LXR target gene'],
      ['ABCB1', 'P-glycoprotein, MDR1', 'Pumps drugs out of the cell: resistance to cancer chemotherapy'],
      ['ABCC1', 'MRP1', 'Multidrug resistance'],
      ['ABCC2', 'MRP2', 'Biliary excretion of conjugated bilirubin; deficiency causes Dubin-Johnson syndrome'],
      ['ABCG5 / ABCG8', '—', 'Export of cholesterol and plant sterols (liver, intestine)'],
      ['CFTR', '—', 'Cl⁻ channel (cystic fibrosis)']]) +
    pn('<b>Classification of hyperbilirubinaemia.</b>') +
    ntb(['Type', 'Causes'], [
      ['Conjugated (direct) raised', 'Biliary obstruction (gallstones, cholangiocarcinoma, pancreatic or liver cancer, liver fluke); biliary disease (primary sclerosing cholangitis, primary biliary cholangitis); excretion defects: <b>Dubin-Johnson</b>, Rotor'],
      ['Unconjugated (indirect) raised', 'Haemolysis, physiological jaundice of the newborn, Crigler-Najjar, Gilbert'],
      ['Mixed', 'Hepatitis, cirrhosis']]) +
    pn('<b>CFTR and SUR (cross-reference to the ion-channel note).</b> CFTR is one polypeptide with 2 TMDs, 2 NBDs and an R domain. PKA phosphorylation is needed and ATP drives gating: it opens when the NBDs dimerise and closes on ATP hydrolysis. SUR, the sulfonylurea receptor, is the regulatory subunit of the K<sub>ATP</sub> channel (3 TMDs and 2 NBDs). CFTR is "an ABC protein that evolved from a transporter into a channel".') +
    pb('<b>Dubin-Johnson versus Gilbert.</b> In Dubin-Johnson conjugation is normal but export by MRP2 fails, so <i>conjugated</i> bilirubin rises, and the liver is darkly pigmented. In Gilbert, UGT1A1 activity is reduced, so <i>unconjugated</i> bilirubin rises.') +
    pb('<b>Drug resistance.</b> Tumour cells that over-express ABCB1 pump out paclitaxel and other drugs, so less drug stays inside.'),
    [Q('Dubin-Johnson syndrome results from loss of which transporter?', ['ABCA1', 'ABCB1', 'ABCC2 (MRP2)', 'ABCG5'], 2, 'MRP2 secretes conjugated bilirubin into bile.', true),
     Q('Which transporter accounts for multidrug resistance of many tumours?', ['ABCB1 (P-glycoprotein)', 'ABCA1', 'GLUT1', 'SERCA'], 0, 'P-glycoprotein pumps drugs out of cells.'),
     Q('Which ABC protein exports cholesterol to apoA-I and is an LXR target?', ['ABCA1', 'ABCC2', 'CFTR', 'ABCB4'], 0, 'ABCA1.'),
     Q('A patient has mild recurrent jaundice with mainly conjugated bilirubin and otherwise normal liver tests. The gene is most likely:', ['UGT1A1', 'ABCC2', 'ABCB1', 'CFTR'], 1, 'Dubin-Johnson: MRP2 (ABCC2).'),
     Q('Which pair is correct?', ['ABCG5/G8: export of plant sterols and cholesterol', 'ABCG5/G8: bilirubin export', 'ABCB1: HDL formation', 'ABCC2: Cl⁻ channel'], 0, 'ABCG5/G8 limit intestinal absorption and promote biliary secretion of cholesterol.')]),

  msec(33, 'Na⁺/K⁺-ATPase: structure and subunits',
    nlead('A P-class pump in all animal cells. The catalytic α subunit has four domains and each name is its job.') +
    ntb(['Domain', 'Stands for', 'Function'], [['T', 'Transport', 'The transmembrane part that carries the ions'], ['N', 'Nucleotide', 'Binds ATP/ADP'], ['P', 'Phosphorylation', 'Contains the aspartate that becomes phosphorylated'], ['A', 'Actuator', 'Phosphatase activity (dephosphorylation)']]) +
    pn('<b>Subunits.</b> A heterodimer of α (catalytic, isoforms α1 to α3 and more) and β (a glycoprotein, with isoforms β1 to β3) in equimolar amounts. The β subunit helps membrane insertion and stability. The functional significance of the isoforms is not fully known.') +
    pn('<b>FXYD proteins</b> are modulators of the pump. In the heart the FXYD protein is <b>phospholemman</b>.') +
    pb('<b>Why the A domain is "phosphatase".</b> After the P-domain aspartate is phosphorylated, the A domain rotates in and uses a conserved TGES motif to hydrolyse the acyl phosphate. N, P and A together form the cytosolic headpiece.') +
    pb('<b>Related pumps.</b> SERCA and PMCA have the same four-domain design, which is typical for P-type ATPases.'),
    [Q('Which domain of the Na⁺/K⁺-ATPase α subunit binds ATP?', ['T', 'N', 'P', 'A'], 1, 'N = nucleotide-binding. P receives the phosphate; A removes it; T carries the ions.', true),
     Q('In the heart, the FXYD modulator of the pump is:', ['Phospholamban', 'Phospholemman', 'Calsequestrin', 'Troponin'], 1, 'Phospholemman. (Phospholamban regulates SERCA, a different pump.)'),
     Q('The β subunit of the pump is:', ['The catalytic subunit', 'A glycoprotein that helps membrane insertion and stability', 'A kinase', 'The ouabain-binding site'], 1, 'It is needed for correct assembly and stability.')]),

  msec(34, 'Na⁺/K⁺-ATPase: the E₁/E₂ cycle, charge, cost and regulation',
    nlead('Phosphorylation drives the pump from E₁ to E₂; dephosphorylation drives it back.') +
    pn('<b>One turn of the cycle.</b>') +
    ntb(['Step', 'What happens'], [
      ['1. E₁', 'High affinity for Na⁺ and ATP. Binds <b>3 Na⁺</b> from inside'],
      ['2. Phosphorylation', 'ATP → ADP; the Asp of the P domain is phosphorylated (P-E₁), favouring E₂'],
      ['3. E₂', 'Low affinity for Na⁺. Opens outward, releases 3 Na⁺ and binds <b>2 K⁺</b> from outside'],
      ['4. Dephosphorylation', 'The A domain releases P<sub>i</sub>, favouring E₁'],
      ['5. Return', 'Opens inward and releases 2 K⁺ into the cell']]) +
    pn('<b>Balance sheet.</b> Per ATP: <b>3 Na⁺ out, 2 K⁺ in</b>. One net positive charge leaves per cycle, so the pump is <i>electrogenic</i> and adds directly to the membrane potential. In four cycles: 4 ATP, 12 Na⁺ out and 8 K⁺ in, four elementary charges out.') +
    pn('<b>Energy cost.</b> This single pump uses 30 to 70% of the ATP a cell produces (about 20% of the basal metabolic rate).') +
    pn('<b>Regulation.</b> Insulin and thyroxine activate it, so K⁺ moves into cells and plasma K⁺ falls (hypokalaemia). This is why insulin treats hyperkalaemia. Cardiac glycosides inhibit it.') +
    pb('<b>If the pump fails (ischaemia).</b> ATP falls, the pump slows, cytosolic Na⁺ rises and K⁺ falls. The Na⁺ gradient weakens, so cotransporters that use it (for example amino-acid uptake) lose driving force. In the brain this contributes to depolarisation and swelling.') +
    pb('<b>Why E₂ binds K⁺.</b> Dephosphorylation of the E₂-P form is stimulated by K⁺ binding; this is why extracellular K⁺ is needed for the pump to turn over.'),
    [Q('What is the stoichiometry of the Na⁺/K⁺-ATPase per ATP?', ['2 Na⁺ out, 3 K⁺ in', '3 Na⁺ out, 2 K⁺ in', '3 Na⁺ in, 2 K⁺ out', '1 Na⁺ out, 1 K⁺ in'], 1, '3 Na⁺ out and 2 K⁺ in. One positive charge leaves, so the pump is electrogenic.', true),
     Q('Which conformation has high affinity for Na⁺ and ATP and faces the cytosol?', ['E₁', 'E₂', 'P-E₂ only', 'None'], 0, 'E₁ binds Na⁺ and ATP; E₂ is low-affinity for Na⁺ and binds K⁺.'),
     Q('Phosphorylation of the pump favours which state, and dephosphorylation which?', ['E₁ then E₂', 'E₂ then E₁', 'E₂ for both', 'E₁ for both'], 1, 'Phosphorylation → E₂. Dephosphorylation → E₁.'),
     Q('How does insulin lower plasma K⁺ early on?', ['It excretes K⁺ in urine', 'It activates the pump and moves K⁺ into cells', 'It binds K⁺', 'It inhibits NCX'], 1, 'A redistribution into muscle and other cells, not a loss from the body.'),
     Q('In 4 cycles of the pump, how many ions move?', ['4 Na⁺ out, 4 K⁺ in', '12 Na⁺ out, 8 K⁺ in', '8 Na⁺ out, 12 K⁺ in', '6 Na⁺ out, 4 K⁺ in'], 1, '4 × (3 out, 2 in).'),
     Q('In cerebral ischaemia, after the pump fails, which change follows?', ['Intracellular Na⁺ falls', 'Intracellular Na⁺ rises and K⁺ falls', 'ATP rises', 'No change'], 1, 'Passive leaks continue without the pump.')]),

  msec(35, 'Cardiac glycosides: digoxin, digitoxin, ouabain',
    nlead('Inhibitors of the Na⁺/K⁺-ATPase, built from a sugar and a steroid. They come from plants.') +
    pn('<b>Sources.</b> Digoxin and digitoxin from <i>Digitalis purpurea</i> and <i>D. lanata</i> (foxglove); ouabain (g-strophanthin) from <i>Strophanthus gratus</i>.') +
    pn('<b>The whole chain.</b> Pump inhibited → intracellular Na⁺ rises → the Na⁺/Ca²⁺ exchanger (NCX) slows, because it runs on the Na⁺ gradient → intracellular Ca²⁺ rises → more Ca²⁺ is stored in the SR and released → <b>positive inotropy</b>.') +
    pn('<b>Other actions.</b> Kidney: diuresis. Increased vagal activity suppresses AV conduction, used for rate control in atrial fibrillation. (The lecture slide marks these as "? debatable drugs": no longer first line.)') +
    pn('<b>Digitalis toxicity.</b> The therapeutic window is narrow.') +
    ntb(['System', 'Toxic effects'], [['GI', 'Nausea, vomiting, diarrhoea'], ['Electrolytes', 'Hyperkalaemia (in acute overdose), because the blocked pump cannot move K⁺ into cells'], ['Heart', 'Bradycardia, arrhythmia'], ['Vision', 'Xanthopsia (yellow vision), blurred vision, coloured halos']]) +
    pn('<b>Caution.</b> <i>Hypokalaemia worsens digoxin toxicity</i>: K⁺ and digoxin compete for the same site on the pump, so with low K⁺ more digoxin binds. This is a problem when a loop diuretic is given with digoxin.') +
    pn('<b>Endogenous cardiac glycosides</b> (ouabain-like) are thought to regulate renal sodium transport and blood pressure, and have been linked to cell growth, differentiation, apoptosis, fibrosis and carbohydrate metabolism.') +
    pn('<b>To be well informed.</b> A hypothesis links Van Gogh\'s late yellow-dominated paintings and haloes around lights to xanthopsia from digitalis; foxglove appears in the portrait of Dr Gachet. Use it as a memory device for xanthopsia.') +
    pb('<b>Why hyperkalaemia in overdose but hypokalaemia worsens toxicity at normal doses?</b> In a chronic user the issue is low K⁺ raising binding. In a large acute overdose the pump is blocked in all tissues, so K⁺ stays outside and plasma K⁺ rises.') +
    pb('<b>Antidote.</b> Digoxin-specific Fab fragments for life-threatening toxicity.'),
    [Q('Digoxin raises contractility by:', ['Opening Ca²⁺ channels', 'Inhibiting the Na⁺/K⁺-ATPase, raising Na⁺, slowing NCX and raising Ca²⁺', 'Activating SERCA', 'Blocking β receptors'], 1, 'The full chain: pump block → Na⁺ up → NCX slower → Ca²⁺ up → positive inotropy.', true),
     Q('Which finding is typical of digoxin toxicity?', ['Xanthopsia and bradyarrhythmia', 'Tachycardia and blue vision', 'Hypoglycaemia', 'Constipation'], 0, 'GI upset, visual yellowing and arrhythmia.'),
     Q('Why does hypokalaemia (for example from a loop diuretic) increase digoxin toxicity?', ['K⁺ and digoxin compete for the pump site, so less K⁺ means more digoxin binding', 'K⁺ raises digoxin clearance', 'Digoxin needs low K⁺ to be absorbed', 'It does not'], 0, 'Competition at the same pump site.'),
     Q('After a large acute digoxin overdose, which electrolyte abnormality is expected?', ['Hypokalaemia', 'Hyperkalaemia', 'Hyponatraemia only', 'Hypercalcaemia'], 1, 'The blocked pump cannot take K⁺ into cells.'),
     Q('Which is NOT a cardiac glycoside?', ['Digoxin', 'Ouabain', 'Digitoxin', 'Amiodarone'], 3, 'Amiodarone is an antiarrhythmic and unrelated.')]),

  msec(36, 'Cardiac excitation-contraction coupling: DHPR, RyR, PMCA, NCX',
    nlead('The proteins that handle Ca²⁺ in a cardiomyocyte fall into three groups.') +
    ntb(['Group', 'Name', 'Role'], [
      ['Ca²⁺ channels (bring Ca²⁺ in)', 'DHPR', 'Dihydropyridine receptor: the L-type voltage-gated Ca²⁺ channel of the T-tubule'],
      ['', 'RyR', 'Ryanodine receptor: releases Ca²⁺ from the sarcoplasmic reticulum (calcium-induced calcium release)'],
      ['Ca²⁺ ATPases (remove Ca²⁺)', 'PMCA', 'Plasma membrane Ca²⁺-ATPase: pumps out of the cell'],
      ['', 'SERCA', 'Sarco/endoplasmic reticulum Ca²⁺-ATPase: pumps into the SR'],
      ['Regulatory protein', 'Phospholamban (PLN)', 'Inhibitor of SERCA']]) +
    pn('<b>The sequence.</b> The action potential opens DHPR → a small Ca²⁺ entry triggers RyR → Ca²⁺ floods out of the SR (calcium-induced calcium release) → Ca²⁺ binds troponin → contraction. Relaxation needs Ca²⁺ removed again: mostly SERCA, with NCX and PMCA.') +
    pn('<b>Drugs named after these.</b> DHP: the calcium-channel blockers split into dihydropyridines (amlodipine, nifedipine; mainly vascular) and non-dihydropyridines (verapamil, diltiazem; mainly cardiac). Ryanodine: a toxic plant alkaloid that activates RyR channels; the receptor takes its name from it.') +
    pb('<b>NCX</b> (Na⁺/Ca²⁺ exchanger). In forward mode it imports 3 Na⁺ and exports 1 Ca²⁺ using the Na⁺ gradient: an electrogenic, secondary active antiport (net +1 charge in per cycle). That is why digoxin affects Ca²⁺.') +
    pb('<b>Ca²⁺ handling in numbers.</b> In human ventricle, SERCA removes about 70% of the cytosolic Ca²⁺, NCX most of the rest, with PMCA and mitochondria making a small contribution.'),
    [Q('Which channel is the voltage sensor and L-type Ca²⁺ channel of the T-tubule?', ['RyR', 'DHPR', 'PMCA', 'SERCA'], 1, 'The dihydropyridine receptor. Ryanodine receptors are on the SR.', true),
     Q('Which protein releases Ca²⁺ from the sarcoplasmic reticulum?', ['SERCA', 'RyR', 'NCX', 'PMCA'], 1, 'Ryanodine receptor, triggered by Ca²⁺ entry.'),
     Q('In forward mode, cardiac NCX is best described as:', ['Primary active uniport', 'Electrogenic secondary active antiport (3 Na⁺ in, 1 Ca²⁺ out)', 'Passive channel', 'A symporter'], 1, 'It uses the Na⁺ gradient and moves net positive charge inward.'),
     Q('Amlodipine and nifedipine act on:', ['RyR', 'DHPR (L-type Ca²⁺ channel)', 'SERCA', 'The Na⁺/K⁺-ATPase'], 1, 'Dihydropyridine Ca²⁺-channel blockers.')]),

  msec(37, 'SERCA and phospholamban: the speed of relaxation',
    nlead('SERCA removes more than 70% of the Ca²⁺ in the myoplasm, so it sets how fast the heart relaxes and how full the Ca²⁺ store is for the next beat.') +
    pn('<b>At rest, unphosphorylated phospholamban (PLN) inhibits SERCA.</b>') +
    pn('<b>β-adrenergic stimulation.</b> Noradrenaline or adrenaline → β₁ receptor → Gs → adenylyl cyclase → cAMP → PKA → PLN is phosphorylated at a serine → inhibition is relieved → SERCA is activated → faster Ca²⁺ uptake into the SR.') +
    pn('<b>Two consequences.</b> <i>Lusitropy</i>: relaxation is faster. <i>Inotropy</i>: the SR store is larger, so the next beat is stronger.') +
    ntb(['State', 'SERCA', 'Cytosolic Ca²⁺ decay', 'Next beat'], [['PLN unphosphorylated', 'Inhibited', 'Slow', 'Baseline'], ['PLN phosphorylated by PKA', 'Active', 'Fast', 'Stronger']]) +
    pb('<b>Link to neurochemistry.</b> A Pool question asks which events contribute to the effects of noradrenaline on the heart: PKA activation and a rise in intracellular Ca²⁺ are right; α₂ activation is not, and phospholamban is <i>phosphorylated</i>, not dephosphorylated.') +
    pb('<b>Failing hearts.</b> Reduced SERCA2a activity and PLN hypophosphorylation are features of heart failure: slow relaxation, small SR store. PLN mutations cause cardiomyopathy. SERCA2 is the cardiac isoform.'),
    [Q('Which protein inhibits SERCA when unphosphorylated?', ['Calsequestrin', 'Phospholamban', 'Troponin', 'Phospholemman'], 1, 'PLN inhibits SERCA2a; phosphorylation relieves this.', true),
     Q('β-adrenergic stimulation speeds relaxation because PKA:', ['Phosphorylates phospholamban, relieving SERCA inhibition', 'Dephosphorylates SERCA', 'Opens RyR', 'Inhibits PMCA'], 0, 'PLN-P no longer inhibits SERCA.'),
     Q('If SERCA activity falls with other pathways unchanged, the cytosolic Ca²⁺ transient will:', ['Decay faster', 'Decay more slowly and the SR store shrinks', 'Be unaffected', 'Rise immediately to a higher peak and stay'], 1, 'Slower uptake: slower relaxation and a smaller store for the next beat.'),
     Q('Which statement is correct about lusitropy and inotropy after PLN phosphorylation?', ['Relaxation is faster and the next beat stronger', 'Relaxation slower and next beat weaker', 'Only relaxation changes', 'Only force changes'], 0, 'Both follow from more SR Ca²⁺ uptake.'),
     Q('Which pump takes up the majority of cytosolic Ca²⁺ during cardiac relaxation?', ['PMCA', 'SERCA', 'The Na⁺/K⁺-ATPase', 'The H⁺-ATPase'], 1, 'More than 70% via SERCA.')]),

  msec(38, 'Proton pumps in action: gastric H⁺/K⁺-ATPase, V-ATPase, F-ATP synthase',
    nlead('Three proton pumps, three directions. They finish the P, V and F classes with real examples.') +
    pb('<b>Gastric H⁺/K⁺-ATPase</b> is a P-class pump on the apical membrane of the parietal cell. It uses ATP to secrete H⁺ into the lumen against a very large gradient while taking K⁺ in. It is primary active transport. <b>Omeprazole</b> (a proton pump inhibitor) covalently inhibits it and reduces acid secretion.') +
    pb('<b>V-ATPase.</b> It hydrolyses ATP to acidify endosomes, lysosomes and synaptic vesicles. In a synaptic vesicle the lumen becomes acidic and positive, and the resulting H⁺ electrochemical gradient drives the vesicular transporters that concentrate transmitters.') +
    pb('<b>F-ATP synthase (complex V).</b> Protons flow back from the intermembrane space to the matrix through F₀, and this flow rotates the machine and drives ATP synthesis in F₁. Complexes I, III and IV pump the protons out; complex II does not pump protons.') +
    ntb(['Pump', 'Class', 'Direction of H⁺', 'ATP'], [['Gastric H⁺/K⁺-ATPase', 'P', 'Cytosol → gastric lumen', 'Consumes'], ['Lysosomal, endosomal, synaptic V-ATPase', 'V', 'Cytosol → organelle lumen', 'Consumes'], ['Mitochondrial ATP synthase', 'F', 'Intermembrane space → matrix', 'Makes']]) +
    pb('<b>Oxidative phosphorylation overall.</b> O₂ + 4 e⁻ + 4 H⁺ → 2 H₂O at complex IV; ADP + P<sub>i</sub> → ATP at complex V; the ADP/ATP carrier exchanges ATP for ADP across the inner membrane.'),
    [Q('Gastric parietal cells secrete H⁺ against a large gradient by:', ['A Na⁺-coupled symport', 'ATP-driven H⁺/K⁺ exchange (a P-class pump)', 'A channel', 'GLUT'], 1, 'The apical H⁺/K⁺-ATPase is a P-type pump. Omeprazole blocks it.', true),
     Q('During oxidative phosphorylation, which proton movement through complex V is coupled to ATP synthesis?', ['Matrix to intermembrane space', 'Intermembrane space to matrix', 'Cytosol to matrix', 'No proton movement'], 1, 'Downhill proton flow into the matrix drives ATP formation.')]),
];
