# Worksheet sources: U21 to U30

Use the [unit guide](unit-guide.md) to choose a lesson or open a proof. Each of the ten units has a Foundation, Apply and Challenge student page, in that order, followed by the same three answer pages. **Give students physical pages 1 to 3 only** in each unit PDF. The footer number refers to the relevant master student or key file and is not a physical page number in a six-page extract.

## Edit and rebuild

`content.json` is the source of truth. It retains the original top-level `title`, `date`, `sources` and `units`. Each unit has `number`, `title`, `topic`, `sources`, `levels`. Each level has `code`, `label`, `focus`, `data`, `questions`, and each numbered task stores a paired `prompt` and `answer`. Each source ID resolves to a full title, URL, checked date and scope inside the same file. `main.typ` and `report-theme.typ` retain the prior Typst layout and dictate how both editions are rendered. Editing a PDF is not needed.

With Python 3, Typst 0.15.1 on PATH, pypdf 6.21.4 and DejaVu Sans available, run locally:

```sh
cd worksheets-source
python3 build.py
```

The default output directory is `worksheets-source/build/`; a different local directory may be given as the sole positional argument. Each of `A4/` and `US-Letter/` contains a 30-page `students.pdf`, a 30-page `keys.pdf` and ten six-page unit PDFs. The build checks page counts, matching unit/level IDs, student versus key labels and compiler diagnostics. Both paper sizes were built. The review ZIP contains all A4 unit proofs and two US Letter proofs (U21 and U30) rather than redundant master packs. Print portrait at actual size. No physical printer or classroom trial was available.

## Data and marking

Work on paper. Numeric input masses, counts, signals and energies supplied for a problem are classroom premises; they are not measurements made for ElementaLearn. Use the stated rounded molar masses within each problem. Exact atom inventories and stoichiometric coefficients are counts, not measurements. A few intermediate decimals are retained to show equivalences. Model dipoles are signed arbitrary units; mass spectrum stick heights in U30 assume equal response unless otherwise specified. Model atomic masses in averages are nominal, not high-precision isotope masses.

Give credit for the entity and unit in addition to the arithmetic. For a qualitative answer, look for the feature that rules out the competing explanation. Accept a rotated structure, a correctly labelled equivalent drawing or an algebraically equivalent calculation. The three level names describe the task, not an assessed grade level or an exam-board tier.

After changing data, rerun the numeric checks at the pack root. The checks deliberately fail if bound content changes; update a case and its reviewed content fingerprint only after independently checking the new exercise. Do not update a fingerprint just to silence a failure.
