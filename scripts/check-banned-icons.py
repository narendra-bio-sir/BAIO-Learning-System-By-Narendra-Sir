#!/usr/bin/env python3
"""Fail if a banned icon appears anywhere in the app.

Narendra Sir's rule: the eye emoji (U+1F441, with or without the emoji
variation selector) is never used in BAIO. This also catches it written as an
HTML entity or a JavaScript escape. Run: python3 scripts/check-banned-icons.py
"""
import re, subprocess, sys

EYE = chr(0x1F441)
PATTERNS = [
    re.escape(EYE),
    r'&#0*128065;', r'&#x0*1f441;',
    r'\\u\{0*1f441\}', r'\\U0001f441',
    r'\\ud83d\\udc41',
]
RX = re.compile('|'.join(PATTERNS), re.I)
SELF = 'scripts/check-banned-icons.py'

files = subprocess.run(['git', 'ls-files'], capture_output=True, text=True, check=True).stdout.split('\n')
bad = []
for f in files:
    if not f or f == SELF:
        continue
    try:
        with open(f, encoding='utf-8') as fh:
            for n, line in enumerate(fh, 1):
                if RX.search(line):
                    bad.append('%s:%d' % (f, n))
    except (UnicodeDecodeError, IsADirectoryError, FileNotFoundError):
        continue
if bad:
    print('The eye icon (U+1F441) is not allowed in BAIO. Remove it from:')
    print('\n'.join(bad))
    sys.exit(1)
print('No banned icons.')
