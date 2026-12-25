/* BAIO · I PUC Mathematics · Chapter 7: Binomial Theorem — original content for the BAIO app */
window.SUBJECT_APP = {
  id:"pu1-mat-ch7", subject:"Mathematics", cls:'I PUC', ch:7, title:"Binomial Theorem",
  premiumKey:"pu1match7_premium_unlock", codeKey:"MAT-CH7-PU1-PREMIUM", icon:"🧮",
  eyebrow:"I PUC Mathematics · KCET / JEE aligned",
  tabLabels:{"numericals":{"en":"✍️ Solved Examples","kn":"✍️ ಬಿಡಿಸಿದ ಉದಾಹರಣೆಗಳು","hi":"✍️ हल किए उदाहरण"},"neet":{"en":"JEE Main Practice","kn":"JEE Main ಅಭ್ಯಾಸ","hi":"JEE Main अभ्यास"},"formulas":{"en":"🧮 Key Results","kn":"🧮 ಮುಖ್ಯ ಫಲಿತಾಂಶಗಳು","hi":"🧮 मुख्य परिणाम"}},
  intro:"Pascal’s triangle, the binomial theorem for positive integral indices, the general term, the middle term(s), special cases, properties of binomial coefficients, and applications such as approximating powers and proving divisibility.",

  notes:[
    {t:"Pascal’s triangle", b:[
      "The coefficients of the expansions of (a + b)<sup>n</sup> for n = 0, 1, 2, … form <b>Pascal’s triangle</b>: 1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1; 1 5 10 10 5 1.",
      "Each number is the sum of the two numbers just above it. This is Pascal’s rule <sup>n</sup>C<sub>r</sub> + <sup>n</sup>C<sub>r−1</sub> = <sup>n+1</sup>C<sub>r</sub>.",
      "The row for index n begins and ends with 1 and is symmetric."]},
    {t:"Binomial theorem", b:[
      "For any positive integer n: (a + b)<sup>n</sup> = <sup>n</sup>C<sub>0</sub>a<sup>n</sup> + <sup>n</sup>C<sub>1</sub>a<sup>n−1</sup>b + <sup>n</sup>C<sub>2</sub>a<sup>n−2</sup>b<sup>2</sup> + … + <sup>n</sup>C<sub>n</sub>b<sup>n</sup>.",
      "There are (n + 1) terms. The power of a decreases by 1 and that of b increases by 1 in each term; their sum in every term is n.",
      "The coefficients <sup>n</sup>C<sub>r</sub> are called <b>binomial coefficients</b>.",
      "The theorem can be proved by mathematical induction using Pascal’s rule."]},
    {t:"Special cases", b:[
      "(a − b)<sup>n</sup> = <sup>n</sup>C<sub>0</sub>a<sup>n</sup> − <sup>n</sup>C<sub>1</sub>a<sup>n−1</sup>b + <sup>n</sup>C<sub>2</sub>a<sup>n−2</sup>b<sup>2</sup> − … + (−1)<sup>n</sup><sup>n</sup>C<sub>n</sub>b<sup>n</sup> — the signs alternate.",
      "(1 + x)<sup>n</sup> = <sup>n</sup>C<sub>0</sub> + <sup>n</sup>C<sub>1</sub>x + <sup>n</sup>C<sub>2</sub>x<sup>2</sup> + … + <sup>n</sup>C<sub>n</sub>x<sup>n</sup>.",
      "Putting x = 1: <sup>n</sup>C<sub>0</sub> + <sup>n</sup>C<sub>1</sub> + … + <sup>n</sup>C<sub>n</sub> = 2<sup>n</sup>.",
      "Putting x = −1: <sup>n</sup>C<sub>0</sub> − <sup>n</sup>C<sub>1</sub> + <sup>n</sup>C<sub>2</sub> − … = 0, so the sum of odd-placed coefficients = sum of even-placed = 2<sup>n−1</sup>.",
      "(x + a)<sup>n</sup> + (x − a)<sup>n</sup> keeps only the odd-placed terms (doubled); (x + a)<sup>n</sup> − (x − a)<sup>n</sup> keeps only the even-placed terms (doubled)."]},
    {t:"General term", b:[
      "The (r + 1)th term of (a + b)<sup>n</sup>: <b>T<sub>r+1</sub> = <sup>n</sup>C<sub>r</sub> a<sup>n−r</sup> b<sup>r</sup></b>, r = 0, 1, …, n.",
      "For (a − b)<sup>n</sup>: T<sub>r+1</sub> = (−1)<sup>r</sup> <sup>n</sup>C<sub>r</sub> a<sup>n−r</sup> b<sup>r</sup>.",
      "To find the coefficient of x<sup>k</sup>, write T<sub>r+1</sub>, collect the powers of x, set the exponent equal to k and solve for r.",
      "The term independent of x: set the power of x equal to 0.",
      "The r-th term from the end of (a + b)<sup>n</sup> is the (n − r + 2)th term from the beginning."]},
    {t:"Middle terms", b:[
      "If n is even, there is one middle term: the (n/2 + 1)th term.",
      "If n is odd, there are two middle terms: the ((n + 1)/2)th and ((n + 3)/2)th terms.",
      "Example: in (x + 2y)<sup>8</sup>, the middle term is T<sub>5</sub> = <sup>8</sup>C<sub>4</sub> x<sup>4</sup>(2y)<sup>4</sup> = 1120x<sup>4</sup>y<sup>4</sup>.",
      "The binomial coefficient of the middle term is the greatest binomial coefficient."]},
    {t:"Applications", b:[
      "Evaluating powers: (102)<sup>5</sup> = (100 + 2)<sup>5</sup>; (99)<sup>4</sup> = (100 − 1)<sup>4</sup>.",
      "Comparing numbers: (1.01)<sup>1000000</sup> > 10000 since (1 + 0.01)<sup>1000000</sup> > 1 + 1000000 × 0.01.",
      "Divisibility: 6<sup>n</sup> − 5n − 1 is divisible by 25, by writing 6<sup>n</sup> = (1 + 5)<sup>n</sup>.",
      "Approximations: (1 + x)<sup>n</sup> ≈ 1 + nx when x is small."]}
  ],

  formulas:[
    ["Binomial theorem","(a + b)<sup>n</sup> = Σ <sup>n</sup>C<sub>r</sub> a<sup>n−r</sup> b<sup>r</sup>","r = 0 to n"],
    ["Number of terms","n + 1",""],
    ["General term","T<sub>r+1</sub> = <sup>n</sup>C<sub>r</sub> a<sup>n−r</sup> b<sup>r</sup>",""],
    ["(a − b)<sup>n</sup> general term","T<sub>r+1</sub> = (−1)<sup>r</sup> <sup>n</sup>C<sub>r</sub> a<sup>n−r</sup> b<sup>r</sup>",""],
    ["(1 + x)<sup>n</sup>","Σ <sup>n</sup>C<sub>r</sub> x<sup>r</sup>",""],
    ["Sum of coefficients","<sup>n</sup>C<sub>0</sub> + <sup>n</sup>C<sub>1</sub> + … + <sup>n</sup>C<sub>n</sub> = 2<sup>n</sup>",""],
    ["Alternating sum","<sup>n</sup>C<sub>0</sub> − <sup>n</sup>C<sub>1</sub> + <sup>n</sup>C<sub>2</sub> − … = 0",""],
    ["Odd / even placed","each sum = 2<sup>n−1</sup>",""],
    ["Middle term (n even)","T<sub>n/2 + 1</sub>",""],
    ["Middle terms (n odd)","T<sub>(n+1)/2</sub> and T<sub>(n+3)/2</sub>",""],
    ["r-th term from end","T<sub>n−r+2</sub> from the start",""],
    ["Approximation","(1 + x)<sup>n</sup> ≈ 1 + nx","|x| ≪ 1"]
  ],

  numericals:[
    {q:"Expand (x + 2)<sup>4</sup>.",
     s:["= x<sup>4</sup> + 4x<sup>3</sup>(2) + 6x<sup>2</sup>(4) + 4x(8) + 16"], a:"x<sup>4</sup> + 8x<sup>3</sup> + 24x<sup>2</sup> + 32x + 16"},
    {q:"Expand (2x − 3)<sup>3</sup>.",
     s:["= (2x)<sup>3</sup> − 3(2x)<sup>2</sup>(3) + 3(2x)(9) − 27"], a:"8x<sup>3</sup> − 36x<sup>2</sup> + 54x − 27"},
    {q:"Evaluate (99)<sup>3</sup> using the binomial theorem.",
     s:["(100 − 1)<sup>3</sup> = 10<sup>6</sup> − 3 × 10<sup>4</sup> + 3 × 100 − 1","= 1000000 − 30000 + 300 − 1"], a:"970299"},
    {q:"Find the 4th term of (x − 2y)<sup>7</sup>.",
     s:["T<sub>4</sub> = T<sub>3+1</sub> = <sup>7</sup>C<sub>3</sub> x<sup>4</sup> (−2y)<sup>3</sup>","= 35 × (−8) x<sup>4</sup>y<sup>3</sup>"], a:"−280x<sup>4</sup>y<sup>3</sup>"},
    {q:"Find the coefficient of x<sup>5</sup> in (x + 3)<sup>8</sup>.",
     s:["T<sub>r+1</sub> = <sup>8</sup>C<sub>r</sub> x<sup>8−r</sup> 3<sup>r</sup>; 8 − r = 5 ⇒ r = 3","Coefficient = <sup>8</sup>C<sub>3</sub> × 27 = 56 × 27"], a:"1512"},
    {q:"Find the term independent of x in (x − 1/x)<sup>6</sup>.",
     s:["T<sub>r+1</sub> = <sup>6</sup>C<sub>r</sub> x<sup>6−r</sup>(−1/x)<sup>r</sup> = (−1)<sup>r</sup> <sup>6</sup>C<sub>r</sub> x<sup>6−2r</sup>","6 − 2r = 0 ⇒ r = 3: T<sub>4</sub> = −<sup>6</sup>C<sub>3</sub>"], a:"−20"},
    {q:"Find the middle term of (2x + y)<sup>6</sup>.",
     s:["n = 6 (even): middle term T<sub>4</sub>","T<sub>4</sub> = <sup>6</sup>C<sub>3</sub>(2x)<sup>3</sup>y<sup>3</sup> = 20 × 8x<sup>3</sup>y<sup>3</sup>"], a:"160x<sup>3</sup>y<sup>3</sup>"},
    {q:"Find the middle terms of (x + 1)<sup>7</sup>.",
     s:["n = 7 (odd): T<sub>4</sub> and T<sub>5</sub>","T<sub>4</sub> = <sup>7</sup>C<sub>3</sub>x<sup>4</sup> = 35x<sup>4</sup>; T<sub>5</sub> = <sup>7</sup>C<sub>4</sub>x<sup>3</sup> = 35x<sup>3</sup>"], a:"35x<sup>4</sup>, 35x<sup>3</sup>"},
    {q:"Which is larger: (1.1)<sup>10000</sup> or 1000?",
     s:["(1 + 0.1)<sup>10000</sup> = 1 + 10000 × 0.1 + (positive terms)","> 1 + 1000 > 1000"], a:"(1.1)<sup>10000</sup>"},
    {q:"Show that 9<sup>n+1</sup> − 8n − 9 is divisible by 64 for every positive integer n.",
     s:["9<sup>n+1</sup> = (1 + 8)<sup>n+1</sup> = 1 + (n + 1)8 + <sup>n+1</sup>C<sub>2</sub>8<sup>2</sup> + …","9<sup>n+1</sup> − 8n − 9 = 64[<sup>n+1</sup>C<sub>2</sub> + <sup>n+1</sup>C<sub>3</sub>8 + …]"], a:"Divisible by 64"},
    {q:"Find (a + b)<sup>4</sup> − (a − b)<sup>4</sup> and hence evaluate (√3 + √2)<sup>4</sup> − (√3 − √2)<sup>4</sup>.",
     s:["Difference = 2[4a<sup>3</sup>b + 4ab<sup>3</sup>] = 8ab(a<sup>2</sup> + b<sup>2</sup>)","With a = √3, b = √2: 8√6 × 5 = 40√6"], a:"40√6"}
  ],

  mcq:[
    ["The number of terms in (a + b)<sup>10</sup> is","11|10|12|20",0,"n + 1."],
    ["The general term of (a + b)<sup>n</sup> is","<sup>n</sup>C<sub>r</sub> a<sup>r</sup> b<sup>r</sup>|<sup>n</sup>P<sub>r</sub> a<sup>n−r</sup> b<sup>r</sup>|<sup>n</sup>C<sub>r</sub> a<sup>n</sup> b<sup>r</sup>|<sup>n</sup>C<sub>r</sub> a<sup>n−r</sup> b<sup>r</sup>",3,"T<sub>r+1</sub>."],
    ["The sum of the binomial coefficients in (1 + x)<sup>n</sup> is","n<sup>2</sup>|2n|2<sup>n</sup>|n!",2,"Put x = 1."],
    ["The coefficient of x<sup>2</sup> in (1 + x)<sup>5</sup> is","5|10|20|1",1,"<sup>5</sup>C<sub>2</sub>."],
    ["The middle term of (a + b)<sup>8</sup> is the","4th term|5th term|6th term|8th term",1,"n/2 + 1."],
    ["(a + b)<sup>9</sup> has","two middle terms|one middle term|no middle term|three middle terms",0,"n odd."],
    ["In (a − b)<sup>n</sup>, the signs of the terms are","all +|all −|+ for odd n only|alternately + and −",3,"(−1)<sup>r</sup>."],
    ["The third row of Pascal’s triangle (for n = 3) is","1 2 1|1 4 6 4 1|1 3 3 1|1 3 1",2,"(a + b)<sup>3</sup>."],
    ["The coefficient of the middle term of (1 + x)<sup>4</sup> is","4|1|6|12",2,"<sup>4</sup>C<sub>2</sub>."],
    ["The term independent of x in (x + 1/x)<sup>4</sup> is","4|6|1|0",1,"<sup>4</sup>C<sub>2</sub>."],
    ["In every term of (a + b)<sup>n</sup>, the sum of the powers of a and b is","n|n + 1|n − 1|2n",0,"(n − r) + r."],
    ["<sup>n</sup>C<sub>0</sub> − <sup>n</sup>C<sub>1</sub> + <sup>n</sup>C<sub>2</sub> − … + (−1)<sup>n</sup><sup>n</sup>C<sub>n</sub> equals","1|2<sup>n</sup>|−1|0",3,"Put x = −1."],
    ["The sum of the coefficients in (2x − 1)<sup>5</sup> is","32|0|−1|1",3,"Put x = 1."],
    ["The last term of (x − 2)<sup>5</sup> is","32|−10|−32|x<sup>5</sup>",2,"(−2)<sup>5</sup>."],
    ["The greatest binomial coefficient in (1 + x)<sup>6</sup> is","15|20|6|35",1,"<sup>6</sup>C<sub>3</sub>."],
    ["The 2nd term of (x + y)<sup>5</sup> is","5x<sup>4</sup>y|10x<sup>3</sup>y<sup>2</sup>|x<sup>5</sup>|5xy<sup>4</sup>",0,"<sup>5</sup>C<sub>1</sub>x<sup>4</sup>y."],
    ["The binomial theorem for positive integral index can be proved by","mathematical induction|contradiction|differentiation|integration",0,"Using Pascal’s rule."],
    ["(1 + x)<sup>n</sup> ≈ 1 + nx holds when","x is large|n = 0|x = 1|x is numerically very small",3,"Neglect higher powers."],
    ["The coefficient of x<sup>3</sup> in (1 − x)<sup>6</sup> is","20|−15|−20|15",2,"(−1)<sup>3</sup> <sup>6</sup>C<sub>3</sub>."],
    ["The number of terms in (x + y)<sup>n</sup> + (x − y)<sup>n</sup> when n = 6 is","7|4|3|6",1,"Odd-placed terms remain: T<sub>1</sub>, T<sub>3</sub>, T<sub>5</sub>, T<sub>7</sub>."]
  ],

  neet:[
    ["The coefficient of x<sup>4</sup> in (x/2 − 3/x<sup>2</sup>)<sup>10</sup> is","504/259|405/256|450/263|−405/256",1,"r = 2: <sup>10</sup>C<sub>2</sub> (1/2)<sup>8</sup> 9."],
    ["The term independent of x in (x<sup>2</sup> + 1/x)<sup>9</sup> is","84|126|36|9",0,"18 − 3r = 0 ⇒ r = 6: <sup>9</sup>C<sub>6</sub>."],
    ["If the coefficients of x<sup>r</sup> and x<sup>r+1</sup> in (1 + x)<sup>n</sup> are equal, then","n = 2r|n = r + 1|n = 2r − 1|n = 2r + 1",3,"<sup>n</sup>C<sub>r</sub> = <sup>n</sup>C<sub>r+1</sub>."],
    ["The sum of the coefficients of odd powers of x in (1 + x)<sup>10</sup> is","1024|256|512|511",2,"2<sup>9</sup>."],
    ["The number of terms in (1 + 2x + x<sup>2</sup>)<sup>10</sup> is","11|20|21|30",2,"= (1 + x)<sup>20</sup>."],
    ["The remainder when 7<sup>103</sup> is divided by 25 is","7|18|1|24",1,"7<sup>2</sup> = 49 = 50 − 1; 7<sup>103</sup> = 7(50 − 1)<sup>51</sup> ≡ −7 ≡ 18."],
    ["The middle term of (x − 1/x)<sup>10</sup> is","−252|252|−210|210",0,"T<sub>6</sub> = −<sup>10</sup>C<sub>5</sub>."],
    ["If the 4th term of (ax + 1/x)<sup>n</sup> is 5/2 (independent of x), then a and n are","1, 3|2, 6|1/2, 3|1/2, 6",3,"n − 6 = 0 and <sup>6</sup>C<sub>3</sub>a<sup>3</sup> = 5/2."],
    ["The coefficient of x<sup>n</sup> in (1 + x)<sup>2n</sup> is","<sup>2n</sup>C<sub>n−1</sub>|2<sup>n</sup>|<sup>n</sup>C<sub>n</sub>|<sup>2n</sup>C<sub>n</sub>",3,"Middle coefficient."],
    ["The value of (1.01)<sup>10</sup> up to two decimal places is about","1.01|1.11|1.10|1.00",2,"1 + 0.1 + 0.0045 ≈ 1.1046."],
    ["If (1 + x)<sup>n</sup> has coefficient of x<sup>2</sup> equal to 45, then n is","9|10|15|45",1,"n(n − 1)/2 = 45."],
    ["The sum <sup>10</sup>C<sub>1</sub> + <sup>10</sup>C<sub>3</sub> + <sup>10</sup>C<sub>5</sub> + <sup>10</sup>C<sub>7</sub> + <sup>10</sup>C<sub>9</sub> is","512|1024|256|511",0,"2<sup>n−1</sup>."]
  ],

  kcet:[
    ["The number of terms in (2x + 3y)<sup>7</sup> is","7|9|8|14",2,"n + 1."],
    ["The 3rd term of (1 + x)<sup>6</sup> is","6x|15x<sup>2</sup>|20x<sup>3</sup>|15x",1,"<sup>6</sup>C<sub>2</sub>x<sup>2</sup>."],
    ["The coefficient of x<sup>3</sup> in (1 + x)<sup>7</sup> is","35|21|7|42",0,"<sup>7</sup>C<sub>3</sub>."],
    ["The sum of the coefficients in (x + y)<sup>8</sup> is","128|64|512|256",3,"2<sup>8</sup>."],
    ["The middle term of (x + y)<sup>4</sup> is","4x<sup>3</sup>y|4xy<sup>3</sup>|x<sup>2</sup>y<sup>2</sup>|6x<sup>2</sup>y<sup>2</sup>",3,"T<sub>3</sub>."],
    ["The value of (1.1)<sup>2</sup> by the binomial theorem is","1.2|1.11|1.21|2.1",2,"1 + 0.2 + 0.01."],
    ["In (x + a)<sup>n</sup>, the term T<sub>r+1</sub> contains a raised to","n − r|r|n|r + 1",1,"<sup>n</sup>C<sub>r</sub> x<sup>n−r</sup> a<sup>r</sup>."],
    ["The constant term in (x + 2/x)<sup>2</sup> is","4|2|1|8",0,"2 × x × 2/x."],
    ["Pascal’s triangle row 1 4 6 4 1 corresponds to n =","4|5|3|6",0,"(a + b)<sup>4</sup>."],
    ["The coefficient of xy in (x + y)<sup>2</sup> is","1|4|0|2",3,"x<sup>2</sup> + 2xy + y<sup>2</sup>."],
    ["The sum of the even-placed binomial coefficients of (1 + x)<sup>n</sup> is","2<sup>n</sup>|2<sup>n+1</sup>|2<sup>n−1</sup>|n",2,"Half of 2<sup>n</sup>."],
    ["The 5th term from the end in (a + b)<sup>10</sup> is the ___ term from the beginning.","5th|7th|6th|8th",1,"n − r + 2 = 7."]
  ],

  board:[
    [1,"Write the general term in the expansion of (a + b)<sup>n</sup>.",["T<sub>r+1</sub> = <sup>n</sup>C<sub>r</sub> a<sup>n−r</sup> b<sup>r</sup>."]],
    [1,"How many terms are there in the expansion of (x + 2y)<sup>9</sup>?",["n + 1 = 10 terms."]],
    [1,"Write the middle term of (a + b)<sup>2n</sup>.",["T<sub>n+1</sub> = <sup>2n</sup>C<sub>n</sub> a<sup>n</sup> b<sup>n</sup>."]],
    [2,"Expand (1 − 2x)<sup>5</sup> using the binomial theorem.",["= 1 − 5(2x) + 10(2x)<sup>2</sup> − 10(2x)<sup>3</sup> + 5(2x)<sup>4</sup> − (2x)<sup>5</sup>","= 1 − 10x + 40x<sup>2</sup> − 80x<sup>3</sup> + 80x<sup>4</sup> − 32x<sup>5</sup>."]],
    [2,"Find the coefficient of x<sup>6</sup>y<sup>3</sup> in (x + 2y)<sup>9</sup>.",["T<sub>r+1</sub> = <sup>9</sup>C<sub>r</sub> x<sup>9−r</sup>(2y)<sup>r</sup>; r = 3.","Coefficient = <sup>9</sup>C<sub>3</sub> × 2<sup>3</sup> = 84 × 8 = 672."]],
    [2,"Using the binomial theorem, evaluate (101)<sup>4</sup>.",["(100 + 1)<sup>4</sup> = 10<sup>8</sup> + 4 × 10<sup>6</sup> + 6 × 10<sup>4</sup> + 4 × 10<sup>2</sup> + 1","= 104060401."]],
    [3,"Find the term independent of x in (3x<sup>2</sup>/2 − 1/(3x))<sup>6</sup>.",["T<sub>r+1</sub> = <sup>6</sup>C<sub>r</sub>(3x<sup>2</sup>/2)<sup>6−r</sup>(−1/(3x))<sup>r</sup>; power of x = 12 − 3r = 0 ⇒ r = 4.","T<sub>5</sub> = <sup>6</sup>C<sub>4</sub>(3/2)<sup>2</sup>(1/3)<sup>4</sup> = 15 × 9/4 × 1/81.","= 5/12."]],
    [3,"Prove that 6<sup>n</sup> − 5n leaves remainder 1 when divided by 25.",["6<sup>n</sup> = (1 + 5)<sup>n</sup> = 1 + 5n + <sup>n</sup>C<sub>2</sub>5<sup>2</sup> + <sup>n</sup>C<sub>3</sub>5<sup>3</sup> + …","6<sup>n</sup> − 5n = 1 + 25[<sup>n</sup>C<sub>2</sub> + <sup>n</sup>C<sub>3</sub>5 + …].","So 6<sup>n</sup> − 5n = 25k + 1: remainder 1."]],
    [5,"State and prove the binomial theorem for positive integral index.",["Statement: (a + b)<sup>n</sup> = Σ<sub>r=0</sub><sup>n</sup> <sup>n</sup>C<sub>r</sub> a<sup>n−r</sup>b<sup>r</sup> for every positive integer n.","Proof by induction. P(1): (a + b)<sup>1</sup> = <sup>1</sup>C<sub>0</sub>a + <sup>1</sup>C<sub>1</sub>b — true.","Assume P(k): (a + b)<sup>k</sup> = <sup>k</sup>C<sub>0</sub>a<sup>k</sup> + <sup>k</sup>C<sub>1</sub>a<sup>k−1</sup>b + … + <sup>k</sup>C<sub>k</sub>b<sup>k</sup>.","Multiply by (a + b) and group like terms: coefficient of a<sup>k+1−r</sup>b<sup>r</sup> is <sup>k</sup>C<sub>r</sub> + <sup>k</sup>C<sub>r−1</sub> = <sup>k+1</sup>C<sub>r</sub> (Pascal’s rule); first and last coefficients are 1 = <sup>k+1</sup>C<sub>0</sub> = <sup>k+1</sup>C<sub>k+1</sub>.","So P(k + 1) is true; by induction the theorem holds for all positive integers n."]],
    [5,"Find (a) the middle term of (x/3 + 9y)<sup>10</sup> and (b) the coefficient of a<sup>5</sup>b<sup>7</sup> in (a − 2b)<sup>12</sup>.",["(a) n = 10, middle term T<sub>6</sub> = <sup>10</sup>C<sub>5</sub>(x/3)<sup>5</sup>(9y)<sup>5</sup>.","= 252 × x<sup>5</sup>/243 × 59049y<sup>5</sup> = 252 × 243 x<sup>5</sup>y<sup>5</sup> = 61236x<sup>5</sup>y<sup>5</sup>.","(b) T<sub>r+1</sub> = <sup>12</sup>C<sub>r</sub>a<sup>12−r</sup>(−2b)<sup>r</sup>; r = 7.","Coefficient = <sup>12</sup>C<sub>7</sub>(−2)<sup>7</sup> = 792 × (−128).","= −101376."]]
  ]
};
