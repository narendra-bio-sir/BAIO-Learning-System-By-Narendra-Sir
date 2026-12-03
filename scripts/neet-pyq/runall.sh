# NEET PYQ pipeline (2021-2025). Inputs live outside the repo: ../neet/neet-YYYY.pdf (the papers), ../venv (Python with PyMuPDF,
# Pillow, numpy) and pages/<key>/pNN.png + .tsv (pages rendered at 220 dpi and OCRed with Tesseract, for the scanned 2021/2022 books).
# Crops land in out/<key>/. Text drafts: extract_text.py (2023-2025 PDFs with a text layer) and ocr_text.py (2021/2022 scans)
# write text/<key>.json; fixes/<key>.py holds the hand-typed corrections (every question checked against the paper);
# merge.py combines them into final/<key>.json + figout/*.webp; `python build.py <repo>` writes pyq/pyq-neet-papers.js
# and copies the figures to pyq-assets/neet-fig/.
set -e
PY=../venv/bin/python
B=../neet/neet-2023.pdf
for a in "n2023b 0 10 100" "n2023p 18 22 50" "n2023c 28 33 50"; do set -- $a; RUNHEAD='Topicwise|^Solved$' $PY -I runtext.py $B $1 $2 $3 0 -48 $4 'Answer Key'; done
$PY -I runtext.py ../neet/neet-2024.pdf n2024 1 26 45 812 200
$PY -I runtext.py ../neet/neet-2025.pdf n2025 1 24 45 818 180
export STOP='Answer\s*Key' TOL=55
for a in "n2021 n2021b bio 0 10 100" "n2021 n2021c che 13 18 50" "n2021 n2021p phy 20 26 50" "n2022 n2022b bio 0 9 100" "n2022 n2022c che 12 18 50" "n2022 n2022p phy 20 24 50"; do set -- $a; $PY -I runscan.py $@; done
for a in "2025 n2025 1 1234" "2024 n2024 1 1234" "2023 n2023b 0 abcd" "2023 n2023p 18 abcd" "2023 n2023c 28 abcd"; do set -- $a; $PY -I extract_text.py ../neet/neet-$1.pdf $2 $3 $4; done
OMP_THREAD_LIMIT=1 $PY -I ocr_text.py n2021b n2021c n2021p n2022b n2022c n2022p
# NEET 2026 / RE-NEET 2026 (scans): no draft text; fixes/n2026.py and fixes/nre2026.py hold the typed questions, answers and tags,
# with diagrams redrawn as SVG (svgdraw.py) or cleaned crops from the 220-dpi page renders.
python3 -c "import json;[json.dump([{'n':n,'q':'','o':None,'figs':[],'flags':[]} for n in range(1,181)],open('text/%s.json'%k,'w')) for k in ('n2026','nre2026')]"
$PY -I merge.py n2021b n2021c n2021p n2022b n2022c n2022p n2023b n2023c n2023p n2024 n2025 n2026 nre2026
