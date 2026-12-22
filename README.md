# Herbarium · African traditional medicine research explorer

[Explore the live atlas](https://dakeshra.github.io/herbarium-atlas/) · [Damilare Keshinro’s portfolio](https://dakeshra.github.io/damilare-keshinro/#projects)

![Plant catalogue and local names in Herbarium](preview.png)

Search 196 catalogue entries, compare 59 chemical measurements and explore the countries mentioned in local names. Try **thymol** in Oil chemistry or **Acacia nilotica** in Ask the atlas.

## Evidence and limits

- Catalogue entries come from the cleaned sheet of species_list.xlsx. NMP identifiers are preserved. Country mentions describe recorded names, not native ranges.
- 19 records have matching headings in the West African Health Organization’s West African Herbal Pharmacopoeia. PDF page numbering includes the cover.
- Measurements come from Table 1 in [Oyemitan et al.](https://doi.org/10.1016/j.toxrep.2017.07.001) and [Owokotomo et al.](https://doi.org/10.5539/ijc.v4n2p34).
- Search uses keyword lookup and a 48-component latent semantic model for related records. Similarity and chemical measurements cannot establish clinical benefit, safety or dosage.

## Run locally

Open index.html directly. Searches run in the browser. External DOI links require internet access. Run `node test.cjs` to check the lookup logic.

The generated data.js is included. Rebuilding it with Python requires PyMuPDF, openpyxl, numpy, scikit-learn and the original research files in the location specified in build.py. Source spreadsheets and PDFs are excluded.
