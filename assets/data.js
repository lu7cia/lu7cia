/* THE LABEL READER — ingredient register
 * v: verdict per concern. 2 = actively helps, 1 = safe & useful, 0 = neutral,
 *   -1 = caution, -2 = avoid. Missing concern = 0.
 * com: comedogenic rating 0-5 (dated rabbit-ear assay, see caveat in UI). null = n/a.
 * irr: irritation potential 0-3.
 */
window.CONCERNS = [
  { id: 'acne',      label: 'Acne-prone',    blurb: 'Clogged pores, blackheads, inflamed breakouts' },
  { id: 'fungal',    label: 'Fungal acne',   blurb: 'Malassezia folliculitis — itchy uniform bumps' },
  { id: 'rosacea',   label: 'Rosacea',       blurb: 'Flushing, visible vessels, papules' },
  { id: 'eczema',    label: 'Eczema / barrier', blurb: 'Dry, cracked, reactive, compromised barrier' },
  { id: 'sensitive', label: 'Sensitive',     blurb: 'Stings, burns, reacts to fragrance' },
  { id: 'preg',      label: 'Pregnancy',     blurb: 'Pregnant or breastfeeding' }
];

window.FLAGS = {
  fungal:   { label: 'Feeds malassezia', tone: 'warn' },
  fragrance:{ label: 'Fragrance', tone: 'warn' },
  eo:       { label: 'Essential oil', tone: 'warn' },
  alcohol:  { label: 'Drying alcohol', tone: 'warn' },
  sulfate:  { label: 'Sulfate', tone: 'warn' },
  photo:    { label: 'Sun sensitising', tone: 'warn' },
  pregavoid:{ label: 'Avoid in pregnancy', tone: 'bad' },
  clog:     { label: 'Known pore-clogger', tone: 'bad' },
  sensitiser:{ label: 'Common allergen', tone: 'bad' },
  scrub:    { label: 'Harsh physical scrub', tone: 'bad' },
  rx:       { label: 'Prescription', tone: 'info' },
  starred:  { label: 'Well-evidenced', tone: 'ok' }
};

window.INGREDIENTS = [
/* ——— EXFOLIANTS ——————————————————————————————————————————— */
{ n:'Salicylic Acid', aka:['BHA','Beta Hydroxy Acid','Betaine Salicylate'], cat:'Exfoliant', ev:'strong', com:0, irr:2, f:['starred'],
  does:'An oil-soluble acid that gets down inside the pore and dissolves the plug of dead skin and sebum sitting in it.',
  more:'Works at 0.5–2% in leave-ons, higher in peels. Because it is lipophilic it goes where water-soluble acids cannot: into the follicle. It is also mildly anti-inflammatory, which is why it calms a red spot as well as unclogging it. Betaine salicylate at 4% is roughly equivalent to 2% salicylic acid and is gentler.',
  v:{acne:2, fungal:2, rosacea:0, eczema:-1, sensitive:-1, preg:0},
  note:{acne:'The best-evidenced over-the-counter ingredient for blackheads and clogged pores.', fungal:'Safe and helpful — it exfoliates the follicle without feeding yeast.', eczema:'Stings badly on cracked skin and can strip an already-thin barrier.', preg:'Topical use at normal cosmetic strengths is generally considered fine; oral salicylates and strong peels are not.'} },

{ n:'Glycolic Acid', aka:['AHA','Alpha Hydroxy Acid'], cat:'Exfoliant', ev:'strong', com:0, irr:3, f:['photo'],
  does:'The smallest AHA. Loosens the glue between dead surface cells so they shed instead of piling up.',
  more:'Smallest molecule of the AHA family, so it penetrates fastest and irritates most. Excellent on texture, dullness and post-acne marks; less useful inside the pore than salicylic acid because it is water-soluble.',
  v:{acne:1, fungal:1, rosacea:-1, eczema:-2, sensitive:-2, preg:0},
  note:{acne:'Good for the marks acne leaves behind. Less good at clearing the pore itself.', rosacea:'Frequently triggers flushing. Mandelic or lactic acid is a safer swap.', sensitive:'The harshest of the common AHAs — start with mandelic instead.'} },

{ n:'Lactic Acid', aka:['AHA'], cat:'Exfoliant', ev:'strong', com:0, irr:2, f:['photo'],
  does:'A larger, gentler AHA that exfoliates and also holds water in the skin.',
  more:'Bigger molecule than glycolic, so it works more slowly and stings less. Unusually for an acid it is also a humectant, so it is the AHA of choice for dry skin.',
  v:{acne:1, fungal:1, rosacea:-1, eczema:-1, sensitive:-1, preg:0},
  note:{acne:'Solid all-rounder for texture and marks.', eczema:'Gentler than glycolic but still an acid on a broken barrier.'} },

{ n:'Mandelic Acid', aka:['AHA'], cat:'Exfoliant', ev:'moderate', com:0, irr:1,
  does:'The largest common AHA. Exfoliates slowly and evenly, with far less sting.',
  more:'Derived from bitter almonds. Its size means slow, shallow penetration — which is exactly why sensitive and darker skin tones tolerate it when glycolic causes rebound pigmentation. Mildly antibacterial too.',
  v:{acne:2, fungal:1, rosacea:0, eczema:-1, sensitive:1, preg:0},
  note:{acne:'The best starting acid for reactive, breakout-prone skin.', sensitive:'The gentlest way into chemical exfoliation.'} },

{ n:'Azelaic Acid', aka:['Azeloyl Glycine','Potassium Azeloyl Diglycinate'], cat:'Multi-active', ev:'strong', com:0, irr:1, f:['starred'],
  does:'Kills acne bacteria, calms redness, unclogs pores and fades dark marks — all at once.',
  more:'Naturally produced by grain yeast. Unusual in that it treats acne, rosacea and pigmentation simultaneously, and it is safe in pregnancy — a combination nothing else offers. 10% over the counter, 15–20% by prescription. Can cause a temporary tingle for the first week or two.',
  v:{acne:2, fungal:2, rosacea:2, eczema:0, sensitive:1, preg:1},
  note:{acne:'One of the few actives that works on both the spot and the mark it leaves.', rosacea:'First-line prescription treatment for papulopustular rosacea.', preg:'Considered safe throughout pregnancy — the usual replacement for retinoids.'} },

{ n:'Gluconolactone', aka:['PHA','Polyhydroxy Acid'], cat:'Exfoliant', ev:'moderate', com:0, irr:0,
  does:'A very large, very slow acid that exfoliates the surface while pulling in moisture.',
  more:'PHAs are too big to reach the nerve endings that make acids sting, so they are the tolerable option for rosacea and eczema. They are also antioxidant and do not increase sun sensitivity the way AHAs do.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:2, preg:0},
  note:{sensitive:'If every acid burns, this is the one to try.'} },

{ n:'Lactobionic Acid', aka:['PHA'], cat:'Exfoliant', ev:'limited', com:0, irr:0,
  does:'A big polyhydroxy acid that hydrates more than it exfoliates.',
  more:'Even larger than gluconolactone. Strong humectant and antioxidant properties, minimal exfoliation, essentially no sting.',
  v:{acne:0, fungal:1, rosacea:1, eczema:1, sensitive:2, preg:0} },

{ n:'Malic Acid', aka:['AHA'], cat:'Exfoliant', ev:'limited', com:0, irr:1, f:['photo'],
  does:'A mild fruit AHA, usually a supporting player in an acid blend.',
  more:'Rarely the star of a formula. Contributes gentle exfoliation and helps adjust pH in mixed-acid products.',
  v:{acne:0, fungal:1, rosacea:0, eczema:-1, sensitive:0, preg:0} },

{ n:'Citric Acid', aka:[], cat:'pH adjuster', ev:'moderate', com:0, irr:1,
  does:'Usually there in tiny amounts to set the product’s pH, not to exfoliate.',
  more:'When it appears at the very end of an ingredient list it is a pH buffer, not an active. At the top of the list in an exfoliant it is doing real AHA work.',
  v:{acne:0, fungal:1, rosacea:0, eczema:0, sensitive:0, preg:0},
  note:{sensitive:'Position on the label tells you everything — last place means it is inert.'} },

{ n:'Tartaric Acid', aka:['AHA'], cat:'Exfoliant', ev:'limited', com:0, irr:1, f:['photo'],
  does:'A grape-derived AHA used mostly to buffer stronger acids in a blend.',
  more:'Moderate exfoliation, good at stabilising the pH of a multi-acid formula.',
  v:{acne:0, fungal:1, rosacea:0, eczema:-1, sensitive:0, preg:0} },

{ n:'Succinic Acid', aka:[], cat:'Multi-active', ev:'limited', com:0, irr:1,
  does:'A mildly antibacterial, oil-controlling acid found in spot treatments.',
  more:'Popular in overnight spot products. Evidence is thin compared to salicylic acid or benzoyl peroxide, but tolerance is good and it rarely causes peeling.',
  v:{acne:1, fungal:1, rosacea:0, eczema:0, sensitive:0, preg:0} },

/* ——— RETINOIDS ————————————————————————————————————————————— */
{ n:'Tretinoin', aka:['Retinoic Acid','All-Trans Retinoic Acid'], cat:'Retinoid', ev:'strong', com:0, irr:3, f:['rx','pregavoid','starred','photo'],
  does:'The prescription gold standard. Speeds up cell turnover so pores never get the chance to block.',
  more:'The only retinoid that needs no conversion in the skin, which is why it is both the most effective and the most irritating. Expect purging for four to eight weeks. Decades of data behind it for acne and photoageing.',
  v:{acne:2, fungal:2, rosacea:-1, eczema:-2, sensitive:-2, preg:-2},
  note:{acne:'Nothing over the counter matches it.', preg:'Avoid. Oral retinoids are proven teratogens and topical use is not worth the debate.', eczema:'Will make a compromised barrier considerably worse before it gets better.'} },

{ n:'Adapalene', aka:['Differin'], cat:'Retinoid', ev:'strong', com:0, irr:2, f:['pregavoid','starred'],
  does:'A stable, targeted retinoid built for acne — now available without a prescription.',
  more:'Binds selectively to the retinoid receptors that matter for acne, which makes it about as effective as tretinoin for comedones but noticeably less irritating. It is also light-stable and can be layered with benzoyl peroxide, unlike tretinoin.',
  v:{acne:2, fungal:2, rosacea:-1, eczema:-1, sensitive:-1, preg:-2},
  note:{acne:'The strongest thing you can buy off a shelf for clogged pores.', preg:'Avoid, as with all retinoids.'} },

{ n:'Retinol', aka:['Vitamin A'], cat:'Retinoid', ev:'strong', com:0, irr:2, f:['pregavoid'],
  does:'Converts in the skin to retinoic acid. Slower and weaker than prescription, still genuinely effective.',
  more:'Two conversion steps to become active, so roughly ten to twenty times weaker than tretinoin at the same percentage. Unstable in light and air — packaging matters as much as percentage. Start at 0.25–0.3% twice a week.',
  v:{acne:2, fungal:2, rosacea:-1, eczema:-1, sensitive:-1, preg:-2} },

{ n:'Retinaldehyde', aka:['Retinal'], cat:'Retinoid', ev:'moderate', com:0, irr:2, f:['pregavoid'],
  does:'One conversion step from active, so it works faster than retinol with similar tolerability.',
  more:'Sits between retinol and tretinoin in strength. Also has some direct antibacterial action against acne bacteria, which retinol lacks.',
  v:{acne:2, fungal:2, rosacea:-1, eczema:-1, sensitive:-1, preg:-2} },

{ n:'Hydroxypinacolone Retinoate', aka:['HPR','Granactive Retinoid'], cat:'Retinoid', ev:'limited', com:0, irr:1, f:['pregavoid'],
  does:'A retinoid ester that binds receptors directly without needing conversion — marketed as low-irritation.',
  more:'Real receptor activity and a good tolerance record, but independent clinical data is thin compared to retinol or adapalene. A reasonable choice if stronger retinoids have failed you.',
  v:{acne:1, fungal:2, rosacea:0, eczema:0, sensitive:1, preg:-2} },

{ n:'Retinyl Palmitate', aka:[], cat:'Retinoid', ev:'limited', com:1, irr:0, f:['pregavoid'],
  does:'The weakest retinoid on the shelf. Three conversion steps from doing anything.',
  more:'Largely a marketing ingredient — it lets a label say "retinol" without the results. If a product leads with this, treat it as a moisturiser.',
  v:{acne:0, fungal:-1, rosacea:0, eczema:0, sensitive:1, preg:-1} },

{ n:'Bakuchiol', aka:['Psoralea Corylifolia Extract'], cat:'Retinoid alternative', ev:'moderate', com:0, irr:0,
  does:'A plant extract that switches on some of the same genes as retinol, without the peeling.',
  more:'Not a retinoid chemically, but head-to-head trials show comparable improvement in fine lines and pigmentation with much less irritation. Weaker on acne than an actual retinoid. Often chosen during pregnancy, though safety data is limited rather than reassuring.',
  v:{acne:1, fungal:1, rosacea:1, eczema:0, sensitive:1, preg:0},
  note:{preg:'Widely recommended as a retinoid swap, but the safety data is thin — check with your doctor rather than the internet.'} },

/* ——— ANTIBACTERIAL / SEBUM ————————————————————————————————— */
{ n:'Benzoyl Peroxide', aka:['BPO'], cat:'Antibacterial', ev:'strong', com:0, irr:3, f:['starred'],
  does:'Releases oxygen into the pore and kills acne bacteria outright. Bacteria cannot become resistant to it.',
  more:'The most effective over-the-counter treatment for inflamed, pus-filled spots. 2.5% works as well as 10% with far less irritation — the higher strengths mostly just burn more. Bleaches towels, pillowcases and hair, permanently.',
  v:{acne:2, fungal:2, rosacea:-1, eczema:-2, sensitive:-2, preg:0},
  note:{acne:'Use it for red, angry spots. Salicylic acid is better for blackheads.', preg:'Generally considered safe in pregnancy at over-the-counter strengths.', eczema:'Extremely drying — expect flaking.'} },

{ n:'Sulfur', aka:['Colloidal Sulfur','Sublimed Sulfur'], cat:'Antibacterial', ev:'moderate', com:0, irr:1,
  does:'Dries out oil, mildly exfoliates and kills both acne bacteria and yeast.',
  more:'An old-fashioned treatment that still earns its place, especially for fungal acne and rosacea papules where retinoids and benzoyl peroxide are too harsh. Smells like eggs. Usually 3–10% in a mask or spot dry-up lotion.',
  v:{acne:2, fungal:2, rosacea:1, eczema:-1, sensitive:0, preg:1} },

{ n:'Zinc PCA', aka:['Zinc Pyrrolidone Carboxylate'], cat:'Sebum control', ev:'moderate', com:0, irr:0,
  does:'Reduces how much oil the skin makes and calms inflammation.',
  more:'A zinc salt bound to a natural moisturising factor, so it controls sebum without the drying you would expect. Often paired with niacinamide.',
  v:{acne:2, fungal:2, rosacea:1, eczema:0, sensitive:1, preg:1} },

{ n:'Zinc Pyrithione', aka:['Pyrithione Zinc'], cat:'Antifungal', ev:'strong', com:0, irr:1,
  does:'An antifungal best known from dandruff shampoo. Directly targets malassezia yeast.',
  more:'The standard treatment for fungal acne when used as a short-contact cleanser on face, chest and back. Not a moisturiser ingredient — apply, wait a couple of minutes, rinse.',
  v:{acne:1, fungal:2, rosacea:0, eczema:0, sensitive:0, preg:0},
  note:{fungal:'Along with ketoconazole, the front-line fix.'} },

{ n:'Ketoconazole', aka:['Nizoral'], cat:'Antifungal', ev:'strong', com:0, irr:1, f:['rx'],
  does:'A proper antifungal that clears malassezia folliculitis and seborrheic dermatitis.',
  more:'1% over the counter in many countries, 2% by prescription. Used as a short-contact wash. If your "acne" is itchy, uniform and clustered on the forehead, chest or back, this is the test that settles it.',
  v:{acne:0, fungal:2, rosacea:1, eczema:0, sensitive:0, preg:0} },

{ n:'Tea Tree Oil', aka:['Melaleuca Alternifolia Leaf Oil','Tea Tree Leaf Oil'], cat:'Essential oil', ev:'moderate', com:0, irr:2, f:['eo','sensitiser'],
  does:'A genuinely antibacterial essential oil — and a genuinely common cause of allergic reactions.',
  more:'5% tea tree oil beats placebo for mild acne, though more slowly than benzoyl peroxide. The catch is that oxidised tea tree oil is one of the most frequent causes of allergic contact dermatitis in cosmetics. Never apply it neat.',
  v:{acne:0, fungal:-1, rosacea:-1, eczema:-2, sensitive:-2, preg:-1},
  note:{acne:'It works, but benzoyl peroxide works better and does not sensitise you.', fungal:'Some malassezia species can metabolise it — results are unpredictable.'} },

/* ——— VITAMIN C & ANTIOXIDANTS —————————————————————————————— */
{ n:'Ascorbic Acid', aka:['L-Ascorbic Acid','Vitamin C','LAA'], cat:'Antioxidant', ev:'strong', com:0, irr:2, f:['starred'],
  does:'The only form of vitamin C with real proof behind it. Brightens marks, blocks free radicals, builds collagen.',
  more:'Needs a low pH (under 3.5) to absorb, which is what makes it sting. Oxidises to a useless orange-brown — if your serum has turned dark, throw it out. 10–20% is the useful range; higher does not help.',
  v:{acne:1, fungal:1, rosacea:-1, eczema:-1, sensitive:-1, preg:1},
  note:{acne:'Fades the brown marks left after a spot heals.', rosacea:'The low pH often triggers flushing — try a THD ascorbate instead.'} },

{ n:'Tetrahexyldecyl Ascorbate', aka:['THD Ascorbate','THDA'], cat:'Antioxidant', ev:'moderate', com:2, irr:0,
  does:'An oil-soluble, stable vitamin C that works at skin-friendly pH without stinging.',
  more:'Penetrates well and does not oxidise the way pure ascorbic acid does. The trade-off is that it is an ester in an oily base, which some acne-prone skin dislikes.',
  v:{acne:0, fungal:-2, rosacea:1, eczema:1, sensitive:1, preg:1},
  note:{fungal:'An ester in an oil base — a common trigger.'} },

{ n:'Sodium Ascorbyl Phosphate', aka:['SAP'], cat:'Antioxidant', ev:'moderate', com:0, irr:0,
  does:'A stable vitamin C derivative with a useful side effect: it kills acne bacteria.',
  more:'Works at neutral pH so it does not sting. Converts to ascorbic acid in the skin, though inefficiently. Studies show a real reduction in inflammatory acne lesions at 5%.',
  v:{acne:2, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1},
  note:{acne:'The vitamin C to pick if you break out — it is mildly antibacterial in its own right.'} },

{ n:'Magnesium Ascorbyl Phosphate', aka:['MAP'], cat:'Antioxidant', ev:'limited', com:0, irr:0,
  does:'A gentle, stable vitamin C derivative aimed at pigmentation.',
  more:'Neutral pH, no sting, modest brightening. Weaker than ascorbic acid but tolerable for skin that cannot take the real thing.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'3-O-Ethyl Ascorbic Acid', aka:['Ethyl Ascorbic Acid','EAA'], cat:'Antioxidant', ev:'limited', com:0, irr:1,
  does:'A stable vitamin C derivative that converts readily and brightens well.',
  more:'One of the better-performing derivatives for pigmentation, with less of the oxidation drama than ascorbic acid. Can still be slightly acidic.',
  v:{acne:1, fungal:1, rosacea:0, eczema:0, sensitive:0, preg:1} },

{ n:'Ferulic Acid', aka:[], cat:'Antioxidant', ev:'moderate', com:0, irr:0,
  does:'A plant antioxidant whose real job is stabilising vitamin C and E so they last longer.',
  more:'In the classic C+E+ferulic combination it roughly doubles the photoprotection of the other two and slows their oxidation.',
  v:{acne:0, fungal:1, rosacea:0, eczema:0, sensitive:0, preg:1} },

{ n:'Tocopherol', aka:['Vitamin E','Tocopheryl Acetate'], cat:'Antioxidant', ev:'moderate', com:2, irr:0,
  does:'A fat-soluble antioxidant that also keeps the oils in a formula from going rancid.',
  more:'Genuinely useful for barrier repair and as a preservative for oils. Its reputation for causing breakouts is overstated but not baseless — it is oily, and a minority of people do react to it.',
  v:{acne:0, fungal:-1, rosacea:0, eczema:1, sensitive:0, preg:1} },

{ n:'Resveratrol', aka:[], cat:'Antioxidant', ev:'limited', com:0, irr:0,
  does:'A grape-skin antioxidant with modest anti-inflammatory and brightening effects.',
  more:'Promising in the lab, unremarkable in finished products — it is unstable and hard to deliver at a useful dose.',
  v:{acne:0, fungal:1, rosacea:1, eczema:0, sensitive:1, preg:0} },

{ n:'Green Tea Extract', aka:['Camellia Sinensis Leaf Extract','EGCG'], cat:'Antioxidant', ev:'moderate', com:0, irr:0,
  does:'A calming antioxidant that reduces redness and modestly cuts oil production.',
  more:'EGCG, its main polyphenol, has decent evidence for reducing sebum and inflammatory acne lesions. Reliably well tolerated.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

/* ——— BRIGHTENERS ——————————————————————————————————————————— */
{ n:'Niacinamide', aka:['Vitamin B3','Nicotinamide'], cat:'Multi-active', ev:'strong', com:0, irr:0, f:['starred'],
  does:'Calms inflammation, slows oil production, strengthens the barrier and fades dark marks. Almost universally tolerated.',
  more:'The rare active with no real downside. 2–5% is the evidence-backed range; 10% and above mostly adds flushing risk without adding benefit. Works for acne, rosacea, pigmentation and barrier repair simultaneously.',
  v:{acne:2, fungal:2, rosacea:2, eczema:2, sensitive:1, preg:1},
  note:{acne:'Reduces both oil and the redness around a spot.', rosacea:'One of very few actives that rosacea reliably tolerates.'} },

{ n:'Alpha Arbutin', aka:['Arbutin'], cat:'Brightener', ev:'moderate', com:0, irr:0,
  does:'A gentle hydroquinone relative that slows melanin production without the risks.',
  more:'Releases hydroquinone very slowly in the skin, giving gradual fading of dark marks with minimal irritation. Slow — think three months, not three weeks.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:0} },

{ n:'Tranexamic Acid', aka:['TXA'], cat:'Brightener', ev:'moderate', com:0, irr:0,
  does:'Interrupts the signal between inflammation and pigment production. Particularly good on melasma.',
  more:'Originally a clotting drug. Topically at 2–5% it works on stubborn pigmentation, including the kind acne leaves behind, and it plays well with everything.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:0} },

{ n:'Kojic Acid', aka:[], cat:'Brightener', ev:'moderate', com:0, irr:2, f:['sensitiser'],
  does:'A fungal-derived brightener that blocks the enzyme behind melanin.',
  more:'Effective but a well-documented cause of contact dermatitis with prolonged use. Unstable — browns in the bottle.',
  v:{acne:0, fungal:1, rosacea:-1, eczema:-1, sensitive:-2, preg:0} },

{ n:'Hydroquinone', aka:['HQ'], cat:'Brightener', ev:'strong', com:0, irr:2, f:['rx','pregavoid'],
  does:'The most effective pigment blocker there is, and the one with real rules attached.',
  more:'Prescription-only in much of the world. Works, but long or unsupervised use can cause ochronosis — a permanent blue-grey staining. Use in cycles under supervision, never indefinitely.',
  v:{acne:0, fungal:1, rosacea:-1, eczema:-1, sensitive:-1, preg:-2} },

{ n:'Licorice Root Extract', aka:['Glycyrrhiza Glabra Root Extract','Glabridin'], cat:'Brightener', ev:'moderate', com:0, irr:0,
  does:'A soothing plant extract that calms redness and gently fades pigment.',
  more:'Glabridin, its active component, inhibits tyrosinase while also being anti-inflammatory. A good pairing for rosacea with post-inflammatory marks.',
  v:{acne:1, fungal:1, rosacea:2, eczema:1, sensitive:1, preg:1} },

{ n:'Cysteamine', aka:['Cysteamine Hydrochloride'], cat:'Brightener', ev:'moderate', com:0, irr:2,
  does:'A powerful non-hydroquinone pigment treatment for stubborn melasma.',
  more:'Applied as a short-contact mask. Effective where other brighteners fail. Smells strongly of sulfur, which is its main practical problem.',
  v:{acne:0, fungal:1, rosacea:-1, eczema:-1, sensitive:-1, preg:0} },

/* ——— HUMECTANTS ————————————————————————————————————————————— */
{ n:'Glycerin', aka:['Glycerol'], cat:'Humectant', ev:'strong', com:0, irr:0, f:['starred'],
  does:'Pulls water into the skin and helps the barrier repair itself. The most reliable moisturiser ingredient there is.',
  more:'Cheap, boring, and better-evidenced than almost anything marketed as innovative. Works at any humidity, unlike hyaluronic acid. High on an ingredient list is a good sign, not a cheap one.',
  v:{acne:1, fungal:2, rosacea:2, eczema:2, sensitive:2, preg:1},
  note:{fungal:'Completely safe — malassezia cannot use it.'} },

{ n:'Sodium Hyaluronate', aka:['Hyaluronic Acid','HA','Hydrolyzed Hyaluronic Acid'], cat:'Humectant', ev:'moderate', com:0, irr:0,
  does:'Holds a large amount of water at the skin surface, making it look plump and smooth.',
  more:'Effective, but it needs something on top to seal it in. In very dry air with nothing over it, it can pull moisture out of your skin rather than into it. Always follow with a moisturiser.',
  v:{acne:1, fungal:2, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Panthenol', aka:['Provitamin B5','Dexpanthenol'], cat:'Soothing', ev:'strong', com:0, irr:0,
  does:'Hydrates, calms and measurably speeds up barrier repair.',
  more:'Converts to vitamin B5 in the skin. Well-studied for reducing redness, itch and water loss — the ingredient to look for after over-exfoliating or when a retinoid has gone too far.',
  v:{acne:1, fungal:2, rosacea:2, eczema:2, sensitive:2, preg:1} },

{ n:'Propanediol', aka:['1,3-Propanediol'], cat:'Solvent', ev:'moderate', com:0, irr:0,
  does:'A lightweight, plant-derived solvent that hydrates and helps other ingredients absorb.',
  more:'A gentler modern replacement for propylene glycol. Non-comedogenic and safe for fungal acne.',
  v:{acne:1, fungal:2, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Butylene Glycol', aka:['BG'], cat:'Solvent', ev:'moderate', com:0, irr:0,
  does:'A thin, watery solvent that carries actives and adds slip.',
  more:'One of the most common ingredients in the category. Occasionally irritating at high concentration, otherwise unremarkable and safe.',
  v:{acne:1, fungal:2, rosacea:1, eczema:1, sensitive:0, preg:1} },

{ n:'Propylene Glycol', aka:['PG'], cat:'Solvent', ev:'moderate', com:0, irr:1, f:['sensitiser'],
  does:'A workhorse solvent and humectant — and a recognised contact allergen for a minority.',
  more:'Perfectly fine for most people. Patch-test positive in a small but real percentage, which is why eczema-prone skin often avoids it.',
  v:{acne:0, fungal:2, rosacea:0, eczema:-1, sensitive:-1, preg:1} },

{ n:'Urea', aka:[], cat:'Humectant', ev:'strong', com:0, irr:1,
  does:'Hydrates at low strength; dissolves thickened, scaly skin at high strength.',
  more:'Below 10% it is a humectant. Above 10% it becomes keratolytic — the reason it works on rough, bumpy keratosis pilaris and cracked heels. Can sting on broken skin.',
  v:{acne:1, fungal:2, rosacea:0, eczema:2, sensitive:0, preg:1},
  note:{eczema:'One of the best-evidenced ingredients for eczema-prone dryness.'} },

{ n:'Betaine', aka:['Trimethylglycine'], cat:'Humectant', ev:'moderate', com:0, irr:0,
  does:'A gentle sugar-beet humectant that also reduces the irritation of surfactants.',
  v:{acne:1, fungal:2, rosacea:1, eczema:1, sensitive:2, preg:1} },

{ n:'Sodium PCA', aka:[], cat:'Humectant', ev:'moderate', com:0, irr:0,
  does:'One of the skin’s own natural moisturising factors, replaced from the outside.',
  v:{acne:1, fungal:2, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Trehalose', aka:[], cat:'Humectant', ev:'limited', com:0, irr:0,
  does:'A sugar that protects cells from drying out — the same trick that lets moss survive drought.',
  v:{acne:1, fungal:2, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Beta-Glucan', aka:['Yeast Beta-Glucan','Oat Beta-Glucan'], cat:'Soothing', ev:'moderate', com:0, irr:0,
  does:'A soothing polysaccharide that calms redness and supports wound healing.',
  more:'Comparable to hyaluronic acid for hydration, with added anti-inflammatory action. Derived from yeast or oats — the yeast-derived version is still fine for fungal acne, as it is a cell-wall sugar, not a food source.',
  v:{acne:1, fungal:1, rosacea:2, eczema:2, sensitive:2, preg:1} },

{ n:'Polyglutamic Acid', aka:['PGA'], cat:'Humectant', ev:'limited', com:0, irr:0,
  does:'A fermented humectant that holds more water than hyaluronic acid and films over the surface.',
  v:{acne:1, fungal:0, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Snail Secretion Filtrate', aka:['Snail Mucin'], cat:'Humectant', ev:'limited', com:0, irr:0,
  does:'A hydrating, film-forming mix of glycoproteins and glycosaminoglycans.',
  more:'Pleasant and hydrating with good anecdotal support for healing spots; controlled evidence is thin.',
  v:{acne:1, fungal:0, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Aloe Barbadensis Leaf Juice', aka:['Aloe Vera'], cat:'Soothing', ev:'moderate', com:0, irr:0,
  does:'A watery, cooling humectant with mild anti-inflammatory action.',
  more:'Genuinely soothing on irritated skin, though often used as a cheap water substitute high on a label. A small number of people are allergic.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Allantoin', aka:[], cat:'Soothing', ev:'moderate', com:0, irr:0,
  does:'Softens rough skin and calms irritation. Quietly present in a huge number of good formulas.',
  v:{acne:1, fungal:2, rosacea:2, eczema:2, sensitive:2, preg:1} },

/* ——— BARRIER & SOOTHING ————————————————————————————————————— */
{ n:'Ceramide NP', aka:['Ceramide 3','Ceramide NG','Ceramide AP','Ceramide EOP'], cat:'Barrier lipid', ev:'strong', com:0, irr:0, f:['starred'],
  does:'Replaces the lipids that hold your skin cells together. The mortar between the bricks.',
  more:'Eczema-prone and retinoid-damaged skin is measurably short on ceramides. Works best in the natural ratio — roughly 3 parts ceramide, 1 part cholesterol, 1 part fatty acid.',
  v:{acne:1, fungal:1, rosacea:2, eczema:2, sensitive:2, preg:1} },

{ n:'Cholesterol', aka:[], cat:'Barrier lipid', ev:'strong', com:0, irr:0,
  does:'One of the three lipids the barrier is built from. Useless alone, essential in the mix.',
  v:{acne:0, fungal:0, rosacea:1, eczema:2, sensitive:1, preg:1} },

{ n:'Phytosphingosine', aka:[], cat:'Barrier lipid', ev:'moderate', com:0, irr:0,
  does:'A ceramide building block that is also mildly antibacterial.',
  v:{acne:1, fungal:0, rosacea:1, eczema:2, sensitive:1, preg:1} },

{ n:'Centella Asiatica Extract', aka:['Cica','Madecassoside','Asiaticoside','Centella Asiatica Leaf Extract'], cat:'Soothing', ev:'moderate', com:0, irr:0,
  does:'A wound-healing plant extract with real evidence for calming redness and rebuilding the barrier.',
  more:'The isolated actives — madecassoside and asiaticoside — have better data than generic "centella extract". A staple for post-retinoid irritation and rosacea.',
  v:{acne:1, fungal:1, rosacea:2, eczema:2, sensitive:2, preg:1} },

{ n:'Colloidal Oatmeal', aka:['Avena Sativa Kernel Flour'], cat:'Soothing', ev:'strong', com:0, irr:0,
  does:'A regulator-recognised skin protectant that reduces itch and inflammation.',
  more:'One of the very few plant ingredients with formal approval as an active for eczema. Contains avenanthramides, which measurably calm itch.',
  v:{acne:0, fungal:-1, rosacea:2, eczema:2, sensitive:2, preg:1},
  note:{fungal:'Oats can support malassezia growth — often avoided if fungal acne is the issue.'} },

{ n:'Bisabolol', aka:['Alpha-Bisabolol'], cat:'Soothing', ev:'moderate', com:0, irr:0,
  does:'The calming fraction of chamomile, isolated so you get the soothing without the allergens.',
  v:{acne:1, fungal:1, rosacea:2, eczema:1, sensitive:2, preg:1} },

{ n:'Madecassoside', aka:[], cat:'Soothing', ev:'moderate', com:0, irr:0,
  does:'The most studied single molecule from centella. Anti-inflammatory and pro-healing.',
  v:{acne:1, fungal:1, rosacea:2, eczema:2, sensitive:2, preg:1} },

{ n:'Copper Tripeptide-1', aka:['GHK-Cu','Copper Peptide'], cat:'Peptide', ev:'limited', com:0, irr:0,
  does:'A copper-bound peptide with wound-healing and collagen-signalling evidence.',
  more:'Better data than most peptides, though mostly from wound-healing rather than cosmetic studies. Do not layer directly with vitamin C or acids — the copper and the antioxidants cancel each other out.',
  v:{acne:0, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:0} },

{ n:'Palmitoyl Tripeptide-1', aka:['Matrixyl','Palmitoyl Pentapeptide-4','Matrixyl 3000'], cat:'Peptide', ev:'limited', com:0, irr:0,
  does:'A signal peptide marketed for collagen support. Gentle, plausible, modest.',
  more:'Well tolerated by everyone and unlikely to do harm. Independent evidence is far weaker than for retinoids or vitamin C.',
  v:{acne:0, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

/* ——— OILS, ESTERS, OCCLUSIVES ——————————————————————————————— */
{ n:'Squalane', aka:['Olive Squalane','Sugarcane Squalane'], cat:'Emollient', ev:'moderate', com:0, irr:0, f:['starred'],
  does:'A light, stable oil almost identical to something your own skin already makes.',
  more:'The rare oil that suits acne-prone skin and is safe for fungal acne — malassezia cannot metabolise it. Absorbs without a greasy film.',
  v:{acne:1, fungal:2, rosacea:1, eczema:2, sensitive:2, preg:1},
  note:{fungal:'One of the only oils on the safe list.'} },

{ n:'Petrolatum', aka:['Petroleum Jelly','White Soft Paraffin'], cat:'Occlusive', ev:'strong', com:0, irr:0, f:['starred'],
  does:'Blocks water loss better than anything else. Cannot clog a pore because it cannot get into one.',
  more:'Reduces transepidermal water loss by over 95%. The molecule is far too large to penetrate the follicle, so the "pore-clogging" reputation is simply wrong. Cosmetic-grade is highly purified.',
  v:{acne:1, fungal:2, rosacea:1, eczema:2, sensitive:2, preg:1},
  note:{acne:'Its bad reputation is a myth — it is inert and does not enter pores.', eczema:'The single most effective barrier repair ingredient available.'} },

{ n:'Mineral Oil', aka:['Paraffinum Liquidum'], cat:'Occlusive', ev:'strong', com:0, irr:0,
  does:'A refined, inert oil that seals in moisture without feeding bacteria or yeast.',
  more:'Cosmetic-grade mineral oil is one of the least reactive ingredients in skincare and is safe for fungal acne. The comedogenic rating it carries comes from unrefined industrial grades that are not used in cosmetics.',
  v:{acne:0, fungal:2, rosacea:1, eczema:2, sensitive:2, preg:1} },

{ n:'Dimethicone', aka:['Silicone'], cat:'Silicone', ev:'strong', com:0, irr:0,
  does:'A breathable silicone film that smooths texture and slows water loss.',
  more:'Permeable to water vapour and oxygen, so it does not suffocate skin. Does not clog pores. The backlash against silicones is marketing, not dermatology.',
  v:{acne:1, fungal:2, rosacea:1, eczema:2, sensitive:2, preg:1} },

{ n:'Cyclopentasiloxane', aka:['D5'], cat:'Silicone', ev:'moderate', com:0, irr:0,
  does:'A volatile silicone that gives makeup its silky glide, then evaporates.',
  more:'Skin-safe. Restricted in some regions for environmental persistence rather than skin risk.',
  v:{acne:1, fungal:2, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Caprylic/Capric Triglyceride', aka:['Fractionated Coconut Oil','MCT Oil'], cat:'Emollient', ev:'moderate', com:1, irr:0, f:['fungal'],
  does:'A light, silky coconut-derived oil used in a huge number of moisturisers and cleansing balms.',
  more:'Well tolerated by most skin. The problem is specific: its fatty acid chain length is exactly what malassezia eats.',
  v:{acne:0, fungal:-2, rosacea:1, eczema:1, sensitive:1, preg:1},
  note:{fungal:'A classic hidden trigger — it appears in almost everything.'} },

{ n:'Isopropyl Myristate', aka:['IPM'], cat:'Emollient', ev:'strong', com:5, irr:1, f:['clog','fungal'],
  does:'A cheap, fast-absorbing ester that is one of the most reliably pore-clogging ingredients known.',
  more:'Used as a standard positive control in comedogenicity testing — meaning it is the ingredient researchers use when they need something guaranteed to block pores.',
  v:{acne:-2, fungal:-2, rosacea:-1, eczema:0, sensitive:0, preg:1},
  note:{acne:'If you are breaking out and cannot work out why, look for this.'} },

{ n:'Isopropyl Palmitate', aka:['IPP'], cat:'Emollient', ev:'strong', com:4, irr:1, f:['clog','fungal'],
  does:'A close relative of isopropyl myristate with the same pore-clogging problem.',
  v:{acne:-2, fungal:-2, rosacea:-1, eczema:0, sensitive:0, preg:1} },

{ n:'Isopropyl Isostearate', aka:[], cat:'Emollient', ev:'moderate', com:5, irr:1, f:['clog','fungal'],
  does:'Another high-comedogenic isopropyl ester. Common in makeup primers.',
  v:{acne:-2, fungal:-2, rosacea:-1, eczema:0, sensitive:0, preg:1} },

{ n:'Myristyl Myristate', aka:[], cat:'Emollient', ev:'moderate', com:5, irr:0, f:['clog','fungal'],
  does:'A waxy ester with one of the highest comedogenic ratings on record.',
  v:{acne:-2, fungal:-2, rosacea:0, eczema:0, sensitive:0, preg:1} },

{ n:'Ethylhexyl Palmitate', aka:['Octyl Palmitate'], cat:'Emollient', ev:'moderate', com:4, irr:0, f:['clog','fungal'],
  does:'A light, dry-feeling ester common in makeup and sunscreen — and moderately pore-clogging.',
  v:{acne:-1, fungal:-2, rosacea:0, eczema:0, sensitive:0, preg:1} },

{ n:'C12-15 Alkyl Benzoate', aka:[], cat:'Emollient', ev:'limited', com:1, irr:0, f:['fungal'],
  does:'A silky, lightweight ester used to thin out heavy sunscreens and foundations.',
  more:'Low comedogenic risk for most people, but it is an ester and therefore a fungal acne trigger.',
  v:{acne:0, fungal:-2, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Coconut Oil', aka:['Cocos Nucifera Oil'], cat:'Oil', ev:'strong', com:4, irr:0, f:['clog','fungal'],
  does:'Highly occlusive, high in lauric acid, and one of the most reliable ways to break out on your face.',
  more:'Genuinely useful on the body and hair. On the face, its comedogenicity is well documented. Lauric acid is also prime malassezia food.',
  v:{acne:-2, fungal:-2, rosacea:0, eczema:1, sensitive:0, preg:1},
  note:{eczema:'Fine on limbs and body, where clogging matters less and the occlusion helps.'} },

{ n:'Jojoba Oil', aka:['Simmondsia Chinensis Seed Oil'], cat:'Oil', ev:'moderate', com:2, irr:0, f:['fungal'],
  does:'Technically a liquid wax, closer to human sebum than any other plant oil.',
  more:'Light and generally well tolerated, though the wax esters feed malassezia.',
  v:{acne:0, fungal:-2, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Rosehip Oil', aka:['Rosa Canina Fruit Oil','Rosa Rubiginosa Seed Oil'], cat:'Oil', ev:'limited', com:1, irr:0, f:['fungal'],
  does:'A dry, linoleic-acid-rich oil often used on scars and post-acne marks.',
  more:'Its high linoleic content suits oily skin better than most plant oils. Oxidises fast — keep it cold and dark.',
  v:{acne:0, fungal:-2, rosacea:0, eczema:1, sensitive:0, preg:1} },

{ n:'Marula Oil', aka:['Sclerocarya Birrea Seed Oil'], cat:'Oil', ev:'limited', com:3, irr:0, f:['fungal'],
  does:'A rich, oleic-heavy oil. Lovely on dry skin, risky on acne-prone skin.',
  v:{acne:-1, fungal:-2, rosacea:0, eczema:1, sensitive:1, preg:1} },

{ n:'Argan Oil', aka:['Argania Spinosa Kernel Oil'], cat:'Oil', ev:'limited', com:0, irr:0, f:['fungal'],
  does:'A balanced oil that most skin types tolerate, including many oily ones.',
  v:{acne:0, fungal:-2, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Sunflower Seed Oil', aka:['Helianthus Annuus Seed Oil'], cat:'Oil', ev:'moderate', com:0, irr:0, f:['fungal'],
  does:'High in linoleic acid, which acne-prone skin is often short of. One of the better plant oils for breakouts.',
  more:'Shown to improve barrier function, unlike olive oil which damages it.',
  v:{acne:1, fungal:-2, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Olive Oil', aka:['Olea Europaea Fruit Oil'], cat:'Oil', ev:'moderate', com:2, irr:1, f:['fungal'],
  does:'High in oleic acid, which actively disrupts the skin barrier in studies.',
  more:'Fine as a food, poor as a moisturiser. Measurably worsens barrier function compared with sunflower oil.',
  v:{acne:-1, fungal:-2, rosacea:-1, eczema:-1, sensitive:-1, preg:1} },

{ n:'Shea Butter', aka:['Butyrospermum Parkii Butter'], cat:'Butter', ev:'moderate', com:1, irr:0, f:['fungal'],
  does:'A rich, non-greasy butter that is excellent for dry and eczema-prone skin.',
  more:'Lower comedogenic risk than its texture suggests, but heavy enough that oily faces often dislike it.',
  v:{acne:0, fungal:-1, rosacea:0, eczema:2, sensitive:1, preg:1} },

{ n:'Cocoa Butter', aka:['Theobroma Cacao Seed Butter'], cat:'Butter', ev:'moderate', com:4, irr:0, f:['clog','fungal'],
  does:'A very heavy, highly comedogenic butter. Body only.',
  v:{acne:-2, fungal:-2, rosacea:0, eczema:1, sensitive:1, preg:1} },

{ n:'Lanolin', aka:['Wool Wax','Lanolin Alcohol'], cat:'Occlusive', ev:'strong', com:2, irr:1, f:['sensitiser','fungal'],
  does:'A sheep-derived wax that is extraordinarily good at healing cracked skin — and a known allergen.',
  more:'Unmatched for chapped lips and nipples. Modern medical-grade lanolin is far less allergenic than older grades, but contact allergy is still real.',
  v:{acne:-1, fungal:-2, rosacea:0, eczema:1, sensitive:-1, preg:1} },

{ n:'Oleic Acid', aka:[], cat:'Fatty acid', ev:'moderate', com:3, irr:1, f:['clog','fungal'],
  does:'A fatty acid that disrupts the skin barrier and is associated with acne-prone sebum.',
  more:'People with acne tend to have sebum higher in oleic and lower in linoleic acid. Adding more is unhelpful.',
  v:{acne:-2, fungal:-2, rosacea:-1, eczema:-1, sensitive:-1, preg:1} },

{ n:'Linoleic Acid', aka:[], cat:'Fatty acid', ev:'moderate', com:0, irr:0, f:['fungal'],
  does:'The fatty acid acne-prone skin is usually short of. Helps normalise a sticky, plug-prone pore lining.',
  v:{acne:1, fungal:-2, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Lauric Acid', aka:[], cat:'Fatty acid', ev:'moderate', com:4, irr:1, f:['clog','fungal'],
  does:'The main fatty acid in coconut oil. Antibacterial in a test tube, comedogenic on a face.',
  v:{acne:-2, fungal:-2, rosacea:0, eczema:0, sensitive:0, preg:1} },

{ n:'Polysorbate 20', aka:['Polysorbate 60','Polysorbate 80'], cat:'Emulsifier', ev:'limited', com:0, irr:0, f:['fungal'],
  does:'A mild emulsifier that lets oil and water mix. Safe for skin, not for malassezia.',
  v:{acne:0, fungal:-2, rosacea:1, eczema:1, sensitive:1, preg:1} },

/* ——— SUN FILTERS ————————————————————————————————————————————— */
{ n:'Zinc Oxide', aka:['Non-Nano Zinc Oxide'], cat:'UV filter', ev:'strong', com:1, irr:0, f:['starred'],
  does:'A mineral filter that covers the whole UV range and calms skin at the same time.',
  more:'The broadest single filter available and mildly anti-inflammatory, which is why rosacea and acne-prone skin usually do best on it. Leaves a white cast on deeper skin tones unless tinted.',
  v:{acne:1, fungal:2, rosacea:2, eczema:2, sensitive:2, preg:1},
  note:{acne:'Sunscreen is non-negotiable if you use acids or retinoids, and this is the gentlest option.'} },

{ n:'Titanium Dioxide', aka:[], cat:'UV filter', ev:'strong', com:1, irr:0,
  does:'A mineral filter, strong on UVB and shorter UVA, weaker on long UVA than zinc.',
  v:{acne:1, fungal:2, rosacea:2, eczema:1, sensitive:2, preg:1} },

{ n:'Avobenzone', aka:['Butyl Methoxydibenzoylmethane'], cat:'UV filter', ev:'strong', com:0, irr:1,
  does:'The main UVA filter in most Western sunscreens. Effective but unstable without a partner.',
  more:'Degrades in sunlight unless stabilised — usually by octocrylene. Cosmetically elegant, no white cast.',
  v:{acne:1, fungal:1, rosacea:0, eczema:0, sensitive:-1, preg:0} },

{ n:'Octocrylene', aka:[], cat:'UV filter', ev:'strong', com:0, irr:1, f:['sensitiser'],
  does:'A UVB filter mostly used to stop avobenzone falling apart.',
  more:'A rising cause of photoallergic contact dermatitis, and it degrades into benzophenone over time.',
  v:{acne:0, fungal:1, rosacea:-1, eczema:-1, sensitive:-1, preg:0} },

{ n:'Homosalate', aka:[], cat:'UV filter', ev:'strong', com:0, irr:1,
  does:'A UVB filter and solvent for other filters. Under regulatory review for absorption.',
  v:{acne:0, fungal:1, rosacea:-1, eczema:0, sensitive:-1, preg:-1} },

{ n:'Oxybenzone', aka:['Benzophenone-3'], cat:'UV filter', ev:'strong', com:0, irr:2, f:['sensitiser'],
  does:'An older chemical filter, and the most common sunscreen allergen.',
  more:'Absorbs systemically at measurable levels, which is why it is restricted or reformulated out in many markets. Plenty of better options exist.',
  v:{acne:0, fungal:1, rosacea:-1, eczema:-1, sensitive:-2, preg:-1} },

{ n:'Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine', aka:['Tinosorb S','Bemotrizinol'], cat:'UV filter', ev:'strong', com:0, irr:0,
  does:'A modern, photostable, broad-spectrum filter. One of the best available.',
  more:'Approved across Europe, Asia and Australia; still not approved in the United States. Highly stable, low irritation, no white cast.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Methylene Bis-Benzotriazolyl Tetramethylbutylphenol', aka:['Tinosorb M','Bisoctrizole'], cat:'UV filter', ev:'strong', com:0, irr:0,
  does:'A hybrid filter that both absorbs and scatters UV. Very stable, very well tolerated.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

/* ——— PRESERVATIVES & SURFACTANTS ——————————————————————————— */
{ n:'Phenoxyethanol', aka:[], cat:'Preservative', ev:'strong', com:0, irr:0,
  does:'The most common modern preservative. Keeps mould and bacteria out of your jar.',
  more:'Capped at 1% and well tolerated at that level. A preserved product is a safe product — unpreserved "natural" formulas grow things.',
  v:{acne:1, fungal:1, rosacea:1, eczema:0, sensitive:0, preg:1} },

{ n:'Methylparaben', aka:['Parabens','Propylparaben','Ethylparaben','Butylparaben'], cat:'Preservative', ev:'strong', com:0, irr:0,
  does:'An extremely effective, extremely well-studied preservative with an undeserved reputation.',
  more:'The scare traces back to a small 2004 study that found parabens in breast tumour tissue and drew no causal conclusion. Decades of review since have found no evidence of harm at cosmetic levels. Contact allergy rates are lower than for most replacements.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1},
  note:{sensitive:'Ironically one of the least sensitising preservatives in use.'} },

{ n:'Methylisothiazolinone', aka:['MI','MIT','Methylchloroisothiazolinone'], cat:'Preservative', ev:'strong', com:0, irr:2, f:['sensitiser'],
  does:'A potent preservative behind a genuine epidemic of contact allergy.',
  more:'Banned in leave-on products across the EU after allergy rates spiked. Still permitted in rinse-off products in many places. If you react to shampoo or wet wipes, suspect this first.',
  v:{acne:0, fungal:1, rosacea:-1, eczema:-2, sensitive:-2, preg:0} },

{ n:'DMDM Hydantoin', aka:['Diazolidinyl Urea','Imidazolidinyl Urea','Quaternium-15'], cat:'Preservative', ev:'strong', com:0, irr:1, f:['sensitiser'],
  does:'A formaldehyde-releasing preservative. Effective, and a common allergen.',
  v:{acne:0, fungal:1, rosacea:-1, eczema:-1, sensitive:-2, preg:0} },

{ n:'Sodium Benzoate', aka:['Potassium Sorbate'], cat:'Preservative', ev:'moderate', com:0, irr:0,
  does:'A mild food-grade preservative, usually paired with something stronger.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Benzyl Alcohol', aka:[], cat:'Preservative', ev:'moderate', com:0, irr:1,
  does:'A gentle preservative and solvent. Not a drying alcohol, despite the name.',
  more:'Must be declared as a fragrance allergen in the EU, which is why it looks alarming on a label. At preservative levels it is fine for most people.',
  v:{acne:1, fungal:1, rosacea:0, eczema:0, sensitive:-1, preg:1} },

{ n:'Disodium EDTA', aka:['Tetrasodium EDTA','Edetate Disodium','EDTA-2Na'], cat:'Chelator', ev:'strong', com:0, irr:0,
  does:'Grabs onto trace metals so the preservative can do its job and the formula stays stable.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Sodium Lauryl Sulfate', aka:['SLS'], cat:'Surfactant', ev:'strong', com:0, irr:3,
  does:'A harsh detergent used in labs to deliberately damage skin barriers for testing.',
  more:'That is not hyperbole — SLS is the standard irritant in patch-test research. Fine in a toothpaste, poor in a face wash.',
  v:{acne:-1, fungal:1, rosacea:-2, eczema:-2, sensitive:-2, preg:1} },

{ n:'Sodium Laureth Sulfate', aka:['SLES'], cat:'Surfactant', ev:'strong', com:0, irr:2, f:['sulfate'],
  does:'A gentler sulfate than SLS, but still stripping on a dry or reactive face.',
  v:{acne:0, fungal:1, rosacea:-1, eczema:-1, sensitive:-1, preg:1} },

{ n:'Cocamidopropyl Betaine', aka:['CAPB'], cat:'Surfactant', ev:'strong', com:0, irr:1, f:['sensitiser'],
  does:'A mild cleansing agent used to soften harsher surfactants — and a frequent allergen.',
  more:'The allergy usually comes from manufacturing impurities rather than the molecule itself. Named Allergen of the Year in 2004.',
  v:{acne:0, fungal:1, rosacea:0, eczema:-1, sensitive:-1, preg:1} },

{ n:'Coco-Glucoside', aka:['Decyl Glucoside','Lauryl Glucoside'], cat:'Surfactant', ev:'moderate', com:0, irr:0,
  does:'A sugar-based cleanser, among the gentlest options that still foam.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:2, preg:1} },

{ n:'Sodium Cocoyl Isethionate', aka:['SCI'], cat:'Surfactant', ev:'moderate', com:0, irr:0,
  does:'A creamy, low-stripping surfactant found in good syndet bars and cleansers.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

/* ——— IRRITANTS & FRAGRANCE ————————————————————————————————— */
{ n:'Alcohol Denat.', aka:['SD Alcohol','Ethanol','Denatured Alcohol','Alcohol'], cat:'Solvent', ev:'strong', com:0, irr:2, f:['alcohol'],
  does:'Makes products feel light and dry fast, at the cost of your barrier if it is high on the list.',
  more:'Context decides. Near the top of a toner it strips and dehydrates. Near the bottom of a sunscreen it is a solvent doing a job. Not the same as fatty alcohols like cetyl or stearyl, which are moisturising.',
  v:{acne:-1, fungal:1, rosacea:-2, eczema:-2, sensitive:-2, preg:1},
  note:{acne:'Feels mattifying, then triggers rebound oil production.'} },

{ n:'Cetearyl Alcohol', aka:['Cetyl Alcohol','Stearyl Alcohol','Behenyl Alcohol'], cat:'Emollient', ev:'strong', com:2, irr:0,
  does:'A fatty alcohol that thickens and softens. The opposite of drying alcohol, despite the name.',
  more:'This is the single most misread ingredient on a label. It is a waxy solid, not a spirit. Mildly comedogenic for a few people.',
  v:{acne:0, fungal:0, rosacea:1, eczema:1, sensitive:1, preg:1},
  note:{acne:'Not a drying alcohol. If a product feels rich and creamy, this is often why.'} },

{ n:'Parfum', aka:['Fragrance','Aroma','Perfume'], cat:'Fragrance', ev:'strong', com:0, irr:2, f:['fragrance','sensitiser'],
  does:'A legally protected blanket term that can hide dozens of undisclosed scent chemicals.',
  more:'The leading cause of cosmetic contact allergy. It adds nothing to how a product performs. If your skin is reactive at all, this is the first thing to cut.',
  v:{acne:0, fungal:1, rosacea:-2, eczema:-2, sensitive:-2, preg:0},
  note:{rosacea:'Cut this before you spend money on anything else.'} },

{ n:'Limonene', aka:[], cat:'Fragrance', ev:'strong', com:0, irr:2, f:['fragrance','sensitiser'],
  does:'A citrus scent molecule that becomes far more allergenic as it oxidises in the bottle.',
  v:{acne:0, fungal:1, rosacea:-2, eczema:-2, sensitive:-2, preg:0} },

{ n:'Linalool', aka:[], cat:'Fragrance', ev:'strong', com:0, irr:2, f:['fragrance','sensitiser'],
  does:'A floral scent compound, and one of the EU’s 26 declarable fragrance allergens.',
  v:{acne:0, fungal:1, rosacea:-2, eczema:-2, sensitive:-2, preg:0} },

{ n:'Geraniol', aka:['Citronellol','Citral','Eugenol'], cat:'Fragrance', ev:'strong', com:0, irr:2, f:['fragrance','sensitiser'],
  does:'Declarable fragrance allergens, listed separately because they cause reactions often enough to require naming.',
  v:{acne:0, fungal:1, rosacea:-2, eczema:-2, sensitive:-2, preg:0} },

{ n:'Menthol', aka:['Peppermint Oil','Mentha Piperita Oil'], cat:'Fragrance', ev:'moderate', com:0, irr:2, f:['eo','fragrance'],
  does:'Creates a cooling sensation by irritating nerve endings. The tingle is not the product working.',
  v:{acne:-1, fungal:0, rosacea:-2, eczema:-2, sensitive:-2, preg:0} },

{ n:'Lavender Oil', aka:['Lavandula Angustifolia Oil'], cat:'Essential oil', ev:'moderate', com:0, irr:2, f:['eo','sensitiser'],
  does:'Smells calming, behaves badly. Linalool-rich and cytotoxic to skin cells in lab studies.',
  v:{acne:-1, fungal:0, rosacea:-2, eczema:-2, sensitive:-2, preg:-1} },

{ n:'Witch Hazel', aka:['Hamamelis Virginiana'], cat:'Astringent', ev:'limited', com:0, irr:2, f:['alcohol'],
  does:'An old-school astringent, usually distilled in alcohol, that tightens skin and strips it.',
  more:'The alcohol content does most of the "results". Tannins can be mildly anti-inflammatory, but the drying outweighs it for most faces.',
  v:{acne:-1, fungal:1, rosacea:-2, eczema:-2, sensitive:-2, preg:0} },

{ n:'Eucalyptus Oil', aka:['Eucalyptus Globulus Leaf Oil','Camphor'], cat:'Essential oil', ev:'limited', com:0, irr:2, f:['eo','fragrance'],
  does:'A strongly aromatic oil with no skincare benefit and real irritation potential.',
  v:{acne:-1, fungal:0, rosacea:-2, eczema:-2, sensitive:-2, preg:-1} },

{ n:'Walnut Shell Powder', aka:['Juglans Regia Shell Powder','Apricot Kernel Shell Powder'], cat:'Physical scrub', ev:'moderate', com:0, irr:3, f:['scrub'],
  does:'Ground nutshell with jagged edges that tear microscopic cuts in the skin.',
  more:'The classic apricot-scrub problem. Irregular particles cause micro-tears and can spread bacteria across an already inflamed face. Use a chemical exfoliant instead.',
  v:{acne:-2, fungal:-1, rosacea:-2, eczema:-2, sensitive:-2, preg:0} },

/* ——— MAKEUP & TEXTURE ——————————————————————————————————————— */
{ n:'Talc', aka:['Magnesium Silicate'], cat:'Absorbent', ev:'moderate', com:0, irr:0,
  does:'A soft mineral powder that absorbs oil and gives powder makeup its slip.',
  more:'The asbestos concern is about contamination in unpurified talc, not talc itself. Cosmetic-grade is tested. Facial use is not the exposure route that raised the alarm.',
  v:{acne:0, fungal:1, rosacea:1, eczema:0, sensitive:1, preg:1} },

{ n:'Mica', aka:[], cat:'Pigment', ev:'moderate', com:0, irr:0,
  does:'A mineral that provides shimmer and light diffusion in almost all powder makeup.',
  v:{acne:0, fungal:1, rosacea:0, eczema:0, sensitive:1, preg:1} },

{ n:'Bismuth Oxychloride', aka:[], cat:'Pigment', ev:'moderate', com:0, irr:2, f:['sensitiser'],
  does:'Gives mineral makeup its pearly glow and gives a lot of people itchy, bumpy irritation.',
  more:'Its crystalline plates lodge in pores and cause a well-documented itch-and-breakout reaction in a substantial minority.',
  v:{acne:-2, fungal:0, rosacea:-1, eczema:-1, sensitive:-2, preg:1} },

{ n:'Iron Oxides', aka:['CI 77491','CI 77492','CI 77499'], cat:'Pigment', ev:'strong', com:0, irr:0,
  does:'The mineral pigments behind every skin-tone shade in foundation. Inert and safe.',
  more:'Also the ingredient that makes tinted sunscreen protect against visible light — relevant if you have melasma.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'D&C Red 30', aka:['D&C Red 6','D&C Red 7','Red Dye Lakes'], cat:'Pigment', ev:'moderate', com:3, irr:1, f:['clog'],
  does:'Red pigments used in blush and lipstick that have a documented history of causing breakouts.',
  more:'The classic culprit behind acne along the cheekbones and jaw in people who wear heavy blush or long-wear lip products.',
  v:{acne:-2, fungal:0, rosacea:-1, eczema:0, sensitive:-1, preg:1} },

{ n:'Carmine', aka:['CI 75470','Cochineal Extract'], cat:'Pigment', ev:'moderate', com:0, irr:1, f:['sensitiser'],
  does:'A red pigment made from crushed insects. Safe for most, allergenic for a few.',
  v:{acne:0, fungal:1, rosacea:0, eczema:0, sensitive:-1, preg:1} },

{ n:'Silica', aka:['Hydrated Silica','Silica Dimethyl Silylate'], cat:'Absorbent', ev:'moderate', com:0, irr:0,
  does:'Microscopic spheres that soak up oil and blur the look of pores.',
  v:{acne:1, fungal:1, rosacea:1, eczema:0, sensitive:1, preg:1} },

{ n:'Kaolin', aka:['Kaolin Clay','China Clay'], cat:'Absorbent', ev:'moderate', com:0, irr:0,
  does:'A gentle clay that draws out surface oil without the tightness of bentonite.',
  v:{acne:1, fungal:1, rosacea:0, eczema:-1, sensitive:0, preg:1} },

{ n:'Charcoal Powder', aka:['Activated Charcoal','Charcoal Powder'], cat:'Absorbent', ev:'limited', com:0, irr:0,
  does:'Absorbs surface oil. Cannot "detox" or pull anything out of a pore, despite the marketing.',
  more:'Harmless, mildly oil-absorbing, and vastly over-promised. A salicylic acid product will do more for a blackhead than any charcoal mask.',
  v:{acne:0, fungal:1, rosacea:0, eczema:0, sensitive:0, preg:1} },

{ n:'Isododecane', aka:[], cat:'Solvent', ev:'moderate', com:0, irr:0,
  does:'A fast-evaporating solvent that makes long-wear liquid lipstick and foundation set.',
  v:{acne:0, fungal:1, rosacea:0, eczema:-1, sensitive:0, preg:1} },

{ n:'Trimethylsiloxysilicate', aka:[], cat:'Silicone', ev:'limited', com:0, irr:0,
  does:'A film-forming silicone resin that makes transfer-proof makeup transfer-proof.',
  v:{acne:0, fungal:1, rosacea:0, eczema:0, sensitive:1, preg:1} },

{ n:'Beeswax', aka:['Cera Alba','Candelilla Wax','Carnauba Wax'], cat:'Wax', ev:'moderate', com:2, irr:0, f:['fungal'],
  does:'A structural wax that holds balms, mascaras and lipsticks together.',
  v:{acne:0, fungal:-1, rosacea:0, eczema:1, sensitive:1, preg:1} },

{ n:'Polybutene', aka:['Polyisobutene'], cat:'Texture', ev:'limited', com:2, irr:0,
  does:'A sticky synthetic polymer that gives lip gloss its cushion and shine.',
  v:{acne:0, fungal:1, rosacea:0, eczema:0, sensitive:1, preg:1} },

{ n:'Carbomer', aka:['Acrylates Copolymer'], cat:'Texture', ev:'strong', com:0, irr:0,
  does:'A thickener that turns a watery formula into a gel. Inert.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Xanthan Gum', aka:[], cat:'Texture', ev:'strong', com:0, irr:0,
  does:'A fermented sugar thickener. Inert and universally tolerated.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Water', aka:['Aqua','Eau','Purified Water','Aqua/Water/Eau'], cat:'Solvent', ev:'strong', com:0, irr:0,
  does:'The base of most products. First on the list simply means it is mostly water.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

/* ——— FERMENTS & EXTRACTS ————————————————————————————————— */
{ n:'Galactomyces Ferment Filtrate', aka:['Saccharomyces Ferment Filtrate','Pitera'], cat:'Ferment', ev:'limited', com:0, irr:0, f:['fungal'],
  does:'A yeast ferment marketed for brightness and texture. Genuinely divisive.',
  more:'Some people love it. Anyone with fungal acne or seborrheic dermatitis tends to react badly — it is a yeast product feeding a yeast problem.',
  v:{acne:0, fungal:-2, rosacea:0, eczema:0, sensitive:0, preg:1},
  note:{fungal:'Frequently reported as a trigger. Avoid while clearing.'} },

{ n:'Willow Bark Extract', aka:['Salix Alba Bark Extract'], cat:'Extract', ev:'limited', com:0, irr:0,
  does:'Marketed as natural salicylic acid. It contains salicin, which is not the same thing.',
  more:'Salicin converts to salicylic acid poorly on skin, and at the concentrations used the exfoliating effect is negligible. Mildly anti-inflammatory at best.',
  v:{acne:0, fungal:1, rosacea:0, eczema:0, sensitive:1, preg:0},
  note:{acne:'Do not expect it to replace real salicylic acid.'} },

{ n:'Honey', aka:['Mel','Manuka Honey'], cat:'Humectant', ev:'limited', com:0, irr:0,
  does:'A humectant with mild antibacterial activity, mostly useful in wash-off masks.',
  v:{acne:1, fungal:0, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Chamomile Extract', aka:['Chamomilla Recutita Flower Extract','Matricaria'], cat:'Soothing', ev:'moderate', com:0, irr:1, f:['sensitiser'],
  does:'A calming extract that occasionally triggers allergy in people sensitive to ragweed.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:0, preg:1} },

{ n:'Calendula Extract', aka:['Calendula Officinalis Flower Extract'], cat:'Soothing', ev:'limited', com:0, irr:1, f:['sensitiser'],
  does:'A traditional healing extract from the daisy family, with the daisy family’s allergy risk.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:0, preg:1} },

{ n:'Rice Ferment Filtrate', aka:['Bifida Ferment Lysate','Lactobacillus Ferment'], cat:'Ferment', ev:'limited', com:0, irr:0, f:['fungal'],
  does:'Fermented actives claimed to strengthen the barrier. Pleasant, lightly evidenced.',
  v:{acne:0, fungal:-2, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Ginseng Extract', aka:['Panax Ginseng Root Extract'], cat:'Extract', ev:'limited', com:0, irr:0,
  does:'An antioxidant extract with circulation claims and modest supporting data.',
  v:{acne:0, fungal:1, rosacea:0, eczema:0, sensitive:1, preg:0} },

{ n:'Sea Salt', aka:['Maris Sal','Sodium Chloride'], cat:'Texture', ev:'limited', com:0, irr:1,
  does:'Usually a thickener in cleansers; as a scrub it is unnecessarily abrasive on the face.',
  v:{acne:0, fungal:1, rosacea:-1, eczema:-1, sensitive:-1, preg:1} },

{ n:'Sodium Hydroxide', aka:['Lye','Triethanolamine'], cat:'pH adjuster', ev:'strong', com:0, irr:0,
  does:'Adjusts a formula to the right pH. Fully neutralised in the finished product.',
  more:'Alarming as a raw material, inert once it has done its job. Its presence usually means someone bothered to control pH properly.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} }
,
/* ——— FORMULATION WORKHORSES ————————————————————————————————
   The ingredients that fill out a real INCI list. Mostly inert, but a
   label read is only honest if it can name them instead of shrugging. */
{ n:'Cocamidopropyl Hydroxysultaine', aka:[], cat:'Surfactant', ev:'moderate', com:0, irr:0,
  does:'A very mild foaming agent, gentler than the betaine it is related to.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Sodium Lauroyl Sarcosinate', aka:['Sodium Cocoyl Sarcosinate'], cat:'Surfactant', ev:'moderate', com:0, irr:0,
  does:'A soft, low-stripping cleanser that foams without the tight after-feel of sulfates.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Sodium Methyl Cocoyl Taurate', aka:['Sodium Cocoyl Glutamate','Sodium Lauroyl Glutamate'], cat:'Surfactant', ev:'moderate', com:0, irr:0,
  does:'An amino-acid-derived cleanser used in the gentler end of face washes.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Caprylyl Glycol', aka:['1,2-Hexanediol','Hexanediol'], cat:'Preservative booster', ev:'moderate', com:0, irr:0,
  does:'A hydrating glycol that also makes the real preservative work harder, so less of it is needed.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Ethylhexylglycerin', aka:[], cat:'Preservative booster', ev:'moderate', com:0, irr:0,
  does:'A skin-conditioning preservative booster, almost always paired with phenoxyethanol.',
  more:'Very occasionally an irritant in leave-on products, but reactions are rare.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:0, preg:1} },

{ n:'Chlorphenesin', aka:[], cat:'Preservative', ev:'moderate', com:0, irr:0,
  does:'A mild preservative used alongside others to cover a wider range of microbes.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Sodium Dehydroacetate', aka:['Dehydroacetic Acid'], cat:'Preservative', ev:'moderate', com:0, irr:0,
  does:'A gentle preservative common in products marketed as paraben-free.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Hydroxyacetophenone', aka:[], cat:'Preservative booster', ev:'limited', com:0, irr:0,
  does:'An antioxidant that helps preserve a formula without being a preservative itself.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Glyceryl Stearate', aka:['Glyceryl Stearate SE'], cat:'Emulsifier', ev:'moderate', com:1, irr:0, f:['fungal'],
  does:'Holds oil and water together and leaves skin feeling soft. In almost every cream you own.',
  v:{acne:0, fungal:-2, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'PEG-100 Stearate', aka:[], cat:'Emulsifier', ev:'moderate', com:0, irr:0, f:['fungal'],
  does:'The partner emulsifier to glyceryl stearate. Inert, and everywhere.',
  more:'PEGs carry a reputation for penetration enhancement that does not hold up at cosmetic use levels.',
  v:{acne:1, fungal:-2, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Ceteareth-20', aka:['Ceteareth-6','Steareth-20','Steareth-21'], cat:'Emulsifier', ev:'moderate', com:0, irr:1,
  does:'A synthetic emulsifier that keeps a lotion from splitting.',
  v:{acne:0, fungal:1, rosacea:0, eczema:0, sensitive:0, preg:1} },

{ n:'Cetearyl Glucoside', aka:['Sorbitan Olivate','Cetearyl Olivate'], cat:'Emulsifier', ev:'limited', com:1, irr:0, f:['fungal'],
  does:'A plant-derived emulsifier used in gentler and natural-positioned creams.',
  v:{acne:0, fungal:-2, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Stearic Acid', aka:['Palmitic Acid','Myristic Acid'], cat:'Fatty acid', ev:'moderate', com:2, irr:0, f:['fungal'],
  does:'A waxy fatty acid that thickens creams and gives them their opaque, rich texture.',
  v:{acne:0, fungal:-2, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Behentrimonium Methosulfate', aka:[], cat:'Emulsifier', ev:'limited', com:0, irr:0,
  does:'A soft conditioning emulsifier. Despite the name it is not a sulfate detergent.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Isohexadecane', aka:['Isododecane','Hydrogenated Polyisobutene','Polyisobutene'], cat:'Emollient', ev:'limited', com:0, irr:0,
  does:'A light synthetic hydrocarbon that spreads easily and does not feed yeast.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Dicaprylyl Carbonate', aka:['Coco-Caprylate/Caprate','Cetyl Ethylhexanoate','Neopentyl Glycol Diheptanoate'], cat:'Emollient', ev:'limited', com:1, irr:0, f:['fungal'],
  does:'A dry-feeling ester used to make sunscreens and lotions less greasy.',
  v:{acne:0, fungal:-2, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Octyldodecanol', aka:[], cat:'Emollient', ev:'limited', com:2, irr:0, f:['fungal'],
  does:'A fatty alcohol that softens and helps dissolve sunscreen filters.',
  v:{acne:0, fungal:-2, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Diisostearyl Malate', aka:[], cat:'Emollient', ev:'limited', com:3, irr:0, f:['clog','fungal'],
  does:'A glossy, cushiony ester that gives lipstick and gloss their shine. Moderately pore-clogging.',
  v:{acne:-1, fungal:-2, rosacea:0, eczema:1, sensitive:1, preg:1} },

{ n:'Ammonium Acryloyldimethyltaurate/VP Copolymer', aka:['Sodium Acrylate/Sodium Acryloyldimethyl Taurate Copolymer','Sodium Polyacrylate'], cat:'Texture', ev:'limited', com:0, irr:0,
  does:'A synthetic gelling polymer that gives serums their slip and body.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Dimethicone Crosspolymer', aka:['Polysilicone-11','Polymethylsilsesquioxane','Phenyl Trimethicone'], cat:'Silicone', ev:'moderate', com:0, irr:0,
  does:'Silicone elastomers that blur pores and give primers their velvety slip.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Lauryl PEG-9 Polydimethylsiloxyethyl Dimethicone', aka:['Cetyl PEG/PPG-10/1 Dimethicone','PEG-10 Dimethicone'], cat:'Emulsifier', ev:'limited', com:0, irr:0,
  does:'A silicone emulsifier that keeps water-in-silicone foundations and sunscreens stable.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Nylon-12', aka:['Methyl Methacrylate Crosspolymer','Boron Nitride','Synthetic Fluorphlogopite'], cat:'Texture', ev:'limited', com:0, irr:0,
  does:'Soft synthetic powders that soften focus, absorb oil and stop makeup looking flat.',
  v:{acne:1, fungal:1, rosacea:1, eczema:0, sensitive:1, preg:1} },

{ n:'Aluminum Starch Octenylsuccinate', aka:['Zinc Stearate','Magnesium Stearate'], cat:'Absorbent', ev:'limited', com:1, irr:0,
  does:'Starch and mineral powders that mattify and help powder makeup cling.',
  v:{acne:0, fungal:0, rosacea:1, eczema:0, sensitive:1, preg:1} },

{ n:'Adenosine', aka:[], cat:'Peptide', ev:'moderate', com:0, irr:0,
  does:'A cell-signalling molecule with approved anti-wrinkle claims in Korea. Gentle and stable.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Arginine', aka:['Glycine','Serine','Amino Acids'], cat:'Humectant', ev:'limited', com:0, irr:0,
  does:'Amino acids used to hydrate and to neutralise acidic formulas.',
  v:{acne:1, fungal:0, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Dipotassium Glycyrrhizate', aka:['Glycyrrhizic Acid'], cat:'Soothing', ev:'moderate', com:0, irr:0,
  does:'The water-soluble calming fraction of licorice root. Quietly excellent for redness.',
  v:{acne:1, fungal:1, rosacea:2, eczema:2, sensitive:2, preg:1} },

{ n:'Tromethamine', aka:['TEA','Aminomethyl Propanol','Sodium Citrate'], cat:'pH adjuster', ev:'moderate', com:0, irr:0,
  does:'Neutralises an acidic formula to a pH your skin can tolerate.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Ethylhexyl Salicylate', aka:['Octisalate'], cat:'UV filter', ev:'strong', com:0, irr:0,
  does:'A mild UVB filter that also dissolves the other filters in a chemical sunscreen.',
  v:{acne:1, fungal:1, rosacea:0, eczema:0, sensitive:0, preg:0} },

{ n:'Ethylhexyl Triazone', aka:['Uvinul T 150','Diethylhexyl Butamido Triazone'], cat:'UV filter', ev:'strong', com:0, irr:0,
  does:'A very efficient, very photostable UVB filter used across Europe and Asia.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Diethylamino Hydroxybenzoyl Hexyl Benzoate', aka:['Uvinul A Plus'], cat:'UV filter', ev:'strong', com:0, irr:0,
  does:'A modern, stable UVA filter — the reason many Asian and European sunscreens feel weightless.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Drometrizole Trisiloxane', aka:['Mexoryl XL','Terephthalylidene Dicamphor Sulfonic Acid','Mexoryl SX'], cat:'UV filter', ev:'strong', com:0, irr:0,
  does:'Photostable broad-spectrum filters developed by L’Oréal, strong in the long-UVA range.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Butylene Glycol Dicaprylate/Dicaprate', aka:[], cat:'Emollient', ev:'limited', com:1, irr:0, f:['fungal'],
  does:'A light ester blend used to thin heavy textures.',
  v:{acne:0, fungal:-2, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Hydrogenated Lecithin', aka:['Lecithin'], cat:'Emulsifier', ev:'moderate', com:0, irr:0, f:['fungal'],
  does:'A phospholipid emulsifier that doubles as a barrier lipid.',
  v:{acne:0, fungal:-1, rosacea:1, eczema:2, sensitive:1, preg:1} },

{ n:'Sodium Citrate', aka:['Sodium Gluconate'], cat:'Chelator', ev:'moderate', com:0, irr:0,
  does:'Buffers pH and mops up trace metals so the formula stays stable.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Hydroxyethylcellulose', aka:['Hydroxyethyl Acrylate/Sodium Acryloyldimethyl Taurate Copolymer','Sclerotium Gum'], cat:'Texture', ev:'moderate', com:0, irr:0,
  does:'Thickeners that give gels and essences their body. Inert.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} }
,
/* ——— MINOR & INERT ————————————————————————————————————————
   Low-drama entries so a real label reads as understood rather than
   half-unknown. Several are esters, which matters for fungal acne. */
{ n:'Isononyl Isononanoate', aka:['Isodecyl Neopentanoate','Isopropyl Lauroyl Sarcosinate'], cat:'Emollient', ev:'limited', com:2, irr:0, f:['fungal'],
  does:'A dry-touch ester that stops sunscreens and foundations feeling greasy.',
  v:{acne:0, fungal:-2, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Dibutyl Adipate', aka:['Diisopropyl Sebacate','Diisopropyl Adipate'], cat:'Emollient', ev:'limited', com:1, irr:0, f:['fungal'],
  does:'A thin ester that dissolves sunscreen filters so they spread evenly.',
  v:{acne:0, fungal:-2, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Butyloctyl Salicylate', aka:[], cat:'Emollient', ev:'limited', com:1, irr:0, f:['fungal'],
  does:'A salicylate ester that boosts UV filters and adds shine. Not an exfoliant.',
  more:'Despite the salicylate name it does nothing for blackheads — it is a solvent, not salicylic acid.',
  v:{acne:0, fungal:-2, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Dimethyl Isosorbide', aka:['Ethoxydiglycol','Pentylene Glycol','Methylpropanediol','Hexylene Glycol'], cat:'Solvent', ev:'moderate', com:0, irr:0,
  does:'Penetration-enhancing solvents that dissolve stubborn actives and carry them in.',
  more:'They make an active work harder, which is a benefit and, on reactive skin, occasionally the reason a product stings.',
  v:{acne:1, fungal:1, rosacea:0, eczema:0, sensitive:0, preg:1} },

{ n:'Sodium Lauroyl Lactylate', aka:['Sodium Stearoyl Lactylate','Polyglyceryl-3 Diisostearate'], cat:'Emulsifier', ev:'limited', com:0, irr:0, f:['fungal'],
  does:'A mild emulsifier derived from lactic acid and fatty acids.',
  v:{acne:0, fungal:-1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Isoceteth-20', aka:['Laureth-23','Laureth-7','Polyquaternium-10','Polyquaternium-7'], cat:'Emulsifier', ev:'limited', com:0, irr:0,
  does:'Solubilisers and conditioning polymers that keep a formula clear and even.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:0, preg:1} },

{ n:'Trisodium Ethylenediamine Disuccinate', aka:['Trisodium EDTA','Sodium Phytate'], cat:'Chelator', ev:'moderate', com:0, irr:0,
  does:'A biodegradable stand-in for EDTA. Binds trace metals so the formula keeps.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'BHT', aka:['Butylated Hydroxytoluene','BHA (Butylated Hydroxyanisole)'], cat:'Antioxidant', ev:'moderate', com:0, irr:0,
  does:'A synthetic antioxidant that stops the oils in a product going rancid.',
  more:'Not to be confused with BHA the exfoliant — completely different thing, unfortunate abbreviation.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Dimethiconol', aka:['Cyclohexasiloxane','Caprylyl Methicone','Methicone'], cat:'Silicone', ev:'moderate', com:0, irr:0,
  does:'Silicones that add slip and a soft, smoothed finish.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Triethoxycaprylylsilane', aka:['Aluminum Hydroxide','Disteardimonium Hectorite'], cat:'Texture', ev:'limited', com:0, irr:0,
  does:'Coats mineral pigments and filters so they disperse instead of clumping.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Sodium Cocoamphoacetate', aka:['Coco-Betaine','Sodium Lauroyl Methyl Isethionate','Sodium Cocoyl Methyl Isethionate'], cat:'Surfactant', ev:'moderate', com:0, irr:0,
  does:'Soft coconut-derived cleansers used to build a low-stripping face wash.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Zinc Gluconate', aka:['Zinc Sulfate'], cat:'Sebum control', ev:'limited', com:0, irr:0,
  does:'A zinc salt used at low levels to nudge oil production down.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Octinoxate', aka:['Ethylhexyl Methoxycinnamate'], cat:'UV filter', ev:'strong', com:0, irr:1,
  does:'A widely used UVB filter. Effective, but it degrades in sunlight fairly quickly.',
  more:'Being phased out in some markets over reef and absorption concerns. Not a skin-safety problem for most people.',
  v:{acne:0, fungal:1, rosacea:0, eczema:0, sensitive:-1, preg:-1} },

{ n:'Acrylates/C10-30 Alkyl Acrylate Crosspolymer', aka:['Acrylates Crosspolymer','Polyacrylamide','Styrene/Acrylates Copolymer','C13-14 Isoparaffin'], cat:'Texture', ev:'moderate', com:0, irr:0,
  does:'Gelling and film-forming polymers that hold a formula together.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Piroctone Olamine', aka:['Octopirox'], cat:'Antifungal', ev:'moderate', com:0, irr:0,
  does:'An antifungal that targets malassezia, borrowed from anti-dandruff formulas.',
  v:{acne:1, fungal:2, rosacea:1, eczema:1, sensitive:1, preg:0} },

{ n:'Capryloyl Salicylic Acid', aka:['LHA'], cat:'Exfoliant', ev:'moderate', com:0, irr:1,
  does:'A fattier, slower cousin of salicylic acid that exfoliates the very top layer evenly.',
  v:{acne:2, fungal:1, rosacea:0, eczema:-1, sensitive:0, preg:0} },

{ n:'4-Butylresorcinol', aka:['Resorcinol'], cat:'Brightener', ev:'moderate', com:0, irr:1,
  does:'A strong tyrosinase blocker used for stubborn dark patches.',
  v:{acne:0, fungal:1, rosacea:0, eczema:-1, sensitive:-1, preg:0} },

{ n:'Ascorbyl Glucoside', aka:[], cat:'Antioxidant', ev:'limited', com:0, irr:0,
  does:'A stable, gentle vitamin C derivative that converts slowly in the skin.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Caffeine', aka:[], cat:'Extract', ev:'limited', com:0, irr:0,
  does:'A vasoconstrictor used for temporary de-puffing. Effects are short-lived.',
  v:{acne:1, fungal:1, rosacea:0, eczema:1, sensitive:1, preg:1} },

{ n:'Magnesium Sulfate', aka:['Aluminum Stearates','Magnesium Myristate','Aluminum Starch'], cat:'Texture', ev:'limited', com:0, irr:0,
  does:'Mineral salts used to stabilise emulsions and bind powders.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Cucumis Sativus Fruit Extract', aka:['Cucumber Extract','Viola Tricolor Extract','Rosmarinus Officinalis Leaf Extract','Camellia Oleifera Leaf Extract'], cat:'Extract', ev:'limited', com:0, irr:0,
  does:'Botanical extracts included largely for marketing. Harmless, rarely decisive.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'PEG-6 Caprylic/Capric Glycerides', aka:['PEG-150 Pentaerythrityl Tetrastearate','PEG-40 Hydrogenated Castor Oil','Poloxamer 182','Sucrose Laurate','Sucrose Stearate'], cat:'Emulsifier', ev:'limited', com:0, irr:0, f:['fungal'],
  does:'Solubilisers that let oils disperse into water. Inert on skin.',
  v:{acne:1, fungal:-2, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Mannitol', aka:['Xylitol','Rhamnose','Fructooligosaccharides','Sorbitol'], cat:'Humectant', ev:'limited', com:0, irr:0,
  does:'Sugar alcohols that hold water and feed the skin’s own microbiome.',
  v:{acne:1, fungal:0, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Cetrimonium Bromide', aka:['Cetrimonium Chloride','Iodopropynyl Butylcarbamate','Benzoic Acid','Ethyl Hexanediol'], cat:'Preservative', ev:'limited', com:0, irr:1,
  does:'Antimicrobials and conditioning agents used at low levels to keep a product clean.',
  v:{acne:1, fungal:1, rosacea:0, eczema:0, sensitive:0, preg:1} },

{ n:'Cera Microcristallina', aka:['Ceresin','Paraffin','Microcrystalline Wax','Hydrolyzed Beeswax'], cat:'Occlusive', ev:'moderate', com:1, irr:0,
  does:'Mineral waxes that give balms and ointments their structure and staying power.',
  v:{acne:0, fungal:1, rosacea:1, eczema:2, sensitive:1, preg:1} },

{ n:'Thioctic Acid', aka:['Alpha Lipoic Acid'], cat:'Antioxidant', ev:'limited', com:0, irr:1,
  does:'A dual water- and oil-soluble antioxidant. Can tingle at higher levels.',
  v:{acne:1, fungal:1, rosacea:0, eczema:0, sensitive:0, preg:0} },

{ n:'Pantolactone', aka:['Sodium Ascorbyl Glucoside','Ahnfeltia Concinna Extract','Agar'], cat:'Humectant', ev:'limited', com:0, irr:0,
  does:'Minor conditioning and gelling agents. No meaningful risk either way.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Calophyllum Inophyllum Seed Oil', aka:['Tamanu Oil','Persea Gratissima Oil','Avocado Oil','Carthamus Tinctorius Seed Oil','Safflower Oil','Sesamum Indicum Seed Oil','Decyl Oleate'], cat:'Oil', ev:'limited', com:2, irr:0, f:['fungal'],
  does:'Heavier plant oils used to soften and seal. Fine on dry skin, risky on congested skin.',
  v:{acne:-1, fungal:-2, rosacea:0, eczema:1, sensitive:1, preg:1} },

{ n:'Cannabis Sativa Seed Oil', aka:['Hemp Seed Oil'], cat:'Oil', ev:'limited', com:0, irr:0, f:['fungal'],
  does:'A dry, linoleic-rich oil that sits well on oily skin. Contains no CBD.',
  v:{acne:1, fungal:-2, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Coumarin', aka:['Hexyl Cinnamal','Benzyl Salicylate','Hydroxycitronellal','Amyl Cinnamal'], cat:'Fragrance', ev:'strong', com:0, irr:2, f:['fragrance','sensitiser'],
  does:'More of the EU’s named fragrance allergens — declared because they cause reactions often enough to require it.',
  v:{acne:0, fungal:1, rosacea:-2, eczema:-2, sensitive:-2, preg:0} },

{ n:'Blue 1', aka:['CI 42090','Red 7 Lake','Red 6','CI 15850','Yellow 5','CI 19140'], cat:'Pigment', ev:'moderate', com:1, irr:0,
  does:'Synthetic colourants. Cosmetically inert for most people; a few red lakes are linked to breakouts.',
  v:{acne:0, fungal:1, rosacea:0, eczema:0, sensitive:0, preg:1} },

{ n:'Procerad', aka:['Ceramide Precursor'], cat:'Barrier lipid', ev:'limited', com:0, irr:0,
  does:'La Roche-Posay’s trademarked ceramide precursor, aimed at post-spot marks.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Mannose', aka:['Trehalose Sugar','Ethylene/Propylene/Styrene Copolymer','Trihydroxystearin','Silica Dimethyl Silylate Gel'], cat:'Texture', ev:'limited', com:0, irr:0,
  does:'Sugars and structuring polymers that give a formula its body and feel.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} }

,
{ n:'Houttuynia Cordata Extract', aka:['Heartleaf Extract'], cat:'Soothing', ev:'limited', com:0, irr:0,
  does:'A calming Korean botanical used at very high percentages in toners for redness and irritation.',
  more:'Anti-inflammatory in lab work and well tolerated in practice. Human trial data is thin, but it is one of the safer things to put on angry skin.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Propolis Extract', aka:['Bee Propolis','Mel'], cat:'Soothing', ev:'limited', com:0, irr:1, f:['sensitiser'],
  does:'A resin bees make to seal the hive. Antibacterial and soothing — and a recognised allergen.',
  more:'Popular in Korean glow serums and genuinely calming for many people. If you react to bee products or have a pollen allergy, patch test first.',
  v:{acne:1, fungal:0, rosacea:1, eczema:0, sensitive:-1, preg:1} },

{ n:'Isocetyl Stearate', aka:['Isostearyl Isostearate','Isopropyl Isostearate '], cat:'Emollient', ev:'moderate', com:4, irr:0, f:['clog','fungal'],
  does:'A rich ester with a high comedogenic rating. Worth noticing in a leave-on product.',
  v:{acne:-2, fungal:-2, rosacea:0, eczema:1, sensitive:1, preg:1} },

{ n:'Carrageenan', aka:['Tamarindus Indica Seed Gum','Sclerotium Gum ','Agar '], cat:'Texture', ev:'limited', com:0, irr:0,
  does:'Seaweed and seed gums used to thicken. Inert on skin.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Cocamide MEA', aka:['Glycol Distearate','Cocamide DEA'], cat:'Surfactant', ev:'moderate', com:0, irr:1,
  does:'Foam boosters and pearlising agents used in shampoos and body washes.',
  v:{acne:0, fungal:1, rosacea:0, eczema:0, sensitive:0, preg:1} },

{ n:'Rosa Damascena Flower Water', aka:['Centaurea Cyanus Flower Water','Aloe Barbadensis Leaf Water','Rose Water','Hamamelis Water'], cat:'Extract', ev:'limited', com:0, irr:1,
  does:'Botanical waters used as a nicer-sounding base than plain water. Can carry trace fragrance compounds.',
  v:{acne:1, fungal:1, rosacea:0, eczema:0, sensitive:0, preg:1} },

{ n:'Rubus Idaeus Fruit Extract', aka:['Opuntia Ficus-Indica Extract','Solanum Lycopersicum Fruit Extract','Citrus Grandis Extract','Oryza Sativa Extract','Betula Platyphylla Japonica Juice'], cat:'Extract', ev:'limited', com:0, irr:0,
  does:'Fruit and plant extracts included for antioxidant claims and label appeal. Rarely decisive either way.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} },

{ n:'Hydroxypropyl Cyclodextrin', aka:['Cyclodextrin','Ethylene/Propylene/Styrene Copolymer '], cat:'Texture', ev:'limited', com:0, irr:0,
  does:'A molecular cage that holds an irritating active and releases it slowly, reducing sting.',
  v:{acne:1, fungal:1, rosacea:1, eczema:1, sensitive:1, preg:1} }

];

/* Layering conflicts — checked across a scanned label or a saved routine. */
window.CONFLICTS = [
  { a:'bp', b:'retinoid', sev:'warn', title:'Benzoyl peroxide + retinol or tretinoin',
    body:'Benzoyl peroxide oxidises retinol and tretinoin, so applying them together wastes both. Use one in the morning and the other at night. Adapalene is the exception — it is stable alongside benzoyl peroxide.' },
  { a:'bp', b:'vitc', sev:'warn', title:'Benzoyl peroxide + vitamin C',
    body:'Benzoyl peroxide oxidises ascorbic acid on contact. Separate them by time of day.' },
  { a:'retinoid', b:'aha', sev:'warn', title:'Retinoid + acids on the same night',
    body:'Not chemically incompatible, just cumulatively harsh. Stacking them is the fastest route to a stripped, stinging barrier. Alternate nights until you know your tolerance.' },
  { a:'vitc', b:'copper', sev:'warn', title:'Vitamin C + copper peptides',
    body:'Copper ions and ascorbic acid deactivate each other. Keep them in separate routines.' },
  { a:'niacinamide', b:'vitc_myth', sev:'myth', title:'Niacinamide + vitamin C is not a conflict',
    body:'This myth comes from 1960s research on unstabilised raw ingredients heated together. In real formulations at room temperature they are fine, and are often deliberately combined. Use them together.' }
];
