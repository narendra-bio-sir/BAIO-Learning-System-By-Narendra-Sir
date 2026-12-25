/* BAIO · I PUC Physics · Chapter 11: Thermodynamics — original content for the BAIO app */
window.SUBJECT_APP = {
  id:"pu1-phy-ch11", subject:"Physics", cls:'I PUC', ch:11, title:"Thermodynamics",
  premiumKey:"pu1phych11_premium_unlock", codeKey:"PHY-CH11-PU1-PREMIUM", icon:"🔥",
  intro:"Thermal equilibrium and the zeroth law, heat, work and internal energy, the first law of thermodynamics, specific heats of gases, state variables and the equation of state, thermodynamic processes (isothermal, adiabatic, isochoric, isobaric, cyclic), the second law, reversible and irreversible processes, and the Carnot engine.",

  notes:[
    {t:"Thermal equilibrium and the zeroth law", b:[
      "Two systems are in <b>thermal equilibrium</b> when there is no net flow of heat between them, i.e. they are at the same temperature.",
      "<b>Zeroth law:</b> if two systems A and B are separately in thermal equilibrium with a third system C, then A and B are in thermal equilibrium with each other.",
      "The zeroth law introduces <b>temperature</b> as the quantity that is equal for systems in thermal equilibrium."]},
    {t:"Heat, work and internal energy", b:[
      "<b>Internal energy</b> U is the sum of the kinetic and potential energies of the molecules of a system (in the frame where its centre of mass is at rest). It is a <b>state variable</b>: it depends only on the state, not on how the state was reached.",
      "For an ideal gas U depends only on temperature.",
      "Heat and work are two ways of changing internal energy. They are <b>not</b> state variables; they depend on the path.",
      "Work done by a gas in expanding against pressure P by volume ΔV: W = PΔV; in general W = ∫P dV = area under the P–V curve."]},
    {t:"First law of thermodynamics", b:[
      "ΔQ = ΔU + ΔW: heat supplied to a system is used partly to increase its internal energy and partly to do work on the surroundings. It is the law of <b>conservation of energy</b>.",
      "Sign convention: ΔQ positive when heat is supplied to the system; ΔW positive when work is done <b>by</b> the system.",
      "For a gas, ΔQ = ΔU + PΔV.",
      "Example: when water boils, most of the heat supplied goes into increasing internal energy (latent heat); a small part does work in expansion."]},
    {t:"Specific heat capacity of gases", b:[
      "Molar specific heat at constant volume C<sub>v</sub> and at constant pressure C<sub>p</sub>.",
      "<b>Mayer’s relation:</b> C<sub>p</sub> − C<sub>v</sub> = R for an ideal gas. At constant pressure extra heat is needed for the work of expansion.",
      "Ratio γ = C<sub>p</sub>/C<sub>v</sub>: monatomic 5/3, diatomic 7/5, polyatomic ≈ 4/3.",
      "Water: specific heat 4186 J kg<sup>−1</sup> K<sup>−1</sup>; the calorie was defined from it."]},
    {t:"State variables and processes", b:[
      "State variables: P, V, T, U, mass, composition. <b>Extensive</b> variables depend on the size of the system (V, U, mass); <b>intensive</b> do not (P, T, density).",
      "Equation of state of an ideal gas: PV = μRT.",
      "<b>Quasi-static process:</b> an infinitely slow process in which the system passes through equilibrium states.",
      "<b>Isothermal</b> (T constant): PV = constant; ΔU = 0, so ΔQ = W = μRT ln(V<sub>2</sub>/V<sub>1</sub>).",
      "<b>Adiabatic</b> (no heat exchange, ΔQ = 0): PV<sup>γ</sup> = constant; W = μR(T<sub>1</sub> − T<sub>2</sub>)/(γ − 1). Expansion cools the gas; compression heats it.",
      "<b>Isochoric</b> (V constant): W = 0, ΔQ = ΔU = μC<sub>v</sub>ΔT.",
      "<b>Isobaric</b> (P constant): W = PΔV = μRΔT; ΔQ = μC<sub>p</sub>ΔT.",
      "<b>Cyclic process:</b> the system returns to its initial state, so ΔU = 0 and net work = net heat absorbed = area enclosed by the P–V loop.",
      "An adiabatic curve on a P–V diagram is steeper than an isothermal curve (slope −γP/V vs −P/V)."]},
    {t:"Heat engines and refrigerators", b:[
      "A <b>heat engine</b> absorbs heat Q<sub>1</sub> from a hot reservoir, does work W and rejects Q<sub>2</sub> to a cold reservoir. Efficiency η = W/Q<sub>1</sub> = 1 − Q<sub>2</sub>/Q<sub>1</sub>.",
      "A <b>refrigerator</b> or heat pump works in reverse: it takes Q<sub>2</sub> from the cold body using work W and gives Q<sub>1</sub> to the hot body. Coefficient of performance α = Q<sub>2</sub>/W."]},
    {t:"Second law and the Carnot engine", b:[
      "<b>Kelvin–Planck statement:</b> no process is possible whose sole result is the absorption of heat from a reservoir and its complete conversion into work. So no engine is 100% efficient.",
      "<b>Clausius statement:</b> no process is possible whose sole result is the transfer of heat from a colder body to a hotter body.",
      "<b>Reversible process:</b> can be reversed so that both system and surroundings return to their original states (quasi-static, no dissipation). Real processes with friction, viscosity or free expansion are <b>irreversible</b>.",
      "A <b>Carnot engine</b> works between two temperatures T<sub>1</sub> and T<sub>2</sub> through a reversible cycle of two isothermal and two adiabatic processes.",
      "Efficiency of a Carnot engine η = 1 − T<sub>2</sub>/T<sub>1</sub>. It depends only on the reservoir temperatures, and no engine working between the same temperatures can be more efficient (<b>Carnot’s theorem</b>)."]}
  ],

  formulas:[
    ["First law","ΔQ = ΔU + ΔW",""],
    ["Work by a gas","W = ∫P dV;  W = PΔV (constant P)",""],
    ["Mayer’s relation","C<sub>p</sub> − C<sub>v</sub> = R",""],
    ["Ratio of specific heats","γ = C<sub>p</sub>/C<sub>v</sub>","5/3, 7/5, 4/3"],
    ["Ideal gas equation","PV = μRT",""],
    ["Isothermal process","PV = constant;  W = μRT ln(V<sub>2</sub>/V<sub>1</sub>)","ΔU = 0"],
    ["Adiabatic process","PV<sup>γ</sup> = constant;  TV<sup>γ−1</sup> = constant",""],
    ["Adiabatic work","W = μR(T<sub>1</sub> − T<sub>2</sub>)/(γ − 1)",""],
    ["Isochoric process","W = 0;  ΔQ = μC<sub>v</sub>ΔT",""],
    ["Isobaric process","W = μRΔT;  ΔQ = μC<sub>p</sub>ΔT",""],
    ["Cyclic process","ΔU = 0;  W = Q = area of loop",""],
    ["Engine efficiency","η = W/Q<sub>1</sub> = 1 − Q<sub>2</sub>/Q<sub>1</sub>",""],
    ["Carnot efficiency","η = 1 − T<sub>2</sub>/T<sub>1</sub>","kelvin"],
    ["Refrigerator COP","α = Q<sub>2</sub>/W = Q<sub>2</sub>/(Q<sub>1</sub> − Q<sub>2</sub>)",""]
  ],

  numericals:[
    {q:"A gas absorbs 500 J of heat and does 200 J of work. Find the change in internal energy.",
     s:["ΔU = ΔQ − ΔW = 500 − 200","= 300 J"], a:"300 J increase"},
    {q:"A gas expands at a constant pressure of 2 × 10<sup>5</sup> Pa from 1 L to 3 L. Find the work done.",
     s:["W = PΔV = 2 × 10<sup>5</sup> × 2 × 10<sup>−3</sup>","= 400 J"], a:"400 J"},
    {q:"1 mole of an ideal gas expands isothermally at 300 K to twice its volume. Find the work done (R = 8.31 J mol<sup>−1</sup> K<sup>−1</sup>, ln 2 = 0.693).",
     s:["W = μRT ln(V<sub>2</sub>/V<sub>1</sub>) = 1 × 8.31 × 300 × 0.693","≈ 1728 J"], a:"≈ 1.73 kJ"},
    {q:"In an adiabatic compression, 150 J of work is done on a gas. Find ΔU.",
     s:["ΔQ = 0 ⇒ ΔU = −ΔW","ΔW = −150 J (work done on the gas) ⇒ ΔU = +150 J"], a:"+150 J (gas heats up)"},
    {q:"2 moles of a monatomic gas are heated at constant volume from 300 K to 400 K. Find the heat supplied (C<sub>v</sub> = 3R/2).",
     s:["ΔQ = μC<sub>v</sub>ΔT = 2 × 1.5 × 8.31 × 100","≈ 2493 J"], a:"≈ 2.5 kJ"},
    {q:"For the same gas heated at constant pressure through 100 K, find the heat supplied (C<sub>p</sub> = 5R/2).",
     s:["ΔQ = μC<sub>p</sub>ΔT = 2 × 2.5 × 8.31 × 100","≈ 4155 J"], a:"≈ 4.2 kJ"},
    {q:"A Carnot engine works between 500 K and 300 K. Find its efficiency.",
     s:["η = 1 − T<sub>2</sub>/T<sub>1</sub> = 1 − 300/500","= 0.4"], a:"40 %"},
    {q:"An engine absorbs 1000 J from the source and rejects 600 J to the sink in each cycle. Find the work and efficiency.",
     s:["W = Q<sub>1</sub> − Q<sub>2</sub> = 400 J","η = 400/1000 = 0.4"], a:"400 J; 40 %"},
    {q:"A refrigerator takes 300 J from the cold compartment using 100 J of work. Find its COP and the heat rejected.",
     s:["α = Q<sub>2</sub>/W = 300/100 = 3","Q<sub>1</sub> = Q<sub>2</sub> + W = 400 J"], a:"3; 400 J"},
    {q:"A gas at 27 °C is compressed adiabatically to 1/8 of its volume (γ = 5/3). Find the final temperature.",
     s:["TV<sup>γ−1</sup> = constant ⇒ T<sub>2</sub> = T<sub>1</sub>(V<sub>1</sub>/V<sub>2</sub>)<sup>2/3</sup>","= 300 × 8<sup>2/3</sup> = 300 × 4 = 1200 K"], a:"1200 K (927 °C)"},
    {q:"The efficiency of a Carnot engine is 25% with sink at 27 °C. Find the source temperature.",
     s:["0.25 = 1 − 300/T<sub>1</sub>","T<sub>1</sub> = 300/0.75 = 400 K"], a:"400 K (127 °C)"}
  ],

  mcq:[
    ["The zeroth law of thermodynamics leads to the concept of","temperature|internal energy|entropy|work",0,"Systems in equilibrium share T."],
    ["The first law of thermodynamics is a statement of conservation of","mass|momentum|temperature|energy",3,"ΔQ = ΔU + ΔW."],
    ["Internal energy of an ideal gas depends on","pressure only|volume only|temperature only|shape of container",2,"Kinetic energy of molecules."],
    ["Which of these is a state variable?","heat|internal energy|work|both heat and work",1,"Heat and work depend on path."],
    ["In an isothermal process, which remains constant?","pressure|temperature|volume|heat",1,"Iso = same, thermal = temperature."],
    ["In an isothermal expansion of an ideal gas, ΔU is","zero|positive|negative|infinite",0,"U depends only on T."],
    ["In an adiabatic process","temperature is constant|pressure is constant|volume is constant|no heat is exchanged",3,"ΔQ = 0."],
    ["The equation of an adiabatic process is","PV = constant|P/T = constant|PV<sup>γ</sup> = constant|V/T = constant",2,"Poisson’s law."],
    ["In an isochoric process, the work done is","PΔV|maximum|zero|negative always",2,"ΔV = 0."],
    ["For an ideal gas, C<sub>p</sub> − C<sub>v</sub> equals","γ|R|R/γ|zero",1,"Mayer’s relation."],
    ["γ for a monatomic gas is","5/3|7/5|4/3|1",0,"C<sub>p</sub>/C<sub>v</sub> = (5R/2)/(3R/2)."],
    ["In a cyclic process, the change in internal energy is","maximum|equal to the heat|equal to the work|zero",3,"Returns to initial state."],
    ["Work done in a cyclic process equals","zero|the change in U|PV|the area enclosed by the P–V loop",3,"Net work."],
    ["On a P–V diagram, the adiabatic curve is","less steep than the isothermal|parallel to the isothermal|steeper than the isothermal|a horizontal line",2,"Slope γ times greater."],
    ["Efficiency of a Carnot engine depends on","the working substance|the temperatures of source and sink|the size of the engine|the pressure only",1,"η = 1 − T<sub>2</sub>/T<sub>1</sub>."],
    ["The Kelvin–Planck statement implies that","no engine can be 100% efficient|heat flows from cold to hot|energy is not conserved|work cannot be converted to heat",0,"Some heat must be rejected."],
    ["The Clausius statement concerns","refrigerators|heat engines only|ideal gases only|isothermal processes",0,"Heat cannot flow cold → hot by itself."],
    ["A process in which friction is present is","reversible|isothermal|quasi-static|irreversible",3,"Dissipation."],
    ["A Carnot cycle consists of","two isobaric and two isochoric|four isothermal|two isothermal and two adiabatic processes|four adiabatic",2,"Reversible cycle."],
    ["The coefficient of performance of a refrigerator is","W/Q<sub>2</sub>|Q<sub>2</sub>/W|Q<sub>1</sub>/Q<sub>2</sub>|W/Q<sub>1</sub>",1,"Heat extracted per unit work."]
  ],

  neet:[
    ["A Carnot engine has efficiency 50% with sink at 300 K. To raise its efficiency to 60%, the source temperature must be increased by","100 K|150 K|50 K|200 K",1,"T<sub>1</sub> = 600 K → 750 K."],
    ["An ideal gas is compressed isothermally. Then","work is done on the gas and heat is released|internal energy increases|temperature rises|no heat is exchanged",0,"ΔU = 0, Q = W < 0."],
    ["In a process the gas absorbs 100 J and its internal energy rises by 60 J. The work done by the gas is","160 J|60 J|−40 J|40 J",3,"W = Q − ΔU."],
    ["For a diatomic ideal gas at constant pressure, the fraction of heat used to increase internal energy is","2/7|3/5|5/7|7/5",2,"C<sub>v</sub>/C<sub>p</sub> = 1/γ."],
    ["The temperature of a gas rises when it is","expanded adiabatically|expanded isothermally|compressed adiabatically|kept at constant volume without heat",2,"Work done on it raises U."],
    ["A refrigerator works between 0 °C and 27 °C. Its ideal COP is about","1|10|27|0.1",1,"T<sub>2</sub>/(T<sub>1</sub> − T<sub>2</sub>) = 273/27."],
    ["The work done in an isobaric process by 1 mole of gas heated through 1 K is","R|C<sub>v</sub>|C<sub>p</sub>|zero",0,"W = μRΔT."],
    ["An ideal gas undergoes free expansion into vacuum in an insulated container. Its temperature","increases|decreases|becomes zero|remains the same",3,"Q = 0, W = 0 ⇒ ΔU = 0."],
    ["The slope of an adiabatic on a P–V diagram is","−P/V|γP/V|−P/(γV)|−γP/V",3,"Differentiate PV<sup>γ</sup> = c."],
    ["If a heat engine rejects 75% of the heat it absorbs, its efficiency is","75%|50%|25%|100%",2,"1 − 0.75."],
    ["Which of these processes is reversible?","free expansion|very slow isothermal expansion without friction|heat flow through a rod|combustion",1,"Quasi-static, no dissipation."],
    ["For a monatomic gas, the work done at constant pressure is ___ of the heat supplied.","2/5|3/5|5/3|1/2",0,"W/Q = R/C<sub>p</sub> = 2/5."]
  ],

  kcet:[
    ["If A and B are each in thermal equilibrium with C, then A and B are in equilibrium. This is the","first law|second law|zeroth law|third law",2,"Definition."],
    ["When a gas expands adiabatically, its temperature","increases|decreases|stays the same|becomes infinite",1,"Work done at the cost of U."],
    ["Heat supplied at constant volume is used to","increase internal energy only|do work only|both|neither",0,"W = 0."],
    ["The working substance in a Carnot engine is","steam only|water|petrol|an ideal gas",3,"Theoretical engine."],
    ["No engine working between two temperatures can be more efficient than a Carnot engine. This is","Mayer’s relation|Boyle’s law|Newton’s law of cooling|Carnot’s theorem",3,"Reversible engine is best."],
    ["A refrigerator transfers heat from","a hot body to a cold body|cold to cold|a cold body to a hot body using work|nowhere",2,"Reverse engine."],
    ["γ for a diatomic gas is","5/3|7/5|4/3|9/7",1,"C<sub>p</sub> = 7R/2, C<sub>v</sub> = 5R/2."],
    ["The SI unit of internal energy is","joule|watt|kelvin|J K<sup>−1</sup>",0,"Energy."],
    ["Pressure and temperature are","intensive variables|extensive variables|path functions|not state variables",0,"Independent of size."],
    ["In an isothermal process, the heat supplied is","stored as internal energy|zero|lost|completely converted into work",3,"ΔU = 0."],
    ["The efficiency of a heat engine can never be","10%|40%|100%|50%",2,"Second law."],
    ["Sudden bursting of a cycle tyre is an example of","an isothermal process|an adiabatic process|an isochoric process|an isobaric process",1,"Too quick for heat exchange."]
  ],

  board:[
    [1,"State the zeroth law of thermodynamics.",["If two systems are each in thermal equilibrium with a third system, they are in thermal equilibrium with each other."]],
    [1,"What is an adiabatic process?",["A process in which no heat enters or leaves the system (ΔQ = 0)."]],
    [1,"State the Kelvin–Planck statement of the second law.",["No process is possible whose sole result is the absorption of heat from a reservoir and the complete conversion of this heat into work."]],
    [2,"State the first law of thermodynamics and write the sign conventions.",["The heat supplied to a system equals the increase in its internal energy plus the work done by the system: ΔQ = ΔU + ΔW.","ΔQ is positive when heat is supplied to the system; ΔW is positive when work is done by the system."]],
    [2,"Distinguish between isothermal and adiabatic processes.",["Isothermal: temperature remains constant; heat is exchanged with the surroundings; PV = constant; ΔU = 0.","Adiabatic: no heat exchange; temperature changes; PV<sup>γ</sup> = constant; ΔU = −W."]],
    [2,"What are reversible and irreversible processes? Give one example of each.",["Reversible: a process that can be retraced so that the system and surroundings return to their original states; e.g. a very slow (quasi-static) isothermal expansion without friction.","Irreversible: cannot be retraced; e.g. free expansion of a gas, heat flow from hot to cold, processes with friction."]],
    [3,"Derive Mayer’s relation C<sub>p</sub> − C<sub>v</sub> = R.",["For 1 mole heated at constant volume: ΔQ = C<sub>v</sub>ΔT = ΔU (W = 0).","At constant pressure: ΔQ = C<sub>p</sub>ΔT = ΔU + PΔV.","For an ideal gas ΔU is the same for the same ΔT, and PΔV = RΔT.","C<sub>p</sub>ΔT = C<sub>v</sub>ΔT + RΔT ⇒ C<sub>p</sub> − C<sub>v</sub> = R."]],
    [3,"Derive the expression for work done in an isothermal expansion of an ideal gas.",["W = ∫<sub>V1</sub><sup>V2</sup> P dV, with P = μRT/V at constant T.","W = μRT ∫ dV/V = μRT ln(V<sub>2</sub>/V<sub>1</sub>).","Since ΔU = 0, the heat absorbed ΔQ = W; for expansion W > 0."]],
    [5,"Describe the Carnot cycle with a P–V diagram and write the expression for its efficiency.",["Step 1 (A→B): isothermal expansion at T<sub>1</sub>; the gas absorbs heat Q<sub>1</sub> from the source and does work.","Step 2 (B→C): adiabatic expansion; temperature falls from T<sub>1</sub> to T<sub>2</sub>; work done at the cost of internal energy.","Step 3 (C→D): isothermal compression at T<sub>2</sub>; heat Q<sub>2</sub> is released to the sink; work is done on the gas.","Step 4 (D→A): adiabatic compression; temperature rises back to T<sub>1</sub>.","Net work W = Q<sub>1</sub> − Q<sub>2</sub> = area of the loop ABCD. Efficiency η = 1 − Q<sub>2</sub>/Q<sub>1</sub> = 1 − T<sub>2</sub>/T<sub>1</sub>, independent of the working substance."]],
    [5,"Explain the four thermodynamic processes and apply the first law to each.",["Isothermal (T constant): ΔU = 0, so ΔQ = W = μRT ln(V<sub>2</sub>/V<sub>1</sub>).","Adiabatic (ΔQ = 0): ΔU = −W; PV<sup>γ</sup> = constant; expansion cools the gas, compression heats it.","Isochoric (V constant): W = 0, so ΔQ = ΔU = μC<sub>v</sub>ΔT.","Isobaric (P constant): W = PΔV = μRΔT and ΔQ = ΔU + PΔV = μC<sub>p</sub>ΔT.","Cyclic: ΔU = 0 so the net heat absorbed equals the net work, which is the area enclosed by the cycle on the P–V diagram."]]
  ]
};
