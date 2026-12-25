/* BAIO · I PUC Electronics · Chapter 3: Measuring Instruments — original content for the BAIO app */
window.SUBJECT_APP = {
  id:"pu1-ele-ch3", subject:"Electronics", cls:'I PUC', ch:3, title:"Measuring Instruments",
  premiumKey:"pu1elech3_premium_unlock", codeKey:"ELE-CH3-PU1-PREMIUM", icon:"📟",
  eyebrow:"I PUC Electronics (40) · Karnataka DPUE syllabus",
  tabLabels:{"formulas":{"en":"🔤 Formulas & Terms","kn":"🔤 ಸೂತ್ರಗಳು ಮತ್ತು ಪದಗಳು","hi":"🔤 सूत्र और शब्द"},"numericals":{"en":"✍️ Solved Problems","kn":"✍️ ಬಿಡಿಸಿದ ಸಮಸ್ಯೆಗಳು","hi":"✍️ हल किए प्रश्न"},"neet":{"en":"🧠 Concept Check","kn":"🧠 ಪರಿಕಲ್ಪನೆ ಪರೀಕ್ಷೆ","hi":"🧠 कॉन्सेप्ट चेक"},"kcet":{"en":"✏️ Fill-in-the-Blank Drill","kn":"✏️ ಬಿಟ್ಟ ಸ್ಥಳ ತುಂಬಿ","hi":"✏️ रिक्त स्थान अभ्यास"}},
  intro:"Electrical measuring instruments: the PMMC galvanometer, conversion of a galvanometer into an ammeter and a voltmeter, voltmeter sensitivity and loading, the analog and digital multimeter, the cathode ray oscilloscope (CRT, deflection, measurement of voltage, time period, frequency and phase), the digital storage oscilloscope and the function generator.",

  notes:[
    {t:"Classification of instruments", b:[
      "Instruments measure quantities such as current (ammeter), voltage (voltmeter), resistance (ohmmeter), power (wattmeter) and energy (energy meter).",
      "<b>Analog</b> instruments show the reading by a pointer on a scale; <b>digital</b> instruments show it as digits on a display.",
      "Indicating instruments need three torques: <b>deflecting</b> torque (moves the pointer), <b>controlling</b> torque (springs, brings it to a steady reading and back to zero) and <b>damping</b> torque (stops oscillation).",
      "Accuracy is closeness to the true value; precision is repeatability; resolution is the smallest change that can be detected."]},
    {t:"PMMC galvanometer", b:[
      "The <b>permanent magnet moving coil</b> (PMMC) instrument has a light rectangular coil on an aluminium former, pivoted between the poles of a permanent magnet with a soft-iron core.",
      "Current in the coil produces a deflecting torque T<sub>d</sub> = NBAI; hair springs give a controlling torque T<sub>c</sub> = kθ. At balance θ ∝ I, so the scale is <b>uniform (linear)</b>.",
      "Eddy currents in the aluminium former give damping.",
      "Advantages: uniform scale, high sensitivity, low power consumption, accurate. Disadvantages: measures DC only, costly, delicate.",
      "Full-scale deflection current I<sub>fsd</sub> (or I<sub>g</sub>) and coil resistance R<sub>m</sub> (R<sub>g</sub>) specify the movement."]},
    {t:"Ammeter and voltmeter", b:[
      "An <b>ammeter</b> is connected in <b>series</b> and should have very low resistance. A galvanometer becomes an ammeter when a low resistance <b>shunt</b> R<sub>sh</sub> is connected in <b>parallel</b> with it: R<sub>sh</sub> = I<sub>g</sub>R<sub>g</sub>/(I − I<sub>g</sub>).",
      "Multiplying factor of a shunt m = I/I<sub>g</sub>; R<sub>sh</sub> = R<sub>g</sub>/(m − 1).",
      "A <b>voltmeter</b> is connected in <b>parallel</b> and should have very high resistance. A galvanometer becomes a voltmeter with a high <b>multiplier</b> resistance R<sub>s</sub> in <b>series</b>: R<sub>s</sub> = V/I<sub>g</sub> − R<sub>g</sub>.",
      "<b>Sensitivity</b> of a voltmeter = 1/I<sub>fsd</sub> in Ω/V. Resistance of the voltmeter on a range = sensitivity × range.",
      "<b>Loading effect:</b> a low-sensitivity voltmeter draws current from the circuit and reads less than the true voltage; a high-sensitivity (high Ω/V) meter reduces this error."]},
    {t:"Multimeter", b:[
      "A <b>multimeter</b> (AVO meter) measures current, voltage and resistance on several ranges with a range/function switch.",
      "<b>Analog multimeter</b>: a PMMC movement with shunts, multipliers, a rectifier for AC and a battery for the ohmmeter; the ohm scale is non-linear and reversed (zero at the right).",
      "Before measuring resistance, short the probes and adjust the zero-ohm knob. Never measure resistance in a live circuit.",
      "<b>Digital multimeter (DMM)</b>: uses an ADC and LCD; higher input impedance (≈10 MΩ), better accuracy, no parallax error, auto-ranging and polarity indication; may also test diodes, continuity, capacitance and frequency.",
      "Precautions: start with the highest range, select the correct function, observe polarity for DC, and switch off after use."]},
    {t:"Cathode ray oscilloscope (CRO)", b:[
      "A <b>CRO</b> displays a voltage waveform against time. Its heart is the <b>cathode ray tube (CRT)</b>.",
      "CRT parts: <b>electron gun</b> (heater, cathode, control grid for intensity, focusing and accelerating anodes), <b>deflection system</b> (vertical Y-plates and horizontal X-plates) and a <b>fluorescent screen</b> coated with phosphor.",
      "The signal is applied to the Y-plates through the vertical amplifier; a <b>sawtooth (time-base)</b> voltage on the X-plates sweeps the spot horizontally at a uniform rate and returns it quickly (flyback).",
      "The <b>trigger/synchronisation</b> circuit starts each sweep at the same point of the signal so that the trace is stationary.",
      "Front-panel controls: intensity, focus, X and Y position, Volts/div, Time/div, trigger level, AC/DC/GND coupling."]},
    {t:"Measurements with a CRO", b:[
      "<b>Voltage:</b> V<sub>pp</sub> = (vertical divisions peak to peak) × (Volts/div); V<sub>m</sub> = V<sub>pp</sub>/2 and V<sub>rms</sub> = V<sub>m</sub>/√2.",
      "<b>Time period:</b> T = (horizontal divisions for one cycle) × (Time/div); f = 1/T.",
      "<b>Phase and frequency by Lissajous figures:</b> apply one signal to X and another to Y (X-Y mode). f<sub>y</sub>/f<sub>x</sub> = (number of horizontal tangencies)/(number of vertical tangencies). A straight line means 0° or 180°, an ellipse an intermediate phase, a circle 90° (equal amplitudes).",
      "A <b>dual-trace</b> CRO shows two signals at once for comparison of phase."]},
    {t:"DSO and function generator", b:[
      "A <b>digital storage oscilloscope (DSO)</b> samples the input with an ADC, stores the data in memory and displays it on an LCD; it can freeze, save and measure waveforms automatically and capture single events.",
      "A <b>function generator</b> produces sine, square and triangular waves of adjustable frequency (from fractions of a Hz to MHz), amplitude and DC offset; used for testing amplifiers and filters.",
      "An <b>audio frequency oscillator</b> provides sine waves in the audio range (20 Hz–20 kHz)."]}
  ],

  formulas:[
    ["PMMC torque","T<sub>d</sub> = NBAI;  θ ∝ I","uniform scale"],
    ["Shunt resistance","R<sub>sh</sub> = I<sub>g</sub>R<sub>g</sub>/(I − I<sub>g</sub>)",""],
    ["Multiplying factor","m = I/I<sub>g</sub>;  R<sub>sh</sub> = R<sub>g</sub>/(m − 1)",""],
    ["Multiplier resistance","R<sub>s</sub> = V/I<sub>g</sub> − R<sub>g</sub>",""],
    ["Voltmeter sensitivity","S = 1/I<sub>fsd</sub> (Ω/V)",""],
    ["Voltmeter resistance","R<sub>V</sub> = S × range",""],
    ["CRO voltage","V<sub>pp</sub> = divisions × Volts/div",""],
    ["CRO period","T = divisions × Time/div;  f = 1/T",""],
    ["Lissajous ratio","f<sub>y</sub>/f<sub>x</sub> = horizontal tangencies / vertical tangencies",""],
    ["Phase (ellipse)","sin φ = Y<sub>1</sub>/Y<sub>2</sub>","intercept / maximum"],
    ["PMMC","Permanent Magnet Moving Coil",""],
    ["CRT","Cathode Ray Tube",""],
    ["DMM / DSO","Digital MultiMeter / Digital Storage Oscilloscope",""],
    ["ADC","Analog to Digital Converter",""]
  ],

  numericals:[
    {q:"A galvanometer has R<sub>g</sub> = 50 Ω and I<sub>g</sub> = 1 mA. Find the shunt needed to make it a 0–1 A ammeter.",
     s:["R<sub>sh</sub> = I<sub>g</sub>R<sub>g</sub>/(I − I<sub>g</sub>) = 0.001 × 50/0.999"], a:"≈ 0.05 Ω"},
    {q:"Convert the same galvanometer (50 Ω, 1 mA) into a 0–10 V voltmeter.",
     s:["R<sub>s</sub> = V/I<sub>g</sub> − R<sub>g</sub> = 10/0.001 − 50"], a:"9950 Ω in series"},
    {q:"Find the sensitivity of a voltmeter whose movement has I<sub>fsd</sub> = 50 μA.",
     s:["S = 1/(50 × 10<sup>−6</sup>)"], a:"20 kΩ/V"},
    {q:"A 20 kΩ/V voltmeter is used on its 50 V range. Find its resistance.",
     s:["R<sub>V</sub> = 20 kΩ/V × 50 V"], a:"1 MΩ"},
    {q:"A 100 mA ammeter has resistance 0.9 Ω. What shunt extends its range 10 times?",
     s:["m = 10: R<sub>sh</sub> = R<sub>g</sub>/(m − 1) = 0.9/9"], a:"0.1 Ω"},
    {q:"On a CRO, a sine wave occupies 6 divisions peak to peak at 2 V/div. Find V<sub>pp</sub>, V<sub>m</sub> and V<sub>rms</sub>.",
     s:["V<sub>pp</sub> = 6 × 2 = 12 V; V<sub>m</sub> = 6 V","V<sub>rms</sub> = 6 × 0.707 ≈ 4.24 V"], a:"12 V; 6 V; 4.24 V"},
    {q:"One cycle of a waveform spans 4 divisions with the time base at 0.5 ms/div. Find the period and frequency.",
     s:["T = 4 × 0.5 ms = 2 ms","f = 1/T = 500 Hz"], a:"2 ms; 500 Hz"},
    {q:"A Lissajous figure has 2 horizontal tangencies and 1 vertical tangency. If f<sub>x</sub> = 100 Hz, find f<sub>y</sub>.",
     s:["f<sub>y</sub>/f<sub>x</sub> = 2/1","f<sub>y</sub> = 200 Hz"], a:"200 Hz"},
    {q:"A Lissajous ellipse has Y<sub>1</sub> = 2 cm (intercept) and Y<sub>2</sub> = 4 cm (maximum). Find the phase difference.",
     s:["sin φ = 2/4 = 0.5"], a:"30°"},
    {q:"A voltmeter of 10 kΩ resistance is connected across the 10 kΩ resistor of a 10 kΩ–10 kΩ divider fed from 20 V. What does it read?",
     s:["True voltage = 10 V. Meter in parallel: 10 kΩ ∥ 10 kΩ = 5 kΩ","Reading = 20 × 5/(10 + 5) ≈ 6.67 V — loading error"], a:"≈ 6.67 V"},
    {q:"A DSO samples at 1 MS/s. How many samples does it take in one cycle of a 1 kHz sine wave?",
     s:["Period = 1 ms; samples = 10<sup>6</sup> × 10<sup>−3</sup>"], a:"1000"}
  ],

  mcq:[
    ["An ammeter is connected in","series|parallel|either way|across the source",0,"It must carry the circuit current."],
    ["A voltmeter is connected in","series|either way|series with the load|parallel",3,"It measures potential difference."],
    ["An ideal ammeter has","infinite resistance|1 Ω|zero resistance|very high resistance",2,"No voltage drop."],
    ["An ideal voltmeter has","zero resistance|infinite resistance|1 Ω|very low resistance",1,"Draws no current."],
    ["A galvanometer is converted into an ammeter by connecting a","high resistance in series|low resistance in parallel|low resistance in series|high resistance in parallel",1,"Shunt."],
    ["A galvanometer is converted into a voltmeter by connecting a","high resistance in series|low resistance in parallel|high resistance in parallel|low resistance in series",0,"Multiplier."],
    ["The scale of a PMMC instrument is","non-linear|logarithmic|square law|uniform",3,"θ ∝ I."],
    ["PMMC instruments measure","AC only|both AC and DC directly|DC only|power only",2,"Torque reverses with AC."],
    ["Damping in a PMMC instrument is provided by","hair springs|gravity|eddy currents in the aluminium former|air friction only",2,"Eddy current damping."],
    ["Controlling torque in a PMMC instrument is provided by","eddy currents|hair springs|the magnet|the pointer",1,"Spring control."],
    ["Voltmeter sensitivity is expressed in","Ω/V|V/Ω|A/V|V/A",0,"1/I<sub>fsd</sub>."],
    ["In an analog ohmmeter the zero of the resistance scale is at the","left end|centre|any point|right end",3,"Full-scale current for R = 0."],
    ["The electron gun of a CRT produces a","light beam|beam of protons|magnetic field|focused beam of electrons",3,"Source of the beam."],
    ["The signal to be viewed on a CRO is applied to the","horizontal (X) plates|electron gun|vertical (Y) deflection plates|screen",2,"Vertical deflection."],
    ["The time-base voltage of a CRO is a","sine wave|sawtooth wave|square wave|DC voltage",1,"Linear sweep."],
    ["The CRO screen is coated with","phosphor|silver|carbon|copper",0,"Glows when struck."],
    ["The control grid in a CRT controls the","intensity (brightness)|focus|frequency|deflection",0,"Number of electrons."],
    ["A circular Lissajous figure with equal amplitudes indicates a phase difference of","0°|180°|45°|90°",3,"Quadrature."],
    ["The input impedance of a typical DMM is about","10 Ω|1 kΩ|10 MΩ|100 Ω",2,"High impedance."],
    ["A function generator produces","only DC|sine, square and triangular waves|only sine waves|only pulses",1,"Multiple functions."]
  ],

  neet:[
    ["Why is a shunt of low resistance used to convert a galvanometer to an ammeter?","To increase the meter resistance|So most current bypasses the delicate coil|To protect against high voltage|To measure AC",1,"Coil carries only I<sub>g</sub>."],
    ["A voltmeter of low sensitivity across a high resistance reads","less than the true value|more than the true value|the true value|zero",0,"Loading effect."],
    ["If the time base of a CRO is switched off and a signal is applied to the Y-plates, the screen shows","a horizontal line|a dot|a circle|a vertical line",3,"No horizontal sweep."],
    ["If no signal is applied to the Y-plates but the time base is on, the screen shows","a vertical line|a dot|a horizontal line|nothing at all",2,"Only horizontal sweep."],
    ["The trigger circuit of a CRO is needed to","increase brightness|focus the beam|obtain a stationary display|amplify the signal",2,"Synchronises the sweep."],
    ["Lissajous figures are used to measure","resistance|frequency and phase|current|power",1,"X-Y mode."],
    ["A DSO is better than an analog CRO for","capturing and storing single transient events|showing very bright traces only|measuring resistance|generating signals",0,"Memory."],
    ["The ohm scale of an analog multimeter is non-linear because","the springs are non-linear|the magnet is weak|the battery is AC|I = E/(R<sub>int</sub> + R<sub>x</sub>) is not proportional to R<sub>x</sub>",3,"Inverse relation."],
    ["A higher Ω/V rating of a voltmeter means","more loading|lower resistance|faster response|less loading of the circuit",3,"Draws less current."],
    ["Which instrument has no moving parts and no parallax error?","PMMC ammeter|Moving iron voltmeter|Digital multimeter|Analog ohmmeter",2,"Digital display."],
    ["The focusing anode in a CRT","deflects the beam vertically|converges the electron beam to a sharp spot|heats the cathode|coats the screen",1,"Electrostatic lens."],
    ["A Lissajous figure with 3 horizontal and 2 vertical tangencies gives f<sub>y</sub> : f<sub>x</sub> =","3 : 2|2 : 3|1 : 1|6 : 1",0,"Tangency ratio."]
  ],

  kcet:[
    ["A galvanometer with a shunt in parallel becomes an ____.","voltmeter|ohmmeter|ammeter|wattmeter",2,"Low resistance meter."],
    ["The high resistance connected in series with a galvanometer to make a voltmeter is called a ____.","shunt|multiplier|rheostat|potentiometer",1,"Range extender."],
    ["PMMC stands for permanent magnet ____ coil.","moving|magnetic|metallic|mounted",0,"Moving coil."],
    ["The torque that brings the pointer back to zero is the ____ torque.","deflecting|damping|driving|controlling",3,"Spring torque."],
    ["The torque that prevents oscillation of the pointer is the ____ torque.","deflecting|controlling|friction|damping",3,"Damping."],
    ["In a CRO, the beam is swept horizontally by the ____ voltage.","signal|grid|time-base (sawtooth)|heater",2,"Sweep generator."],
    ["The part of the CRT that emits electrons is the ____.","anode|cathode|screen|deflection plate",1,"Heated cathode."],
    ["The unit of voltmeter sensitivity is ____.","ohm per volt|volt per ohm|ampere per volt|watt",0,"Ω/V."],
    ["A multimeter measures current, voltage and ____.","resistance|power|energy|inductance only",0,"AVO."],
    ["An instrument that produces sine, square and triangular waves is a ____ generator.","pulse only|DC|noise|function",3,"Function generator."],
    ["DSO stands for digital ____ oscilloscope.","signal|sampling|storage|static",2,"Stores waveforms."],
    ["Before measuring resistance on an analog multimeter, the ____ adjustment is done with the probes shorted.","range|zero-ohm|polarity|frequency",1,"Ohm zero."]
  ],

  board:[
    [1,"Why is an ammeter connected in series?",["It must carry the whole current of the circuit being measured."]],
    [1,"What is the function of a shunt in an ammeter?",["A low resistance in parallel with the galvanometer that bypasses most of the current, extending the range."]],
    [1,"Expand CRO.",["Cathode Ray Oscilloscope."]],
    [2,"What are the three torques required in an indicating instrument?",["Deflecting torque — moves the pointer in proportion to the quantity.","Controlling torque — opposes deflection and returns the pointer to zero; damping torque — brings the pointer to rest quickly without oscillation."]],
    [2,"A galvanometer of resistance 100 Ω gives full-scale deflection for 2 mA. How can it be converted into a voltmeter of range 0–20 V?",["R<sub>s</sub> = V/I<sub>g</sub> − R<sub>g</sub> = 20/0.002 − 100.","= 9900 Ω connected in series."]],
    [2,"Define sensitivity of a voltmeter. Why should it be high?",["Sensitivity = 1/I<sub>fsd</sub>, in ohm per volt.","High sensitivity means high meter resistance, so the meter draws little current and loading error is small."]],
    [3,"Explain the construction and working of a PMMC instrument.",["A rectangular coil wound on a light aluminium former is pivoted between the poles of a permanent magnet; a soft-iron cylinder makes the field radial; hair springs carry current and provide control; a pointer moves over a scale.","Current in the coil produces a deflecting torque NBAI; the springs produce controlling torque kθ; at equilibrium θ = (NBA/k)I ∝ I, so the scale is uniform.","Eddy currents in the aluminium former provide damping. It measures DC only."]],
    [3,"Compare analog and digital multimeters.",["Analog: pointer and scale, PMMC movement, lower input impedance (sensitivity-dependent), parallax error possible, non-linear ohm scale, no external power needed for V and I.","Digital: numeric LCD display, uses ADC, high input impedance (≈10 MΩ), no parallax, auto-ranging and polarity, better accuracy and resolution.","Digital meters need a battery for all functions; analog meters show trends (slow changes) better."]],
    [5,"With a block diagram, explain the working of a CRO and how voltage and frequency are measured with it.",["Blocks: CRT (electron gun, deflection plates, phosphor screen), vertical amplifier (signal → Y-plates), time-base (sawtooth) generator and horizontal amplifier (→ X-plates), trigger circuit and power supply.","The electron gun produces a focused beam; the signal on the Y-plates deflects it vertically while the sawtooth on the X-plates sweeps it across at a uniform rate and returns it during flyback.","The trigger starts each sweep at the same point of the signal, so the waveform appears stationary.","Voltage: V<sub>pp</sub> = vertical divisions × Volts/div; V<sub>rms</sub> = V<sub>pp</sub>/(2√2).","Frequency: T = horizontal divisions per cycle × Time/div; f = 1/T. Lissajous figures in X-Y mode also give frequency ratio and phase."]],
    [5,"Explain the construction of a CRT with a neat sketch.",["Electron gun: a heater warms the cathode which emits electrons; the control grid (negative) controls the number of electrons and hence brightness.","Focusing and accelerating anodes form an electrostatic lens that accelerates and focuses the beam into a fine spot.","Deflection system: a pair of vertical (Y) plates and a pair of horizontal (X) plates deflect the beam when voltages are applied.","Fluorescent screen: the inner face of the tube is coated with phosphor which glows where the beam strikes; an aquadag (graphite) coating collects secondary electrons.","The whole assembly is in an evacuated glass envelope."]]
  ]
};
