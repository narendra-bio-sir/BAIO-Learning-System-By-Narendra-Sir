/* BAIO · I PUC Electronics · Chapter 4: Passive Electronic Components — original content for the BAIO app */
window.SUBJECT_APP = {
  id:"pu1-ele-ch4", subject:"Electronics", cls:'I PUC', ch:4, title:"Passive Electronic Components",
  premiumKey:"pu1elech4_premium_unlock", codeKey:"ELE-CH4-PU1-PREMIUM", icon:"🧱",
  eyebrow:"I PUC Electronics (40) · Karnataka DPUE syllabus",
  tabLabels:{"formulas":{"en":"🔤 Formulas & Terms","kn":"🔤 ಸೂತ್ರಗಳು ಮತ್ತು ಪದಗಳು","hi":"🔤 सूत्र और शब्द"},"numericals":{"en":"✍️ Solved Problems","kn":"✍️ ಬಿಡಿಸಿದ ಸಮಸ್ಯೆಗಳು","hi":"✍️ हल किए प्रश्न"},"neet":{"en":"🧠 Concept Check","kn":"🧠 ಪರಿಕಲ್ಪನೆ ಪರೀಕ್ಷೆ","hi":"🧠 कॉन्सेप्ट चेक"},"kcet":{"en":"✏️ Fill-in-the-Blank Drill","kn":"✏️ ಬಿಟ್ಟ ಸ್ಥಳ ತುಂಬಿ","hi":"✏️ रिक्त स्थान अभ्यास"}},
  intro:"Active and passive components; resistors (fixed and variable types, specifications, colour code, LDR and thermistor); capacitors (capacitance, dielectric, types, specifications, colour and number codes, series and parallel combination); inductors (self and mutual inductance, types, combination); and transformers (principle, turns ratio, types, losses and efficiency).",

  notes:[
    {t:"Active and passive components", b:[
      "<b>Active components</b> can amplify or control the flow of current and need a power source to work: diodes, transistors, ICs.",
      "<b>Passive components</b> cannot amplify; they only resist, store or transfer energy: resistors, capacitors, inductors, transformers.",
      "Linear components obey a linear V–I relation (resistor); non-linear ones do not (diode)."]},
    {t:"Resistors", b:[
      "A <b>resistor</b> limits current and divides voltage. Specifications: resistance value, <b>tolerance</b> (±%), <b>power rating</b> (¼ W, ½ W, 1 W …), temperature coefficient and maximum voltage.",
      "<b>Fixed resistors:</b> carbon composition (cheap, noisy), carbon film, metal film (precise, low noise, low tolerance ±1%), metal oxide, and <b>wire-wound</b> (nichrome/manganin wire, high power, high precision, but inductive).",
      "<b>Variable resistors:</b> <b>potentiometer</b> (three terminals, used as a voltage divider, e.g. volume control), <b>rheostat</b> (two terminals, controls current), <b>preset/trimmer</b> (adjusted once with a screwdriver). Tapers: linear and logarithmic.",
      "SMD resistors are tiny surface-mount chips marked with a 3- or 4-digit number code (e.g. 472 = 47 × 10<sup>2</sup> = 4.7 kΩ)."]},
    {t:"Resistor colour code", b:[
      "Colours and digits: Black 0, Brown 1, Red 2, Orange 3, Yellow 4, Green 5, Blue 6, Violet 7, Grey 8, White 9. Memory aid: <b>\"B B ROY of Great Britain had a Very Good Wife\"</b>.",
      "<b>Four-band code:</b> 1st and 2nd bands = digits, 3rd band = multiplier (10<sup>n</sup>), 4th band = tolerance (Gold ±5%, Silver ±10%, no band ±20%, Brown ±1%, Red ±2%).",
      "Gold as a multiplier = × 0.1; silver = × 0.01.",
      "Example: Yellow–Violet–Red–Gold = 47 × 10<sup>2</sup> = 4.7 kΩ ± 5%.",
      "<b>Five-band code</b> (precision resistors): three digit bands, a multiplier and a tolerance band."]},
    {t:"Special resistors", b:[
      "<b>LDR (light dependent resistor):</b> made of cadmium sulphide; resistance falls as light intensity rises (dark resistance ≈ MΩ, bright ≈ few hundred Ω). Used in automatic street lights and light meters.",
      "<b>Thermistor:</b> a temperature-sensitive resistor. <b>NTC</b> — resistance decreases with temperature; <b>PTC</b> — resistance increases. Used in temperature sensing, protection and compensation.",
      "<b>VDR/varistor (MOV):</b> resistance falls sharply at high voltage; used for surge protection.",
      "<b>Fusible resistor</b> opens like a fuse on overload."]},
    {t:"Capacitors", b:[
      "A <b>capacitor</b> has two conducting plates separated by an insulator (<b>dielectric</b>); it stores energy in an electric field. C = Q/V; unit farad (F), commonly μF, nF, pF.",
      "Parallel-plate capacitor: C = ε<sub>0</sub>ε<sub>r</sub>A/d. Energy stored E = ½CV<sup>2</sup>.",
      "Specifications: capacitance, tolerance, <b>working voltage (WV)</b>, leakage current, temperature coefficient, polarity.",
      "<b>Types:</b> paper, mica (stable, high frequency), ceramic (small, cheap, disc type), polyester/plastic film, <b>electrolytic</b> (aluminium or tantalum, large capacitance, <b>polarised</b>, used for filtering), variable (gang/air-dielectric for tuning) and trimmer.",
      "A capacitor blocks DC (in steady state) and passes AC. Ceramic number code: 104 = 10 × 10<sup>4</sup> pF = 0.1 μF.",
      "Connecting an electrolytic capacitor with wrong polarity or above its working voltage can make it overheat or burst."]},
    {t:"Capacitors in series and parallel", b:[
      "<b>Parallel:</b> C<sub>p</sub> = C<sub>1</sub> + C<sub>2</sub> + … (same voltage, charges add).",
      "<b>Series:</b> 1/C<sub>s</sub> = 1/C<sub>1</sub> + 1/C<sub>2</sub> + … (same charge, voltages add); for two, C<sub>s</sub> = C<sub>1</sub>C<sub>2</sub>/(C<sub>1</sub> + C<sub>2</sub>).",
      "Capacitors combine in the opposite way to resistors."]},
    {t:"Inductors", b:[
      "An <b>inductor</b> is a coil of wire that stores energy in a magnetic field; it opposes any <b>change</b> in current. Unit henry (H); also mH, μH.",
      "<b>Self-inductance:</b> induced EMF e = −L dI/dt. L = μN<sup>2</sup>A/l (depends on turns, area, length and core permeability). Energy E = ½LI<sup>2</sup>.",
      "<b>Mutual inductance</b> M: a changing current in one coil induces EMF in a nearby coil, e<sub>2</sub> = −M dI<sub>1</sub>/dt. M = k√(L<sub>1</sub>L<sub>2</sub>), k = coefficient of coupling (0–1).",
      "<b>Types:</b> air-core (high frequency, RF coils), iron-core (low frequency, chokes, large L), ferrite-core (high frequency, low loss), toroidal; also fixed and variable inductors.",
      "Combination (no mutual coupling): series L<sub>s</sub> = L<sub>1</sub> + L<sub>2</sub>; parallel 1/L<sub>p</sub> = 1/L<sub>1</sub> + 1/L<sub>2</sub>.",
      "An inductor passes DC easily and opposes AC; a <b>choke</b> is an inductor used to block AC."]},
    {t:"Transformers", b:[
      "A <b>transformer</b> transfers AC energy from one circuit to another by <b>mutual induction</b>, without change of frequency. It does not work on DC.",
      "Two windings (primary and secondary) on a laminated soft-iron core. <b>Turns ratio:</b> V<sub>s</sub>/V<sub>p</sub> = N<sub>s</sub>/N<sub>p</sub> = I<sub>p</sub>/I<sub>s</sub> (ideal).",
      "<b>Step-up</b> (N<sub>s</sub> > N<sub>p</sub>) and <b>step-down</b> (N<sub>s</sub> < N<sub>p</sub>) transformers; also isolation (1 : 1), centre-tapped, auto-transformer, audio/IF/RF and pulse transformers.",
      "<b>Losses:</b> copper (I<sup>2</sup>R) loss in windings, iron (core) losses — hysteresis loss and <b>eddy current</b> loss (reduced by laminating the core), and flux leakage.",
      "<b>Efficiency</b> η = (output power/input power) × 100; large transformers reach 95–99%.",
      "Impedance matching: Z<sub>p</sub>/Z<sub>s</sub> = (N<sub>p</sub>/N<sub>s</sub>)<sup>2</sup>."]}
  ],

  formulas:[
    ["Colour code digits","Black 0 · Brown 1 · Red 2 · Orange 3 · Yellow 4 · Green 5 · Blue 6 · Violet 7 · Grey 8 · White 9",""],
    ["Tolerance bands","Gold ±5% · Silver ±10% · None ±20%",""],
    ["Capacitance","C = Q/V;  C = ε<sub>0</sub>ε<sub>r</sub>A/d",""],
    ["Capacitor energy","E = ½CV<sup>2</sup>",""],
    ["Capacitors in parallel","C<sub>p</sub> = C<sub>1</sub> + C<sub>2</sub> + …",""],
    ["Capacitors in series","1/C<sub>s</sub> = 1/C<sub>1</sub> + 1/C<sub>2</sub> + …",""],
    ["Self-induced EMF","e = −L dI/dt",""],
    ["Inductance of a coil","L = μN<sup>2</sup>A/l",""],
    ["Inductor energy","E = ½LI<sup>2</sup>",""],
    ["Mutual inductance","M = k√(L<sub>1</sub>L<sub>2</sub>)",""],
    ["Inductors in series","L<sub>s</sub> = L<sub>1</sub> + L<sub>2</sub>","no coupling"],
    ["Transformer ratio","V<sub>s</sub>/V<sub>p</sub> = N<sub>s</sub>/N<sub>p</sub> = I<sub>p</sub>/I<sub>s</sub>",""],
    ["Transformer efficiency","η = P<sub>out</sub>/P<sub>in</sub> × 100",""],
    ["Impedance ratio","Z<sub>p</sub>/Z<sub>s</sub> = (N<sub>p</sub>/N<sub>s</sub>)<sup>2</sup>",""],
    ["LDR / NTC / PTC","Light Dependent Resistor / Negative / Positive Temperature Coefficient",""]
  ],

  numericals:[
    {q:"Find the value of a resistor with bands Brown–Black–Orange–Gold.",
     s:["Digits 1, 0; multiplier 10<sup>3</sup>","10 × 1000 = 10 kΩ, tolerance ±5%"], a:"10 kΩ ± 5%"},
    {q:"Find the value and range of a resistor coded Red–Red–Red–Silver.",
     s:["22 × 10<sup>2</sup> = 2.2 kΩ, ±10%","Range: 1.98 kΩ to 2.42 kΩ"], a:"2.2 kΩ; 1.98–2.42 kΩ"},
    {q:"Write the colour code of a 470 Ω ± 5% resistor.",
     s:["47 × 10<sup>1</sup>: Yellow, Violet, Brown","Tolerance Gold"], a:"Yellow–Violet–Brown–Gold"},
    {q:"A capacitor stores 50 μC at 10 V. Find its capacitance and stored energy.",
     s:["C = Q/V = 5 μF","E = ½CV<sup>2</sup> = ½ × 5 × 10<sup>−6</sup> × 100 = 250 μJ"], a:"5 μF; 250 μJ"},
    {q:"Find the equivalent of 4 μF and 12 μF in (a) parallel (b) series.",
     s:["(a) 4 + 12 = 16 μF","(b) 4 × 12/16 = 3 μF"], a:"16 μF; 3 μF"},
    {q:"Find the value of a ceramic capacitor marked 473.",
     s:["47 × 10<sup>3</sup> pF = 47000 pF"], a:"47 nF = 0.047 μF"},
    {q:"A coil has L = 0.5 H. The current changes from 2 A to 0 A in 0.1 s. Find the induced EMF.",
     s:["e = L ΔI/Δt = 0.5 × 2/0.1"], a:"10 V"},
    {q:"Find the energy stored in a 200 mH inductor carrying 3 A.",
     s:["E = ½ × 0.2 × 9"], a:"0.9 J"},
    {q:"Two coils of 4 mH and 9 mH have coupling coefficient 0.5. Find M.",
     s:["M = k√(L<sub>1</sub>L<sub>2</sub>) = 0.5 × √36 mH"], a:"3 mH"},
    {q:"A transformer has 500 primary and 50 secondary turns. With 230 V on the primary, find the secondary voltage. What type is it?",
     s:["V<sub>s</sub> = 230 × 50/500 = 23 V","N<sub>s</sub> < N<sub>p</sub>: step-down"], a:"23 V; step-down"},
    {q:"An ideal 230 V/12 V transformer supplies 2 A to the load. Find the primary current.",
     s:["I<sub>p</sub> = I<sub>s</sub> × V<sub>s</sub>/V<sub>p</sub> = 2 × 12/230"], a:"≈ 0.104 A"},
    {q:"A transformer takes 500 W and delivers 475 W. Find its efficiency and total losses.",
     s:["η = 475/500 × 100 = 95%","Losses = 25 W"], a:"95%; 25 W"}
  ],

  mcq:[
    ["Which is a passive component?","Resistor|Transistor|Diode|IC",0,"Cannot amplify."],
    ["The colour for digit 4 in the resistor code is","orange|green|violet|yellow",3,"B B R O Y …"],
    ["A gold fourth band indicates a tolerance of","±10%|±20%|±5%|±1%",2,"Standard."],
    ["A resistor coded Brown–Black–Red has value","100 Ω|1 kΩ|10 kΩ|10 Ω",1,"10 × 10<sup>2</sup>."],
    ["A resistor used for high power applications is","carbon composition|wire-wound|carbon film|SMD chip",1,"Handles heat."],
    ["A three-terminal variable resistor used as a voltage divider is a","potentiometer|rheostat|thermistor|LDR",0,"Volume control."],
    ["The resistance of an LDR","increases with light|is independent of light|is always zero|decreases with increase in light",3,"Photoconductive."],
    ["An NTC thermistor’s resistance","increases as temperature rises|stays constant|decreases as temperature rises|becomes infinite",2,"Negative coefficient."],
    ["The unit of capacitance is","henry|ohm|farad|weber",2,"C = Q/V."],
    ["The insulating material between capacitor plates is the","electrode|dielectric|core|winding",1,"Definition."],
    ["Which capacitor is polarised?","Electrolytic|Ceramic|Mica|Paper",0,"Has + and − leads."],
    ["Capacitors in parallel give a total capacitance","less than the smallest|equal to the product|zero|equal to the sum",3,"C<sub>p</sub> = ΣC."],
    ["A capacitor, in steady state,","passes DC and blocks AC|blocks both|passes both equally|blocks DC and passes AC",3,"Reactance falls with frequency."],
    ["The unit of inductance is","farad|tesla|henry|ohm",2,"Standard."],
    ["An inductor opposes","steady DC|changes in current|voltage|resistance",1,"Lenz’s law."],
    ["The energy stored in an inductor is","½LI<sup>2</sup>|½CV<sup>2</sup>|LI|I<sup>2</sup>R",0,"Magnetic energy."],
    ["A transformer works on the principle of","mutual induction|self-induction only|electrostatic induction|Ohm’s law",0,"Two coupled coils."],
    ["A transformer cannot be used with","AC|50 Hz supply|audio signals|DC",3,"No changing flux."],
    ["The core of a transformer is laminated to reduce","copper loss|hysteresis only|eddy current loss|flux",2,"Thin insulated sheets."],
    ["In a step-up transformer","N<sub>s</sub> < N<sub>p</sub>|N<sub>s</sub> > N<sub>p</sub>|N<sub>s</sub> = N<sub>p</sub>|there is no secondary",1,"More secondary turns."]
  ],

  neet:[
    ["Why is a metal film resistor preferred in precision circuits?","High inductance|Low tolerance and low noise|Very high power rating|It is polarised",1,"Stable and accurate."],
    ["Why are wire-wound resistors unsuitable at high frequencies?","They have inductance|They have no resistance|They are polarised|They cannot dissipate heat",0,"Coil-like construction."],
    ["A preset resistor is used where the resistance","must change continuously|must be zero|depends on light|needs only occasional adjustment",3,"Set once."],
    ["Capacitors combine like","resistors|inductors in series|conductances of resistors|batteries in parallel",2,"Parallel adds."],
    ["Doubling the plate separation of a parallel-plate capacitor makes its capacitance","double|four times|half|unchanged",2,"C ∝ 1/d."],
    ["Inserting a dielectric of ε<sub>r</sub> = 5 between plates changes C by a factor of","1/5|5|25|1",1,"C ∝ ε<sub>r</sub>."],
    ["The inductance of a coil becomes ___ when its number of turns is doubled.","four times|double|half|unchanged",0,"L ∝ N<sup>2</sup>."],
    ["A ferrite core is used in high-frequency inductors because it has","very low permeability|high conductivity|large weight|high permeability and low eddy current loss",3,"Ceramic magnetic material."],
    ["In an ideal transformer, the power in the secondary equals","half the primary power|zero|twice the primary power|the power in the primary",3,"No losses."],
    ["A transformer with turns ratio 1 : 1 used for safety is called","an auto-transformer|a step-up transformer|an isolation transformer|a pulse transformer",2,"Electrical isolation."],
    ["If k = 1 between two coils, they are said to be","loosely coupled|tightly (perfectly) coupled|not coupled|short-circuited",1,"All flux links."],
    ["A varistor (MOV) protects circuits by","conducting heavily at high voltage surges|storing charge|changing with light|blocking DC",0,"Voltage dependent."]
  ],

  kcet:[
    ["Components that cannot amplify signals are called ____ components.","active|digital|passive|integrated",2,"Definition."],
    ["The colour code for digit 7 is ____.","blue|violet|grey|green",1,"Standard."],
    ["A two-terminal variable resistor used to control current is a ____.","rheostat|potentiometer|preset|thermistor",0,"Current control."],
    ["The maximum power a resistor can safely dissipate is its ____ rating.","tolerance|voltage|current|power",3,"Wattage."],
    ["LDR is made of ____.","copper|carbon|nichrome|cadmium sulphide",3,"CdS."],
    ["Capacitance is the ratio of charge to ____.","current|resistance|voltage|energy",2,"C = Q/V."],
    ["The maximum voltage a capacitor can withstand continuously is its ____ voltage.","breakdown only|working|peak|RMS",1,"WV."],
    ["An inductor stores energy in a ____ field.","magnetic|electric|gravitational|thermal",0,"Coil."],
    ["An inductor used to block AC while passing DC is called a ____.","choke|shunt|preset|fuse",0,"RF/AF choke."],
    ["The ratio of secondary to primary turns of a transformer is the ____ ratio.","power|current only|efficiency|turns",3,"N<sub>s</sub>/N<sub>p</sub>."],
    ["Heat loss in the windings of a transformer is called ____ loss.","iron|eddy|copper|hysteresis",2,"I<sup>2</sup>R."],
    ["A capacitor marked 104 has a value of ____.","104 pF|0.1 μF|10 μF|1 μF",1,"10 × 10<sup>4</sup> pF."]
  ],

  board:[
    [1,"Distinguish between active and passive components.",["Active components can amplify or control current using a power source (diode, transistor); passive components cannot amplify (resistor, capacitor, inductor)."]],
    [1,"What is meant by the tolerance of a resistor?",["The permitted percentage variation of the actual resistance from its marked value, e.g. ±5%."]],
    [1,"Why is the core of a transformer laminated?",["To reduce eddy current losses."]],
    [2,"Find the value of a resistor with colour bands Green–Blue–Orange–Silver and its tolerance range.",["56 × 10<sup>3</sup> = 56 kΩ, tolerance ±10%.","Range: 50.4 kΩ to 61.6 kΩ."]],
    [2,"What is an LDR? Mention one application.",["A light dependent resistor (CdS) whose resistance decreases when the intensity of light falling on it increases.","Application: automatic street-light switch, light meter or burglar alarm."]],
    [2,"Derive the equivalent capacitance of capacitors connected in series.",["Same charge Q on each: V = V<sub>1</sub> + V<sub>2</sub> + V<sub>3</sub> = Q/C<sub>1</sub> + Q/C<sub>2</sub> + Q/C<sub>3</sub>.","With V = Q/C<sub>s</sub>: 1/C<sub>s</sub> = 1/C<sub>1</sub> + 1/C<sub>2</sub> + 1/C<sub>3</sub>."]],
    [3,"Explain the different types of fixed resistors.",["Carbon composition: carbon granules with a binder moulded into a rod; cheap, but noisy and with wide tolerance.","Carbon/metal film: a thin film deposited on a ceramic rod and spiral-cut to the value; metal film gives low noise, low tolerance and good stability.","Wire-wound: resistance wire (nichrome/manganin) wound on a ceramic former; high power and precision but inductive, so not used at high frequencies."]],
    [3,"Write a note on electrolytic capacitors.",["An aluminium foil anode is coated with a thin oxide layer that acts as the dielectric; the electrolyte (paste) forms the cathode connection.","Because the dielectric is extremely thin, it gives large capacitance (1 μF to several thousand μF) in a small size.","It is polarised and must be connected with correct polarity and within its working voltage; used in power supply filters and coupling/bypass circuits. Tantalum types are smaller and more stable."]],
    [5,"Explain the principle, construction and working of a transformer and derive the relation between voltages and number of turns.",["Principle: mutual induction — an alternating current in the primary produces a changing flux in the core that induces EMF in the secondary.","Construction: primary and secondary windings on a laminated soft-iron core (core or shell type), insulated from each other.","EMF per turn is the same in both windings since the same flux links them: e<sub>p</sub> = −N<sub>p</sub>dφ/dt, e<sub>s</sub> = −N<sub>s</sub>dφ/dt.","Hence V<sub>s</sub>/V<sub>p</sub> = N<sub>s</sub>/N<sub>p</sub>; for an ideal transformer V<sub>p</sub>I<sub>p</sub> = V<sub>s</sub>I<sub>s</sub>, so I<sub>p</sub>/I<sub>s</sub> = N<sub>s</sub>/N<sub>p</sub>.","Step-up if N<sub>s</sub> > N<sub>p</sub>, step-down if N<sub>s</sub> < N<sub>p</sub>. Losses: copper, hysteresis, eddy current and leakage flux."]],
    [5,"What is an inductor? Explain self-inductance and mutual inductance, the factors on which inductance depends, and the types of inductors.",["An inductor is a coil that stores energy in its magnetic field and opposes changes of current through it.","Self-inductance: a changing current in a coil induces an opposing EMF in the same coil, e = −L dI/dt; unit henry.","Mutual inductance: a changing current in one coil induces EMF in a neighbouring coil, e<sub>2</sub> = −M dI<sub>1</sub>/dt; M = k√(L<sub>1</sub>L<sub>2</sub>).","L = μN<sup>2</sup>A/l: it increases with number of turns (as N<sup>2</sup>), area and core permeability and decreases with length.","Types: air-core (RF), iron-core (AF chokes, low frequency), ferrite-core (high frequency, low loss), toroidal, and variable inductors."]]
  ]
};
