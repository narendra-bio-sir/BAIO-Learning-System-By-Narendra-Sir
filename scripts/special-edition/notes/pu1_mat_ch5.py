# I PUC Maths Ch 5 Linear Inequalities: Special Edition notes, keyed by NCERT page number.
JOIN = {}
SEC = {92: 'Examples 1–2', 93: 'Examples 3–6', 94: 'Examples 7–8', 95: 'Exercise 5.1', 96: 'Miscellaneous Examples', 97: 'Examples 12–13', 98: 'Miscellaneous Exercise', 99: 'Summary'}
NOTES = {
 89: [{'h': '5.1 Introduction', 'c': 't', 'b': ['Many real problems compare quantities: budgets, production limits, marks needed', 'Linear inequalities in one variable and their graphs']},
      {'h': '5.2 Inequalities', 'c': 'p', 'b': ['Ravi has ₹200 to buy rice at ₹30 a packet: 30x < 200 (money left) or 30x ≤ 200', 'Reshma buys registers (₹40) and pens (₹20) with ₹120: 40x + 20y ≤ 120']}],
 90: [{'h': 'Kinds of inequalities', 'c': 't', 'tb': [['Numerical', '3 < 5, 7 > 5'], ['Literal', 'x < 5, y > 2, x ≥ 3'], ['Double', '3 < 5 < 7, 2 < y < 4'], ['Strict', '< or >'], ['Slack', '≤ or ≥']], 'b': ['<b>Two real numbers or algebraic expressions related by <, >, ≤, ≥ form an inequality</b>']},
      {'h': 'Linear inequalities', 'c': 'p', 'b': ['One variable: ax + b < 0, ax + b ≥ 0 …', 'Two variables: ax + by < c …', 'Quadratic: ax<sup>2</sup> + bx + c ≤ 0 (not linear)']}],
 91: [{'h': '5.3 Solving in one variable', 'c': 't', 'b': ['Values that make the inequality true: <b>solutions</b>; all of them: <b>solution set</b>', 'Trial and error is slow; use rules']},
      {'h': 'Rules', 'c': 'p', 'ck': ['Rule 1: equal numbers may be added to (or subtracted from) both sides without changing the sign', 'Rule 2: both sides may be multiplied (or divided) by the same positive number; with a <b>negative</b> number the sign is <b>reversed</b>']}],
 92: [{'h': 'Examples 1–2', 'c': 't', 'b': ['30x < 200: x < 20/3; for natural x: {1, 2, 3, 4, 5, 6}; for integers: {…, −1, 0, 1, …, 6}', '5x − 3 < 3x + 1: x < 2; for integers {…, −1, 0, 1}']}],
 93: [{'h': 'Examples 3–6 (Fig 5.1)', 'c': 't', 'b': ['4x + 3 < 6x + 7 ⇒ x > −2: (−2, ∞)', '(5 − 2x)/3 ≤ x/6 − 5 ⇒ x ≥ 8: [8, ∞)', '7x + 3 < 5x + 9 ⇒ x < 3; graph with hollow dot at 3', 'Show solution on the number line: hollow dot = excluded, solid dot = included']}],
 94: [{'h': 'Examples 7–8 (Fig 5.2)', 'c': 't', 'b': ['(3x − 4)/2 ≥ (x + 1)/4 − 1 ⇒ x ≥ 1: solid dot at 1, ray to the right', '7x + 3 < 5x + 9 graphed on the number line']}],
 95: [{'h': 'Exercise 5.1 focus', 'c': 't', 'ck': ['Solve 24x < 100 for natural numbers and integers', 'Solve and represent on number line', 'Word problems: marks needed (average at least 60), consecutive odd numbers with sum constraints', 'Triangle side constraints: longest side and perimeter']}],
 96: [{'h': 'Examples 9–11', 'c': 't', 'b': ['Double inequality: −8 ≤ 5x − 3 < 7 ⇒ −1 ≤ x < 2', '−5 ≤ (5 − 3x)/2 ≤ 8 ⇒ −11/3 ≤ x ≤ 5', 'System: 3x − 7 < 5 + x and 11 − 5x ≤ 1 ⇒ 2 ≤ x < 6']},
      {'h': 'Hint', 'c': 'p', 'tip': 'For a system, solve each inequality and take the common (intersection) part'}],
 97: [{'h': 'Example 11 graph (Fig 5.3)', 'c': 't', 'b': ['Common part of x < 6 and x ≥ 2 shown in bold: 2 ≤ x < 6']},
      {'h': 'Example 12: temperature range', 'c': 'o', 'b': ['HCl solution kept between 30 °C and 35 °C; F = (9/5)C + 32', '30 < (5/9)(F − 32) < 35 ⇒ 86 °F < F < 95 °F']},
      {'h': 'Example 13: boric acid', 'c': 'p', 'b': ['640 L of 8% boric acid diluted with x L of 2% solution; mixture between 4% and 6%', '320 L < x < 1280 L']}],
 98: [{'h': 'Miscellaneous exercise focus', 'c': 't', 'ck': ['Solve 2 ≤ 3x − 4 ≤ 5; −15 < 3(x − 2)/5 ≤ 0', 'IQ formula: IQ = (MA/CA) × 100; range of mental age', 'Temperature conversion ranges', 'Mixing solutions to stay within limits']}],
 99: [{'h': 'Summary', 'c': 't', 'ck': ['Inequality: statement with <, >, ≤, ≥', 'Same number may be added or subtracted on both sides', 'Multiply/divide by positive number: sign unchanged; by negative: sign reversed', 'Solutions shown on a number line: hollow dot for excluded, solid for included']},
      {'h': 'Quick checks', 'c': 'p', 'qa': [['Solve −3x > 6.', 'x < −2'], ['Interval for 2 ≤ x < 5?', '[2, 5)'], ['Is x ≥ 3 strict or slack?', 'Slack']]}],
}
