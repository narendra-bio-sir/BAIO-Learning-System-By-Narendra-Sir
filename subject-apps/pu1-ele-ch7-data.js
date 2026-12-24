/* BAIO · I PUC Electronics · Chapter 7: Bipolar Junction Transistor — original content for the BAIO app */
window.SUBJECT_APP = {
  id:"pu1-ele-ch7", subject:"Electronics", cls:'I PUC', ch:7, title:"Bipolar Junction Transistor",
  premiumKey:"pu1elech7_premium_unlock", codeKey:"ELE-CH7-PU1-PREMIUM", icon:"🔺",
  eyebrow:"I PUC Electronics (40) · Karnataka DPUE syllabus",
  tabLabels:{"formulas":{"en":"🔤 Formulas & Terms","kn":"🔤 ಸೂತ್ರಗಳು ಮತ್ತು ಪದಗಳು","hi":"🔤 सूत्र और शब्द"},"numericals":{"en":"✍️ Solved Problems","kn":"✍️ ಬಿಡಿಸಿದ ಸಮಸ್ಯೆಗಳು","hi":"✍️ हल किए प्रश्न"},"neet":{"en":"🧠 Concept Check","kn":"🧠 ಪರಿಕಲ್ಪನೆ ಪರೀಕ್ಷೆ","hi":"🧠 कॉन्सेप्ट चेक"},"kcet":{"en":"✏️ Fill-in-the-Blank Drill","kn":"✏️ ಬಿಟ್ಟ ಸ್ಥಳ ತುಂಬಿ","hi":"✏️ रिक्त स्थान अभ्यास"}},
  intro:"Construction and symbols of NPN and PNP transistors, transistor action and current relations, the CB, CE and CC configurations with their characteristics, α and β, regions of operation, the DC load line and operating point, biasing circuits and stability, and the transistor as a switch and as an amplifier.",

  notes:[
    {t:"Construction", b:[
      "A <b>bipolar junction transistor (BJT)</b> has three doped regions — <b>emitter (E)</b>, <b>base (B)</b> and <b>collector (C)</b> — and two PN junctions: emitter–base (EB) and collector–base (CB).",
      "<b>NPN</b>: a thin p-type base between n-type emitter and collector. <b>PNP</b>: a thin n-type base between p-type regions.",
      "Emitter: heavily doped, medium size (supplies carriers). Base: very thin and lightly doped. Collector: moderately doped and largest (dissipates heat).",
      "Symbol: the arrow on the emitter shows conventional current — pointing <b>out</b> for NPN (\"Not Pointing iN\"), <b>in</b> for PNP.",
      "It is called bipolar because both electrons and holes take part in conduction."]},
    {t:"Transistor action", b:[
      "For amplification, the <b>EB junction is forward biased</b> and the <b>CB junction is reverse biased</b> (active region).",
      "In an NPN transistor, electrons injected from the emitter into the thin base mostly (≈ 95–99%) diffuse across to the collector; only a few recombine in the base to form the small base current.",
      "<b>Current relation:</b> I<sub>E</sub> = I<sub>B</sub> + I<sub>C</sub>.",
      "<b>α (alpha)</b> = I<sub>C</sub>/I<sub>E</sub> (common-base current gain), typically 0.95–0.995, always < 1.",
      "<b>β (beta)</b> = I<sub>C</sub>/I<sub>B</sub> (common-emitter current gain, h<sub>FE</sub>), typically 20–500.",
      "Relations: β = α/(1 − α), α = β/(1 + β); <b>γ</b> = I<sub>E</sub>/I<sub>B</sub> = 1 + β (CC gain).",
      "Including leakage: I<sub>C</sub> = βI<sub>B</sub> + (1 + β)I<sub>CBO</sub>, where I<sub>CEO</sub> = (1 + β)I<sub>CBO</sub>."]},
    {t:"Configurations", b:[
      "<b>Common base (CB):</b> input E–B, output C–B. Current gain α < 1, low input impedance, high output impedance, voltage gain high, no phase reversal; used in high-frequency amplifiers.",
      "<b>Common emitter (CE):</b> input B–E, output C–E. High current gain β, medium input impedance, high voltage and power gain, <b>180° phase shift</b>; most widely used amplifier.",
      "<b>Common collector (CC) / emitter follower:</b> input B–C, output E–C. Current gain 1 + β, voltage gain ≈ 1, very high input and low output impedance, no phase shift; used as a buffer and for impedance matching."]},
    {t:"CE characteristics", b:[
      "<b>Input characteristic:</b> I<sub>B</sub> versus V<sub>BE</sub> at constant V<sub>CE</sub> — like a forward-biased diode (cut-in ≈ 0.7 V for Si). Input resistance r<sub>i</sub> = ΔV<sub>BE</sub>/ΔI<sub>B</sub>.",
      "<b>Output characteristic:</b> I<sub>C</sub> versus V<sub>CE</sub> for different I<sub>B</sub>. After a small V<sub>CE</sub> (knee), I<sub>C</sub> is almost constant and controlled by I<sub>B</sub>. Output resistance r<sub>o</sub> = ΔV<sub>CE</sub>/ΔI<sub>C</sub>.",
      "<b>Regions:</b> <b>active</b> (EB forward, CB reverse — amplifier); <b>saturation</b> (both junctions forward — switch ON, V<sub>CE(sat)</sub> ≈ 0.2 V); <b>cut-off</b> (both reverse — switch OFF, I<sub>C</sub> ≈ 0).",
      "AC current gain β<sub>ac</sub> = ΔI<sub>C</sub>/ΔI<sub>B</sub> at constant V<sub>CE</sub>."]},
    {t:"Load line and biasing", b:[
      "<b>DC load line:</b> from KVL in the collector circuit, V<sub>CC</sub> = I<sub>C</sub>R<sub>C</sub> + V<sub>CE</sub>. End points: (V<sub>CE</sub> = V<sub>CC</sub>, I<sub>C</sub> = 0) and (V<sub>CE</sub> = 0, I<sub>C(sat)</sub> = V<sub>CC</sub>/R<sub>C</sub>).",
      "The <b>operating point (Q-point)</b> (V<sub>CEQ</sub>, I<sub>CQ</sub>) is the intersection of the load line with the output curve for the chosen I<sub>B</sub>. For faithful amplification it is placed near the middle of the load line.",
      "<b>Biasing</b> sets the Q-point. <b>Fixed (base) bias:</b> R<sub>B</sub> from V<sub>CC</sub> to base; I<sub>B</sub> = (V<sub>CC</sub> − V<sub>BE</sub>)/R<sub>B</sub>. Simple but unstable (depends on β).",
      "<b>Collector-to-base bias</b> gives some negative feedback. <b>Voltage divider bias</b> (R<sub>1</sub>, R<sub>2</sub> and emitter resistor R<sub>E</sub>) is the most stable and widely used: V<sub>B</sub> = V<sub>CC</sub>R<sub>2</sub>/(R<sub>1</sub> + R<sub>2</sub>), I<sub>E</sub> ≈ (V<sub>B</sub> − V<sub>BE</sub>)/R<sub>E</sub>.",
      "<b>Thermal runaway:</b> rising temperature increases I<sub>CBO</sub> and I<sub>C</sub>, heating the transistor further, which may destroy it. Stabilisation (R<sub>E</sub>, voltage divider) and heat sinks prevent it."]},
    {t:"Transistor as a switch and amplifier", b:[
      "<b>Switch:</b> with zero/low input the transistor is in cut-off (OFF, V<sub>CE</sub> ≈ V<sub>CC</sub>); with enough base current it saturates (ON, V<sub>CE</sub> ≈ 0.2 V). Used to drive relays, LEDs and in digital logic.",
      "For saturation, I<sub>B</sub> > I<sub>C(sat)</sub>/β.",
      "<b>CE amplifier:</b> a small AC signal at the base varies I<sub>B</sub>, which causes a β-times larger variation of I<sub>C</sub>; the drop across R<sub>C</sub> gives an amplified output, 180° out of phase.",
      "Voltage gain A<sub>v</sub> = −β R<sub>L(ac)</sub>/r<sub>in</sub>; power gain A<sub>p</sub> = A<sub>v</sub> × A<sub>i</sub>.",
      "Coupling capacitors block DC and pass the AC signal; an emitter bypass capacitor across R<sub>E</sub> restores the gain."]}
  ],

  formulas:[
    ["Current relation","I<sub>E</sub> = I<sub>B</sub> + I<sub>C</sub>",""],
    ["Alpha","α = I<sub>C</sub>/I<sub>E</sub>","< 1"],
    ["Beta","β = I<sub>C</sub>/I<sub>B</sub>",""],
    ["α–β relations","β = α/(1 − α);  α = β/(1 + β)",""],
    ["CC current gain","γ = I<sub>E</sub>/I<sub>B</sub> = 1 + β",""],
    ["Leakage","I<sub>CEO</sub> = (1 + β) I<sub>CBO</sub>",""],
    ["Input resistance","r<sub>i</sub> = ΔV<sub>BE</sub>/ΔI<sub>B</sub>",""],
    ["Output resistance","r<sub>o</sub> = ΔV<sub>CE</sub>/ΔI<sub>C</sub>",""],
    ["DC load line","V<sub>CE</sub> = V<sub>CC</sub> − I<sub>C</sub>R<sub>C</sub>",""],
    ["Saturation current","I<sub>C(sat)</sub> = V<sub>CC</sub>/R<sub>C</sub>",""],
    ["Fixed bias","I<sub>B</sub> = (V<sub>CC</sub> − V<sub>BE</sub>)/R<sub>B</sub>",""],
    ["Voltage divider bias","V<sub>B</sub> = V<sub>CC</sub>R<sub>2</sub>/(R<sub>1</sub> + R<sub>2</sub>);  I<sub>E</sub> = (V<sub>B</sub> − V<sub>BE</sub>)/R<sub>E</sub>",""],
    ["Voltage gain (CE)","A<sub>v</sub> = −βR<sub>L</sub>/r<sub>in</sub>",""],
    ["Power gain","A<sub>p</sub> = A<sub>v</sub> × A<sub>i</sub>",""],
    ["BJT","Bipolar Junction Transistor",""]
  ],

  numericals:[
    {q:"In a transistor, I<sub>E</sub> = 10 mA and I<sub>C</sub> = 9.8 mA. Find I<sub>B</sub>, α and β.",
     s:["I<sub>B</sub> = 10 − 9.8 = 0.2 mA","α = 9.8/10 = 0.98; β = 9.8/0.2 = 49"], a:"0.2 mA; 0.98; 49"},
    {q:"Find β if α = 0.99.",
     s:["β = 0.99/(1 − 0.99)"], a:"99"},
    {q:"Find α if β = 100.",
     s:["α = 100/101"], a:"≈ 0.99"},
    {q:"A transistor has β = 150 and I<sub>B</sub> = 20 μA. Find I<sub>C</sub> and I<sub>E</sub>.",
     s:["I<sub>C</sub> = 150 × 20 μA = 3 mA","I<sub>E</sub> = 3 + 0.02 = 3.02 mA"], a:"3 mA; 3.02 mA"},
    {q:"For V<sub>CC</sub> = 12 V and R<sub>C</sub> = 2 kΩ, find the end points of the DC load line.",
     s:["I<sub>C</sub> = 0 ⇒ V<sub>CE</sub> = 12 V","V<sub>CE</sub> = 0 ⇒ I<sub>C(sat)</sub> = 12/2 kΩ = 6 mA"], a:"(12 V, 0) and (0, 6 mA)"},
    {q:"In a fixed-bias circuit V<sub>CC</sub> = 10 V, R<sub>B</sub> = 465 kΩ, R<sub>C</sub> = 2 kΩ, β = 100, V<sub>BE</sub> = 0.7 V. Find the Q-point.",
     s:["I<sub>B</sub> = (10 − 0.7)/465 kΩ = 20 μA; I<sub>C</sub> = 2 mA","V<sub>CE</sub> = 10 − 2 mA × 2 kΩ = 6 V"], a:"(6 V, 2 mA)"},
    {q:"A voltage divider bias has V<sub>CC</sub> = 15 V, R<sub>1</sub> = 40 kΩ, R<sub>2</sub> = 10 kΩ, R<sub>E</sub> = 1 kΩ, R<sub>C</sub> = 3 kΩ. Find V<sub>B</sub>, I<sub>E</sub> and V<sub>CE</sub> (I<sub>C</sub> ≈ I<sub>E</sub>).",
     s:["V<sub>B</sub> = 15 × 10/50 = 3 V; I<sub>E</sub> = (3 − 0.7)/1 kΩ = 2.3 mA","V<sub>CE</sub> = 15 − 2.3 mA × (3 + 1) kΩ = 5.8 V"], a:"3 V; 2.3 mA; 5.8 V"},
    {q:"A transistor switch drives a 1 kΩ load from 10 V. With β = 100, find the minimum base current for saturation.",
     s:["I<sub>C(sat)</sub> ≈ 10/1 kΩ = 10 mA","I<sub>B(min)</sub> = 10 mA/100"], a:"0.1 mA"},
    {q:"A change of 10 μA in I<sub>B</sub> changes I<sub>C</sub> by 1.5 mA at constant V<sub>CE</sub>. Find β<sub>ac</sub>.",
     s:["β<sub>ac</sub> = 1.5 mA/10 μA"], a:"150"},
    {q:"A CE amplifier has β = 100, R<sub>L</sub> = 4 kΩ and r<sub>in</sub> = 1 kΩ. Find voltage and power gain.",
     s:["A<sub>v</sub> = 100 × 4/1 = 400 (with 180° shift)","A<sub>p</sub> = A<sub>v</sub> × β = 400 × 100"], a:"400; 40000"},
    {q:"If I<sub>CBO</sub> = 5 μA and β = 50, find I<sub>CEO</sub>.",
     s:["I<sub>CEO</sub> = (1 + β)I<sub>CBO</sub> = 51 × 5 μA"], a:"255 μA"},
    {q:"A change of 0.02 V in V<sub>BE</sub> changes I<sub>B</sub> by 20 μA. Find the input resistance.",
     s:["r<sub>i</sub> = 0.02/(20 × 10<sup>−6</sup>)"], a:"1 kΩ"}
  ],

  mcq:[
    ["A BJT has","three terminals and two junctions|two terminals and one junction|three junctions|four terminals",0,"E, B, C."],
    ["The most heavily doped region of a transistor is the","base|collector|all equally|emitter",3,"Supplies carriers."],
    ["The base of a transistor is","thick and heavily doped|the largest region|thin and lightly doped|undoped",2,"Few recombinations."],
    ["The largest region of a transistor is the","emitter|collector|base|junction",1,"Dissipates heat."],
    ["In the NPN symbol, the emitter arrow points","inward|outward|towards the collector|towards the base only",1,"Not Pointing iN."],
    ["For amplification, the emitter–base junction is","forward biased|reverse biased|unbiased|in breakdown",0,"Active region."],
    ["For amplification, the collector–base junction is","forward biased|unbiased|shorted|reverse biased",3,"Active region."],
    ["I<sub>E</sub> equals","I<sub>C</sub> − I<sub>B</sub>|I<sub>B</sub> − I<sub>C</sub>|I<sub>B</sub> + I<sub>C</sub>|I<sub>B</sub>I<sub>C</sub>",2,"KCL."],
    ["α is defined as","I<sub>C</sub>/I<sub>B</sub>|I<sub>E</sub>/I<sub>B</sub>|I<sub>C</sub>/I<sub>E</sub>|I<sub>B</sub>/I<sub>C</sub>",2,"CB gain."],
    ["β is defined as","I<sub>C</sub>/I<sub>E</sub>|I<sub>C</sub>/I<sub>B</sub>|I<sub>E</sub>/I<sub>C</sub>|I<sub>B</sub>/I<sub>E</sub>",1,"CE gain."],
    ["The value of α is always","less than 1|greater than 1|equal to 1|zero",0,"I<sub>C</sub> < I<sub>E</sub>."],
    ["The relation between β and α is","β = (1 − α)/α|β = α(1 − α)|β = 1/α|β = α/(1 − α)",3,"Derived from currents."],
    ["The configuration with the highest power gain is","common base|common collector|all equal|common emitter",3,"CE."],
    ["The configuration that gives 180° phase shift is","common base|common collector|common emitter|none",2,"CE."],
    ["The emitter follower is the","common base configuration|common collector configuration|common emitter configuration|differential amplifier",1,"CC."],
    ["The voltage gain of an emitter follower is about","1|β|100|0",0,"Output follows input."],
    ["In saturation, both junctions are","forward biased|reverse biased|unbiased|in breakdown",0,"Switch ON."],
    ["In cut-off, both junctions are","forward biased|unbiased|shorted|reverse biased",3,"Switch OFF."],
    ["The most stable biasing circuit is","fixed bias|collector-to-base bias|voltage divider bias|no bias",2,"Uses R<sub>E</sub> feedback."],
    ["The DC load line equation of a CE circuit is","V<sub>CE</sub> = I<sub>C</sub>R<sub>C</sub>|V<sub>CE</sub> = V<sub>CC</sub> − I<sub>C</sub>R<sub>C</sub>|V<sub>CC</sub> = V<sub>BE</sub>|I<sub>C</sub> = βV<sub>CE</sub>",1,"KVL."]
  ],

  neet:[
    ["Why is the base made thin and lightly doped?","To increase base current|So that most carriers reach the collector with little recombination|To increase heat|To make it the largest region",1,"High α."],
    ["Why is the collector made larger than the emitter?","To dissipate more heat|To increase doping|To reduce α|To store charge",0,"Power dissipation."],
    ["The Q-point should be at the middle of the load line to","increase heat|reduce gain|make the transistor saturate|avoid clipping and allow maximum symmetric swing",3,"Faithful amplification."],
    ["Thermal runaway occurs because","base current falls|β becomes zero|leakage current rises with temperature and heats the transistor further|the supply voltage drops",2,"Positive feedback of heat."],
    ["The emitter resistor R<sub>E</sub> improves stability by","increasing β|removing the base current|providing negative feedback|acting as a heat sink",2,"Higher I<sub>E</sub> raises V<sub>E</sub>, reducing V<sub>BE</sub>."],
    ["A CC amplifier is used as a buffer because it has","low input and high output impedance|high input and low output impedance|high voltage gain|180° phase shift",1,"Impedance matching."],
    ["When a transistor is used as a switch it works in","cut-off and saturation|the active region only|breakdown|reverse active region",0,"Two states."],
    ["A transistor’s input characteristic in CE mode resembles that of a","resistor|capacitor|Zener in breakdown|forward-biased diode",3,"Base–emitter junction."],
    ["If β = 49, then α is","0.49|1.02|0.5|0.98",3,"49/50."],
    ["The bypass capacitor across R<sub>E</sub> in a CE amplifier","reduces the DC current|blocks the input|increases the AC voltage gain|changes the phase by 90°",2,"Removes AC feedback."],
    ["The CB configuration is used in high-frequency amplifiers because","it has the highest current gain|it has good high-frequency response and low input impedance|it inverts the signal|it needs no bias",1,"α-cutoff high."],
    ["In a PNP transistor, the majority carriers in the emitter are","holes|electrons|ions|protons",0,"p-type emitter."]
  ],

  kcet:[
    ["The three terminals of a BJT are emitter, base and ____.","drain|gate|collector|anode",2,"E, B, C."],
    ["A transistor in which a p-type layer is sandwiched between two n-type layers is ____.","PNP|NPN|FET|UJT",1,"Structure."],
    ["The ratio I<sub>C</sub>/I<sub>B</sub> is called ____.","beta|alpha|gamma|delta",0,"Current gain."],
    ["The CC configuration is also called the emitter ____.","amplifier|switch|oscillator|follower",3,"Output follows input."],
    ["The region of operation used for amplification is the ____ region.","saturation|cut-off|breakdown|active",3,"Linear."],
    ["The point fixed on the load line by biasing is the ____ point.","knee|cut-off|operating (Q)|breakdown",2,"Quiescent."],
    ["The process of setting the DC operating point is called ____.","doping|biasing|rectification|clamping",1,"Bias."],
    ["The uncontrolled rise of collector current with temperature is ____.","thermal runaway|avalanche|breakdown|saturation",0,"Positive feedback."],
    ["In a CE amplifier, the output is ____° out of phase with the input.","180|90|0|45",0,"Phase inversion."],
    ["When the transistor acts as a closed switch it is in ____.","cut-off|active region|breakdown|saturation",3,"ON state."],
    ["The current gain of a CC amplifier is ____.","α|β/α|1 + β|1",2,"I<sub>E</sub>/I<sub>B</sub>."],
    ["A transistor is called bipolar because conduction is by both electrons and ____.","ions|holes|protons|photons",1,"Two carrier types."]
  ],

  board:[
    [1,"Draw the symbols of NPN and PNP transistors.",["NPN: emitter arrow pointing outward; PNP: emitter arrow pointing inward (towards the base)."]],
    [1,"Define α of a transistor.",["α = I<sub>C</sub>/I<sub>E</sub>, the common-base DC current gain."]],
    [1,"Why is a transistor called a bipolar device?",["Because both electrons and holes take part in conduction."]],
    [2,"Derive the relation between α and β.",["β = I<sub>C</sub>/I<sub>B</sub> = I<sub>C</sub>/(I<sub>E</sub> − I<sub>C</sub>).","Divide by I<sub>E</sub>: β = α/(1 − α); similarly α = β/(1 + β)."]],
    [2,"What is a DC load line? How are its end points found?",["A straight line on the output characteristics representing V<sub>CE</sub> = V<sub>CC</sub> − I<sub>C</sub>R<sub>C</sub>.","End points: cut-off (V<sub>CE</sub> = V<sub>CC</sub>, I<sub>C</sub> = 0) and saturation (V<sub>CE</sub> = 0, I<sub>C</sub> = V<sub>CC</sub>/R<sub>C</sub>)."]],
    [2,"Explain the transistor as a switch.",["With no base current the transistor is in cut-off: I<sub>C</sub> ≈ 0, V<sub>CE</sub> ≈ V<sub>CC</sub> (switch OFF).","With sufficient base current it saturates: V<sub>CE</sub> ≈ 0.2 V, maximum I<sub>C</sub> flows through the load (switch ON)."]],
    [3,"Explain the working of an NPN transistor.",["The emitter–base junction is forward biased and the collector–base junction reverse biased.","Electrons from the heavily doped emitter are injected into the base; since the base is thin and lightly doped, only a few (≈ 2–5%) recombine with holes to form the base current I<sub>B</sub>.","The rest diffuse to the collector junction and are swept into the collector by its field, forming I<sub>C</sub>; thus I<sub>E</sub> = I<sub>B</sub> + I<sub>C</sub> and a small I<sub>B</sub> controls a large I<sub>C</sub>."]],
    [3,"Compare CB, CE and CC configurations.",["Current gain: CB α (< 1); CE β (high); CC 1 + β (high).","Voltage gain: CB high; CE high; CC ≈ 1. Input impedance: CB low; CE medium; CC very high. Output impedance: CB very high; CE high; CC low.","Phase shift: CB 0°; CE 180°; CC 0°. Uses: CB high-frequency amplifiers; CE general amplifiers; CC buffers and impedance matching."]],
    [5,"Draw the circuit to study the CE characteristics of an NPN transistor and explain its input and output characteristics with graphs.",["Circuit: base supply V<sub>BB</sub> with rheostat, microammeter for I<sub>B</sub> and voltmeter for V<sub>BE</sub>; collector supply V<sub>CC</sub> with rheostat, milliammeter for I<sub>C</sub> and voltmeter for V<sub>CE</sub>.","Input characteristic: keep V<sub>CE</sub> constant and vary V<sub>BE</sub>; I<sub>B</sub> is negligible until ≈ 0.7 V then rises steeply, like a diode; r<sub>i</sub> = ΔV<sub>BE</sub>/ΔI<sub>B</sub> (≈ 1 kΩ).","Output characteristic: keep I<sub>B</sub> constant and vary V<sub>CE</sub>; I<sub>C</sub> rises quickly up to the knee and then stays almost flat; higher I<sub>B</sub> gives higher curves.","Regions: saturation (left of knee), active (flat part) and cut-off (below I<sub>B</sub> = 0 curve); r<sub>o</sub> = ΔV<sub>CE</sub>/ΔI<sub>C</sub> (high).","β<sub>ac</sub> = ΔI<sub>C</sub>/ΔI<sub>B</sub> at constant V<sub>CE</sub> is found from the output curves."]],
    [5,"Explain voltage divider bias with a circuit and show why it gives good stability. Calculate the Q-point for V<sub>CC</sub> = 12 V, R<sub>1</sub> = 22 kΩ, R<sub>2</sub> = 5.6 kΩ, R<sub>C</sub> = 2.2 kΩ, R<sub>E</sub> = 1 kΩ.",["R<sub>1</sub> and R<sub>2</sub> form a divider that fixes the base voltage V<sub>B</sub> = V<sub>CC</sub>R<sub>2</sub>/(R<sub>1</sub> + R<sub>2</sub>), nearly independent of β; R<sub>E</sub> is in the emitter lead.","Stability: if I<sub>C</sub> rises (temperature), V<sub>E</sub> = I<sub>E</sub>R<sub>E</sub> rises, V<sub>BE</sub> = V<sub>B</sub> − V<sub>E</sub> falls, reducing I<sub>B</sub> and hence I<sub>C</sub> — negative feedback.","V<sub>B</sub> = 12 × 5.6/27.6 ≈ 2.43 V; V<sub>E</sub> = 2.43 − 0.7 = 1.73 V.","I<sub>E</sub> ≈ I<sub>C</sub> = 1.73 mA.","V<sub>CE</sub> = 12 − 1.73 × (2.2 + 1) ≈ 6.46 V; Q-point ≈ (6.5 V, 1.73 mA)."]]
  ]
};
