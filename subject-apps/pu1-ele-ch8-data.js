/* BAIO · I PUC Electronics · Chapter 8: Introduction to Digital Electronics — original content for the BAIO app */
window.SUBJECT_APP = {
  id:"pu1-ele-ch8", subject:"Electronics", cls:'I PUC', ch:8, title:"Introduction to Digital Electronics",
  premiumKey:"pu1elech8_premium_unlock", codeKey:"ELE-CH8-PU1-PREMIUM", icon:"💻",
  eyebrow:"I PUC Electronics (40) · Karnataka DPUE syllabus",
  tabLabels:{"formulas":{"en":"🔤 Formulas & Terms","kn":"🔤 ಸೂತ್ರಗಳು ಮತ್ತು ಪದಗಳು","hi":"🔤 सूत्र और शब्द"},"numericals":{"en":"✍️ Solved Problems","kn":"✍️ ಬಿಡಿಸಿದ ಸಮಸ್ಯೆಗಳು","hi":"✍️ हल किए प्रश्न"},"neet":{"en":"🧠 Concept Check","kn":"🧠 ಪರಿಕಲ್ಪನೆ ಪರೀಕ್ಷೆ","hi":"🧠 कॉन्सेप्ट चेक"},"kcet":{"en":"✏️ Fill-in-the-Blank Drill","kn":"✏️ ಬಿಟ್ಟ ಸ್ಥಳ ತುಂಬಿ","hi":"✏️ रिक्त स्थान अभ्यास"}},
  intro:"Analog and digital signals; number systems (decimal, binary, octal and hexadecimal) and conversions between them; binary arithmetic and 1’s and 2’s complements; codes (BCD, Gray, Excess-3, ASCII); logic gates and their truth tables; universal gates; Boolean algebra, De Morgan’s theorems and simplification; and the half adder and full adder.",

  notes:[
    {t:"Analog and digital", b:[
      "An <b>analog signal</b> varies continuously with time and can take any value (e.g. a microphone output). A <b>digital signal</b> has only discrete levels — usually two: <b>HIGH (1)</b> and <b>LOW (0)</b>.",
      "In positive logic, 1 = high voltage (e.g. +5 V) and 0 = low voltage (0 V).",
      "Advantages of digital systems: less affected by noise, easy to store and process, high accuracy, programmable, easy to design with ICs.",
      "One binary digit is a <b>bit</b>; 4 bits = a <b>nibble</b>; 8 bits = a <b>byte</b>. The leftmost bit is the MSB, the rightmost the LSB."]},
    {t:"Number systems", b:[
      "<b>Decimal</b> (base 10): digits 0–9. <b>Binary</b> (base 2): 0, 1. <b>Octal</b> (base 8): 0–7. <b>Hexadecimal</b> (base 16): 0–9 and A–F (A = 10 … F = 15).",
      "Each digit has a <b>place value</b> = digit × base<sup>position</sup>. Example: 1011<sub>2</sub> = 8 + 0 + 2 + 1 = 11<sub>10</sub>.",
      "Decimal → binary: divide repeatedly by 2 and read the remainders from bottom to top. Fractions: multiply by 2 and read the integer parts from top to bottom.",
      "Binary → octal: group bits in threes from the binary point. Binary → hex: group bits in fours. Example: 11010110<sub>2</sub> = 326<sub>8</sub> = D6<sub>16</sub>.",
      "Decimal → octal / hex: repeated division by 8 / 16."]},
    {t:"Binary arithmetic and complements", b:[
      "<b>Addition rules:</b> 0 + 0 = 0; 0 + 1 = 1; 1 + 0 = 1; 1 + 1 = 10 (sum 0, carry 1); 1 + 1 + 1 = 11.",
      "<b>Subtraction rules:</b> 0 − 0 = 0; 1 − 0 = 1; 1 − 1 = 0; 0 − 1 = 1 with a borrow of 1.",
      "Multiplication: 0 × 0 = 0, 0 × 1 = 0, 1 × 1 = 1 (shift and add).",
      "<b>1’s complement:</b> invert every bit (0 ↔ 1). <b>2’s complement</b> = 1’s complement + 1.",
      "Subtraction by 2’s complement: A − B = A + (2’s complement of B); if there is a final carry, discard it (result positive); if not, the result is negative and in 2’s complement form.",
      "Signed numbers: the MSB is the sign bit (0 = +, 1 = −)."]},
    {t:"Codes", b:[
      "<b>BCD (8421 code):</b> each decimal digit is written as its 4-bit binary: 59 = 0101 1001. Codes 1010–1111 are invalid.",
      "<b>Excess-3 code:</b> BCD + 0011 for each digit; it is self-complementing.",
      "<b>Gray code:</b> only one bit changes between successive numbers (unit-distance code); used in shaft encoders. Binary → Gray: MSB same, then XOR adjacent bits.",
      "<b>ASCII:</b> 7-bit alphanumeric code (128 characters): \"A\" = 65 = 1000001, \"a\" = 97, \"0\" = 48.",
      "A parity bit is added to detect single-bit errors (even or odd parity)."]},
    {t:"Logic gates", b:[
      "A <b>logic gate</b> is a circuit with one or more inputs and one output, whose output depends on the inputs according to a logical rule.",
      "<b>AND:</b> Y = A·B — output 1 only when all inputs are 1. <b>OR:</b> Y = A + B — output 1 when any input is 1. <b>NOT (inverter):</b> Y = A̅ — output is the complement.",
      "<b>NAND:</b> Y = (A·B)̅ — 0 only when all inputs are 1. <b>NOR:</b> Y = (A + B)̅ — 1 only when all inputs are 0.",
      "<b>XOR:</b> Y = A ⊕ B = A̅B + AB̅ — 1 when the inputs are different. <b>XNOR:</b> Y = (A ⊕ B)̅ — 1 when the inputs are equal (equality detector).",
      "A truth table with n inputs has 2<sup>n</sup> rows.",
      "Common ICs: 7408 (AND), 7432 (OR), 7404 (NOT), 7400 (NAND), 7402 (NOR), 7486 (XOR)."]},
    {t:"Universal gates", b:[
      "<b>NAND</b> and <b>NOR</b> are <b>universal gates</b>: any logic function (and hence AND, OR, NOT) can be built using only NAND gates or only NOR gates.",
      "NOT from NAND: join both inputs, Y = (A·A)̅ = A̅. AND from NAND: NAND followed by a NAND inverter. OR from NAND: invert each input and then NAND them: (A̅·B̅)̅ = A + B.",
      "NOT from NOR: join inputs. OR from NOR: NOR followed by a NOR inverter. AND from NOR: invert inputs and NOR them: (A̅ + B̅)̅ = A·B."]},
    {t:"Boolean algebra", b:[
      "Basic laws: A + 0 = A; A + 1 = 1; A·0 = 0; A·1 = A; A + A = A; A·A = A; A + A̅ = 1; A·A̅ = 0; (A̅)̅ = A.",
      "Commutative: A + B = B + A; AB = BA. Associative: (A + B) + C = A + (B + C). Distributive: A(B + C) = AB + AC; A + BC = (A + B)(A + C).",
      "Absorption: A + AB = A; A(A + B) = A; A + A̅B = A + B.",
      "<b>De Morgan’s theorems:</b> (A + B)̅ = A̅·B̅ and (A·B)̅ = A̅ + B̅ — \"break the bar, change the sign\".",
      "Boolean simplification reduces the number of gates needed. Example: AB + AB̅ = A(B + B̅) = A."]},
    {t:"Adders", b:[
      "<b>Half adder:</b> adds two bits A and B. Sum S = A ⊕ B, Carry C = A·B. Built with one XOR and one AND gate.",
      "<b>Full adder:</b> adds three bits A, B and C<sub>in</sub>. S = A ⊕ B ⊕ C<sub>in</sub>; C<sub>out</sub> = AB + C<sub>in</sub>(A ⊕ B). Built from two half adders and an OR gate.",
      "n full adders in cascade form an n-bit parallel (ripple-carry) adder."]}
  ],

  formulas:[
    ["Place value","N = Σ d<sub>i</sub> × base<sup>i</sup>",""],
    ["Hex digits","A = 10, B = 11, C = 12, D = 13, E = 14, F = 15",""],
    ["Grouping","octal: 3 bits;  hex: 4 bits",""],
    ["Binary addition","1 + 1 = 10;  1 + 1 + 1 = 11",""],
    ["2’s complement","1’s complement + 1",""],
    ["AND / OR / NOT","Y = A·B;  Y = A + B;  Y = A̅",""],
    ["NAND / NOR","Y = (A·B)̅;  Y = (A + B)̅","universal gates"],
    ["XOR / XNOR","Y = A̅B + AB̅;  Y = AB + A̅B̅",""],
    ["De Morgan 1","(A + B)̅ = A̅·B̅",""],
    ["De Morgan 2","(A·B)̅ = A̅ + B̅",""],
    ["Absorption","A + AB = A;  A + A̅B = A + B",""],
    ["Complement laws","A + A̅ = 1;  A·A̅ = 0",""],
    ["Half adder","S = A ⊕ B;  C = AB",""],
    ["Full adder","S = A ⊕ B ⊕ C<sub>in</sub>;  C<sub>out</sub> = AB + C<sub>in</sub>(A ⊕ B)",""],
    ["Truth table rows","2<sup>n</sup>","n inputs"],
    ["BCD / ASCII","Binary Coded Decimal / American Standard Code for Information Interchange",""]
  ],

  numericals:[
    {q:"Convert 45<sub>10</sub> to binary.",
     s:["45 ÷ 2: remainders 1, 0, 1, 1, 0, 1 (from first to last)","Read bottom to top: 101101"], a:"101101<sub>2</sub>"},
    {q:"Convert 110110<sub>2</sub> to decimal.",
     s:["32 + 16 + 0 + 4 + 2 + 0"], a:"54"},
    {q:"Convert 0.625<sub>10</sub> to binary.",
     s:["0.625 × 2 = 1.25 → 1; 0.25 × 2 = 0.5 → 0; 0.5 × 2 = 1.0 → 1"], a:"0.101<sub>2</sub>"},
    {q:"Convert 10111011<sub>2</sub> to octal and hexadecimal.",
     s:["Octal: 010 111 011 = 2 7 3","Hex: 1011 1011 = B B"], a:"273<sub>8</sub>; BB<sub>16</sub>"},
    {q:"Convert 2AF<sub>16</sub> to decimal.",
     s:["2 × 256 + 10 × 16 + 15","= 512 + 160 + 15"], a:"687"},
    {q:"Add 1011<sub>2</sub> and 0110<sub>2</sub>.",
     s:["11 + 6 = 17 in decimal","1011 + 0110 = 10001"], a:"10001<sub>2</sub>"},
    {q:"Find the 1’s and 2’s complements of 101100.",
     s:["1’s complement: 010011","2’s complement: 010011 + 1 = 010100"], a:"010011; 010100"},
    {q:"Subtract 0101 from 1001 using 2’s complement.",
     s:["2’s complement of 0101 = 1011","1001 + 1011 = 1 0100; discard the carry → 0100"], a:"0100<sub>2</sub> (= 4)"},
    {q:"Write 93 in BCD and in Excess-3.",
     s:["BCD: 9 = 1001, 3 = 0011 → 1001 0011","Excess-3: 12 = 1100, 6 = 0110 → 1100 0110"], a:"1001 0011; 1100 0110"},
    {q:"Convert binary 1011 to Gray code.",
     s:["G3 = 1; G2 = 1 ⊕ 0 = 1; G1 = 0 ⊕ 1 = 1; G0 = 1 ⊕ 1 = 0"], a:"1110"},
    {q:"Simplify Y = AB + AB̅ + A̅B.",
     s:["AB + AB̅ = A(B + B̅) = A","Y = A + A̅B = A + B (absorption)"], a:"A + B"},
    {q:"Prove (A + B)(A + C) = A + BC.",
     s:["LHS = AA + AC + AB + BC = A + AC + AB + BC","= A(1 + C + B) + BC = A + BC"], a:"Proved"}
  ],

  mcq:[
    ["The base of the binary number system is","2|8|10|16",0,"Two digits."],
    ["The base of the hexadecimal system is","8|10|2|16",3,"0–9, A–F."],
    ["A group of 8 bits is called a","nibble|word|byte|bit",2,"Standard."],
    ["A group of 4 bits is called a","byte|nibble|word|code",1,"Half a byte."],
    ["(1010)<sub>2</sub> in decimal is","12|10|8|5",1,"8 + 2."],
    ["F in hexadecimal equals","15|16|14|F is not valid",0,"A = 10 … F = 15."],
    ["1 + 1 in binary equals","2|11|1|10",3,"Sum 0, carry 1."],
    ["The 1’s complement of 1010 is","1011|0110|0101|1010",2,"Invert bits."],
    ["The 2’s complement of 0011 is","1100|0011|1101|1110",2,"1100 + 1."],
    ["The output of an AND gate is 1 when","any input is 1|all inputs are 1|all inputs are 0|inputs differ",1,"Logical AND."],
    ["The output of an OR gate is 0 when","all inputs are 0|any input is 1|all inputs are 1|inputs differ",0,"Logical OR."],
    ["A NOT gate is also called an","adder|buffer only|encoder|inverter",3,"Complements."],
    ["The universal gates are","AND and OR|XOR and XNOR|NOT and AND|NAND and NOR",3,"Build any function."],
    ["The output of an XOR gate is 1 when the inputs are","both 1|both 0|different|equal",2,"Exclusive OR."],
    ["The XNOR gate is also called an","inverter|equality detector|adder|universal gate",1,"1 when inputs are equal."],
    ["De Morgan’s theorem states (A + B)̅ =","A̅·B̅|A̅ + B̅|A·B|A + B",0,"Break the bar, change the sign."],
    ["A + A̅ equals","1|0|A|A̅",0,"Complement law."],
    ["A·A equals","1|0|A̅|A",3,"Idempotent law."],
    ["The sum output of a half adder is","A·B|A + B|A ⊕ B|(A·B)̅",2,"XOR."],
    ["The number of rows in a truth table with 3 inputs is","6|8|3|9",1,"2<sup>3</sup>."]
  ],

  neet:[
    ["Why are digital signals less affected by noise?","They have higher voltages|Only two levels need to be distinguished, so small noise does not change the value|They have no frequency|They are analog in nature",1,"Threshold detection."],
    ["(25)<sub>10</sub> in binary is","11001|10101|11010|10011",0,"16 + 8 + 1."],
    ["(17)<sub>8</sub> in decimal is","17|8|23|15",3,"8 + 7."],
    ["(1F)<sub>16</sub> in binary is","11110001|00010101|00011111|11111111",2,"1 = 0001, F = 1111."],
    ["Which of these is an invalid BCD code?","1001|0101|1100|0000",2,"Only 0000–1001 are valid."],
    ["In Gray code, successive numbers differ in","two bits|one bit only|all bits|no bits",1,"Unit distance."],
    ["A + AB simplifies to","A|B|AB|A + B",0,"Absorption."],
    ["A + A̅B simplifies to","A|AB|A̅ + B|A + B",3,"Absorption."],
    ["To make a NOT gate from a NAND gate","ground one input|connect the output to an input|use two NAND gates in series|connect both inputs together",3,"(A·A)̅ = A̅."],
    ["The carry output of a full adder is","A ⊕ B ⊕ C<sub>in</sub>|A + B + C<sub>in</sub>|AB + C<sub>in</sub>(A ⊕ B)|ABC<sub>in</sub>",2,"Standard."],
    ["A full adder can be built using","one half adder only|two half adders and an OR gate|two AND gates|three NOT gates",1,"Standard construction."],
    ["The ASCII code is a ___-bit code.","7|4|8 only|16",0,"128 characters."]
  ],

  kcet:[
    ["A binary digit is called a ____.","byte|nibble|bit|word",2,"Binary digit."],
    ["The leftmost bit of a binary number is the ____.","LSB|MSB|parity bit|carry",1,"Most significant bit."],
    ["The octal system uses digits 0 to ____.","7|8|9|15",0,"Base 8."],
    ["The 2’s complement of a binary number is its 1’s complement plus ____.","0|2|10|1",3,"Add one."],
    ["In BCD, each decimal digit is represented by ____ bits.","3|8|2|4",3,"8421."],
    ["The gate whose output is the complement of AND is ____.","NOR|XOR|NAND|OR",2,"Not AND."],
    ["The gate whose output is 1 only when all inputs are 0 is ____.","NAND|NOR|AND|XOR",1,"Not OR."],
    ["(A·B)̅ = A̅ + B̅ is ____ theorem.","De Morgan’s|Boole’s|Thevenin’s|Norton’s",0,"Second theorem."],
    ["The carry output of a half adder is given by ____.","AB|A + B|A ⊕ B|A̅B̅",0,"AND."],
    ["IC 7400 contains ____ gates.","NOR|AND|OR|NAND",3,"Quad 2-input NAND."],
    ["Excess-3 code is obtained by adding ____ to BCD.","0001|0110|0011|1000",2,"3."],
    ["A circuit that adds two bits and an input carry is a ____ adder.","half|full|ripple|serial only",1,"Three inputs."]
  ],

  board:[
    [1,"Convert (19)<sub>10</sub> to binary.",["10011<sub>2</sub>."]],
    [1,"Why are NAND and NOR gates called universal gates?",["Because any logic function (AND, OR, NOT and others) can be built using only NAND gates or only NOR gates."]],
    [1,"State De Morgan’s first theorem.",["The complement of a sum equals the product of the complements: (A + B)̅ = A̅·B̅."]],
    [2,"Convert (3A7)<sub>16</sub> into binary and decimal.",["Binary: 0011 1010 0111.","Decimal: 3 × 256 + 10 × 16 + 7 = 935."]],
    [2,"Write the symbol, Boolean expression and truth table of an XOR gate.",["Symbol: OR shape with an extra curved line at the input; Y = A ⊕ B = A̅B + AB̅.","Truth table: 00 → 0, 01 → 1, 10 → 1, 11 → 0."]],
    [2,"Realise an OR gate using only NAND gates.",["Invert A and B using two NAND gates with tied inputs, giving A̅ and B̅.","Feed A̅ and B̅ to a third NAND gate: (A̅·B̅)̅ = A + B (De Morgan)."]],
    [3,"Subtract (1011)<sub>2</sub> from (1101)<sub>2</sub> using 1’s and 2’s complement methods.",["1’s complement: 1’s complement of 1011 = 0100; 1101 + 0100 = 1 0001; end-around carry: 0001 + 1 = 0010.","2’s complement: 2’s complement of 1011 = 0101; 1101 + 0101 = 1 0010; discard the carry → 0010.","Result = 0010<sub>2</sub> = 2 (13 − 11)."]],
    [3,"State and prove De Morgan’s theorems using truth tables.",["Theorem 1: (A + B)̅ = A̅·B̅. Theorem 2: (A·B)̅ = A̅ + B̅.","For all four input combinations 00, 01, 10, 11: (A + B)̅ = 1, 0, 0, 0 and A̅·B̅ = 1, 0, 0, 0 — identical.","(A·B)̅ = 1, 1, 1, 0 and A̅ + B̅ = 1, 1, 1, 0 — identical; hence both theorems are proved."]],
    [5,"Explain the half adder and the full adder with truth tables, Boolean expressions and logic diagrams.",["Half adder: inputs A, B; outputs S and C. Truth table: 00 → S0 C0; 01 → S1 C0; 10 → S1 C0; 11 → S0 C1.","S = A̅B + AB̅ = A ⊕ B; C = AB — realised by one XOR gate and one AND gate.","Full adder: inputs A, B, C<sub>in</sub>; 8-row truth table; S = 1 when an odd number of inputs are 1; C<sub>out</sub> = 1 when two or more inputs are 1.","S = A ⊕ B ⊕ C<sub>in</sub>; C<sub>out</sub> = AB + BC<sub>in</sub> + AC<sub>in</sub> = AB + C<sub>in</sub>(A ⊕ B).","Logic diagram: two half adders in cascade (first adds A and B, second adds C<sub>in</sub> to the sum) with their carries ORed to give C<sub>out</sub>."]],
    [5,"Explain the basic logic gates AND, OR and NOT with symbols, truth tables and a simple diode or transistor realisation.",["AND: Y = A·B; output 1 only if both inputs are 1. Truth table 00 → 0, 01 → 0, 10 → 0, 11 → 1. Diode AND: two diodes with cathodes at the inputs and a pull-up resistor to +V; any low input pulls the output low.","OR: Y = A + B; output 1 if any input is 1. Truth table 00 → 0, 01 → 1, 10 → 1, 11 → 1. Diode OR: two diodes with anodes at the inputs and a resistor to ground; any high input makes the output high.","NOT: Y = A̅; 0 → 1, 1 → 0. Transistor inverter: CE switch — input high saturates the transistor (output ≈ 0); input low cuts it off (output ≈ V<sub>CC</sub>).","Symbols: AND — D shape; OR — curved shield shape; NOT — triangle with a bubble at the output.","These gates form the building blocks of all digital circuits."]]
  ]
};
