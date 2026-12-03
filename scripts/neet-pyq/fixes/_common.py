import re as _re
def ML(rows, h1='List-I', h2='List-II', lab='ABCD', rom=('i', 'ii', 'iii', 'iv')):
    """rows: list of (left, right) -> match table html with (A)/(i) labels"""
    body = ''.join('<tr><td>(%s) %s</td><td>(%s) %s</td></tr>' % (lab[k], a, rom[k], b) for k, (a, b) in enumerate(rows))
    return '<table class="ml"><tr><th>%s</th><th>%s</th></tr>%s</table>' % (h1, h2, body)
def MO(*opts):
    """MO('iii i iv ii', ...) -> 'A-iii, B-i, C-iv, D-ii'"""
    return [', '.join('%s-%s' % (L, r) for L, r in zip('ABCD', o.split())) for o in opts]
def S(x): return '<sub>%s</sub>' % x
def P(x): return '<sup>%s</sup>' % x
def I(x): return '<i>%s</i>' % x
CH = 'Choose the correct answer from the options given below.'
