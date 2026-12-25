/* BAIO · I PUC Mathematics · Chapter 6: Permutations and Combinations — original content for the BAIO app */
window.SUBJECT_APP = {
  id:"pu1-mat-ch6", subject:"Mathematics", cls:'I PUC', ch:6, title:"Permutations and Combinations",
  premiumKey:"pu1match6_premium_unlock", codeKey:"MAT-CH6-PU1-PREMIUM", icon:"🎲",
  eyebrow:"I PUC Mathematics · KCET / JEE aligned",
  tabLabels:{"numericals":{"en":"✍️ Solved Examples","kn":"✍️ ಬಿಡಿಸಿದ ಉದಾಹರಣೆಗಳು","hi":"✍️ हल किए उदाहरण"},"neet":{"en":"JEE Main Practice","kn":"JEE Main ಅಭ್ಯಾಸ","hi":"JEE Main अभ्यास"},"formulas":{"en":"🧮 Key Results","kn":"🧮 ಮುಖ್ಯ ಫಲಿತಾಂಶಗಳು","hi":"🧮 मुख्य परिणाम"}},
  intro:"The fundamental principle of counting, factorial notation, permutations of distinct objects, permutations when objects repeat or are alike, combinations and their properties, and problems that use both permutations and combinations.",

  notes:[
    {t:"Fundamental principle of counting", b:[
      "<b>Multiplication principle:</b> if one event can occur in m ways and, after it, another independent event in n ways, both together can occur in m × n ways. It extends to any number of events.",
      "<b>Addition principle:</b> if an event can occur in m ways or (exclusively) in n ways, it can occur in m + n ways.",
      "Example: with 3 shirts and 2 trousers there are 3 × 2 = 6 outfits.",
      "Number of 4-letter \"words\" from the letters of ROSE without repetition = 4 × 3 × 2 × 1 = 24; with repetition = 4<sup>4</sup> = 256."]},
    {t:"Factorial notation", b:[
      "n! = 1 × 2 × 3 × … × n for a natural number n. By definition 0! = 1.",
      "n! = n × (n − 1)!. Example: 5! = 120, 6! = 720, 7! = 5040.",
      "Factorials are defined only for non-negative integers."]},
    {t:"Permutations", b:[
      "A <b>permutation</b> is an arrangement of objects in a definite order.",
      "Number of permutations of n different objects taken r at a time (no repetition): <sup>n</sup>P<sub>r</sub> = n!/(n − r)!, 0 ≤ r ≤ n.",
      "<sup>n</sup>P<sub>n</sub> = n!; <sup>n</sup>P<sub>0</sub> = 1; <sup>n</sup>P<sub>1</sub> = n.",
      "With repetition allowed: n<sup>r</sup>.",
      "Permutations of n objects of which p are alike of one kind, q alike of another, …: n!/(p! q! …).",
      "Example: arrangements of the letters of ALLAHABAD (A×4, L×2) = 9!/(4! 2!) = 7560.",
      "Useful identity: <sup>n</sup>P<sub>r</sub> = <sup>n−1</sup>P<sub>r</sub> + r × <sup>n−1</sup>P<sub>r−1</sub>."]},
    {t:"Arrangement problems", b:[
      "When certain objects must be <b>together</b>, treat them as one unit, arrange the units, then arrange the objects inside the unit.",
      "When certain objects must <b>not</b> be together: total arrangements − arrangements with them together; or use the gap method.",
      "For digits, check the restriction on the first place (no 0 for a number) and the last place (even, multiple of 5, etc.) first.",
      "Dictionary (rank) problems: count the words that begin with each letter smaller than the first letter, and so on."]},
    {t:"Combinations", b:[
      "A <b>combination</b> is a selection of objects where order does not matter.",
      "Number of combinations of n different objects taken r at a time: <sup>n</sup>C<sub>r</sub> = n!/(r!(n − r)!).",
      "<sup>n</sup>P<sub>r</sub> = <sup>n</sup>C<sub>r</sub> × r! — each selection of r objects can be arranged in r! ways.",
      "<sup>n</sup>C<sub>0</sub> = <sup>n</sup>C<sub>n</sub> = 1; <sup>n</sup>C<sub>1</sub> = n.",
      "<b>Complementary property:</b> <sup>n</sup>C<sub>r</sub> = <sup>n</sup>C<sub>n−r</sub>. If <sup>n</sup>C<sub>a</sub> = <sup>n</sup>C<sub>b</sub>, then a = b or a + b = n.",
      "<b>Pascal’s rule:</b> <sup>n</sup>C<sub>r</sub> + <sup>n</sup>C<sub>r−1</sub> = <sup>n+1</sup>C<sub>r</sub>."]},
    {t:"Selection problems", b:[
      "Choose a committee of r people from n: <sup>n</sup>C<sub>r</sub>. With \"at least\" conditions, add the cases, or subtract the unwanted case from the total.",
      "Number of straight lines through n points (no three collinear): <sup>n</sup>C<sub>2</sub>; triangles: <sup>n</sup>C<sub>3</sub>.",
      "Number of diagonals of an n-sided polygon: <sup>n</sup>C<sub>2</sub> − n = n(n − 3)/2.",
      "Handshakes among n people: <sup>n</sup>C<sub>2</sub>.",
      "Select first, then arrange: for \"words of 3 consonants and 2 vowels from …\", compute <sup>a</sup>C<sub>3</sub> × <sup>b</sup>C<sub>2</sub> × 5!."]}
  ],

  formulas:[
    ["Multiplication principle","m × n ways",""],
    ["Factorial","n! = n(n − 1)!;  0! = 1",""],
    ["Permutations","<sup>n</sup>P<sub>r</sub> = n!/(n − r)!",""],
    ["All objects","<sup>n</sup>P<sub>n</sub> = n!",""],
    ["With repetition","n<sup>r</sup>",""],
    ["Alike objects","n!/(p! q! r!)",""],
    ["Combinations","<sup>n</sup>C<sub>r</sub> = n!/(r!(n − r)!)",""],
    ["Relation","<sup>n</sup>P<sub>r</sub> = r! × <sup>n</sup>C<sub>r</sub>",""],
    ["Complementary","<sup>n</sup>C<sub>r</sub> = <sup>n</sup>C<sub>n−r</sub>",""],
    ["Equal combinations","<sup>n</sup>C<sub>a</sub> = <sup>n</sup>C<sub>b</sub> ⇒ a = b or a + b = n",""],
    ["Pascal’s rule","<sup>n</sup>C<sub>r</sub> + <sup>n</sup>C<sub>r−1</sub> = <sup>n+1</sup>C<sub>r</sub>",""],
    ["Lines / triangles","<sup>n</sup>C<sub>2</sub>;  <sup>n</sup>C<sub>3</sub>","no three collinear"],
    ["Diagonals of a polygon","n(n − 3)/2",""]
  ],

  numericals:[
    {q:"How many 3-digit numbers can be formed from the digits 1, 2, 3, 4, 5 if (a) repetition is allowed (b) not allowed?",
     s:["(a) 5 × 5 × 5 = 125","(b) 5 × 4 × 3 = 60"], a:"125; 60"},
    {q:"Evaluate 8!/(6! × 2!).",
     s:["8!/6! = 8 × 7 = 56","56/2 = 28"], a:"28"},
    {q:"Find n if <sup>n</sup>P<sub>4</sub> = 20 × <sup>n</sup>P<sub>2</sub>.",
     s:["n(n − 1)(n − 2)(n − 3) = 20 n(n − 1)","(n − 2)(n − 3) = 20 ⇒ n<sup>2</sup> − 5n − 14 = 0 ⇒ n = 7"], a:"n = 7"},
    {q:"How many words, with or without meaning, can be formed from the letters of MISSISSIPPI?",
     s:["11 letters: M 1, I 4, S 4, P 2","11!/(4! 4! 2!) = 34650"], a:"34650"},
    {q:"In how many ways can the letters of DAUGHTER be arranged so that the vowels are always together?",
     s:["Vowels A, U, E as one unit + 5 consonants = 6 units: 6! = 720","Vowels among themselves: 3! = 6","720 × 6 = 4320"], a:"4320"},
    {q:"How many 4-digit even numbers can be formed from 1, 2, 3, 4, 5, 6 without repetition?",
     s:["Units place: 2, 4 or 6 — 3 ways","Remaining three places from 5 digits: 5 × 4 × 3 = 60","3 × 60 = 180"], a:"180"},
    {q:"If <sup>n</sup>C<sub>8</sub> = <sup>n</sup>C<sub>2</sub>, find <sup>n</sup>C<sub>2</sub>.",
     s:["8 + 2 = n ⇒ n = 10","<sup>10</sup>C<sub>2</sub> = 45"], a:"45"},
    {q:"A committee of 3 is to be chosen from 5 boys and 4 girls with exactly 1 girl. How many ways?",
     s:["Girls: <sup>4</sup>C<sub>1</sub> = 4; boys: <sup>5</sup>C<sub>2</sub> = 10","4 × 10 = 40"], a:"40"},
    {q:"In how many ways can a team of 5 be chosen from 4 boys and 4 girls with at least 3 girls?",
     s:["3 girls + 2 boys: <sup>4</sup>C<sub>3</sub> × <sup>4</sup>C<sub>2</sub> = 4 × 6 = 24","4 girls + 1 boy: 1 × 4 = 4","Total = 28"], a:"28"},
    {q:"Find the number of diagonals of a decagon.",
     s:["n(n − 3)/2 = 10 × 7/2","= 35"], a:"35"},
    {q:"How many words of 2 vowels and 3 consonants can be formed from the letters of INVOLUTE?",
     s:["Vowels I, O, U, E (4); consonants N, V, L, T (4)","Select: <sup>4</sup>C<sub>2</sub> × <sup>4</sup>C<sub>3</sub> = 6 × 4 = 24","Arrange 5 letters: 24 × 5! = 2880"], a:"2880"},
    {q:"Find the rank of the word ROSE when its letters are arranged in dictionary order.",
     s:["Alphabetical: E, O, R, S. Words starting with E: 3! = 6; with O: 6","Then R: RE__ = 2, ROES = 1, then ROSE","Rank = 6 + 6 + 2 + 1 + 1 = 16"], a:"16"}
  ],

  mcq:[
    ["0! equals","1|0|undefined|infinity",0,"By definition."],
    ["5! equals","60|24|720|120",3,"1 × 2 × 3 × 4 × 5."],
    ["<sup>n</sup>P<sub>r</sub> equals","n!/r!|n!/(r!(n − r)!)|n!/(n − r)!|r!/(n − r)!",2,"Permutation formula."],
    ["<sup>n</sup>C<sub>r</sub> equals","n!/(n − r)!|n!/(r!(n − r)!)|n!/r!|r!(n − r)!",1,"Combination formula."],
    ["<sup>n</sup>P<sub>r</sub>/<sup>n</sup>C<sub>r</sub> equals","n!|r!|(n − r)!|1",1,"Each selection arranged in r! ways."],
    ["<sup>10</sup>C<sub>3</sub> equals","120|720|30|210",0,"10 × 9 × 8/6."],
    ["<sup>n</sup>C<sub>0</sub> equals","0|n|n!|1",3,"Choose none."],
    ["<sup>n</sup>C<sub>r</sub> equals","<sup>n</sup>C<sub>r+1</sub>|<sup>n−r</sup>C<sub>r</sub>|<sup>n</sup>C<sub>n−r</sub>|<sup>n</sup>P<sub>r</sub>",2,"Complementary."],
    ["<sup>n</sup>C<sub>r</sub> + <sup>n</sup>C<sub>r−1</sub> equals","<sup>n</sup>C<sub>r+1</sub>|<sup>n+1</sup>C<sub>r−1</sub>|<sup>n+1</sup>C<sub>r</sub>|<sup>n−1</sup>C<sub>r</sub>",2,"Pascal’s rule."],
    ["The number of arrangements of the letters of the word BOOK is","24|12|6|4",1,"4!/2!."],
    ["The number of ways to arrange 5 different books on a shelf is","120|25|60|5",0,"5!."],
    ["The number of 2-digit numbers formed from 1, 2, 3 with repetition is","6|3|27|9",3,"3 × 3."],
    ["The number of straight lines through 6 points, no three collinear, is","20|30|6|15",3,"<sup>6</sup>C<sub>2</sub>."],
    ["The number of triangles formed from 8 points, no three collinear, is","28|336|56|24",2,"<sup>8</sup>C<sub>3</sub>."],
    ["The number of diagonals in a hexagon is","6|9|15|12",1,"6 × 3/2."],
    ["If <sup>n</sup>C<sub>9</sub> = <sup>n</sup>C<sub>8</sub>, then n is","17|1|72|16",0,"9 + 8."],
    ["The number of handshakes among 10 people, each shaking hands once with every other, is","45|90|100|20",0,"<sup>10</sup>C<sub>2</sub>."],
    ["<sup>7</sup>P<sub>3</sub> equals","35|21|343|210",3,"7 × 6 × 5."],
    ["The number of ways to choose 2 out of 4 different fruits is","12|8|6|4",2,"<sup>4</sup>C<sub>2</sub>."],
    ["A coin is tossed 3 times. The number of possible outcomes is","6|8|3|9",1,"2<sup>3</sup>."]
  ],

  neet:[
    ["The number of words from the letters of EQUATION using each letter once is","5040|40320|720|20160",1,"8!."],
    ["The number of ways in which 6 boys and 4 girls can sit in a row so that no two girls are together is","6! × <sup>7</sup>P<sub>4</sub>|6! × 4!|10!|7! × 4!",0,"Arrange boys, place girls in 7 gaps."],
    ["If <sup>2n</sup>C<sub>3</sub> : <sup>n</sup>C<sub>3</sub> = 12 : 1, then n is","4|6|3|5",3,"2(2n − 1)(2n − 2)×2n … gives n = 5."],
    ["The number of 5-digit numbers divisible by 5 formed from 0, 1, 2, 3, 4, 5 without repetition is","120|96|216|240",2,"Ends in 0: 5! = 120; ends in 5: 4 × 4! = 96."],
    ["The total number of selections of at least one fruit from 3 different apples and 4 different oranges is","128|12|127|81",2,"2<sup>7</sup> − 1."],
    ["The number of ways to arrange the letters of ASSASSINATION is","13!/(4! 3!)|13!/(3! 4! 2! 2!)|13!|13!/(3! 4!)",1,"A 3, S 4, I 2, N 2."],
    ["In how many ways can a committee of 4 be formed from 6 men and 4 women including at least one woman?","195|210|15|200",0,"<sup>10</sup>C<sub>4</sub> − <sup>6</sup>C<sub>4</sub>."],
    ["The number of rectangles on a chessboard is","204|64|81|1296",3,"<sup>9</sup>C<sub>2</sub> × <sup>9</sup>C<sub>2</sub>."],
    ["If <sup>n</sup>P<sub>r</sub> = 720 and <sup>n</sup>C<sub>r</sub> = 120, then r is","4|2|5|3",3,"r! = 6."],
    ["The number of ways of selecting 3 points from 10 points of which 4 are collinear, to form a triangle, is","120|112|116|104",2,"<sup>10</sup>C<sub>3</sub> − <sup>4</sup>C<sub>3</sub>."],
    ["The number of ways in which 5 identical balls can be put into 3 different boxes (empty allowed) is","15|21|243|10",1,"<sup>7</sup>C<sub>2</sub>."],
    ["The sum <sup>5</sup>C<sub>1</sub> + <sup>5</sup>C<sub>2</sub> + <sup>5</sup>C<sub>3</sub> + <sup>5</sup>C<sub>4</sub> + <sup>5</sup>C<sub>5</sub> is","31|32|30|16",0,"2<sup>5</sup> − 1."]
  ],

  kcet:[
    ["The number of permutations of the letters of the word APPLE is","120|24|60|30",2,"5!/2!."],
    ["If <sup>n</sup>P<sub>2</sub> = 30, then n is","5|6|15|10",1,"n(n − 1) = 30."],
    ["If <sup>n</sup>C<sub>2</sub> = 28, then n is","8|7|14|28",0,"n(n − 1)/2 = 28."],
    ["The value of <sup>8</sup>C<sub>6</sub> is","56|20|336|28",3,"= <sup>8</sup>C<sub>2</sub>."],
    ["The number of ways of seating 4 people in 4 chairs in a row is","16|12|4|24",3,"4!."],
    ["The number of 3-letter codes from 26 letters without repetition is","17576|2600|15600|78",2,"26 × 25 × 24."],
    ["How many signals can be made using 3 different flags one above the other, all used each time?","3|6|9|27",1,"3!."],
    ["The number of ways to select 3 students from a class of 20 is","1140|6840|60|380",0,"<sup>20</sup>C<sub>3</sub>."],
    ["6!/4! equals","30|2|24|720",0,"6 × 5."],
    ["The number of ways to arrange the letters of LEVEL is","60|120|20|30",3,"5!/(2! 2!)."],
    ["The number of diagonals in an octagon is","28|16|20|8",2,"8 × 5/2."],
    ["<sup>n</sup>C<sub>n</sub> equals","n|1|0|n!",1,"Choose all."]
  ],

  board:[
    [1,"Evaluate <sup>7</sup>C<sub>3</sub>.",["<sup>7</sup>C<sub>3</sub> = 7 × 6 × 5/(3 × 2 × 1) = 35."]],
    [1,"State the fundamental principle of counting.",["If an event can occur in m different ways and following it another event can occur in n different ways, then both events in succession can occur in m × n ways."]],
    [1,"If <sup>n</sup>C<sub>12</sub> = <sup>n</sup>C<sub>8</sub>, find n.",["12 + 8 = n ⇒ n = 20."]],
    [2,"Find the number of arrangements of the letters of the word INDEPENDENCE.",["12 letters: N 3, E 4, D 2, I 1, P 1, C 1.","Number = 12!/(3! 4! 2!) = 1663200."]],
    [2,"Find r if 5 × <sup>4</sup>P<sub>r</sub> = 6 × <sup>5</sup>P<sub>r−1</sub>.",["5 × 4!/(4 − r)! = 6 × 5!/(6 − r)! ⇒ (6 − r)(5 − r) = 6.","r<sup>2</sup> − 11r + 24 = 0 ⇒ r = 3 (r = 8 rejected)."]],
    [2,"How many chords can be drawn through 21 points on a circle?",["A chord is fixed by 2 points: <sup>21</sup>C<sub>2</sub>.","= 21 × 20/2 = 210."]],
    [3,"In how many ways can the letters of PERMUTATIONS be arranged if (i) the words start with P and end with S (ii) the vowels are all together?",["12 letters with T twice. (i) Fix P and S: remaining 10 letters with T twice: 10!/2! = 1814400.","(ii) Vowels E, U, A, I, O as one unit + 7 consonants (T twice) = 8 units: 8!/2! = 20160.","Vowels among themselves 5! = 120; total = 20160 × 120 = 2419200."]],
    [3,"Prove that <sup>n</sup>C<sub>r</sub> + <sup>n</sup>C<sub>r−1</sub> = <sup>n+1</sup>C<sub>r</sub>.",["LHS = n!/(r!(n − r)!) + n!/((r − 1)!(n − r + 1)!).","= n!/((r − 1)!(n − r)!) × [1/r + 1/(n − r + 1)] = n!/((r − 1)!(n − r)!) × (n + 1)/(r(n − r + 1)).","= (n + 1)!/(r!(n + 1 − r)!) = <sup>n+1</sup>C<sub>r</sub>."]],
    [5,"A committee of 7 is to be formed from 9 boys and 4 girls. In how many ways can this be done when the committee has (i) exactly 3 girls (ii) at least 3 girls (iii) at most 3 girls?",["(i) <sup>4</sup>C<sub>3</sub> × <sup>9</sup>C<sub>4</sub> = 4 × 126 = 504.","(ii) 3 girls: 504; 4 girls: <sup>4</sup>C<sub>4</sub> × <sup>9</sup>C<sub>3</sub> = 84; total 588.","(iii) 0 girls: <sup>9</sup>C<sub>7</sub> = 36; 1 girl: 4 × <sup>9</sup>C<sub>6</sub> = 336; 2 girls: 6 × <sup>9</sup>C<sub>5</sub> = 756; 3 girls: 504.","At most 3 girls = 36 + 336 + 756 + 504 = 1632.","Check: total <sup>13</sup>C<sub>7</sub> = 1716 = 1632 + 84 ✓."]],
    [5,"Derive the formula for <sup>n</sup>P<sub>r</sub> and show that <sup>n</sup>C<sub>r</sub> = <sup>n</sup>P<sub>r</sub>/r!.",["Filling r places with n distinct objects: first place n ways, second (n − 1), …, r-th (n − r + 1) ways.","By the multiplication principle <sup>n</sup>P<sub>r</sub> = n(n − 1)…(n − r + 1) = n!/(n − r)!.","Each combination of r objects gives r! arrangements, and every arrangement comes from exactly one combination.","So <sup>n</sup>P<sub>r</sub> = <sup>n</sup>C<sub>r</sub> × r!.","<sup>n</sup>C<sub>r</sub> = n!/(r!(n − r)!)."]]
  ]
};
