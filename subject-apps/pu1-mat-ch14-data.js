/* BAIO · I PUC Mathematics · Chapter 14: Probability — original content for the BAIO app */
window.SUBJECT_APP = {
  id:"pu1-mat-ch14", subject:"Mathematics", cls:'I PUC', ch:14, title:"Probability",
  premiumKey:"pu1match14_premium_unlock", codeKey:"MAT-CH14-PU1-PREMIUM", icon:"🪙",
  eyebrow:"I PUC Mathematics · KCET / JEE aligned",
  tabLabels:{"numericals":{"en":"✍️ Solved Examples","kn":"✍️ ಬಿಡಿಸಿದ ಉದಾಹರಣೆಗಳು","hi":"✍️ हल किए उदाहरण"},"neet":{"en":"JEE Main Practice","kn":"JEE Main ಅಭ್ಯಾಸ","hi":"JEE Main अभ्यास"},"formulas":{"en":"🧮 Key Results","kn":"🧮 ಮುಖ್ಯ ಫಲಿತಾಂಶಗಳು","hi":"🧮 मुख्य परिणाम"}},
  intro:"Random experiments, outcomes and sample spaces, events and their types, algebra of events, mutually exclusive and exhaustive events, the axiomatic approach to probability, probability of equally likely outcomes, of the event \"A or B\" and of the event \"not A\".",

  notes:[
    {t:"Random experiments and sample space", b:[
      "A <b>random experiment</b> has more than one possible outcome, and its outcome cannot be predicted in advance, though all possible outcomes are known.",
      "Each possible result is an <b>outcome</b> (sample point). The set of all outcomes is the <b>sample space</b> S.",
      "Toss of a coin: S = {H, T}. Two coins: S = {HH, HT, TH, TT}. A die: S = {1, 2, 3, 4, 5, 6}. Two dice: 36 outcomes (i, j).",
      "Tossing n coins gives 2<sup>n</sup> outcomes; throwing n dice gives 6<sup>n</sup> outcomes."]},
    {t:"Events", b:[
      "An <b>event</b> is any subset of the sample space. An event E occurs if the outcome belongs to E.",
      "<b>Impossible event:</b> φ. <b>Sure event:</b> S. <b>Simple event:</b> a single outcome. <b>Compound event:</b> more than one outcome.",
      "<b>Complementary event</b> A′ (not A) = S − A.",
      "A or B = A ∪ B; A and B = A ∩ B; A but not B = A − B = A ∩ B′."]},
    {t:"Mutually exclusive and exhaustive events", b:[
      "A and B are <b>mutually exclusive</b> if A ∩ B = φ: they cannot occur together.",
      "Events E<sub>1</sub>, E<sub>2</sub>, …, E<sub>n</sub> are <b>exhaustive</b> if E<sub>1</sub> ∪ E<sub>2</sub> ∪ … ∪ E<sub>n</sub> = S.",
      "If they are also pairwise disjoint, they are <b>mutually exclusive and exhaustive</b>; then P(E<sub>1</sub>) + … + P(E<sub>n</sub>) = 1.",
      "Simple events of a sample space are always mutually exclusive and exhaustive."]},
    {t:"Axiomatic approach to probability", b:[
      "Probability is a function P from the events of S to [0, 1] satisfying: (i) P(E) ≥ 0, (ii) P(S) = 1, (iii) P(E ∪ F) = P(E) + P(F) for mutually exclusive E and F.",
      "Consequences: P(φ) = 0; 0 ≤ P(E) ≤ 1; P(E) is the sum of the probabilities of the outcomes in E.",
      "For <b>equally likely outcomes</b>: P(E) = n(E)/n(S) = number of favourable outcomes / total outcomes.",
      "Odds in favour of E = n(E) : n(E′); odds against = n(E′) : n(E)."]},
    {t:"Addition rule and complement", b:[
      "<b>Addition rule:</b> P(A ∪ B) = P(A) + P(B) − P(A ∩ B).",
      "For mutually exclusive events P(A ∪ B) = P(A) + P(B).",
      "Three events: P(A ∪ B ∪ C) = P(A) + P(B) + P(C) − P(A ∩ B) − P(B ∩ C) − P(A ∩ C) + P(A ∩ B ∩ C).",
      "<b>Complement:</b> P(not A) = P(A′) = 1 − P(A).",
      "P(A only) = P(A ∩ B′) = P(A) − P(A ∩ B).",
      "Counting with combinations: P(drawing 2 aces from 52 cards) = <sup>4</sup>C<sub>2</sub>/<sup>52</sup>C<sub>2</sub> = 1/221."]},
    {t:"Useful facts", b:[
      "A pack of 52 cards has 4 suits (spades, clubs black; hearts, diamonds red) of 13 cards each; 12 face cards (J, Q, K), 4 aces.",
      "Two dice: the sum 7 occurs in 6 ways (most likely sum); sums 2 and 12 in 1 way each.",
      "Leap year: 366 days = 52 weeks + 2 days, so P(53 Sundays) = 2/7.",
      "A probability can never be negative or greater than 1: answers such as 7/5 or −0.2 signal an error."]}
  ],

  formulas:[
    ["Classical probability","P(E) = n(E)/n(S)","equally likely outcomes"],
    ["Range","0 ≤ P(E) ≤ 1",""],
    ["Sure / impossible","P(S) = 1;  P(φ) = 0",""],
    ["Complement","P(A′) = 1 − P(A)",""],
    ["Addition rule","P(A ∪ B) = P(A) + P(B) − P(A ∩ B)",""],
    ["Mutually exclusive","P(A ∪ B) = P(A) + P(B)","A ∩ B = φ"],
    ["A only","P(A ∩ B′) = P(A) − P(A ∩ B)",""],
    ["Neither A nor B","P(A′ ∩ B′) = 1 − P(A ∪ B)",""],
    ["Three events","P(A ∪ B ∪ C) = ΣP(A) − ΣP(A ∩ B) + P(A ∩ B ∩ C)",""],
    ["Exhaustive, exclusive","ΣP(E<sub>i</sub>) = 1",""],
    ["Odds in favour","n(E) : n(E′)",""],
    ["Sample space sizes","n coins: 2<sup>n</sup>;  n dice: 6<sup>n</sup>",""]
  ],

  numericals:[
    {q:"A die is thrown. Find the probability of getting a prime number.",
     s:["S = {1, …, 6}; primes {2, 3, 5}","P = 3/6"], a:"1/2"},
    {q:"Two coins are tossed. Find the probability of getting at least one head.",
     s:["S = {HH, HT, TH, TT}; P(no head) = 1/4","P(at least one head) = 1 − 1/4"], a:"3/4"},
    {q:"Two dice are thrown. Find the probability that the sum is 8.",
     s:["Favourable: (2, 6), (3, 5), (4, 4), (5, 3), (6, 2) — 5","P = 5/36"], a:"5/36"},
    {q:"A card is drawn from a well-shuffled pack of 52. Find the probability that it is a king or a heart.",
     s:["P(K) = 4/52, P(H) = 13/52, P(K ∩ H) = 1/52","P = (4 + 13 − 1)/52 = 16/52"], a:"4/13"},
    {q:"If P(A) = 0.42, P(B) = 0.48 and P(A ∩ B) = 0.16, find P(A ∪ B), P(A′) and P(B′).",
     s:["P(A ∪ B) = 0.42 + 0.48 − 0.16 = 0.74","P(A′) = 0.58; P(B′) = 0.52"], a:"0.74; 0.58; 0.52"},
    {q:"If E and F are mutually exclusive with P(E) = 0.3 and P(F) = 0.45, find P(E ∪ F) and P(neither E nor F).",
     s:["P(E ∪ F) = 0.75","P(E′ ∩ F′) = 1 − 0.75 = 0.25"], a:"0.75; 0.25"},
    {q:"A bag has 5 red and 3 black balls. Two balls are drawn at random. Find the probability that both are red.",
     s:["n(S) = <sup>8</sup>C<sub>2</sub> = 28; n(E) = <sup>5</sup>C<sub>2</sub> = 10","P = 10/28"], a:"5/14"},
    {q:"Find the probability that a leap year selected at random has 53 Sundays.",
     s:["366 days = 52 weeks + 2 extra days","Extra-day pairs: (Sun, Mon), (Mon, Tue), …, (Sat, Sun) — 7, of which 2 contain Sunday"], a:"2/7"},
    {q:"A committee of 2 is chosen from 4 men and 2 women. Find the probability that it has exactly 1 woman.",
     s:["n(S) = <sup>6</sup>C<sub>2</sub> = 15; n(E) = <sup>2</sup>C<sub>1</sub> × <sup>4</sup>C<sub>1</sub> = 8","P = 8/15"], a:"8/15"},
    {q:"In a class, 40% read English, 20% Hindi and 10% both. Find the probability that a student chosen at random reads neither.",
     s:["P(E ∪ H) = 0.4 + 0.2 − 0.1 = 0.5","P(neither) = 1 − 0.5"], a:"0.5"},
    {q:"Three coins are tossed. Find the probability of getting exactly two heads.",
     s:["S has 8 outcomes; favourable HHT, HTH, THH","P = 3/8"], a:"3/8"},
    {q:"The odds in favour of an event are 3 : 5. Find its probability.",
     s:["P = 3/(3 + 5)"], a:"3/8"}
  ],

  mcq:[
    ["The probability of the sure event is","1|0|1/2|−1",0,"P(S) = 1."],
    ["The probability of the impossible event is","1|1/2|undefined|0",3,"P(φ) = 0."],
    ["The number of outcomes when two dice are thrown is","12|6|36|18",2,"6<sup>2</sup>."],
    ["The number of outcomes when 3 coins are tossed is","6|8|3|9",1,"2<sup>3</sup>."],
    ["If P(A) = 0.35, then P(A′) is","0.35|0.65|0.75|1.35",1,"1 − 0.35."],
    ["Two events A and B are mutually exclusive if","A ∩ B = φ|A ∪ B = S|A = B|A ⊂ B",0,"Cannot occur together."],
    ["For mutually exclusive events, P(A ∪ B) equals","P(A) × P(B)|P(A) − P(B)|1|P(A) + P(B)",3,"No overlap."],
    ["P(A ∪ B) equals","P(A) + P(B)|P(A)P(B)|P(A) + P(B) − P(A ∩ B)|P(A) + P(B) + P(A ∩ B)",2,"Addition rule."],
    ["The probability of getting a head in a single toss of a fair coin is","1|0|1/2|1/4",2,"1 of 2."],
    ["The probability of getting an even number on a die is","1/3|1/2|1/6|2/3",1,"{2, 4, 6}."],
    ["The probability of drawing an ace from a pack of 52 cards is","1/13|1/52|1/4|4/13",0,"4/52."],
    ["Which of these cannot be a probability?","0.5|0|1|1.2",3,"Must be in [0, 1]."],
    ["If events E<sub>1</sub>, …, E<sub>n</sub> are mutually exclusive and exhaustive, ΣP(E<sub>i</sub>) =","0|n|1/n|1",3,"They fill S."],
    ["The probability of getting a sum of 7 with two dice is","1/36|7/36|1/6|1/12",2,"6/36."],
    ["The probability of getting a face card from a pack of 52 cards is","1/13|3/13|4/13|12/13",1,"12/52."],
    ["An event with a single outcome is called a","simple event|compound event|sure event|impossible event",0,"Elementary event."],
    ["P(A ∩ B′) equals","P(A) − P(A ∩ B)|P(A) + P(B)|1 − P(A)|P(B) − P(A)",0,"A only."],
    ["The probability of getting a number greater than 4 on a die is","1/2|2/3|1/6|1/3",3,"{5, 6}."],
    ["The complement of the event \"at least one head\" in tossing two coins is","exactly one head|two heads|no head|at most one head",2,"{TT}."],
    ["The odds against an event of probability 1/4 are","1 : 3|3 : 1|1 : 4|4 : 1",1,"P(E′) : P(E)."]
  ],

  neet:[
    ["Two dice are thrown. The probability that the sum is a prime number is","1/2|5/12|7/18|1/3",1,"Sums 2, 3, 5, 7, 11: 1 + 2 + 4 + 6 + 2 = 15 ways."],
    ["Four cards are drawn from a pack of 52. The probability that all are spades is","<sup>13</sup>C<sub>4</sub>/<sup>52</sup>C<sub>4</sub>|1/4|(1/4)<sup>4</sup>|13/52",0,"Combinations."],
    ["If P(A) = 3/5 and P(B) = 1/5 for mutually exclusive A and B, P(A ∪ B) is","3/25|2/5|1|4/5",3,"Add."],
    ["The probability that a non-leap year has 53 Mondays is","2/7|0|1/7|1/53",2,"365 = 52 weeks + 1 day."],
    ["A letter is chosen from the word ASSASSINATION. The probability that it is a vowel is","7/13|5/13|6/13|4/13",2,"A 3, I 2, O 1."],
    ["If P(A ∪ B) = 0.8, P(A) = 0.5, P(B) = 0.4, then P(A ∩ B) is","0.2|0.1|0.9|0.3",1,"0.5 + 0.4 − 0.8."],
    ["Three letters are put in three addressed envelopes at random. The probability that all go to the right envelopes is","1/6|1/3|1/2|1/27",0,"1 of 3!."],
    ["A, B, C are mutually exclusive and exhaustive with P(B) = 1.5 P(A) and P(C) = 0.5 P(B). Then P(A) is","6/13|3/13|1/3|4/13",3,"P(A)(1 + 1.5 + 0.75) = 1."],
    ["From 5 boys and 4 girls, 3 are chosen. The probability that all are girls is","4/9|1/84|1/9|1/21",3,"<sup>4</sup>C<sub>3</sub>/<sup>9</sup>C<sub>3</sub> = 4/84."],
    ["The probability that in a random arrangement of the letters of PROBABILITY the two I’s come together is","1/11|1/55|2/11|9/11",2,"(10!/2!) ÷ (11!/(2! 2!)) = 2/11."],
    ["If A and B are events with P(A) = 0.25, P(B) = 0.5 and P(A ∩ B) = 0.14, P(neither A nor B) is","0.61|0.39|0.11|0.75",1,"1 − (0.25 + 0.5 − 0.14)."],
    ["A number is chosen from 1 to 100. The probability that it is divisible by 3 or 5 is","47/100|33/100|53/100|20/100",0,"33 + 20 − 6."]
  ],

  kcet:[
    ["The sample space of tossing a coin is","{H}|{T}|{H, T}|{HH, TT}",2,"Two outcomes."],
    ["The probability of getting 6 on a die is","1/2|1/6|1/3|6",1,"1 of 6."],
    ["P(A) + P(A′) equals","1|0|2|P(A)",0,"Complement."],
    ["The probability of drawing a red card from a pack of 52 is","1/4|1/13|13/52|1/2",3,"26/52."],
    ["If P(E) = 0.05, then P(not E) is","0.05|0.5|1.05|0.95",3,"1 − 0.05."],
    ["The number of elements in the sample space of throwing a die twice is","12|6|36|72",2,"6 × 6."],
    ["Getting a 7 on a single die is an","sure event|impossible event|simple event|compound event",1,"Not in S."],
    ["P(A ∪ B) for mutually exclusive A, B with P(A) = 0.2, P(B) = 0.3 is","0.5|0.06|0.1|0.44",0,"Add."],
    ["The probability of getting a doublet when two dice are thrown is","1/6|1/36|1/3|1/12",0,"6/36."],
    ["A bag has 3 red and 2 blue balls. The probability of drawing a blue ball is","3/5|1/2|2/3|2/5",3,"2/5."],
    ["The probability of getting a number less than 7 on a die is","0|5/6|1|1/6",2,"Sure event."],
    ["If odds in favour are 2 : 3, the probability is","2/3|2/5|3/5|1/3",1,"2/(2 + 3)."]
  ],

  board:[
    [1,"Define the sample space of a random experiment.",["The set of all possible outcomes of a random experiment is called its sample space."]],
    [1,"If P(A) = 2/11, find P(not A).",["P(A′) = 1 − 2/11 = 9/11."]],
    [1,"Write the sample space when a coin is tossed twice.",["S = {HH, HT, TH, TT}."]],
    [2,"A die is rolled. Let E be \"a number greater than 3\" and F be \"an even number\". Find E ∩ F and E ∪ F.",["E = {4, 5, 6}, F = {2, 4, 6}.","E ∩ F = {4, 6}; E ∪ F = {2, 4, 5, 6}."]],
    [2,"A card is drawn from a pack of 52 cards. Find the probability that it is (i) a diamond (ii) not an ace.",["(i) 13/52 = 1/4.","(ii) 1 − 4/52 = 48/52 = 12/13."]],
    [2,"Check whether P(A) = 0.5, P(B) = 0.7, P(A ∩ B) = 0.6 are consistent.",["P(A ∩ B) cannot exceed P(A).","0.6 > 0.5, so the assignment is not possible."]],
    [3,"Two dice are thrown. Find the probability that (i) the sum is a multiple of 3 (ii) the sum is at least 10 (iii) a doublet appears.",["(i) Sums 3, 6, 9, 12: 2 + 5 + 4 + 1 = 12 ways ⇒ 12/36 = 1/3.","(ii) Sums 10, 11, 12: 3 + 2 + 1 = 6 ways ⇒ 1/6.","(iii) 6 doublets ⇒ 6/36 = 1/6."]],
    [3,"In a class of 60 students, 30 opted for NCC, 32 for NSS and 24 for both. A student is chosen at random. Find the probability that the student opted for (i) NCC or NSS (ii) neither (iii) NSS but not NCC.",["(i) P(A ∪ B) = (30 + 32 − 24)/60 = 38/60 = 19/30.","(ii) 1 − 19/30 = 11/30.","(iii) P(NSS only) = (32 − 24)/60 = 8/60 = 2/15."]],
    [5,"A bag contains 6 red, 4 white and 5 blue balls. Three balls are drawn at random. Find the probability that (i) all are red (ii) one of each colour (iii) at least one is white.",["n(S) = <sup>15</sup>C<sub>3</sub> = 455.","(i) <sup>6</sup>C<sub>3</sub>/455 = 20/455 = 4/91.","(ii) 6 × 4 × 5/455 = 120/455 = 24/91.","(iii) No white: <sup>11</sup>C<sub>3</sub> = 165 ⇒ P(no white) = 165/455 = 33/91.","P(at least one white) = 1 − 33/91 = 58/91."]],
    [5,"State the axioms of probability and prove that (i) P(φ) = 0 (ii) P(A′) = 1 − P(A) (iii) P(A ∪ B) = P(A) + P(B) − P(A ∩ B).",["Axioms: P(E) ≥ 0; P(S) = 1; P(E ∪ F) = P(E) + P(F) for mutually exclusive E, F.","(i) S ∪ φ = S with S ∩ φ = φ ⇒ P(S) + P(φ) = P(S) ⇒ P(φ) = 0.","(ii) A ∪ A′ = S, A ∩ A′ = φ ⇒ P(A) + P(A′) = 1 ⇒ P(A′) = 1 − P(A).","(iii) A ∪ B = A ∪ (B − A), disjoint ⇒ P(A ∪ B) = P(A) + P(B − A).","B = (A ∩ B) ∪ (B − A), disjoint ⇒ P(B − A) = P(B) − P(A ∩ B); so P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."]]
  ]
};
