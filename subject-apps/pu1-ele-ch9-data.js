/* BAIO · I PUC Electronics · Chapter 9: Practical Electronic Components, their Specifications and PCB — original content for the BAIO app */
window.SUBJECT_APP = {
  id:"pu1-ele-ch9", subject:"Electronics", cls:'I PUC', ch:9, title:"Practical Electronic Components, their Specifications and PCB",
  premiumKey:"pu1elech9_premium_unlock", codeKey:"ELE-CH9-PU1-PREMIUM", icon:"🛠️",
  eyebrow:"I PUC Electronics (40) · Karnataka DPUE syllabus",
  tabLabels:{"formulas":{"en":"🔤 Formulas & Terms","kn":"🔤 ಸೂತ್ರಗಳು ಮತ್ತು ಪದಗಳು","hi":"🔤 सूत्र और शब्द"},"numericals":{"en":"✍️ Solved Problems","kn":"✍️ ಬಿಡಿಸಿದ ಸಮಸ್ಯೆಗಳು","hi":"✍️ हल किए प्रश्न"},"neet":{"en":"🧠 Concept Check","kn":"🧠 ಪರಿಕಲ್ಪನೆ ಪರೀಕ್ಷೆ","hi":"🧠 कॉन्सेप्ट चेक"},"kcet":{"en":"✏️ Fill-in-the-Blank Drill","kn":"✏️ ಬಿಟ್ಟ ಸ್ಥಳ ತುಂಬಿ","hi":"✏️ रिक्त स्थान अभ्यास"}},
  intro:"Practical components used in electronic equipment: switches, relays, fuses and circuit breakers, connectors and cables, cells and batteries, microphones and loudspeakers, heat sinks, through-hole and surface-mount packages, the breadboard, soldering tools and practice, and printed circuit boards — types, design and fabrication.",

  notes:[
    {t:"Switches", b:[
      "A <b>switch</b> makes or breaks a circuit. <b>Pole</b> = number of separate circuits it controls; <b>throw</b> = number of positions each pole can connect to.",
      "<b>SPST</b> (single pole single throw — simple ON/OFF), <b>SPDT</b> (single pole double throw — change-over), <b>DPST</b>, <b>DPDT</b> (double pole double throw — e.g. motor reversal).",
      "Types by operation: toggle, slide, push-button (push-to-make / push-to-break), rocker, rotary (band selection), DIP switch (on PCBs), micro/limit switch, reed switch (operated by a magnet), touch and membrane switches.",
      "Specifications: current rating, voltage rating, contact resistance, insulation resistance, number of operations (life)."]},
    {t:"Relays", b:[
      "A <b>relay</b> is an electrically operated switch: a small current in the coil energises an electromagnet that pulls an armature and changes over the contacts.",
      "Contacts: COM (common), NO (normally open) and NC (normally closed).",
      "It isolates a low-power control circuit (e.g. a transistor or microcontroller) from a high-power load (lamp, motor, mains appliance).",
      "Specifications: coil voltage (5 V, 12 V), coil resistance, contact current and voltage rating, number of poles, operate/release time.",
      "A diode across the coil (freewheeling diode) protects the driving transistor from back-EMF. <b>Solid-state relays</b> have no moving parts (optocoupler + triac)."]},
    {t:"Fuses and protection", b:[
      "A <b>fuse</b> is a thin wire of low melting point (tin–lead alloy) connected in series; it melts and opens the circuit when the current exceeds its rating, protecting equipment from overload and short circuit.",
      "Types: glass cartridge (fast-blow and slow-blow), ceramic, rewirable kit-kat fuse, blade fuse (automobiles), resettable PTC fuse (polyfuse), thermal fuse.",
      "Specifications: current rating, voltage rating, breaking capacity, blowing characteristic.",
      "<b>MCB</b> (miniature circuit breaker) trips on overload/short circuit and can be reset; <b>ELCB/RCCB</b> trips on earth leakage and protects people from shock."]},
    {t:"Connectors and cables", b:[
      "<b>Connectors</b> join cables to equipment or boards: 2-pin/3-pin mains plugs, banana plugs, crocodile clips, BNC (coaxial, used with CRO/RF), RCA (audio/video), 3.5 mm audio jacks, D-type (DB9, DB25), USB, HDMI, RJ-45 (Ethernet), RJ-11 (telephone), berg strips/headers and IC sockets.",
      "<b>Cables/wires:</b> single-strand and multi-strand copper wire, ribbon cable, shielded cable, <b>coaxial cable</b> (central conductor, dielectric, braided shield — for TV and RF), twisted pair (telephone, LAN), and <b>optical fibre</b> (light signals, very high bandwidth).",
      "Wire size is given by gauge (SWG/AWG): a higher gauge number means a thinner wire. Insulation colours identify phase, neutral and earth."]},
    {t:"Cells and batteries", b:[
      "A <b>cell</b> converts chemical energy into electrical energy; a <b>battery</b> is a group of cells in series/parallel.",
      "<b>Primary cells</b> (not rechargeable): zinc–carbon (1.5 V), alkaline (1.5 V), lithium coin cell (3 V), mercury and silver oxide button cells.",
      "<b>Secondary cells</b> (rechargeable): lead–acid (2 V per cell; 12 V car battery has 6 cells), Ni-Cd (1.2 V), Ni-MH (1.2 V), <b>lithium-ion</b> (3.7 V; used in mobiles and laptops — high energy density, no memory effect).",
      "Specifications: nominal voltage, <b>capacity in ampere-hours (Ah / mAh)</b>, internal resistance, energy density, charge/discharge rate (C-rating), shelf life.",
      "Backup time ≈ capacity/load current; e.g. a 2000 mAh battery supplies 200 mA for about 10 hours.",
      "Cells in series add voltage; in parallel they add capacity at the same voltage."]},
    {t:"Transducers: microphones and loudspeakers", b:[
      "A <b>transducer</b> converts one form of energy into another.",
      "<b>Microphone</b> converts sound into electrical signals: dynamic (moving coil), condenser/electret (capacitor; needs bias), carbon and piezo-electric (crystal) types. Specifications: sensitivity, frequency response, impedance, directivity.",
      "<b>Loudspeaker</b> converts electrical signals into sound. A moving-coil (dynamic) speaker has a voice coil in the field of a permanent magnet attached to a paper cone. Specifications: impedance (4, 8, 16 Ω), power rating, frequency response.",
      "<b>Woofers</b> reproduce low frequencies, <b>tweeters</b> high frequencies, and mid-range speakers the middle band; a crossover network divides the signal. A <b>buzzer</b> (piezo) produces a tone for alarms."]},
    {t:"Packages, heat sinks and breadboard", b:[
      "<b>Through-hole</b> components have leads inserted into drilled holes (axial and radial leads, DIP ICs, TO-92 and TO-220 transistor packages).",
      "<b>SMD (surface-mount devices)</b> are soldered on the surface of the PCB; they are small, light, suitable for automatic assembly and high-density boards (e.g. 0805 resistors, SOIC, QFP packages).",
      "<b>Heat sinks</b> (aluminium with fins) carry heat away from power transistors, regulators and processors; thermal paste improves contact.",
      "A <b>breadboard</b> is a solderless board with internally connected rows (strips) and power rails, used to build and test prototype circuits. A general-purpose PCB (zero/dot board) is used for permanent prototypes."]},
    {t:"Soldering", b:[
      "<b>Soldering</b> joins component leads and wires with molten solder to make a permanent electrical and mechanical joint.",
      "<b>Solder</b>: tin–lead alloy (60/40, melting point ≈ 190 °C) or lead-free (tin–silver–copper). Flux (rosin core) removes oxide and helps the solder flow.",
      "Tools: soldering iron (15–60 W; temperature-controlled station), stand, desoldering pump and wick, wire stripper, nose plier, side cutter, tweezers, magnifier.",
      "Good practice: clean and tin the tip, heat the joint (pad and lead) and then apply solder, keep the joint still while cooling; a good joint is smooth, shiny and concave. A <b>dry (cold) joint</b> is dull and grainy and gives a poor connection.",
      "Safety: use a stand, avoid inhaling fumes, wash hands after handling lead solder, never touch the tip."]},
    {t:"Printed circuit boards", b:[
      "A <b>PCB</b> is an insulating board (laminate) with copper tracks that connect components, replacing point-to-point wiring.",
      "Base materials: phenolic paper (FR-2, cheap) and glass epoxy (FR-4, strong and stable). Copper foil is typically 35 μm thick.",
      "Types: <b>single-sided</b> (tracks on one side), <b>double-sided</b> (both sides, connected by plated-through holes/vias) and <b>multilayer</b> (several layers — computers, mobiles); also rigid, flexible and rigid-flex boards.",
      "<b>Fabrication steps:</b> circuit design and layout (CAD software) → transfer the artwork to the copper-clad board (photo-resist / screen printing / toner transfer) → <b>etching</b> away unwanted copper with <b>ferric chloride</b> (FeCl<sub>3</sub>) solution → removing the resist and cleaning → drilling holes → applying solder mask and component (silk-screen) legend → mounting and soldering components.",
      "Advantages: compact, reliable, low cost in mass production, easy assembly and servicing, uniform quality."]}
  ],

  formulas:[
    ["SPST / SPDT","Single Pole Single Throw / Single Pole Double Throw",""],
    ["DPDT","Double Pole Double Throw","e.g. motor reversal"],
    ["Relay contacts","COM, NO (normally open), NC (normally closed)",""],
    ["Battery backup time","t ≈ capacity (mAh)/load current (mA)",""],
    ["Cells in series","V = nV<sub>cell</sub>;  same capacity",""],
    ["Cells in parallel","same V;  capacity adds",""],
    ["Battery energy","E (Wh) = V × capacity (Ah)",""],
    ["Cell voltages","Zn–C 1.5 V · Lead–acid 2 V · Ni-MH 1.2 V · Li-ion 3.7 V",""],
    ["Solder","Sn 60 / Pb 40;  melts ≈ 190 °C",""],
    ["Etchant","Ferric chloride FeCl<sub>3</sub>",""],
    ["PCB laminates","FR-2 (phenolic paper), FR-4 (glass epoxy)",""],
    ["SMD","Surface Mount Device",""],
    ["MCB / RCCB","Miniature Circuit Breaker / Residual Current Circuit Breaker",""],
    ["BNC / RJ-45","coaxial connector / Ethernet connector",""]
  ],

  numericals:[
    {q:"A 2000 mAh battery powers a device drawing 250 mA. Estimate the backup time.",
     s:["t ≈ 2000/250"], a:"≈ 8 hours"},
    {q:"Find the energy stored in a 3.7 V, 4000 mAh mobile battery in Wh and J.",
     s:["E = 3.7 × 4 = 14.8 Wh","× 3600 = 53280 J"], a:"14.8 Wh ≈ 53.3 kJ"},
    {q:"How many 1.5 V cells in series give 9 V?",
     s:["n = 9/1.5"], a:"6 cells"},
    {q:"Four 1.2 V, 2500 mAh Ni-MH cells are connected in series. Find the battery voltage and capacity.",
     s:["V = 4 × 1.2 = 4.8 V","Capacity unchanged in series: 2500 mAh"], a:"4.8 V; 2500 mAh"},
    {q:"Two identical 3.7 V, 2000 mAh Li-ion cells are connected in parallel. Find the voltage and capacity.",
     s:["Voltage stays 3.7 V","Capacity = 4000 mAh"], a:"3.7 V; 4000 mAh"},
    {q:"A 12 V car battery has a capacity of 40 Ah. How long can it supply a 60 W lamp (ideal)?",
     s:["I = 60/12 = 5 A","t = 40/5"], a:"8 hours"},
    {q:"A 230 V, 1000 W heater is protected by a fuse. Which fuse rating (3 A, 5 A or 10 A) is suitable?",
     s:["I = P/V = 1000/230 ≈ 4.35 A","Choose the next higher rating"], a:"5 A"},
    {q:"A 12 V relay coil has resistance 400 Ω. Find the coil current.",
     s:["I = 12/400"], a:"30 mA"},
    {q:"An 8 Ω loudspeaker receives 4 V RMS. Find the power delivered.",
     s:["P = V<sup>2</sup>/R = 16/8"], a:"2 W"},
    {q:"A 12 V lead–acid battery is made of how many cells?",
     s:["12/2"], a:"6 cells"},
    {q:"A power transistor dissipates 10 W and the heat sink plus mounting has a thermal resistance of 5 °C/W. Estimate the temperature rise above ambient.",
     s:["ΔT = P × θ = 10 × 5"], a:"50 °C"}
  ],

  mcq:[
    ["A switch that controls one circuit and has one ON position is","SPST|SPDT|DPST|DPDT",0,"Single pole single throw."],
    ["A switch commonly used to reverse a DC motor is","SPST|push-button|reed switch|DPDT",3,"Swaps polarity."],
    ["A reed switch is operated by a","light|heat|magnet|sound",2,"Magnetic reeds."],
    ["A relay is an","amplifier|electrically operated switch|rectifier|transducer only",1,"Electromagnet moves contacts."],
    ["In a relay, the contact that is connected when the coil is not energised is","NO|NC|COM only|coil",1,"Normally closed."],
    ["A fuse is connected in","series with the load|parallel with the load|series with the earth wire only|parallel with the supply",0,"Carries the load current."],
    ["A fuse wire has a","high melting point|high resistance always|zero resistance|low melting point",3,"Melts on overcurrent."],
    ["A device that protects people from earth-leakage shock is the","fuse|relay|RCCB/ELCB|MCB only",2,"Residual current."],
    ["A BNC connector is used with","mains power|USB devices|coaxial cables|optical fibre",2,"Bayonet coaxial."],
    ["The connector used for Ethernet networking is","RJ-11|RJ-45|BNC|DB-9",1,"LAN."],
    ["Optical fibre carries signals in the form of","light|current|sound|radio waves only",0,"Total internal reflection."],
    ["A rechargeable cell is called a","primary cell|dry cell only|fuel cell|secondary cell",3,"Can be recharged."],
    ["The nominal voltage of a lithium-ion cell is","1.5 V|2 V|1.2 V|3.7 V",3,"Standard."],
    ["Battery capacity is expressed in","mW|mV|mAh|mΩ",2,"Charge."],
    ["A microphone converts","electrical signals into sound|sound into electrical signals|light into current|heat into sound",1,"Input transducer."],
    ["A tweeter reproduces","high frequencies|low frequencies|DC|only speech",0,"Small speaker."],
    ["SMD stands for","surface mount device|single mode diode|standard metal device|silicon mounted diode",0,"Surface mount."],
    ["The common solder alloy is","copper–zinc|iron–nickel|silver–gold|tin–lead 60/40",3,"Low melting point."],
    ["Unwanted copper is removed from a PCB by etching with","sodium chloride|sulphuric acid only|ferric chloride|distilled water",2,"FeCl<sub>3</sub>."],
    ["PCBs used in mobiles and computers are usually","single-sided|multilayer|wire-wrapped|breadboards",1,"High density."]
  ],

  neet:[
    ["Why is a relay used between a microcontroller and a mains appliance?","It amplifies the mains voltage|It isolates the low-power control circuit from the high-power load|It converts AC to DC|It acts as a fuse",1,"Electrical isolation."],
    ["Why is a diode connected across a relay coil?","To suppress the back-EMF when the coil is switched off|To increase the coil current|To make the relay AC operated|To light up an indicator",0,"Protects the transistor."],
    ["A slow-blow fuse is used for loads that","draw very small current|work only on DC|never overload|draw a high inrush current at switch-on",3,"Motors, transformers."],
    ["Why is coaxial cable used for TV and RF signals?","It is cheapest|It carries only DC|Its shield reduces interference and radiation losses|It is flexible only",2,"Shielded."],
    ["A higher wire gauge number (SWG) means","a thicker wire|more insulation|a thinner wire|more strands",2,"Inverse."],
    ["Why is flux used in soldering?","To cool the joint|To remove oxide and help solder flow|To increase resistance|To colour the joint",1,"Cleaner joint."],
    ["A dry (cold) solder joint looks","dull and grainy|smooth and shiny|concave and bright|silver and flat",0,"Poor wetting."],
    ["Double-sided PCBs connect the two sides through","jumper wires only|the solder mask|the silk screen|plated-through holes (vias)",3,"Vias."],
    ["The advantage of SMD components is","easier hand soldering|bigger leads|higher power for same size|small size and suitability for automatic assembly",3,"Compact."],
    ["Cells are connected in parallel to","increase the voltage|reduce the capacity|increase the capacity at the same voltage|change AC to DC",2,"Capacities add."],
    ["A heat sink is used with a power transistor to","increase its gain|prevent overheating|reduce its voltage|filter noise",1,"Dissipates heat."],
    ["An electret microphone needs","a DC bias supply|no power|a magnet|AC supply only",0,"Built-in FET."]
  ],

  kcet:[
    ["The number of circuits a switch controls is the number of ____.","throws|contacts|poles|positions",2,"Pole."],
    ["An electrically operated switch using an electromagnet is a ____.","fuse|relay|transformer|rheostat",1,"Relay."],
    ["A protective device that melts on overcurrent is a ____.","fuse|relay|switch|varistor",0,"Fuse."],
    ["A circuit breaker that can be reset after tripping is an ____.","fuse|relay|thermistor|MCB",3,"Miniature circuit breaker."],
    ["A cable with a central conductor surrounded by a braided shield is a ____ cable.","ribbon|twisted pair|optical|coaxial",3,"Coax."],
    ["Cells that cannot be recharged are called ____ cells.","secondary|solar|primary|fuel",2,"Single use."],
    ["One cell of a lead–acid battery gives about ____ V.","1.5|2|3.7|1.2",1,"Lead–acid."],
    ["A device that converts one form of energy into another is a ____.","transducer|transistor|transformer|thermistor",0,"Definition."],
    ["A speaker that reproduces low frequencies is a ____.","woofer|tweeter|buzzer|microphone",0,"Large cone."],
    ["A solderless board used for prototyping is a ____.","PCB|heat sink|chassis|breadboard",3,"Plug-in."],
    ["The chemical used for etching PCBs is ____.","copper sulphate|sodium hydroxide|ferric chloride|ammonia",2,"FeCl<sub>3</sub>."],
    ["The glass-epoxy PCB laminate is designated ____.","FR-2|FR-4|CEM-1 only|PTFE",1,"Fire retardant 4."]
  ],

  board:[
    [1,"Expand SPDT.",["Single Pole Double Throw."]],
    [1,"What is the function of a fuse?",["It protects a circuit from overcurrent/short circuit by melting and opening the circuit when the current exceeds its rating."]],
    [1,"Name the chemical used for etching a PCB.",["Ferric chloride (FeCl<sub>3</sub>)."]],
    [2,"Distinguish between primary and secondary cells with one example each.",["Primary cells cannot be recharged after discharge — zinc–carbon or alkaline cell.","Secondary cells can be recharged many times — lead–acid, Ni-MH or lithium-ion cell."]],
    [2,"What is a relay? Mention its contacts.",["A relay is an electrically operated switch in which a coil (electromagnet) moves an armature to change over contacts.","Contacts: COM (common), NO (normally open), NC (normally closed)."]],
    [2,"Mention any four specifications of a battery.",["Nominal voltage; capacity (Ah/mAh).","Internal resistance; charge/discharge rate, energy density or shelf life."]],
    [3,"Explain the construction and working of a moving-coil loudspeaker.",["A voice coil is fixed to the apex of a paper/plastic cone and placed in the annular gap of a permanent magnet; the cone is held by a flexible suspension (spider and surround).","When audio current flows in the coil, the force F = BIl on it varies with the signal, moving the coil and cone back and forth.","The cone pushes the air, producing sound waves that follow the electrical signal; specifications are impedance (4/8 Ω), power and frequency response."]],
    [3,"What are the steps for good soldering? What is a dry joint?",["Clean the parts and tin the iron tip; heat both the pad and the lead together for a second or two.","Apply rosin-cored solder to the joint (not to the tip), let it flow, remove the solder and then the iron, and keep the joint still while it cools.","A dry joint is a dull, grainy joint where the solder has not wetted the surfaces properly, giving a poor or intermittent connection."]],
    [5,"What is a PCB? Explain the types of PCBs and the steps in the fabrication of a single-sided PCB.",["A PCB is an insulating laminate (FR-2/FR-4) with copper tracks that interconnect electronic components, replacing wiring.","Types: single-sided, double-sided (with plated-through holes), multilayer; also rigid, flexible and rigid-flex.","Steps: (1) prepare the circuit layout (manually or with CAD); (2) clean the copper-clad board and transfer the artwork using photo-resist, screen printing or toner transfer.","(3) Etch the board in ferric chloride solution to remove unwanted copper; (4) remove the resist, wash and dry; (5) drill holes for component leads.","(6) Apply solder mask and component legend; (7) mount and solder components and test. Advantages: compact, reliable, cheap in mass production, easy servicing."]],
    [5,"Write short notes on (a) switches (b) fuses (c) connectors.",["(a) Switches make or break circuits; classified by poles and throws (SPST, SPDT, DPST, DPDT) and by operation (toggle, slide, push-button, rotary, DIP, reed, micro); rated for current and voltage.","(b) Fuses are low-melting-point wires in series that melt on overcurrent; types — glass cartridge (fast/slow-blow), ceramic, rewirable, blade, resettable PTC; rated for current, voltage and breaking capacity. MCBs and RCCBs are resettable alternatives.","(c) Connectors join cables to equipment or boards: mains plugs, banana plugs, crocodile clips, BNC (coaxial), RCA and 3.5 mm audio jacks, D-type, USB, HDMI, RJ-45/RJ-11, berg headers and IC sockets.","They should have low contact resistance, firm grip and proper insulation.","Correct selection of switches, fuses and connectors ensures safety and reliable operation of equipment."]]
  ]
};
