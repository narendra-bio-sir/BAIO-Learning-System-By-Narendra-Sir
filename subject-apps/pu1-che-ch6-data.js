/* BAIO · I PUC Chemistry · Chapter 6: Equilibrium — original content for the BAIO app */
window.SUBJECT_APP = {
  id:"pu1-che-ch6", subject:"Chemistry", cls:'I PUC', ch:6, title:"Equilibrium",
  premiumKey:"pu1chech6_premium_unlock", codeKey:"CHE-CH6-PU1-PREMIUM", icon:"🔄",
  intro:"Equilibrium in physical and chemical processes, the law of chemical equilibrium and the equilibrium constant (K<sub>c</sub> and K<sub>p</sub>), applications of K, Le Chatelier’s principle, ionic equilibrium, acids and bases (Arrhenius, Brønsted–Lowry, Lewis), ionisation of water and the pH scale, ionisation constants of weak acids and bases, common-ion effect, hydrolysis of salts, buffer solutions and solubility product.",

  notes:[
    {t:"Equilibrium in physical and chemical processes", b:[
      "Equilibrium is the state in which the rates of the forward and backward processes become equal, so the measurable properties of the system stay constant.",
      "Equilibrium is <b>dynamic</b>: both processes continue at equal rates. It can be reached from either direction, only in a closed system.",
      "Physical equilibria: solid ⇌ liquid (ice ⇌ water at 273 K, 1 atm); liquid ⇌ vapour (constant vapour pressure); solid ⇌ solution (saturated solution); gas ⇌ solution (CO<sub>2</sub> in soda water, Henry’s law).",
      "Chemical equilibrium: reactants ⇌ products, e.g. H<sub>2</sub>(g) + I<sub>2</sub>(g) ⇌ 2HI(g); N<sub>2</sub> + 3H<sub>2</sub> ⇌ 2NH<sub>3</sub>."]},
    {t:"Law of chemical equilibrium and K", b:[
      "For aA + bB ⇌ cC + dD, <b>K<sub>c</sub> = [C]<sup>c</sup>[D]<sup>d</sup>/[A]<sup>a</sup>[B]<sup>b</sup></b> at equilibrium (law of mass action, Guldberg and Waage).",
      "For gases, K<sub>p</sub> = (p<sub>C</sub><sup>c</sup> p<sub>D</sub><sup>d</sup>)/(p<sub>A</sub><sup>a</sup> p<sub>B</sub><sup>b</sup>) and <b>K<sub>p</sub> = K<sub>c</sub>(RT)<sup>Δn</sup></b>, where Δn = moles of gaseous products − moles of gaseous reactants.",
      "If Δn = 0, K<sub>p</sub> = K<sub>c</sub>.",
      "Pure solids and pure liquids are omitted from the expression (their concentration is constant). For CaCO<sub>3</sub>(s) ⇌ CaO(s) + CO<sub>2</sub>(g), K<sub>p</sub> = p<sub>CO2</sub>.",
      "Reversing a reaction gives 1/K; multiplying the equation by n gives K<sup>n</sup>; adding reactions multiplies their K values.",
      "K depends only on temperature, not on initial concentrations, pressure or catalyst."]},
    {t:"Applications of K", b:[
      "Large K (> 10<sup>3</sup>): products dominate; small K (< 10<sup>−3</sup>): reactants dominate; in between, appreciable amounts of both.",
      "<b>Reaction quotient</b> Q has the same form as K but uses concentrations at any moment. If Q < K, the reaction goes forward; Q > K, backward; Q = K, at equilibrium.",
      "Relation with Gibbs energy: ΔG° = −RT ln K. If ΔG° < 0, K > 1 (products favoured)."]},
    {t:"Le Chatelier’s principle", b:[
      "If a system at equilibrium is disturbed by a change in concentration, pressure or temperature, it shifts in the direction that tends to undo the change.",
      "Adding a reactant (or removing a product) shifts the equilibrium forward.",
      "Increasing pressure shifts it towards fewer moles of gas. For N<sub>2</sub> + 3H<sub>2</sub> ⇌ 2NH<sub>3</sub>, high pressure favours NH<sub>3</sub>. No effect if Δn<sub>g</sub> = 0 (H<sub>2</sub> + I<sub>2</sub> ⇌ 2HI).",
      "Raising temperature favours the endothermic direction and changes K. For the exothermic synthesis of NH<sub>3</sub>, K decreases as T increases.",
      "A <b>catalyst</b> does not change K; it only helps the system reach equilibrium faster.",
      "Adding an inert gas at constant volume has no effect."]},
    {t:"Acids, bases and pH", b:[
      "<b>Arrhenius:</b> acids give H<sup>+</sup> (H<sub>3</sub>O<sup>+</sup>) in water; bases give OH<sup>−</sup>.",
      "<b>Brønsted–Lowry:</b> an acid is a proton donor, a base a proton acceptor. An acid and the base formed by losing a proton are a <b>conjugate acid-base pair</b> (HCl/Cl<sup>−</sup>, NH<sub>4</sub><sup>+</sup>/NH<sub>3</sub>). A strong acid has a weak conjugate base.",
      "<b>Lewis:</b> an acid accepts an electron pair (BF<sub>3</sub>, AlCl<sub>3</sub>, H<sup>+</sup>); a base donates one (NH<sub>3</sub>, OH<sup>−</sup>, H<sub>2</sub>O).",
      "Ionic product of water K<sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] = 1.0 × 10<sup>−14</sup> at 298 K. It increases with temperature.",
      "<b>pH = −log[H<sup>+</sup>]</b>; pOH = −log[OH<sup>−</sup>]; pH + pOH = 14 at 298 K. Neutral pH = 7; acidic < 7; basic > 7."]},
    {t:"Weak acids and bases, hydrolysis", b:[
      "Weak acid HA ⇌ H<sup>+</sup> + A<sup>−</sup>: K<sub>a</sub> = [H<sup>+</sup>][A<sup>−</sup>]/[HA]. With degree of ionisation α and concentration c: K<sub>a</sub> ≈ cα<sup>2</sup>, so α = √(K<sub>a</sub>/c) and [H<sup>+</sup>] = √(K<sub>a</sub>c).",
      "Weak base: K<sub>b</sub> similarly. For a conjugate pair, K<sub>a</sub> × K<sub>b</sub> = K<sub>w</sub>; pK<sub>a</sub> + pK<sub>b</sub> = 14.",
      "α increases on dilution (Ostwald’s dilution law).",
      "Polyprotic acids ionise in steps: K<sub>a1</sub> > K<sub>a2</sub> > K<sub>a3</sub>.",
      "<b>Common-ion effect:</b> the ionisation of a weak electrolyte is suppressed by adding a strong electrolyte with a common ion (e.g. adding CH<sub>3</sub>COONa to CH<sub>3</sub>COOH).",
      "<b>Hydrolysis of salts:</b> salt of strong acid + strong base (NaCl) — neutral; weak acid + strong base (CH<sub>3</sub>COONa) — basic; strong acid + weak base (NH<sub>4</sub>Cl) — acidic; weak acid + weak base (CH<sub>3</sub>COONH<sub>4</sub>) — depends on K<sub>a</sub> and K<sub>b</sub>."]},
    {t:"Buffers and solubility product", b:[
      "A <b>buffer</b> resists change in pH on adding a little acid or base or on dilution. Acidic buffer: CH<sub>3</sub>COOH + CH<sub>3</sub>COONa; basic buffer: NH<sub>4</sub>OH + NH<sub>4</sub>Cl. Blood is buffered near pH 7.4.",
      "<b>Henderson–Hasselbalch equation:</b> pH = pK<sub>a</sub> + log([salt]/[acid]). When [salt] = [acid], pH = pK<sub>a</sub>.",
      "<b>Solubility product</b> K<sub>sp</sub> of a sparingly soluble salt: for AgCl, K<sub>sp</sub> = [Ag<sup>+</sup>][Cl<sup>−</sup>] = s<sup>2</sup>; for A<sub>x</sub>B<sub>y</sub>, K<sub>sp</sub> = x<sup>x</sup>y<sup>y</sup>s<sup>x+y</sup>.",
      "Precipitation occurs when the ionic product exceeds K<sub>sp</sub>.",
      "A common ion decreases the solubility of a sparingly soluble salt (e.g. AgCl is less soluble in NaCl solution). This is used in salt purification and qualitative analysis."]}
  ],

  formulas:[
    ["Equilibrium constant","K<sub>c</sub> = [C]<sup>c</sup>[D]<sup>d</sup>/[A]<sup>a</sup>[B]<sup>b</sup>",""],
    ["K<sub>p</sub> and K<sub>c</sub>","K<sub>p</sub> = K<sub>c</sub>(RT)<sup>Δn</sup>","Δn = gaseous moles change"],
    ["Reverse / multiplied reaction","K′ = 1/K;  K′ = K<sup>n</sup>",""],
    ["Direction of reaction","Q < K forward;  Q > K backward",""],
    ["Gibbs energy","ΔG° = −RT ln K",""],
    ["Ionic product of water","K<sub>w</sub> = [H<sup>+</sup>][OH<sup>−</sup>] = 10<sup>−14</sup>","298 K"],
    ["pH","pH = −log[H<sup>+</sup>];  pH + pOH = 14",""],
    ["Weak acid","K<sub>a</sub> = cα<sup>2</sup>;  [H<sup>+</sup>] = √(K<sub>a</sub>c)","α ≪ 1"],
    ["Conjugate pair","K<sub>a</sub>K<sub>b</sub> = K<sub>w</sub>;  pK<sub>a</sub> + pK<sub>b</sub> = 14",""],
    ["Henderson equation","pH = pK<sub>a</sub> + log([salt]/[acid])","acidic buffer"],
    ["Basic buffer","pOH = pK<sub>b</sub> + log([salt]/[base])",""],
    ["Solubility product (AB)","K<sub>sp</sub> = s<sup>2</sup>",""],
    ["Solubility product (AB<sub>2</sub>)","K<sub>sp</sub> = 4s<sup>3</sup>",""],
    ["Precipitation","ionic product > K<sub>sp</sub>",""]
  ],

  numericals:[
    {q:"At equilibrium [N<sub>2</sub>] = 0.2 M, [H<sub>2</sub>] = 0.3 M and [NH<sub>3</sub>] = 0.2 M. Find K<sub>c</sub> for N<sub>2</sub> + 3H<sub>2</sub> ⇌ 2NH<sub>3</sub>.",
     s:["K<sub>c</sub> = [NH<sub>3</sub>]<sup>2</sup>/([N<sub>2</sub>][H<sub>2</sub>]<sup>3</sup>) = 0.04/(0.2 × 0.027)","= 0.04/0.0054 ≈ 7.4"], a:"≈ 7.4 M<sup>−2</sup>"},
    {q:"K<sub>c</sub> for H<sub>2</sub> + I<sub>2</sub> ⇌ 2HI is 49. Find K<sub>c</sub> for 2HI ⇌ H<sub>2</sub> + I<sub>2</sub> and for HI ⇌ ½H<sub>2</sub> + ½I<sub>2</sub>.",
     s:["Reverse: 1/49 ≈ 0.0204","Halved: (1/49)<sup>1/2</sup> = 1/7 ≈ 0.143"], a:"0.0204; 0.143"},
    {q:"For N<sub>2</sub>O<sub>4</sub> ⇌ 2NO<sub>2</sub>, K<sub>c</sub> = 4.6 × 10<sup>−3</sup> at 298 K. Find K<sub>p</sub> (R = 0.0821 L atm mol<sup>−1</sup> K<sup>−1</sup>).",
     s:["Δn = 2 − 1 = 1","K<sub>p</sub> = K<sub>c</sub>RT = 4.6 × 10<sup>−3</sup> × 0.0821 × 298 ≈ 0.113"], a:"≈ 0.11 atm"},
    {q:"Find the pH of 0.001 M HCl.",
     s:["[H<sup>+</sup>] = 10<sup>−3</sup> M (strong acid)","pH = 3"], a:"3"},
    {q:"Find the pH of 0.01 M NaOH.",
     s:["[OH<sup>−</sup>] = 10<sup>−2</sup> ⇒ pOH = 2","pH = 14 − 2 = 12"], a:"12"},
    {q:"Find [H<sup>+</sup>] and pH of 0.1 M acetic acid (K<sub>a</sub> = 1.8 × 10<sup>−5</sup>).",
     s:["[H<sup>+</sup>] = √(K<sub>a</sub>c) = √(1.8 × 10<sup>−6</sup>) = 1.34 × 10<sup>−3</sup> M","pH = −log(1.34 × 10<sup>−3</sup>) ≈ 2.87"], a:"≈ 2.87"},
    {q:"Find the degree of ionisation of 0.05 M NH<sub>3</sub> (K<sub>b</sub> = 1.8 × 10<sup>−5</sup>).",
     s:["α = √(K<sub>b</sub>/c) = √(3.6 × 10<sup>−4</sup>)","= 0.019"], a:"≈ 1.9 %"},
    {q:"Find the pH of a buffer that is 0.2 M in CH<sub>3</sub>COOH and 0.2 M in CH<sub>3</sub>COONa (pK<sub>a</sub> = 4.74).",
     s:["pH = pK<sub>a</sub> + log(0.2/0.2)","= 4.74 + 0 = 4.74"], a:"4.74"},
    {q:"K<sub>a</sub> of HCN is 4.9 × 10<sup>−10</sup>. Find K<sub>b</sub> of CN<sup>−</sup>.",
     s:["K<sub>b</sub> = K<sub>w</sub>/K<sub>a</sub> = 10<sup>−14</sup>/4.9 × 10<sup>−10</sup>","≈ 2.0 × 10<sup>−5</sup>"], a:"2.0 × 10<sup>−5</sup>"},
    {q:"The solubility of AgCl is 1.3 × 10<sup>−5</sup> mol L<sup>−1</sup>. Find its K<sub>sp</sub>.",
     s:["K<sub>sp</sub> = s<sup>2</sup> = (1.3 × 10<sup>−5</sup>)<sup>2</sup>","≈ 1.7 × 10<sup>−10</sup>"], a:"1.7 × 10<sup>−10</sup>"},
    {q:"K<sub>sp</sub> of CaF<sub>2</sub> is 3.2 × 10<sup>−11</sup>. Find its molar solubility.",
     s:["K<sub>sp</sub> = 4s<sup>3</sup> ⇒ s<sup>3</sup> = 8 × 10<sup>−12</sup>","s = 2 × 10<sup>−4</sup> mol L<sup>−1</sup>"], a:"2 × 10<sup>−4</sup> M"},
    {q:"For a reaction, Q = 2 and K = 10 at a given temperature. In which direction will it proceed?",
     s:["Q < K","The reaction proceeds in the forward direction until Q = K"], a:"Forward"}
  ],

  mcq:[
    ["At chemical equilibrium","the rates of forward and backward reactions are equal|the reaction stops|all reactants are used up|concentrations of reactants and products are equal",0,"Dynamic equilibrium."],
    ["Equilibrium can be established only in a","open system|isolated beaker exposed to air|system at 0 K|closed system",3,"Nothing escapes."],
    ["The equilibrium constant depends on","initial concentration|pressure|temperature|catalyst",2,"Only T changes K."],
    ["For H<sub>2</sub>(g) + I<sub>2</sub>(g) ⇌ 2HI(g),","K<sub>p</sub> > K<sub>c</sub>|K<sub>p</sub> = K<sub>c</sub>|K<sub>p</sub> < K<sub>c</sub>|K<sub>p</sub> = 0",1,"Δn = 0."],
    ["For CaCO<sub>3</sub>(s) ⇌ CaO(s) + CO<sub>2</sub>(g), K<sub>p</sub> equals","p<sub>CaO</sub>|p<sub>CO2</sub>|1/p<sub>CO2</sub>|p<sub>CaCO3</sub>",1,"Solids omitted."],
    ["If Q < K, the reaction","proceeds forward|proceeds backward|is at equilibrium|stops",0,"Needs more products."],
    ["A catalyst","increases K|decreases K|shifts equilibrium forward|does not change the equilibrium constant",3,"Speeds both directions."],
    ["For N<sub>2</sub> + 3H<sub>2</sub> ⇌ 2NH<sub>3</sub>, increasing pressure","shifts it to the left|has no effect|shifts equilibrium to the right|stops the reaction",2,"Fewer gas moles on the right."],
    ["For an exothermic reaction, increasing temperature","increases K|does not change K|decreases K|makes K zero",2,"Favours the endothermic backward reaction."],
    ["A Lewis acid is an","electron-pair donor|electron-pair acceptor|proton donor|OH<sup>−</sup> donor",1,"BF<sub>3</sub>."],
    ["The conjugate base of H<sub>2</sub>O is","OH<sup>−</sup>|H<sub>3</sub>O<sup>+</sup>|H<sup>+</sup>|O<sup>2−</sup>",0,"Loses a proton."],
    ["The conjugate acid of NH<sub>3</sub> is","NH<sub>2</sub><sup>−</sup>|N<sub>2</sub>H<sub>4</sub>|NH<sub>3</sub>|NH<sub>4</sub><sup>+</sup>",3,"Gains a proton."],
    ["The ionic product of water at 298 K is","10<sup>−7</sup>|10<sup>14</sup>|7|10<sup>−14</sup>",3,"K<sub>w</sub>."],
    ["The pH of a neutral solution at 298 K is","0|14|7|1",2,"[H<sup>+</sup>] = 10<sup>−7</sup>."],
    ["The pH of 0.01 M HCl is","1|2|12|0.01",1,"−log 10<sup>−2</sup>."],
    ["Aqueous sodium acetate solution is","basic|acidic|neutral|amphoteric",0,"Salt of weak acid and strong base."],
    ["Aqueous NH<sub>4</sub>Cl solution is","acidic|basic|neutral|strongly basic",0,"Salt of strong acid and weak base."],
    ["A mixture of CH<sub>3</sub>COOH and CH<sub>3</sub>COONa acts as","a basic buffer|a strong acid|a neutral solution|an acidic buffer",3,"Weak acid + its salt."],
    ["Adding NaCl to a saturated AgCl solution","increases solubility|has no effect|decreases the solubility of AgCl|dissolves AgCl completely",2,"Common-ion effect."],
    ["For AB<sub>2</sub> with solubility s, K<sub>sp</sub> is","s<sup>2</sup>|4s<sup>3</sup>|2s<sup>3</sup>|s<sup>3</sup>",1,"s × (2s)<sup>2</sup>."]
  ],

  neet:[
    ["For the reaction 2SO<sub>2</sub> + O<sub>2</sub> ⇌ 2SO<sub>3</sub>, K<sub>p</sub>/K<sub>c</sub> equals","RT|(RT)<sup>−1</sup>|(RT)<sup>2</sup>|1",1,"Δn = 2 − 3 = −1."],
    ["The pH of 10<sup>−8</sup> M HCl is about","6.98|8|7|6",0,"Water’s own 10<sup>−7</sup> M H<sup>+</sup> dominates."],
    ["K<sub>sp</sub> of Mg(OH)<sub>2</sub> is 4 × 10<sup>−12</sup>. Its solubility is","2 × 10<sup>−4</sup> M|10<sup>−6</sup> M|2 × 10<sup>−6</sup> M|10<sup>−4</sup> M",3,"4s<sup>3</sup> = 4 × 10<sup>−12</sup>."],
    ["Which salt solution has pH > 7?","NH<sub>4</sub>Cl|NaCl|Na<sub>2</sub>CO<sub>3</sub>|CuSO<sub>4</sub>",2,"Carbonate hydrolyses to give OH<sup>−</sup>."],
    ["If K for A ⇌ B is 4, K for 2B ⇌ 2A is","16|1/4|1/16|2",2,"(1/4)<sup>2</sup>."],
    ["The pH of a buffer with [salt]/[acid] = 10 and pK<sub>a</sub> = 4.7 is","3.7|5.7|4.7|6.7",1,"pK<sub>a</sub> + log 10."],
    ["The degree of ionisation of a weak acid increases on","dilution|adding a common ion|cooling|adding more acid",0,"α = √(K<sub>a</sub>/c)."],
    ["Which is a Lewis acid but not a Brønsted acid?","HCl|H<sub>2</sub>SO<sub>4</sub>|CH<sub>3</sub>COOH|BF<sub>3</sub>",3,"No proton to donate."],
    ["The pH of a 0.005 M H<sub>2</sub>SO<sub>4</sub> solution (complete ionisation) is","3|2.3|1|2",3,"[H<sup>+</sup>] = 0.01 M."],
    ["For the reaction PCl<sub>5</sub> ⇌ PCl<sub>3</sub> + Cl<sub>2</sub>, adding inert gas at constant pressure shifts equilibrium","backward|nowhere|forward|first forward then backward",2,"Volume increases, favours more moles."],
    ["ΔG° for a reaction with K = 1 is","positive|zero|negative|infinite",1,"ΔG° = −RT ln 1."],
    ["K<sub>a</sub> of an acid is 10<sup>−5</sup>. pK<sub>b</sub> of its conjugate base is","9|5|14|10<sup>−9</sup>",0,"14 − 5."]
  ],

  kcet:[
    ["The law of mass action was given by","Le Chatelier|Arrhenius|Guldberg and Waage|Lewis",2,"1864."],
    ["Equilibrium is dynamic because","reactions stop|both forward and backward reactions continue|only forward reaction continues|concentration keeps changing",1,"Equal rates."],
    ["Le Chatelier’s principle is applicable to","systems at equilibrium|irreversible reactions|only solids|only gases at 0 K",0,"Response to disturbance."],
    ["Henderson–Hasselbalch equation is used to calculate the pH of","strong acids|strong bases|pure water|buffer solutions",3,"pH = pK<sub>a</sub> + log ratio."],
    ["pH + pOH at 298 K equals","7|1|0|14",3,"pK<sub>w</sub>."],
    ["The suppression of ionisation of a weak electrolyte by a strong electrolyte with a common ion is","hydrolysis|buffer action|common-ion effect|solvation",2,"Definition."],
    ["Which of the following is a strong acid?","CH<sub>3</sub>COOH|HNO<sub>3</sub>|HCN|H<sub>2</sub>CO<sub>3</sub>",1,"Completely ionised."],
    ["The pH of blood is about","7.4|6.4|5.4|8.4",0,"Buffered."],
    ["Precipitation occurs when the ionic product","exceeds K<sub>sp</sub>|equals zero|is less than K<sub>sp</sub>|equals K<sub>w</sub>",0,"Supersaturation."],
    ["K<sub>w</sub> of water with rise in temperature","decreases|remains constant|becomes zero|increases",3,"Ionisation is endothermic."],
    ["A strong acid has a","strong conjugate base|weak conjugate acid|weak conjugate base|no conjugate base",2,"Inverse strengths."],
    ["Which salt does not undergo hydrolysis?","CH<sub>3</sub>COONa|NaCl|NH<sub>4</sub>Cl|Na<sub>2</sub>CO<sub>3</sub>",1,"Strong acid + strong base."]
  ],

  board:[
    [1,"What is dynamic equilibrium?",["A state in which the forward and backward processes continue at equal rates, so there is no net change in the system."]],
    [1,"Define pH.",["pH is the negative logarithm (base 10) of the hydrogen ion concentration: pH = −log[H<sup>+</sup>]."]],
    [1,"What is a buffer solution?",["A solution that resists change in pH on adding a small amount of acid or base or on dilution."]],
    [2,"Write the relation between K<sub>p</sub> and K<sub>c</sub>. When are they equal?",["K<sub>p</sub> = K<sub>c</sub>(RT)<sup>Δn</sup>, where Δn = moles of gaseous products − moles of gaseous reactants.","They are equal when Δn = 0, e.g. H<sub>2</sub> + I<sub>2</sub> ⇌ 2HI."]],
    [2,"Define Lewis acid and Lewis base with one example each.",["Lewis acid: a species that accepts an electron pair, e.g. BF<sub>3</sub>, AlCl<sub>3</sub>.","Lewis base: a species that donates an electron pair, e.g. NH<sub>3</sub>, OH<sup>−</sup>."]],
    [2,"What is the common-ion effect? Give an example.",["The suppression of the ionisation of a weak electrolyte by adding a strong electrolyte having a common ion.","Example: adding CH<sub>3</sub>COONa to acetic acid lowers its ionisation (common ion CH<sub>3</sub>COO<sup>−</sup>)."]],
    [3,"State Le Chatelier’s principle and explain the effect of pressure and temperature on N<sub>2</sub> + 3H<sub>2</sub> ⇌ 2NH<sub>3</sub>, ΔH < 0.",["Principle: when a system at equilibrium is subjected to a change in concentration, pressure or temperature, it shifts so as to counteract the change.","Pressure: the forward reaction reduces gaseous moles (4 → 2), so high pressure favours NH<sub>3</sub>.","Temperature: the forward reaction is exothermic, so low temperature favours NH<sub>3</sub>; in practice ~700 K with an iron catalyst is used for a good rate."]],
    [3,"Explain the hydrolysis of salts with examples of each type.",["Salt of strong acid and strong base (NaCl): no hydrolysis; solution neutral (pH 7).","Salt of weak acid and strong base (CH<sub>3</sub>COONa): anion hydrolyses giving OH<sup>−</sup>; solution basic.","Salt of strong acid and weak base (NH<sub>4</sub>Cl): cation hydrolyses giving H<sup>+</sup>; solution acidic. Salt of weak acid and weak base: pH depends on relative K<sub>a</sub> and K<sub>b</sub>."]],
    [5,"Derive Ostwald’s dilution law for a weak acid and obtain an expression for its pH.",["HA ⇌ H<sup>+</sup> + A<sup>−</sup>. Initial concentration c; at equilibrium [HA] = c(1 − α), [H<sup>+</sup>] = [A<sup>−</sup>] = cα.","K<sub>a</sub> = (cα)(cα)/c(1 − α) = cα<sup>2</sup>/(1 − α).","For a weak acid α ≪ 1, so K<sub>a</sub> ≈ cα<sup>2</sup> ⇒ α = √(K<sub>a</sub>/c): α increases on dilution (Ostwald’s dilution law).","[H<sup>+</sup>] = cα = √(K<sub>a</sub>c).","pH = ½(pK<sub>a</sub> − log c)."]],
    [5,"Define solubility product. Derive the relation between solubility and K<sub>sp</sub> for AB and AB<sub>2</sub> type salts, and explain the effect of a common ion.",["Solubility product: the product of the molar concentrations of the ions in a saturated solution of a sparingly soluble salt, each raised to its stoichiometric coefficient.","AB ⇌ A<sup>+</sup> + B<sup>−</sup>: [A<sup>+</sup>] = [B<sup>−</sup>] = s ⇒ K<sub>sp</sub> = s<sup>2</sup> (e.g. AgCl).","AB<sub>2</sub> ⇌ A<sup>2+</sup> + 2B<sup>−</sup>: [A<sup>2+</sup>] = s, [B<sup>−</sup>] = 2s ⇒ K<sub>sp</sub> = 4s<sup>3</sup> (e.g. CaF<sub>2</sub>).","A precipitate forms when the ionic product exceeds K<sub>sp</sub>.","Adding a common ion (e.g. NaCl to AgCl solution) raises the ionic product above K<sub>sp</sub>, so solubility decreases; used in purification of common salt by passing HCl gas."]]
  ]
};
