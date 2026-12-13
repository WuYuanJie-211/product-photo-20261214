# Product Photo Prompt Formula

[![make.fun](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/WuYuanJie-211/product-photo-20261214/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/WuYuanJie-211/product-photo-20261214/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)

This entry writes a reusable product-photo prompt formula — a fill-in
template covering product, camera angle, lens, background, lighting and
style, plus a worked earbuds example — to `/output/entry.txt` (or
`$ENTRY_OUTPUT_PATH` when set). Before writing, the program validates the
780-character gate: the text must be 1–780 Unicode code points, contain no
CR/LF, and be non-blank. The output file is written with mode 0644 and
chmodded to 0644 so the grader can read it as another identity. Plain Node
TypeScript, no dependencies; nothing is written into the repository
directory itself.
