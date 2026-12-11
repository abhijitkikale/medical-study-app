// Extra authored questions for sections that needed more practice. Added after the supplied sets.
import { Q, QM } from './neurolib.js';
export const MNQ = {
  m07: [
    Q('A preterm baby develops respiratory distress with collapsed alveoli. Which change in the alveolar lining fluid is the direct cause?', ['Lower surface tension', 'Higher surface tension from a lack of surfactant phospholipid', 'Excess sphingomyelin', 'Excess cholesterol'], 1, 'Without DPPC-rich surfactant, surface tension is high and alveoli collapse (atelectasis).'),
    Q('Which amniotic-fluid pattern signals lung maturity?', ['Lecithin rising steeply while sphingomyelin stays constant', 'Sphingomyelin rising', 'Both falling', 'Lecithin falling'], 0, 'Lecithin rises from about week 34; sphingomyelin is the steady reference.'),
  ],
  m09: [
    Q('Which product is formed from arachidonic acid by lipoxygenase?', ['Prostacyclin', 'Thromboxane', 'Leukotrienes', 'IP₃'], 2, '5-Lipoxygenase gives leukotrienes. COX gives prostaglandins, prostacyclin and thromboxane.'),
    Q('A drug that blocks COX but not lipoxygenase will leave which products unchanged?', ['Prostaglandins', 'Thromboxane', 'Leukotrienes', 'Prostacyclin'], 2, 'Leukotrienes are made by the lipoxygenase branch.'),
  ],
  m13: [
    Q('Which sphingolipid is a "phospholipid and a sphingolipid at the same time"?', ['Ceramide', 'Cerebroside', 'Sphingomyelin', 'Ganglioside'], 2, 'It carries phosphocholine on a ceramide backbone.'),
    QM('Which of these contain no glycerol?', ['Sphingomyelin', 'Cerebroside', 'Phosphatidylserine', 'Ganglioside', 'Cardiolipin'], [0, 1, 3], 'All sphingolipids lack glycerol. PS and cardiolipin are glycerophospholipids.'),
  ],
  m16: [
    Q('At high temperature, cholesterol in a bilayer:', ['Increases fluidity', 'Restricts movement of the fatty acid chains and lowers fluidity', 'Has no effect', 'Dissolves the membrane'], 1, 'It stiffens the region around its rings at high temperature.'),
    Q('Which functional group of cholesterol is its polar head?', ['The carboxyl group', 'The 3-hydroxyl group', 'The side chain', 'The C=C double bond'], 1, 'A single hydroxyl at C3 is the only polar part.'),
    Q('What is stored in lipid droplets and lipoprotein cores instead of free cholesterol?', ['Cholesteryl ester', 'Ceramide', 'Cardiolipin', 'Sphingosine'], 0, 'Esterifying the 3-OH makes it very hydrophobic.'),
  ],
  m17: [
    Q('Which statement about caveolae is correct?', ['They are flask-shaped invaginations built with caveolin in raft-like regions', 'They are the sites of oxidative phosphorylation', 'They are found only in mitochondria', 'They contain no cholesterol'], 0, 'About 50 to 100 nm, cholesterol- and sphingolipid-rich, with caveolin.'),
    Q('Why do rafts concentrate signalling proteins?', ['They are thicker, ordered domains that attract particular proteins and so bring partners together', 'They contain ribosomes', 'They are open to the cytosol', 'They have no lipids'], 0, 'Clustering partners in one platform makes signalling efficient.'),
  ],
  m20: [
    Q('Which of these is a lipid-linked membrane protein?', ['A GPI-anchored protein', 'A transmembrane receptor', 'Cytochrome c', 'Ankyrin'], 0, 'GPI anchors attach proteins to the outer leaflet.'),
    Q('Why do glycans always end up on the outside of the plasma membrane?', ['Proteins are glycosylated in the ER/Golgi lumen, which becomes the outside when vesicles fuse with the membrane', 'Sugar is attached by cytosolic enzymes', 'Sugar is attracted to water outside', 'They are cleaved inside'], 0, 'Topology is fixed at synthesis.'),
  ],
  m25: [
    Q('Which receptor cycle is pH-dependent so that the ligand dissociates in the endosome?', ['The LDL receptor', 'The insulin receptor', 'The nicotinic receptor', 'The Na⁺/K⁺ pump'], 0, 'Acid endosomes release LDL; the receptor recycles.'),
    Q('What is the fate of the GPCR if PP2A dephosphorylates it in the endosome?', ['It is degraded', 'It recycles to the surface (resensitised)', 'It goes to the nucleus', 'It becomes a channel'], 1, 'Dephosphorylation resets the receptor. Without it, the receptor is routed to the lysosome.'),
  ],
  m29: [
    Q('How does vasopressin increase water reabsorption in the collecting duct?', ['By increasing cAMP/PKA signalling, which inserts AQP2 into the apical membrane', 'By opening ENaC', 'By blocking NCX', 'By inhibiting SGLT2'], 0, 'V2 → Gs → cAMP → PKA → AQP2 vesicle fusion.'),
    Q('Desmopressin concentrates urine in a patient with polyuria. This points to:', ['Central DI', 'Nephrogenic DI', 'Primary polydipsia only', 'Diabetes mellitus'], 0, 'The kidney can respond to a V2 agonist, so the fault is lack of AVP.'),
  ],
  m33: [
    Q('The P domain of the Na⁺/K⁺-ATPase is named because:', ['It receives the phosphate on a conserved aspartate', 'It binds ATP', 'It forms the pore', 'It is phosphatase'], 0, 'P = phosphorylation. N binds ATP; A is the phosphatase; T is the transport domain.'),
    Q('Which domain removes the phosphate to complete the cycle?', ['A (actuator)', 'N', 'T', 'None'], 0, 'The A domain provides the phosphatase activity.'),
    Q('Which isoforms make up the pump?', ['Several α and β isoforms (α1 to α3, β1 to β3) with an FXYD modulator', 'Only one α', 'γ and δ subunits only', 'A single polypeptide with no β'], 0, 'A heterodimer, plus FXYD proteins as modulators.'),
  ],
  m36: [
    Q('Which event follows opening of the DHPR in a cardiomyocyte?', ['Ca²⁺ entry triggers RyR opening and Ca²⁺ release from the SR', 'ATP synthesis', 'Na⁺ efflux through RyR', 'Closing of SERCA'], 0, 'Calcium-induced calcium release.'),
    Q('Which Ca²⁺ removers act at the plasma membrane?', ['PMCA and NCX', 'SERCA and RyR', 'DHPR and RyR', 'Phospholamban and SERCA'], 0, 'SERCA is on the SR membrane.'),
    Q('Ryanodine is:', ['A plant alkaloid that activates the RyR channel', 'A DHP drug', 'A SERCA inhibitor', 'An ABC substrate'], 0, 'The receptor is named after it.'),
  ],
  m38: [
    Q('Omeprazole reduces acid secretion by inhibiting:', ['The gastric H⁺/K⁺-ATPase', 'SGLT1', 'The Na⁺/K⁺ pump', 'NCX'], 0, 'A proton pump inhibitor acting on the P-type pump.'),
    Q('A V-ATPase in a synaptic vesicle:', ['Hydrolyses ATP to pump H⁺ into the vesicle, which then drives transmitter loading', 'Makes ATP', 'Pumps K⁺ out', 'Is a channel'], 0, 'The H⁺ gradient it creates drives vesicular transporters.'),
    Q('Which respiratory complex does NOT pump protons?', ['Complex I', 'Complex II', 'Complex III', 'Complex IV'], 1, 'Complex II (succinate dehydrogenase) passes electrons but does not pump protons.'),
  ],
  m24: [
    Q('The sarcoplasmic reticulum has a protein-to-lipid ratio of about:', ['0.2', '1.0', '2.0', '5'], 2, 'It is crowded with the Ca²⁺-ATPase.'),
  ],
};
