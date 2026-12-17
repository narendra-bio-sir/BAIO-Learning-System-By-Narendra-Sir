/* BAIO · I PUC Electronics · Chapter 1: Introduction to Electronics — original content for the BAIO app */
window.SUBJECT_APP = {
  id:'pu1-ele-ch1', subject:'Electronics', cls:'I PUC', ch:1, title:'Introduction to Electronics',
  premiumKey:'pu1elech1_premium_unlock', codeKey:'ELE-CH1-PU1-PREMIUM', icon:'🔌',
  eyebrow:'I PUC Electronics (40) · Board exam aligned',
  tabLabels:{ formulas:{en:'🔤 Abbreviations & Terms', kn:'🔤 ಸಂಕ್ಷಿಪ್ತ ರೂಪಗಳು', hi:'🔤 संक्षिप्त रूप और शब्द'},
              numericals:{en:'🕰️ Timeline Q&A', kn:'🕰️ ಕಾಲರೇಖೆ ಪ್ರಶ್ನೋತ್ತರ', hi:'🕰️ समयरेखा प्रश्नोत्तर'},
              neet:{en:'🧠 Concept Check', kn:'🧠 ಪರಿಕಲ್ಪನೆ ಪರೀಕ್ಷೆ', hi:'🧠 कॉन्सेप्ट चेक'},
              kcet:{en:'✏️ Fill-in-the-Blank Drill', kn:'✏️ ಬಿಟ್ಟ ಸ್ಥಳ ತುಂಬಿ', hi:'✏️ रिक्त स्थान अभ्यास'} },
  intro:'Where electronics came from and where it is used: the inventions from the vacuum diode to the microprocessor, why semiconductor devices replaced vacuum tubes, the abbreviations every paper asks, and the uses of electronics in communication, medicine, defence, industry and the home.',

  notes:[
    {t:'What is electronics?', b:[
      '<b>Electronics</b> is the branch of science and engineering that deals with the <b>controlled flow of electrons</b> (or other charge carriers) through vacuum, gases and semiconductors, and with the devices and circuits built on it.',
      'The word comes from <b>electron</b>, the negatively charged particle discovered by <b>J. J. Thomson in 1897</b>.',
      '<b>Electrical engineering</b> mainly deals with generating, transmitting and using electrical <i>energy</i> (large currents, motors, power lines). <b>Electronics</b> deals with controlling small currents and voltages (<i>signals</i>) to carry and process <i>information</i>.',
      'An electronic circuit is a group of components (resistors, capacitors, diodes, transistors, ICs…) connected on a board to do a job such as rectifying, amplifying, switching or counting.']},
    {t:'The vacuum tube era', b:[
      '<b>1883 – Edison effect:</b> Thomas Alva Edison saw that a current flows from a heated filament to a nearby metal plate in vacuum. This is <b>thermionic emission</b>, the emission of electrons from a heated metal.',
      '<b>1904 – Vacuum diode:</b> John Ambrose <b>Fleming</b> made the two-electrode valve (cathode and anode), called the <b>Fleming valve</b>. It conducts in one direction only, so it works as a rectifier and a radio detector.',
      '<b>1906 – Triode:</b> <b>Lee de Forest</b> added a third electrode, the <b>control grid</b>, between cathode and anode. The <b>Audion (triode)</b> was the first device that could <b>amplify</b> a signal.',
      'Vacuum tubes made radio, television, long-distance telephony, RADAR and the first electronic computers possible. ENIAC (1946) used about 18,000 vacuum tubes and filled a large room.',
      'Drawbacks: bulky, fragile glass, need a heated filament (warm-up time, high power, heat), high operating voltages and a short life.']},
    {t:'The semiconductor era', b:[
      '<b>1947 – Transistor:</b> <b>John Bardeen, Walter Brattain and William Shockley</b> at <b>Bell Laboratories</b> invented the point-contact transistor. They shared the Nobel Prize in Physics in 1956.',
      '<b>Junction transistor (BJT):</b> proposed by <b>William Shockley</b> (1948) and made practical in 1951. "Bipolar" means both electrons and holes carry the current.',
      '<b>FET:</b> a transistor in which an electric field controls the current and only one type of carrier flows (unipolar). <b>JFET</b> theory was given by <b>William Shockley (1952)</b>.',
      '<b>MOSFET (1959):</b> invented by <b>Mohamed Atalla and Dawon Kahng</b> at Bell Labs. Today it is the most widely made device in the world: every phone and computer chip uses billions of MOSFETs.',
      'Power devices followed: <b>SCR</b> (1957), <b>TRIAC</b>, <b>IGBT</b>. They switch large currents in motor drives, inverters and induction cookers.']},
    {t:'Integrated circuits and microprocessors', b:[
      'An <b>integrated circuit (IC)</b> is a complete circuit (transistors, diodes, resistors, capacitors and connections) made on a single small chip of semiconductor, usually silicon.',
      '<b>1958:</b> <b>Jack Kilby</b> of Texas Instruments built the first IC (on germanium). He received the Nobel Prize in Physics in 2000. <b>1959:</b> <b>Robert Noyce</b> of Fairchild made the practical silicon (planar) IC.',
      '<b>Scale of integration</b> (gates per chip): <b>SSI</b> fewer than 12 · <b>MSI</b> 12 – 99 · <b>LSI</b> 100 – 9,999 · <b>VLSI</b> 10,000 – 99,999 · <b>ULSI</b> 100,000 and more.',
      '<b>1965 – Moore\'s law:</b> Gordon Moore observed that the number of transistors on a chip doubles about every two years.',
      '<b>1971 – Microprocessor:</b> <b>Intel 4004</b>, the first single-chip microprocessor (4-bit, about 2,300 transistors), designed by Ted Hoff, Federico Faggin and Stanley Mazor.',
      'ICs made electronics small, cheap, reliable and low-power, which led to calculators, personal computers, mobile phones and smart devices.']},
    {t:'Why semiconductor devices replaced vacuum tubes', b:[
      '<b>Small size and light weight</b>: a transistor is a tiny fraction of a tube\'s size; millions fit on one IC.',
      '<b>No heater</b>: no filament to heat, so <b>no warm-up time</b>, much <b>less power</b> and less heat.',
      '<b>Low operating voltage</b>: work on a few volts (batteries), while tubes need hundreds of volts.',
      '<b>Rugged and reliable</b>: solid devices are shock-proof and have a very long life; a tube\'s glass can break and its filament burns out.',
      '<b>Cheap</b> in mass production, and can be <b>integrated</b> into ICs.',
      'Limitations of semiconductors: sensitive to temperature, and damaged by overload. Tubes are still used where very high power or frequency is needed, e.g. the <b>magnetron</b> in a microwave oven and some radio transmitters.']},
    {t:'Basic terms: components and signals', b:[
      '<b>Active components</b> can control the flow of current or amplify/switch a signal; they need an external power source to do so. Examples: diode, transistor, SCR, IC.',
      '<b>Passive components</b> cannot amplify; they only oppose, store or transfer energy. Examples: resistor (R), capacitor (C), inductor (L), transformer.',
      'An <b>analog signal</b> varies continuously with time (e.g. microphone output, temperature). A <b>digital signal</b> has only discrete levels, usually two: 0 (LOW) and 1 (HIGH).',
      'Analog electronics: amplifiers, oscillators, power supplies. Digital electronics: logic gates, counters, memories, microprocessors.']},
    {t:'Applications of electronics', b:[
      '<b>Communication:</b> mobile phones, radio, TV broadcasting, satellite links, internet, optical fibre, GPS.',
      '<b>Entertainment:</b> television, music systems, cameras, video games, cinema projection.',
      '<b>Medicine:</b> ECG, EEG, X-ray, CT and MRI scanners, ultrasound (sonography), pacemakers, hearing aids, patient monitors.',
      '<b>Defence:</b> RADAR, missile guidance, night-vision devices, secure communication, drones, electronic warfare.',
      '<b>Industry:</b> automation with PLCs and robots, process control, CNC machines, induction heating, electronic welding.',
      '<b>Instrumentation:</b> multimeters, CRO/oscilloscopes, digital sensors and measuring instruments.',
      '<b>Home and daily life:</b> washing machine, microwave oven, refrigerator, induction cooktop, AC, LED lighting, remote controls, ATMs, smart cards.',
      '<b>Transport and space:</b> engine control units, ABS and airbags in cars, railway signalling, satellites and space probes.']}
  ],

  formulas:[
    ['<b>BJT</b>','Bipolar Junction Transistor','current carried by both electrons and holes'],
    ['<b>FET</b>','Field Effect Transistor','unipolar; current controlled by an electric field'],
    ['<b>JFET</b>','Junction Field Effect Transistor',''],
    ['<b>MOSFET</b>','Metal Oxide Semiconductor Field Effect Transistor','basic device of modern ICs'],
    ['<b>CMOS</b>','Complementary Metal Oxide Semiconductor','low-power logic family'],
    ['<b>TTL</b>','Transistor – Transistor Logic','logic family using BJTs'],
    ['<b>IC</b>','Integrated Circuit','complete circuit on one chip'],
    ['<b>SCR</b>','Silicon Controlled Rectifier','power switching device'],
    ['<b>IGBT</b>','Insulated Gate Bipolar Transistor','power device in inverters and EV drives'],
    ['<b>OP-AMP</b>','Operational Amplifier','high-gain amplifier IC'],
    ['<b>UJT</b>','Uni-Junction Transistor','used in timing / trigger circuits'],
    ['<b>DIAC</b>','Diode for Alternating Current','triggers a TRIAC'],
    ['<b>TRIAC</b>','Triode for Alternating Current','AC switch (fan regulators, dimmers)'],
    ['<b>LED</b>','Light Emitting Diode',''],
    ['<b>LCD</b>','Liquid Crystal Display',''],
    ['<b>SSI / MSI / LSI</b>','Small / Medium / Large Scale Integration','&lt;12 · 12–99 · 100–9,999 gates'],
    ['<b>VLSI / ULSI</b>','Very Large / Ultra Large Scale Integration','10,000–99,999 · ≥100,000 gates'],
    ['<b>RADAR</b>','Radio Detection And Ranging','defence, weather, air traffic'],
    ['<b>CRO</b>','Cathode Ray Oscilloscope','displays waveforms'],
    ['<b>PCB</b>','Printed Circuit Board','board that holds and connects components']
  ],

  numericals:[
    {q:'Who discovered the electron, and in which year?', s:['While studying cathode rays, J. J. Thomson showed that they are streams of tiny, negatively charged particles.','These particles were named electrons, and electronics is named after them.'], a:'J. J. Thomson, 1897'},
    {q:'What is the Edison effect? Who observed it and when?', s:['Thomas Alva Edison noticed (1883) a current between a heated filament and a separate plate inside an evacuated bulb.','The heated metal gives out electrons: thermionic emission. Vacuum tubes work on this principle.'], a:'Thermionic emission, observed by Edison in 1883'},
    {q:'Who invented the vacuum diode? What was it used for?', s:['John Ambrose Fleming (1904) built a two-electrode valve: a heated cathode and a plate (anode).','Current flows only from cathode to anode, so it was used as a rectifier and as a detector in radio receivers.'], a:'J. A. Fleming, 1904 (Fleming valve)'},
    {q:'Who invented the triode, and what new property did it have?', s:['Lee de Forest (1906) added a control grid between cathode and anode (the Audion).','A small voltage on the grid controls a large anode current, so the triode can amplify.'], a:'Lee de Forest, 1906; the first amplifying device'},
    {q:'Name the inventors of the transistor, the place and the year.', s:['The point-contact transistor was made at Bell Laboratories, USA.','The inventors received the 1956 Nobel Prize in Physics.'], a:'Bardeen, Brattain and Shockley; Bell Labs; 1947'},
    {q:'Who is linked with the junction transistor (BJT) and the JFET?', s:['William Shockley proposed the junction transistor in 1948; it became practical in 1951.','He also gave the theory of the junction field effect transistor in 1952.'], a:'William Shockley'},
    {q:'Who invented the integrated circuit?', s:['Jack Kilby of Texas Instruments made the first IC in 1958 (Nobel Prize, 2000).','Robert Noyce of Fairchild made the practical silicon planar IC in 1959.'], a:'Jack Kilby (1958); Robert Noyce (1959)'},
    {q:'Who invented the MOSFET, and when?', s:['Mohamed Atalla and Dawon Kahng made the first working MOSFET at Bell Labs.','It is now the most manufactured device in history.'], a:'Atalla and Kahng, 1959'},
    {q:'Name the first microprocessor and its year.', s:['Intel 4004: a 4-bit processor on a single chip with about 2,300 transistors.','Designed by Ted Hoff, Federico Faggin and Stanley Mazor.'], a:'Intel 4004, 1971'},
    {q:'State Moore\'s law.', s:['Gordon Moore (1965) observed the growth of transistors on a chip.','The number of transistors on a chip doubles about every two years.'], a:'Transistor count doubles about every 2 years'},
    {q:'Arrange in order of invention: IC, triode, microprocessor, transistor, vacuum diode.', s:['Vacuum diode 1904 → triode 1906 → transistor 1947 → IC 1958 → microprocessor 1971.'], a:'Vacuum diode, triode, transistor, IC, microprocessor'},
    {q:'An IC has 2,500 logic gates. Which scale of integration is it?', s:['SSI < 12, MSI 12–99, LSI 100–9,999, VLSI 10,000–99,999 gates.','2,500 lies between 100 and 9,999.'], a:'LSI (Large Scale Integration)'}
  ],

  mcq:[
    ['Electronics deals mainly with the controlled flow of','protons|neutrons|electrons|ions only in liquids',2,'Electronics is named after the electron, whose flow is controlled in vacuum, gas or semiconductors.'],
    ['The electron was discovered by','Thomas Edison|J. J. Thomson|J. A. Fleming|Lee de Forest',1,'J. J. Thomson discovered the electron in 1897.'],
    ['The emission of electrons from a heated metal is called','photoelectric emission|field emission|thermionic emission|secondary emission',2,'Thermionic emission; it was first seen as the Edison effect (1883).'],
    ['The vacuum diode was invented by','Lee de Forest|J. A. Fleming|William Shockley|Jack Kilby',1,'Fleming valve, 1904.'],
    ['The first device that could amplify a signal was the','vacuum diode|triode|resistor|transformer',1,'Lee de Forest\'s triode (1906) amplifies using its control grid.'],
    ['The transistor was invented in','1904|1936|1947|1971',2,'At Bell Labs in 1947.'],
    ['Which of these is NOT an inventor of the transistor?','John Bardeen|Walter Brattain|William Shockley|Jack Kilby',3,'Jack Kilby invented the integrated circuit (1958).'],
    ['The first integrated circuit was made by','Robert Noyce|Jack Kilby|Gordon Moore|Ted Hoff',1,'Jack Kilby, Texas Instruments, 1958.'],
    ['The first microprocessor was','Intel 8085|Intel 4004|Intel 8086|Pentium',1,'Intel 4004, 1971, 4-bit.'],
    ['MOSFET stands for','Metal Oxide Semiconductor Field Effect Transistor|Metal Oxide Silicon Fast Emitter Transistor|Multiple Output Semiconductor FET|Metal Ohmic Semiconductor FET',0,'Metal Oxide Semiconductor Field Effect Transistor.'],
    ['In a BJT the current is carried by','electrons only|holes only|both electrons and holes|ions',2,'Bipolar: two types of carriers.'],
    ['An IC with 50,000 gates is an example of','SSI|MSI|LSI|VLSI',3,'VLSI: 10,000 – 99,999 gates.'],
    ['Which is a passive component?','Transistor|Diode|Capacitor|SCR',2,'Resistors, capacitors and inductors cannot amplify; they are passive.'],
    ['Which is an active component?','Resistor|Inductor|Transistor|Transformer',2,'A transistor can amplify and switch.'],
    ['A signal that varies continuously with time is','digital|analog|binary|discrete',1,'Analog signals are continuous.'],
    ['Semiconductor devices are preferred over vacuum tubes because they','need a heated filament|are bulky|need no warm-up time|need very high voltage',2,'No heater, so no warm-up and less power.'],
    ['RADAR is used mainly in','entertainment|defence and navigation|agriculture|cooking',1,'Radio Detection And Ranging: aircraft, ships, missiles, weather.'],
    ['ECG and pacemakers are applications of electronics in','industry|medicine|defence|entertainment',1,'Medical electronics.'],
    ['TRIAC stands for','Triode for Alternating Current|Transistor for AC|Triple AC|Tri-electrode Amplifier Circuit',0,'Triode for Alternating Current; used in fan regulators and light dimmers.'],
    ['A device still using vacuum-tube principles in the home is the','LED bulb|magnetron of a microwave oven|mobile phone|calculator',1,'The magnetron is a vacuum tube that produces microwaves.']
  ],

  neet:[
    ['Electronics differs from electrical engineering because electronics mainly','generates large power|controls small signals to process information|transmits power over long distances|works only with AC',1,'Electrical: energy. Electronics: information-carrying signals.'],
    ['The control grid in a triode is placed','outside the glass bulb|between cathode and anode|behind the anode|inside the filament',1,'A small grid voltage controls the large anode current.'],
    ['Why can a vacuum diode be used as a rectifier?','It amplifies AC|It conducts in only one direction|It stores charge|It produces light',1,'Electrons flow only from the heated cathode to the anode.'],
    ['Which change made computers small enough for a desk?','Triode to diode|Vacuum tubes to transistors and ICs|AC to DC|Copper to aluminium wires',1,'ENIAC used ~18,000 tubes; ICs put thousands of transistors on one chip.'],
    ['In a FET the current is controlled by','a base current|an electric field (gate voltage)|a magnetic field|light',1,'Field Effect Transistor: gate voltage creates a field that controls the channel.'],
    ['Which is a limitation of semiconductor devices compared with vacuum tubes?','They need warm-up time|They are sensitive to temperature|They are heavier|They need high voltage',1,'Semiconductor properties change with temperature; overloads damage them.'],
    ['According to Moore\'s law, a chip with 1 million transistors would, after about 4 years, have about','1 million|2 million|4 million|8 million',2,'Doubling every 2 years: 1 → 2 → 4 million.'],
    ['An automatic washing machine uses electronics mainly for','producing light|control and timing of wash cycles|generating electricity|cooling only',1,'A microcontroller senses and controls each cycle.'],
    ['Logic gates, counters and memories belong to','analog electronics|digital electronics|power electronics only|vacuum tube circuits',1,'They work with two levels, 0 and 1.'],
    ['IGBT is commonly used in','hearing aids|inverters and electric-vehicle motor drives|LED displays|wrist watches',1,'It switches large currents efficiently.']
  ],

  kcet:[
    ['The Edison effect was observed in the year ____.','1883|1897|1904|1947',0,'Thomas Edison, 1883.'],
    ['The three-electrode vacuum tube is called a ____.','diode|triode|tetrode|pentode',1,'Cathode, grid and anode.'],
    ['The transistor was invented at ____.','Texas Instruments|Bell Laboratories|Intel|Fairchild',1,'Bell Labs, USA, 1947.'],
    ['Jack Kilby received the Nobel Prize in Physics in the year ____.','1956|1971|2000|2010',2,'In 2000, for his part in inventing the IC.'],
    ['The first microprocessor, Intel 4004, was a ____-bit processor.','4|8|16|32',0,'4-bit, 1971.'],
    ['TTL stands for transistor–transistor ____.','link|logic|level|loop',1,'Transistor–Transistor Logic.'],
    ['SCR stands for silicon controlled ____.','resistor|rectifier|regulator|relay',1,'Silicon Controlled Rectifier.'],
    ['ULSI chips contain ____ gates or more.','1,000|10,000|100,000|10,00,000',2,'ULSI: 100,000 and above.'],
    ['The MOSFET was invented by Atalla and ____.','Kahng|Kilby|Noyce|Moore',0,'Mohamed Atalla and Dawon Kahng, 1959.'],
    ['A digital signal usually has ____ levels.','one|two|ten|infinite',1,'0 (LOW) and 1 (HIGH).']
  ],

  board:[
    [1,'What is electronics?',['Electronics is the branch of science and engineering that deals with the controlled flow of electrons through vacuum, gas or semiconductors, and with the devices that use it.']],
    [1,'Who invented the integrated circuit?',['Jack Kilby (Texas Instruments, 1958).']],
    [1,'Expand MOSFET.',['Metal Oxide Semiconductor Field Effect Transistor.']],
    [1,'Who invented the triode?',['Lee de Forest (1906).']],
    [1,'Name the first microprocessor.',['Intel 4004 (1971).']],
    [2,'Name the inventors of (i) the vacuum diode (ii) the transistor.',['(i) Vacuum diode: John Ambrose Fleming (1904).','(ii) Transistor: John Bardeen, Walter Brattain and William Shockley, Bell Labs (1947).']],
    [2,'Expand (i) TTL (ii) IGBT (iii) OP-AMP (iv) SCR.',['(i) Transistor–Transistor Logic','(ii) Insulated Gate Bipolar Transistor','(iii) Operational Amplifier','(iv) Silicon Controlled Rectifier']],
    [2,'Give two differences between active and passive components, with examples.',['Active components can control current and amplify or switch a signal (need external power), e.g. transistor, diode, IC.','Passive components cannot amplify; they only oppose, store or transfer energy, e.g. resistor, capacitor, inductor.']],
    [2,'Mention any two applications of electronics in medicine.',['ECG / EEG machines record the electrical activity of the heart and brain.','Pacemakers, hearing aids, ultrasound, CT and MRI scanners.']],
    [2,'Mention any two applications of electronics in defence.',['RADAR to detect aircraft, ships and missiles.','Missile guidance, night-vision devices and secure communication.']],
    [3,'Why are semiconductor devices preferred over vacuum tube devices? Give any three reasons.',['Small size and light weight; many can be put on one IC.','No heated filament: no warm-up time, low power consumption and less heat.','Work at low voltages, are rugged (shock-proof), reliable, long-lasting and cheap in mass production.']],
    [3,'Mention the scales of integration of ICs with the number of gates in each.',['SSI: fewer than 12 gates; MSI: 12–99 gates.','LSI: 100–9,999 gates; VLSI: 10,000–99,999 gates.','ULSI: 100,000 gates or more.']],
    [3,'Write a short note on the impact of electronics on daily life.',['Communication: mobile phones, internet, TV and radio connect people everywhere.','Home: washing machines, microwave ovens, induction cooktops, LED lights and remote controls make work easier.','Health, transport and banking: medical equipment, vehicle electronics, GPS, ATMs and smart cards.']]
  ]
};
