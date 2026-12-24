/* BAIO · I PUC Electronics · Chapter 6: Semiconductors, Diodes and Applications of Diodes — original content for the BAIO app */
window.SUBJECT_APP = {
  id:"pu1-ele-ch6", subject:"Electronics", cls:'I PUC', ch:6, title:"Semiconductors, Diodes and Applications of Diodes",
  premiumKey:"pu1elech6_premium_unlock", codeKey:"ELE-CH6-PU1-PREMIUM", icon:"💡",
  eyebrow:"I PUC Electronics (40) · Karnataka DPUE syllabus",
  tabLabels:{"formulas":{"en":"🔤 Formulas & Terms","kn":"🔤 ಸೂತ್ರಗಳು ಮತ್ತು ಪದಗಳು","hi":"🔤 सूत्र और शब्द"},"numericals":{"en":"✍️ Solved Problems","kn":"✍️ ಬಿಡಿಸಿದ ಸಮಸ್ಯೆಗಳು","hi":"✍️ हल किए प्रश्न"},"neet":{"en":"🧠 Concept Check","kn":"🧠 ಪರಿಕಲ್ಪನೆ ಪರೀಕ್ಷೆ","hi":"🧠 कॉन्सेप्ट चेक"},"kcet":{"en":"✏️ Fill-in-the-Blank Drill","kn":"✏️ ಬಿಟ್ಟ ಸ್ಥಳ ತುಂಬಿ","hi":"✏️ रिक्त स्थान अभ्यास"}},
  intro:"Conductors, insulators and semiconductors on the basis of energy bands; intrinsic and extrinsic (n-type and p-type) semiconductors; the PN junction, depletion region and barrier potential; forward and reverse bias and the V–I characteristic; diode ratings; half-wave, full-wave centre-tap and bridge rectifiers; capacitor filters; the Zener diode and voltage regulator; LED, photodiode, and clipper and clamper circuits.",

  notes:[
    {t:"Energy bands", b:[
      "Electrons in a solid occupy energy bands: the <b>valence band</b> (bound electrons) and the <b>conduction band</b> (free electrons), separated by the <b>forbidden energy gap</b> E<sub>g</sub>.",
      "<b>Conductors:</b> valence and conduction bands overlap (E<sub>g</sub> = 0) — copper, aluminium.",
      "<b>Insulators:</b> large gap (E<sub>g</sub> > 5 eV) — glass, mica, diamond (≈ 5.5 eV).",
      "<b>Semiconductors:</b> small gap — silicon 1.1 eV, germanium 0.7 eV. At 0 K they behave as insulators; conductivity rises with temperature (negative temperature coefficient of resistance)."]},
    {t:"Intrinsic and extrinsic semiconductors", b:[
      "An <b>intrinsic</b> semiconductor is pure Si or Ge (tetravalent, covalent bonds). Thermal energy breaks bonds, creating equal numbers of free <b>electrons</b> and <b>holes</b> (n = p = n<sub>i</sub>).",
      "A <b>hole</b> is the vacancy left by an electron; it behaves as a positive charge carrier.",
      "<b>Doping</b> adds a tiny amount of impurity (≈ 1 in 10<sup>8</sup>) to increase conductivity, giving an <b>extrinsic</b> semiconductor.",
      "<b>n-type:</b> doped with a pentavalent (donor) impurity — P, As, Sb. Electrons are the majority carriers, holes minority.",
      "<b>p-type:</b> doped with a trivalent (acceptor) impurity — B, Al, Ga, In. Holes are the majority carriers, electrons minority.",
      "Both n-type and p-type materials are electrically neutral."]},
    {t:"PN junction", b:[
      "When p-type and n-type regions are formed in one crystal, electrons diffuse from n to p and holes from p to n and recombine near the junction.",
      "This leaves a region of immobile ions with no free carriers — the <b>depletion region</b> — and an electric field across it.",
      "The potential difference across the depletion region is the <b>barrier potential</b>: ≈ <b>0.7 V for Si</b> and ≈ <b>0.3 V for Ge</b>.",
      "Diode symbol: an arrow (anode, p-side) pointing to a bar (cathode, n-side); conventional current flows in the arrow direction."]},
    {t:"Biasing and V–I characteristics", b:[
      "<b>Forward bias:</b> p to +, n to −. The barrier and depletion width decrease; above the <b>cut-in (knee) voltage</b> (0.7 V Si) current rises sharply. Forward resistance is low.",
      "<b>Reverse bias:</b> p to −, n to +. The depletion region widens; only a tiny <b>reverse saturation (leakage) current</b> (nA for Si, μA for Ge) flows due to minority carriers. Reverse resistance is very high.",
      "At the <b>reverse breakdown voltage</b> the reverse current increases sharply — by <b>avalanche</b> (high voltage, carrier multiplication) or <b>Zener</b> (heavily doped, high field) breakdown.",
      "Diode ratings: maximum forward current I<sub>F(max)</sub>, <b>peak inverse voltage (PIV)</b>, power dissipation, reverse current. Example: 1N4007 — 1 A, 1000 V PIV.",
      "An ideal diode is a short circuit in forward bias and an open circuit in reverse bias."]},
    {t:"Rectifiers", b:[
      "A <b>rectifier</b> converts AC into pulsating DC.",
      "<b>Half-wave rectifier:</b> one diode conducts only on positive half cycles. V<sub>dc</sub> = V<sub>m</sub>/π = 0.318V<sub>m</sub>; ripple factor 1.21; efficiency 40.6%; PIV = V<sub>m</sub>; ripple frequency = f.",
      "<b>Full-wave centre-tap rectifier:</b> two diodes and a centre-tapped transformer; each diode conducts on alternate half cycles. V<sub>dc</sub> = 2V<sub>m</sub>/π = 0.636V<sub>m</sub>; ripple factor 0.48; efficiency 81.2%; PIV = 2V<sub>m</sub>; ripple frequency = 2f.",
      "<b>Bridge rectifier:</b> four diodes, no centre tap; two diodes conduct in each half cycle. V<sub>dc</sub> = 2V<sub>m</sub>/π; efficiency 81.2%; PIV = V<sub>m</sub>; ripple frequency 2f. Most widely used.",
      "<b>Ripple factor</b> γ = V<sub>r(rms)</sub>/V<sub>dc</sub>; <b>rectification efficiency</b> η = P<sub>dc</sub>/P<sub>ac</sub> × 100."]},
    {t:"Filters", b:[
      "A <b>filter</b> removes the AC ripple from rectified output, giving smooth DC.",
      "<b>Capacitor (shunt) filter:</b> a large electrolytic capacitor across the load charges to V<sub>m</sub> and discharges slowly through R<sub>L</sub> between peaks.",
      "Other filters: series inductor (choke) filter, LC (choke-input) filter and π filter (C–L–C), which gives the smoothest output.",
      "A larger capacitance or a larger load resistance reduces ripple."]},
    {t:"Zener diode and regulator", b:[
      "A <b>Zener diode</b> is a heavily doped diode designed to operate in <b>reverse breakdown</b>; the voltage across it stays nearly constant (V<sub>Z</sub>) over a wide range of current.",
      "<b>Zener voltage regulator:</b> a series resistor R<sub>S</sub> and a Zener in parallel with the load. If input or load changes, the Zener current changes while V<sub>out</sub> ≈ V<sub>Z</sub> stays constant.",
      "R<sub>S</sub> = (V<sub>in</sub> − V<sub>Z</sub>)/(I<sub>Z</sub> + I<sub>L</sub>). Power rating P<sub>Z</sub> = V<sub>Z</sub>I<sub>Z(max)</sub>.",
      "Zener breakdown occurs below about 5–6 V; avalanche breakdown above that."]},
    {t:"Special diodes and wave-shaping", b:[
      "<b>LED:</b> a forward-biased PN junction (GaAs, GaAsP, GaN) that emits light when electrons recombine with holes; forward voltage ≈ 1.5–3.5 V; needs a series current-limiting resistor R = (V − V<sub>LED</sub>)/I.",
      "<b>Photodiode:</b> operated in reverse bias; reverse current increases with incident light. Used in light sensors, remote-control receivers, optical communication.",
      "Others: varactor (variable capacitance, reverse biased, used in tuning), Schottky (fast switching, low drop ≈ 0.3 V), tunnel diode (negative resistance), solar cell.",
      "<b>Clipper:</b> removes the part of a waveform above or below a reference level (series or shunt clippers).",
      "<b>Clamper:</b> shifts the whole waveform up or down by adding a DC level, without changing its shape (uses a diode and capacitor)."]}
  ],

  formulas:[
    ["Energy gaps","Si 1.1 eV;  Ge 0.7 eV",""],
    ["Barrier potential","Si ≈ 0.7 V;  Ge ≈ 0.3 V",""],
    ["Intrinsic carriers","n = p = n<sub>i</sub>",""],
    ["HWR output","V<sub>dc</sub> = V<sub>m</sub>/π;  I<sub>dc</sub> = I<sub>m</sub>/π",""],
    ["FWR output","V<sub>dc</sub> = 2V<sub>m</sub>/π;  I<sub>dc</sub> = 2I<sub>m</sub>/π",""],
    ["RMS output","HWR: I<sub>m</sub>/2;  FWR: I<sub>m</sub>/√2",""],
    ["Ripple factor","γ = V<sub>r(rms)</sub>/V<sub>dc</sub>;  HWR 1.21, FWR 0.48",""],
    ["Efficiency","HWR 40.6%;  FWR 81.2%",""],
    ["PIV","HWR V<sub>m</sub>;  centre-tap 2V<sub>m</sub>;  bridge V<sub>m</sub>",""],
    ["Ripple frequency","HWR f;  FWR 2f",""],
    ["Zener series resistor","R<sub>S</sub> = (V<sub>in</sub> − V<sub>Z</sub>)/(I<sub>Z</sub> + I<sub>L</sub>)",""],
    ["Zener power","P<sub>Z</sub> = V<sub>Z</sub> I<sub>Z</sub>",""],
    ["LED series resistor","R = (V<sub>S</sub> − V<sub>F</sub>)/I<sub>F</sub>",""],
    ["Donors / acceptors","P, As, Sb (n-type);  B, Al, Ga, In (p-type)",""],
    ["PIV / LED","Peak Inverse Voltage / Light Emitting Diode",""]
  ],

  numericals:[
    {q:"A half-wave rectifier is fed with 12 V (RMS) AC. Find V<sub>m</sub>, V<sub>dc</sub> and PIV (ideal diode).",
     s:["V<sub>m</sub> = 12 × 1.414 ≈ 16.97 V","V<sub>dc</sub> = 16.97/π ≈ 5.4 V; PIV = V<sub>m</sub> ≈ 17 V"], a:"16.97 V; 5.4 V; 17 V"},
    {q:"A full-wave bridge rectifier has V<sub>m</sub> = 20 V. Find V<sub>dc</sub> and the ripple frequency for a 50 Hz supply.",
     s:["V<sub>dc</sub> = 2 × 20/π ≈ 12.73 V","Ripple frequency = 2 × 50"], a:"12.73 V; 100 Hz"},
    {q:"A centre-tap FWR uses a 12–0–12 V transformer (RMS each half). Find V<sub>dc</sub> and PIV of each diode.",
     s:["V<sub>m</sub> = 12√2 ≈ 16.97 V per half","V<sub>dc</sub> = 2V<sub>m</sub>/π ≈ 10.8 V; PIV = 2V<sub>m</sub> ≈ 33.9 V"], a:"10.8 V; 33.9 V"},
    {q:"An HWR feeds a 1 kΩ load with I<sub>m</sub> = 50 mA. Find I<sub>dc</sub>, I<sub>rms</sub> and DC output power.",
     s:["I<sub>dc</sub> = 50/π ≈ 15.9 mA; I<sub>rms</sub> = 50/2 = 25 mA","P<sub>dc</sub> = I<sub>dc</sub><sup>2</sup>R = (0.0159)<sup>2</sup> × 1000"], a:"15.9 mA; 25 mA; ≈ 0.253 W"},
    {q:"Find the ripple factor if V<sub>r(rms)</sub> = 0.5 V and V<sub>dc</sub> = 10 V.",
     s:["γ = 0.5/10"], a:"0.05 (5%)"},
    {q:"A 9 V Zener regulates a 15 V supply for a load drawing 20 mA. If the Zener current is to be 10 mA, find R<sub>S</sub>.",
     s:["R<sub>S</sub> = (15 − 9)/(0.010 + 0.020)","= 6/0.03"], a:"200 Ω"},
    {q:"A 5.1 V Zener has a power rating of 0.5 W. Find its maximum current.",
     s:["I<sub>Z(max)</sub> = P/V<sub>Z</sub> = 0.5/5.1"], a:"≈ 98 mA"},
    {q:"An LED (V<sub>F</sub> = 2 V, I<sub>F</sub> = 20 mA) is run from 5 V. Find the series resistor.",
     s:["R = (5 − 2)/0.02"], a:"150 Ω"},
    {q:"A silicon diode is forward biased by 5 V through a 1 kΩ resistor. Find the current (practical model).",
     s:["I = (5 − 0.7)/1000"], a:"4.3 mA"},
    {q:"Compare the DC output voltage of HWR and FWR for the same V<sub>m</sub> = 10 V.",
     s:["HWR: 10/π ≈ 3.18 V","FWR: 20/π ≈ 6.37 V — double"], a:"3.18 V vs 6.37 V"},
    {q:"Two silicon diodes are in series, forward biased from 3 V through 230 Ω. Find the current.",
     s:["I = (3 − 0.7 − 0.7)/230 = 1.6/230"], a:"≈ 6.96 mA"}
  ],

  mcq:[
    ["The energy gap of silicon is about","1.1 eV|0.7 eV|5.5 eV|0 eV",0,"Standard value."],
    ["In a conductor the valence and conduction bands","are separated by 1 eV|are separated by > 5 eV|do not exist|overlap",3,"E<sub>g</sub> = 0."],
    ["A pure semiconductor is called","extrinsic|n-type|intrinsic|p-type",2,"Undoped."],
    ["In an intrinsic semiconductor","electrons > holes|number of electrons = number of holes|holes > electrons|there are no holes",1,"Pair generation."],
    ["A pentavalent impurity produces a","p-type semiconductor|n-type semiconductor|insulator|conductor",1,"Donor."],
    ["Majority carriers in a p-type semiconductor are","holes|electrons|protons|ions",0,"Acceptor doping."],
    ["Which is a trivalent impurity?","Phosphorus|Arsenic|Antimony|Boron",3,"Group 13."],
    ["The barrier potential of a silicon PN junction is about","0.3 V|1.1 V|0.7 V|5 V",2,"Si."],
    ["In forward bias, the depletion region","widens|stays the same|narrows|disappears permanently",2,"Barrier reduced."],
    ["A diode in reverse bias has","very low resistance|very high resistance|zero resistance|negative resistance",1,"Blocks current."],
    ["The reverse current in a diode is due to","minority carriers|majority carriers|holes only|ions",0,"Leakage current."],
    ["A rectifier converts","DC to AC|low to high voltage|light to electricity|AC to DC",3,"Rectification."],
    ["The efficiency of a half-wave rectifier is","81.2%|100%|50%|40.6%",3,"Maximum theoretical."],
    ["The ripple factor of a full-wave rectifier is","1.21|0.707|0.48|1.11",2,"Standard."],
    ["The number of diodes in a bridge rectifier is","2|4|1|3",1,"Bridge."],
    ["The PIV of each diode in a centre-tap rectifier is","2V<sub>m</sub>|V<sub>m</sub>|V<sub>m</sub>/2|4V<sub>m</sub>",0,"Full secondary across the off diode."],
    ["A Zener diode is used as a","voltage regulator|rectifier only|amplifier|oscillator",0,"Constant V<sub>Z</sub>."],
    ["A Zener diode operates in","forward bias only|cut-off|saturation|reverse breakdown",3,"Designed for breakdown."],
    ["An LED emits light when","reverse biased|unbiased|forward biased|in breakdown",2,"Recombination."],
    ["A photodiode is operated in","forward bias|reverse bias|breakdown|zero bias only",1,"Light-controlled leakage."]
  ],

  neet:[
    ["Why does the conductivity of a semiconductor increase with temperature?","Electrons slow down|More covalent bonds break, creating more electron–hole pairs|Holes disappear|The energy gap becomes larger",1,"Thermal generation."],
    ["Why is silicon preferred over germanium for most devices?","Lower leakage current and higher operating temperature|Smaller energy gap|Lower barrier potential|It is costlier",0,"Larger gap."],
    ["An n-type semiconductor is","negatively charged|positively charged|a conductor|electrically neutral",3,"Donor ions balance electrons."],
    ["The output frequency of a full-wave rectifier on 50 Hz mains is","50 Hz|25 Hz|100 Hz|200 Hz",2,"Two pulses per cycle."],
    ["Why is the bridge rectifier preferred to the centre-tap type?","It needs only one diode|It has higher ripple|It needs no centre-tapped transformer and its diodes need lower PIV|It works only on DC",2,"PIV = V<sub>m</sub>."],
    ["Increasing the filter capacitance in a rectifier","increases ripple|reduces ripple|reduces DC output to zero|changes frequency",1,"Slower discharge."],
    ["In a Zener regulator, if the load current increases, the Zener current","decreases|increases|stays the same|becomes zero always",0,"Total current fixed by R<sub>S</sub>."],
    ["Avalanche breakdown is caused by","tunnelling|light|forward current|carrier multiplication by collision",3,"High reverse voltage."],
    ["A clamper circuit","removes part of the waveform|rectifies AC fully|amplifies the signal|adds a DC level to a waveform",3,"Level shifter."],
    ["A clipper circuit","adds a DC level|changes frequency|removes the portion of a signal beyond a set level|stores charge only",2,"Limiter."],
    ["A varactor diode is used as a","light source|voltage-controlled capacitor|rectifier|regulator",1,"Junction capacitance."],
    ["The width of the depletion region is greatest in","reverse bias|forward bias|zero bias|breakdown only at low voltage",0,"Widens with reverse voltage."]
  ],

  kcet:[
    ["The gap between valence and conduction bands is called the ____ gap.","valence|band|forbidden energy|conduction",2,"E<sub>g</sub>."],
    ["Adding impurities to a semiconductor is called ____.","etching|doping|ionisation|diffusion only",1,"Controlled impurity."],
    ["Pentavalent impurities are called ____ impurities.","donor|acceptor|neutral|intrinsic",0,"Donate electrons."],
    ["The region near the junction free of mobile carriers is the ____ region.","conduction|valence|active|depletion",3,"No carriers."],
    ["The forward voltage at which current starts rising sharply is the ____ voltage.","breakdown|peak inverse|Zener|knee (cut-in)",3,"≈ 0.7 V Si."],
    ["The maximum reverse voltage a diode can withstand is its ____.","knee voltage|barrier voltage|peak inverse voltage|forward voltage",2,"PIV."],
    ["The ratio of DC output power to AC input power of a rectifier is its ____.","ripple factor|efficiency|form factor|PIV",1,"η."],
    ["A circuit that removes ripple from rectified output is a ____.","filter|clipper|clamper|regulator",0,"Smoothing."],
    ["A Zener diode is ____ doped.","heavily|lightly|not|moderately",0,"Sharp breakdown."],
    ["LED stands for light ____ diode.","enhancing|energising|electronic|emitting",3,"Light Emitting Diode."],
    ["In p-type material, electrons are ____ carriers.","majority|bound|minority|no",2,"Holes are majority."],
    ["The diode terminal connected to the p-region is the ____.","cathode|anode|gate|base",1,"Arrow side."]
  ],

  board:[
    [1,"What is doping?",["Adding a controlled small amount of impurity to a pure semiconductor to increase its conductivity."]],
    [1,"Define barrier potential.",["The potential difference across the depletion region of a PN junction (≈ 0.7 V Si, 0.3 V Ge) that opposes further diffusion of carriers."]],
    [1,"What is the ripple factor of a half-wave rectifier?",["1.21."]],
    [2,"Distinguish between n-type and p-type semiconductors.",["n-type: pentavalent donor impurity (P, As); electrons are majority carriers, holes minority.","p-type: trivalent acceptor impurity (B, Al, Ga); holes are majority carriers, electrons minority."]],
    [2,"Draw and explain the V–I characteristics of a PN junction diode.",["Forward: negligible current until the knee voltage (0.7 V Si), then a steep rise; low forward resistance.","Reverse: a very small constant leakage current until breakdown, where current rises sharply; very high reverse resistance."]],
    [2,"What is a Zener diode? Draw its symbol and mention one use.",["A heavily doped PN junction diode designed to work in the reverse breakdown region with a nearly constant voltage V<sub>Z</sub>; symbol: diode with a bent (Z-shaped) cathode bar.","Use: voltage regulator / reference."]],
    [3,"Explain the formation of the depletion region and barrier potential in a PN junction.",["At the junction, electrons diffuse from the n-side to the p-side and holes from the p-side to the n-side, where they recombine.","This leaves uncovered immobile positive donor ions on the n-side and negative acceptor ions on the p-side; the region becomes depleted of mobile carriers.","The ions set up an electric field and potential difference (barrier potential) that stops further diffusion; ≈ 0.7 V for Si and 0.3 V for Ge."]],
    [3,"Explain the working of a Zener diode voltage regulator.",["Circuit: unregulated input → series resistor R<sub>S</sub> → Zener (reverse biased) in parallel with the load.","When the input rises, the extra current flows through the Zener; the drop across R<sub>S</sub> increases and V<sub>out</sub> stays at V<sub>Z</sub>.","When the load current rises, the Zener current falls by the same amount, keeping the total current and hence V<sub>out</sub> constant; R<sub>S</sub> = (V<sub>in</sub> − V<sub>Z</sub>)/(I<sub>Z</sub> + I<sub>L</sub>)."]],
    [5,"With a circuit diagram and waveforms, explain the working of a full-wave bridge rectifier. Write the expressions for V<sub>dc</sub>, ripple factor, efficiency and PIV.",["Four diodes D1–D4 form a bridge; the transformer secondary is connected across one diagonal and the load across the other.","Positive half cycle: D1 and D3 conduct, current flows through the load in one direction; D2 and D4 are reverse biased.","Negative half cycle: D2 and D4 conduct, current flows through the load in the same direction; so both half cycles are rectified.","Output: V<sub>dc</sub> = 2V<sub>m</sub>/π, I<sub>rms</sub> = I<sub>m</sub>/√2, ripple factor 0.48, efficiency 81.2%, ripple frequency 2f.","PIV of each diode = V<sub>m</sub>; no centre-tapped transformer is needed. Waveforms: sine input; output a train of positive half-sine pulses at twice the frequency."]],
    [5,"Explain the working of a half-wave rectifier with a capacitor filter and derive V<sub>dc</sub> of a half-wave rectifier.",["Circuit: transformer, a series diode and the load; a capacitor C across the load forms the filter.","Positive half cycle: the diode conducts and C charges to V<sub>m</sub>; negative half cycle: the diode is off and C discharges slowly through R<sub>L</sub>, keeping the output nearly at V<sub>m</sub> with a small ripple.","Without filter, v<sub>o</sub> = V<sub>m</sub> sin ωt for 0–π and 0 for π–2π.","V<sub>dc</sub> = (1/2π)∫<sub>0</sub><sup>π</sup> V<sub>m</sub> sin θ dθ = (V<sub>m</sub>/2π)[−cos θ]<sub>0</sub><sup>π</sup> = V<sub>m</sub>/π.","Hence V<sub>dc</sub> = 0.318V<sub>m</sub>; PIV = V<sub>m</sub> (2V<sub>m</sub> with the capacitor filter), ripple factor 1.21 without filter."]]
  ]
};
