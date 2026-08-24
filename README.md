# The Label Reader

A skincare and makeup ingredient lookup that answers the question a bottle never does:
**what is this, and is it a problem for *my* skin?**

Search a product and it pulls up the formula. Search a single ingredient and it tells you what
that thing actually does. Or paste the INCI list straight off the packaging. Every ingredient
comes back with a verdict per skin concern — including the ones that actively help, not just
the ones to avoid.

## What it does

- **Look up a product.** 70 real products on the shelf — cleansers, serums, moisturisers,
  sunscreens and makeup. Pick one and its formula runs straight through the analysis, with a
  headline like *"1 ingredient to avoid for acne-prone + fungal acne"*.
- **Search** 222 ingredients by INCI name, common name (`BHA`, `Vitamin C`, `Cica`), category, or what they do.
- **Read a whole label.** Paste a comma-separated ingredient list and get a ranked report:
  how many to avoid, how many to watch, how many are fine, and what the site didn't recognise.
- **Set a skin profile.** Acne-prone, fungal acne, rosacea, eczema/barrier, sensitive, pregnancy.
  Every verdict on the page recomputes for the concerns you picked.
- **Layering conflicts.** A scanned list is checked for combinations that cancel each other out
  (benzoyl peroxide + retinol, vitamin C + copper peptides) — and for the ones that are myths
  (niacinamide + vitamin C is fine).
- **A dossier for each ingredient:** what it does, how it works, a verdict and note for all six
  concerns, comedogenic and irritation meters, allergen and trigger flags, and how strong the
  evidence actually is.

## Verdict scale

| | meaning |
|---|---|
| **Helps** | actively treats this concern |
| **Safe** | no problem, use freely |
| **Neutral** | does nothing either way |
| **Caution** | fine for some, trouble for others |
| **Avoid** | a known trigger for this concern |

Flags sit alongside the verdict, so an ingredient that is *neutral* for acne but is a fragrance
allergen still shows up as one.

## Structure

```
index.html            markup
assets/styles.css     the visual system
assets/data.js        the ingredient register — the substance of the project
assets/products.js    the product shelf — reference formulas
assets/app.js         search, label parsing, verdicts, conflicts, UI
build.js              inlines everything into dist/index.html
```

Static site, no build step and no dependencies required to run it. Open `index.html`, or serve
the folder with anything (`python3 -m http.server`). `node build.js` produces a single
self-contained `dist/index.html` if you want one file to host.

## Editing the register

Each entry in `assets/data.js` looks like this:

```js
{ n:'Salicylic Acid', aka:['BHA','Beta Hydroxy Acid'], cat:'Exfoliant', ev:'strong',
  com:0, irr:2, f:['starred'],
  does:'An oil-soluble acid that gets down inside the pore…',
  more:'Works at 0.5–2% in leave-ons…',
  v:{acne:2, fungal:2, rosacea:0, eczema:-1, sensitive:-1, preg:0},
  note:{acne:'The best-evidenced over-the-counter ingredient for blackheads…'} }
```

`v` runs from `2` (helps) to `-2` (avoid); a concern left out defaults to `0`. `com` is the 0–5
comedogenic rating, `irr` is 0–3 irritation potential, `f` is a list of flag keys defined at the
top of the file, and `note` overrides the generic wording for a specific concern.

## Editing the shelf

Each product in `assets/products.js` is a brand, a name, a category, optional search keywords,
and the ingredient list as a plain INCI string:

```js
{ b:'CeraVe', n:'Foaming Facial Cleanser', c:'Cleanser', k:['normal to oily'],
  ing:'Aqua, Cocamidopropyl Hydroxysultaine, Glycerin, …' }
```

Nothing else is needed — the `ing` string is parsed and resolved against the register at load.
Every ingredient in the shipped catalogue resolves to a register entry; `node` the coverage of a
new product by loading the page and checking its "not in register" tally reads zero.

## A note on product formulas

The shelf is a bundled reference, not a live database. There is no product API behind this site:
formulas are reconstructed from published ingredient lists, and published artifacts cannot make
external requests anyway. That has consequences worth being straight about:

- A product result reflects the formula **on file**, not the bottle in your hand.
- Brands reformulate, and the same product name often has different formulas by region.
- Absence of a flag is not proof of absence — if an ingredient is missing from the stored list,
  the analysis cannot flag it.

So every product page carries the caveat and a **Paste my own label** button that drops the stored
list into the scanner for you to correct against your own packaging. The pasted-label path is the
ground truth; the shelf is the shortcut.

## Where the ratings come from

Published comedogenicity data, dermatology guidance for acne, rosacea and atopic dermatitis,
EU fragrance-allergen labelling, and the malassezia feeding profile that underlies fungal acne.
The `ev` field records how strong the evidence is for each ingredient, so "well-evidenced" means
human clinical trials rather than lab or marketing data.

The 0–5 comedogenic scale is worth a caveat, and the site states it: it comes largely from
mid-century tests on rabbit ears at concentrations far above what any real product contains.
Treat a high rating as a reason to watch an ingredient, not proof it will break you out.

## Not medical advice

This is a reference, not a diagnosis. Skin is individual and the only real test is your own face.
For persistent acne, rosacea, eczema, or anything you are treating during pregnancy, see a
dermatologist. Prescription ingredients are included for reference only.
