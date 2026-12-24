/* BAIO · I PUC Chemistry · Chapter 7: Redox Reactions — original content for the BAIO app */
window.SUBJECT_APP = {
  id:"pu1-che-ch7", subject:"Chemistry", cls:'I PUC', ch:7, title:"Redox Reactions",
  premiumKey:"pu1chech7_premium_unlock", codeKey:"CHE-CH7-PU1-PREMIUM", icon:"🔋",
  intro:"Classical and electronic ideas of oxidation and reduction, oxidising and reducing agents, oxidation number and the rules for assigning it, types of redox reactions (combination, decomposition, displacement, disproportionation), balancing redox equations by the oxidation-number and half-reaction methods, redox titrations, and redox reactions in electrode processes.",

  notes:[
    {t:"Classical idea of redox", b:[
      "<b>Oxidation</b> (classical): addition of oxygen or an electronegative element, or removal of hydrogen or an electropositive element. Example: 2Mg + O<sub>2</sub> → 2MgO.",
      "<b>Reduction:</b> removal of oxygen or an electronegative element, or addition of hydrogen or an electropositive element. Example: CuO + H<sub>2</sub> → Cu + H<sub>2</sub>O.",
      "Oxidation and reduction always occur together, so such reactions are called <b>redox</b> reactions."]},
    {t:"Electron-transfer view", b:[
      "<b>Oxidation</b> is loss of electrons; <b>reduction</b> is gain of electrons (OIL RIG).",
      "2Na + Cl<sub>2</sub> → 2NaCl: Na loses electrons (oxidised); Cl<sub>2</sub> gains them (reduced).",
      "An <b>oxidising agent</b> (oxidant) accepts electrons and is itself reduced. A <b>reducing agent</b> (reductant) donates electrons and is itself oxidised.",
      "In Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu, zinc is the reducing agent and Cu<sup>2+</sup> the oxidising agent.",
      "Competitive electron-transfer reactions show the relative tendency to lose electrons: Zn > Cu > Ag. This order forms the basis of the electrochemical series."]},
    {t:"Oxidation number", b:[
      "The <b>oxidation number</b> is the charge an atom appears to have when all its bonds are treated as ionic (electrons assigned to the more electronegative atom).",
      "Rules: an element in the free state has 0 (Na, O<sub>2</sub>, P<sub>4</sub>, S<sub>8</sub>). A monatomic ion has its charge.",
      "Oxygen is −2 in most compounds; −1 in peroxides (H<sub>2</sub>O<sub>2</sub>, Na<sub>2</sub>O<sub>2</sub>); −½ in superoxides (KO<sub>2</sub>); +2 in OF<sub>2</sub>.",
      "Hydrogen is +1, except −1 in metal hydrides (NaH, CaH<sub>2</sub>). Fluorine is always −1. Alkali metals +1, alkaline earth metals +2.",
      "The sum of oxidation numbers is zero for a neutral molecule and equals the charge for an ion.",
      "In redox terms: oxidation = increase in oxidation number; reduction = decrease.",
      "<b>Stock notation</b> shows the oxidation number in Roman numerals: FeCl<sub>3</sub> = iron(III) chloride."]},
    {t:"Types of redox reactions", b:[
      "<b>Combination:</b> A + B → C, with at least one element: C + O<sub>2</sub> → CO<sub>2</sub>.",
      "<b>Decomposition:</b> 2KClO<sub>3</sub> → 2KCl + 3O<sub>2</sub>. (Not every decomposition is redox: CaCO<sub>3</sub> → CaO + CO<sub>2</sub> is not.)",
      "<b>Displacement:</b> metal displacement (Zn + CuSO<sub>4</sub> → ZnSO<sub>4</sub> + Cu) and non-metal displacement (2Na + 2H<sub>2</sub>O → 2NaOH + H<sub>2</sub>; Cl<sub>2</sub> + 2KBr → 2KCl + Br<sub>2</sub>). Fluorine is the strongest oxidant among halogens.",
      "<b>Disproportionation:</b> the same element in one oxidation state is both oxidised and reduced: 2H<sub>2</sub>O<sub>2</sub> → 2H<sub>2</sub>O + O<sub>2</sub> (O: −1 → −2 and 0); Cl<sub>2</sub> + 2OH<sup>−</sup> → Cl<sup>−</sup> + ClO<sup>−</sup> + H<sub>2</sub>O.",
      "For disproportionation the element must have at least three oxidation states. F<sub>2</sub> does not disproportionate."]},
    {t:"Balancing redox equations", b:[
      "<b>Oxidation-number method:</b> (1) write the skeletal equation; (2) find the atoms whose oxidation numbers change; (3) equalise the total increase and decrease by multiplying coefficients; (4) balance O with H<sub>2</sub>O and H with H<sup>+</sup> (acidic) or OH<sup>−</sup>/H<sub>2</sub>O (basic); (5) check atoms and charges.",
      "<b>Half-reaction (ion-electron) method:</b> split into oxidation and reduction half-reactions; balance atoms other than O and H; balance O with H<sub>2</sub>O, H with H<sup>+</sup>; balance charge with electrons; multiply to equalise electrons and add.",
      "Example (acidic): MnO<sub>4</sub><sup>−</sup> + 8H<sup>+</sup> + 5e<sup>−</sup> → Mn<sup>2+</sup> + 4H<sub>2</sub>O; Fe<sup>2+</sup> → Fe<sup>3+</sup> + e<sup>−</sup> (× 5).",
      "Overall: MnO<sub>4</sub><sup>−</sup> + 5Fe<sup>2+</sup> + 8H<sup>+</sup> → Mn<sup>2+</sup> + 5Fe<sup>3+</sup> + 4H<sub>2</sub>O."]},
    {t:"Redox titrations", b:[
      "KMnO<sub>4</sub> titrations: MnO<sub>4</sub><sup>−</sup> (purple) is its own indicator — the first permanent pink colour marks the end point.",
      "Dichromate titrations: Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> (orange) → Cr<sup>3+</sup> (green); an external indicator such as diphenylamine is used.",
      "Iodometry: I<sub>2</sub> released in a reaction is titrated with sodium thiosulphate using starch (blue colour disappears at the end point)."]},
    {t:"Redox reactions and electrode processes", b:[
      "A zinc rod in CuSO<sub>4</sub> solution gets coated with copper: electrons transfer directly. If the two half-reactions are separated and connected by a wire and a salt bridge, electrons flow through the wire — this is a <b>galvanic (Daniell) cell</b>.",
      "Each half is a <b>redox couple</b> (oxidised/reduced form, e.g. Zn<sup>2+</sup>/Zn). The potential of an electrode relative to the standard hydrogen electrode (0.00 V) is its <b>electrode potential</b>.",
      "A more negative standard reduction potential means a stronger reducing agent (Li, K, Zn); a more positive one means a stronger oxidising agent (F<sub>2</sub>, Au<sup>3+</sup>).",
      "The arrangement of electrodes by their standard reduction potentials is the <b>electrochemical series</b>."]}
  ],

  formulas:[
    ["Oxidation","loss of electrons;  increase in oxidation number",""],
    ["Reduction","gain of electrons;  decrease in oxidation number",""],
    ["Oxidising agent","gets reduced",""],
    ["Reducing agent","gets oxidised",""],
    ["Free element","oxidation number = 0",""],
    ["Oxygen","−2;  peroxide −1;  superoxide −½;  in OF<sub>2</sub> +2",""],
    ["Hydrogen","+1;  in metal hydrides −1",""],
    ["Sum rule","Σ oxidation numbers = charge on the species",""],
    ["KMnO<sub>4</sub> in acid","MnO<sub>4</sub><sup>−</sup> + 8H<sup>+</sup> + 5e<sup>−</sup> → Mn<sup>2+</sup> + 4H<sub>2</sub>O","Mn: +7 → +2"],
    ["Dichromate in acid","Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 14H<sup>+</sup> + 6e<sup>−</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O","Cr: +6 → +3"],
    ["Disproportionation (H<sub>2</sub>O<sub>2</sub>)","2H<sub>2</sub>O<sub>2</sub> → 2H<sub>2</sub>O + O<sub>2</sub>",""],
    ["Daniell cell","Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu","E° ≈ 1.10 V"],
    ["Reference electrode","SHE: E° = 0.00 V",""]
  ],

  numericals:[
    {q:"Find the oxidation number of Mn in KMnO<sub>4</sub>.",
     s:["(+1) + x + 4(−2) = 0","x = +7"], a:"+7"},
    {q:"Find the oxidation number of Cr in K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>.",
     s:["2(+1) + 2x + 7(−2) = 0","2x = 12 ⇒ x = +6"], a:"+6"},
    {q:"Find the oxidation number of S in H<sub>2</sub>SO<sub>4</sub> and in S<sub>2</sub>O<sub>3</sub><sup>2−</sup>.",
     s:["H<sub>2</sub>SO<sub>4</sub>: 2 + x − 8 = 0 ⇒ x = +6","S<sub>2</sub>O<sub>3</sub><sup>2−</sup>: 2x − 6 = −2 ⇒ x = +2 (average)"], a:"+6; +2"},
    {q:"Find the oxidation number of N in NH<sub>4</sub><sup>+</sup>, NO<sub>3</sub><sup>−</sup> and NH<sub>4</sub>NO<sub>3</sub>.",
     s:["NH<sub>4</sub><sup>+</sup>: x + 4 = +1 ⇒ −3","NO<sub>3</sub><sup>−</sup>: x − 6 = −1 ⇒ +5","In NH<sub>4</sub>NO<sub>3</sub> the two N atoms are −3 and +5 (average +1)"], a:"−3; +5"},
    {q:"Find the oxidation number of O in OF<sub>2</sub> and KO<sub>2</sub>.",
     s:["OF<sub>2</sub>: x + 2(−1) = 0 ⇒ x = +2","KO<sub>2</sub>: +1 + 2x = 0 ⇒ x = −½"], a:"+2; −½"},
    {q:"Find the oxidation number of Fe in Fe<sub>3</sub>O<sub>4</sub>.",
     s:["3x + 4(−2) = 0","x = +8/3 (a mixture of Fe<sup>2+</sup> and Fe<sup>3+</sup>: FeO·Fe<sub>2</sub>O<sub>3</sub>)"], a:"+8/3"},
    {q:"Identify the oxidant and reductant: 2Fe<sup>3+</sup> + 2I<sup>−</sup> → 2Fe<sup>2+</sup> + I<sub>2</sub>.",
     s:["Fe: +3 → +2 (reduced) ⇒ Fe<sup>3+</sup> is the oxidant","I: −1 → 0 (oxidised) ⇒ I<sup>−</sup> is the reductant"], a:"Oxidant Fe<sup>3+</sup>; reductant I<sup>−</sup>"},
    {q:"Balance in acidic medium: MnO<sub>4</sub><sup>−</sup> + Fe<sup>2+</sup> → Mn<sup>2+</sup> + Fe<sup>3+</sup>.",
     s:["Reduction: MnO<sub>4</sub><sup>−</sup> + 8H<sup>+</sup> + 5e<sup>−</sup> → Mn<sup>2+</sup> + 4H<sub>2</sub>O","Oxidation: Fe<sup>2+</sup> → Fe<sup>3+</sup> + e<sup>−</sup>; multiply by 5","MnO<sub>4</sub><sup>−</sup> + 5Fe<sup>2+</sup> + 8H<sup>+</sup> → Mn<sup>2+</sup> + 5Fe<sup>3+</sup> + 4H<sub>2</sub>O"], a:"1 : 5 : 8 → 1 : 5 : 4"},
    {q:"Balance in acidic medium: Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + SO<sub>2</sub> → Cr<sup>3+</sup> + SO<sub>4</sub><sup>2−</sup>.",
     s:["Reduction: Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 14H<sup>+</sup> + 6e<sup>−</sup> → 2Cr<sup>3+</sup> + 7H<sub>2</sub>O","Oxidation: SO<sub>2</sub> + 2H<sub>2</sub>O → SO<sub>4</sub><sup>2−</sup> + 4H<sup>+</sup> + 2e<sup>−</sup>; × 3","Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 3SO<sub>2</sub> + 2H<sup>+</sup> → 2Cr<sup>3+</sup> + 3SO<sub>4</sub><sup>2−</sup> + H<sub>2</sub>O"], a:"Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 3SO<sub>2</sub> + 2H<sup>+</sup> → 2Cr<sup>3+</sup> + 3SO<sub>4</sub><sup>2−</sup> + H<sub>2</sub>O"},
    {q:"Balance in basic medium: MnO<sub>4</sub><sup>−</sup> + I<sup>−</sup> → MnO<sub>2</sub> + I<sub>2</sub>.",
     s:["Reduction: MnO<sub>4</sub><sup>−</sup> + 2H<sub>2</sub>O + 3e<sup>−</sup> → MnO<sub>2</sub> + 4OH<sup>−</sup> (× 2)","Oxidation: 2I<sup>−</sup> → I<sub>2</sub> + 2e<sup>−</sup> (× 3)","2MnO<sub>4</sub><sup>−</sup> + 6I<sup>−</sup> + 4H<sub>2</sub>O → 2MnO<sub>2</sub> + 3I<sub>2</sub> + 8OH<sup>−</sup>"], a:"2MnO<sub>4</sub><sup>−</sup> + 6I<sup>−</sup> + 4H<sub>2</sub>O → 2MnO<sub>2</sub> + 3I<sub>2</sub> + 8OH<sup>−</sup>"},
    {q:"Show that Cl<sub>2</sub> + 2OH<sup>−</sup> → Cl<sup>−</sup> + ClO<sup>−</sup> + H<sub>2</sub>O is a disproportionation reaction.",
     s:["Cl in Cl<sub>2</sub>: 0","In Cl<sup>−</sup>: −1 (reduced); in ClO<sup>−</sup>: +1 (oxidised)","The same element is both oxidised and reduced"], a:"Cl: 0 → −1 and +1"}
  ],

  mcq:[
    ["Oxidation involves","loss of electrons|gain of electrons|gain of protons|loss of neutrons",0,"OIL RIG."],
    ["A reducing agent","gains electrons|gains protons|is reduced|loses electrons",3,"It is oxidised."],
    ["The oxidation number of an element in its free state is","+1|−1|zero|equal to its valency",2,"Na, O<sub>2</sub>, S<sub>8</sub>."],
    ["The oxidation number of oxygen in H<sub>2</sub>O<sub>2</sub> is","−2|−1|+1|0",1,"Peroxide."],
    ["The oxidation number of oxygen in OF<sub>2</sub> is","−2|+2|−1|+1",1,"F is more electronegative."],
    ["The oxidation number of hydrogen in NaH is","−1|+1|0|+2",0,"Metal hydride."],
    ["The oxidation number of Mn in KMnO<sub>4</sub> is","+6|+5|+2|+7",3,"1 + x − 8 = 0."],
    ["The oxidation number of Cr in K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> is","+7|+3|+6|+12",2,"2 + 2x − 14 = 0."],
    ["The oxidation number of S in H<sub>2</sub>SO<sub>4</sub> is","+4|−2|+6|+2",2,"2 + x − 8 = 0."],
    ["In Zn + CuSO<sub>4</sub> → ZnSO<sub>4</sub> + Cu, the oxidising agent is","Zn|Cu<sup>2+</sup>|Zn<sup>2+</sup>|SO<sub>4</sub><sup>2−</sup>",1,"It is reduced to Cu."],
    ["Which is not a redox reaction?","CaCO<sub>3</sub> → CaO + CO<sub>2</sub>|2KClO<sub>3</sub> → 2KCl + 3O<sub>2</sub>|Zn + 2HCl → ZnCl<sub>2</sub> + H<sub>2</sub>|2Mg + O<sub>2</sub> → 2MgO",0,"No change in oxidation numbers."],
    ["2H<sub>2</sub>O<sub>2</sub> → 2H<sub>2</sub>O + O<sub>2</sub> is an example of","combination|displacement|neutralisation|disproportionation",3,"O: −1 → −2 and 0."],
    ["Which halogen does not show disproportionation?","Cl<sub>2</sub>|Br<sub>2</sub>|I<sub>2</sub>|F<sub>2</sub>",3,"Only −1 and 0."],
    ["In acidic medium, MnO<sub>4</sub><sup>−</sup> gains","3 electrons|1 electron|5 electrons|7 electrons",2,"+7 → +2."],
    ["In acidic medium, Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> gains","3 electrons|6 electrons|2 electrons|12 electrons",1,"2 Cr: +6 → +3."],
    ["In KMnO<sub>4</sub> titrations, the indicator is","KMnO<sub>4</sub> itself|starch|phenolphthalein|methyl orange",0,"Self indicator."],
    ["Starch is used as the indicator in","iodometric titrations|KMnO<sub>4</sub> titrations|acid-base titrations of strong acids|precipitation titrations",0,"Blue with I<sub>2</sub>."],
    ["The standard hydrogen electrode has a potential of","1.00 V|−0.76 V|0.34 V|0.00 V",3,"Reference."],
    ["A strong reducing agent has a","large positive reduction potential|zero potential|large negative standard reduction potential|potential equal to SHE",2,"Easily loses electrons (Li, K)."],
    ["FeCl<sub>3</sub> in Stock notation is","iron(II) chloride|iron(III) chloride|ferrous chloride|iron trichloride(II)",1,"Fe is +3."]
  ],

  neet:[
    ["The oxidation number of P in H<sub>3</sub>PO<sub>2</sub> is","+3|+1|+5|−3",1,"3 + x − 4 = 0."],
    ["The oxidation number of C in C<sub>12</sub>H<sub>22</sub>O<sub>11</sub> (sucrose) is","0|+1|−1|+2",0,"12x + 22 − 22 = 0."],
    ["The oxidation states of S in S<sub>4</sub>O<sub>6</sub><sup>2−</sup> (tetrathionate) are","+2.5 each, all equal|+6, +6, 0, 0|+4, +4, +1, +1|+5, 0, 0, +5",3,"Two bridging S at 0, two terminal at +5 (average 2.5)."],
    ["In the reaction 3Cl<sub>2</sub> + 6NaOH → 5NaCl + NaClO<sub>3</sub> + 3H<sub>2</sub>O, chlorine is","only oxidised|only reduced|both oxidised and reduced|neither",2,"0 → −1 and +5."],
    ["The number of electrons involved when 1 mol of Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> is reduced to Cr<sup>3+</sup> is","3|2|6|12",2,"2 × 3."],
    ["How many moles of Fe<sup>2+</sup> are oxidised by 1 mol of KMnO<sub>4</sub> in acid?","1|5|2|6",1,"5 electrons."],
    ["Which can act as both an oxidising and a reducing agent?","H<sub>2</sub>O<sub>2</sub>|KMnO<sub>4</sub>|F<sub>2</sub>|Na",0,"O at −1 can go to 0 or −2."],
    ["The oxidation number of Cr in CrO<sub>5</sub> (with two peroxide groups) is","+10|+5|+8|+6",3,"x + 4(−1) + (−2) = 0."],
    ["In which compound does nitrogen have the highest oxidation number?","NO<sub>2</sub>|N<sub>2</sub>O|NH<sub>3</sub>|HNO<sub>3</sub>",3,"+5."],
    ["When KMnO<sub>4</sub> acts as an oxidant in neutral or weakly basic medium, Mn goes to","+2|+6|+4 (MnO<sub>2</sub>)|0",2,"Gains 3 electrons."],
    ["The oxidation number of Fe in K<sub>4</sub>[Fe(CN)<sub>6</sub>] is","+3|+2|+4|+6",1,"4 + x − 6 = 0."],
    ["The reaction Cu<sub>2</sub>O + Cu<sub>2</sub>S → 6Cu + SO<sub>2</sub> involves reduction of Cu and oxidation of","S|O|Cu|none",0,"S: −2 → +4."]
  ],

  kcet:[
    ["Reduction is","loss of electrons|loss of hydrogen|gain of electrons|addition of oxygen",2,"RIG."],
    ["An oxidising agent is a substance that","donates electrons|accepts electrons|donates protons|accepts protons",1,"It is reduced."],
    ["The oxidation number of an ion equals","its charge|zero|its mass number|its group number",0,"Monatomic ion."],
    ["Fluorine in all its compounds has oxidation number","+1|0|−2|−1",3,"Most electronegative."],
    ["The sum of oxidation numbers in a neutral molecule is","one|equal to the number of atoms|negative|zero",3,"Sum rule."],
    ["The reaction 2Na + 2H<sub>2</sub>O → 2NaOH + H<sub>2</sub> is a","decomposition|disproportionation|displacement redox reaction|neutralisation",2,"Na displaces H."],
    ["Cl<sub>2</sub> + 2KBr → 2KCl + Br<sub>2</sub> shows that","bromine is stronger|chlorine is a stronger oxidant than bromine|both are equal|chlorine is a reductant",1,"Displacement."],
    ["In Daniell cell, zinc acts as the","anode (oxidation)|cathode|salt bridge|electrolyte",0,"Zn → Zn<sup>2+</sup>."],
    ["Increase in oxidation number means","oxidation|reduction|neutralisation|hydrolysis",0,"Electron loss."],
    ["The oxidation number of Mn in MnO<sub>2</sub> is","+2|+6|+7|+4",3,"x − 4 = 0."],
    ["Which metal is the strongest reducing agent?","Cu|Ag|Li|Au",2,"Most negative E°."],
    ["In iodometric titration, iodine is titrated with","KMnO<sub>4</sub>|sodium thiosulphate|NaOH|HCl",1,"Starch indicator."]
  ],

  board:[
    [1,"Define oxidation in terms of electron transfer.",["Oxidation is the loss of electrons by an atom, ion or molecule."]],
    [1,"What is a disproportionation reaction?",["A redox reaction in which the same element in one oxidation state is simultaneously oxidised and reduced."]],
    [1,"What is the oxidation number of oxygen in OF<sub>2</sub>?",["+2."]],
    [2,"Define oxidising agent and reducing agent with an example.",["Oxidising agent: accepts electrons and is itself reduced, e.g. Cu<sup>2+</sup> in Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu.","Reducing agent: donates electrons and is itself oxidised, e.g. Zn in the same reaction."]],
    [2,"Calculate the oxidation number of Cr in K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> and S in H<sub>2</sub>S<sub>2</sub>O<sub>7</sub>.",["K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>: 2(+1) + 2x + 7(−2) = 0 ⇒ x = +6.","H<sub>2</sub>S<sub>2</sub>O<sub>7</sub>: 2(+1) + 2x + 7(−2) = 0 ⇒ x = +6."]],
    [2,"Why does fluorine not show disproportionation?",["Fluorine is the most electronegative element and shows only the oxidation states 0 and −1.","It cannot show a positive oxidation state, so it cannot be both oxidised and reduced."]],
    [3,"Write the rules for assigning oxidation numbers (any three) with examples.",["An element in the free or uncombined state has oxidation number 0 (H<sub>2</sub>, O<sub>2</sub>, Na).","Oxygen is −2 in most compounds, −1 in peroxides, −½ in superoxides and +2 in OF<sub>2</sub>.","Hydrogen is +1 except in metal hydrides (−1); the sum of oxidation numbers equals the charge on the species."]],
    [3,"Classify the following into combination, decomposition, displacement and disproportionation reactions: (a) 2KClO<sub>3</sub> → 2KCl + 3O<sub>2</sub> (b) C + O<sub>2</sub> → CO<sub>2</sub> (c) Zn + CuSO<sub>4</sub> → ZnSO<sub>4</sub> + Cu (d) 2H<sub>2</sub>O<sub>2</sub> → 2H<sub>2</sub>O + O<sub>2</sub>.",["(a) Decomposition (Cl: +5 → −1, O: −2 → 0).","(b) Combination (C: 0 → +4).","(c) Metal displacement; (d) Disproportionation (O: −1 → −2 and 0)."]],
    [5,"Balance by the ion-electron method in acidic medium: MnO<sub>4</sub><sup>−</sup> + Fe<sup>2+</sup> → Mn<sup>2+</sup> + Fe<sup>3+</sup>.",["Oxidation half: Fe<sup>2+</sup> → Fe<sup>3+</sup> + e<sup>−</sup>.","Reduction half: MnO<sub>4</sub><sup>−</sup> → Mn<sup>2+</sup>; balance O with 4H<sub>2</sub>O and H with 8H<sup>+</sup>: MnO<sub>4</sub><sup>−</sup> + 8H<sup>+</sup> → Mn<sup>2+</sup> + 4H<sub>2</sub>O.","Balance charge: MnO<sub>4</sub><sup>−</sup> + 8H<sup>+</sup> + 5e<sup>−</sup> → Mn<sup>2+</sup> + 4H<sub>2</sub>O.","Multiply the oxidation half by 5 and add.","MnO<sub>4</sub><sup>−</sup> + 5Fe<sup>2+</sup> + 8H<sup>+</sup> → Mn<sup>2+</sup> + 5Fe<sup>3+</sup> + 4H<sub>2</sub>O (atoms and charges balanced: +17 on each side)."]],
    [5,"Balance by the oxidation-number method in basic medium: MnO<sub>4</sub><sup>−</sup> + I<sup>−</sup> → MnO<sub>2</sub> + I<sub>2</sub>.",["Oxidation numbers: Mn +7 → +4 (decrease 3); I −1 → 0 (increase 1 per I, 2 per I<sub>2</sub>).","Equalise: 2MnO<sub>4</sub><sup>−</sup> (decrease 6) and 6I<sup>−</sup> → 3I<sub>2</sub> (increase 6).","2MnO<sub>4</sub><sup>−</sup> + 6I<sup>−</sup> → 2MnO<sub>2</sub> + 3I<sub>2</sub>; charge: left −8, right 0.","In basic medium add 8OH<sup>−</sup> on the right and balance O/H with water: add 4H<sub>2</sub>O on the left.","2MnO<sub>4</sub><sup>−</sup> + 6I<sup>−</sup> + 4H<sub>2</sub>O → 2MnO<sub>2</sub> + 3I<sub>2</sub> + 8OH<sup>−</sup>."]]
  ]
};
