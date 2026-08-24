/* THE LABEL READER — product shelf
 *
 * Reference formulas, reconstructed from published ingredient lists. They are
 * NOT read live from a database and NOT read off your bottle. Cosmetic formulas
 * are reformulated regularly and differ by region, so every product result in
 * the UI carries that caveat and a one-click route to paste your own label.
 *
 * b = brand, n = product, c = category, k = extra search keywords, ing = INCI list.
 */
window.PRODUCTS = [

/* ——— CLEANSERS ——————————————————————————————————————————— */
{ b:'CeraVe', n:'Foaming Facial Cleanser', c:'Cleanser', k:['normal to oily'],
  ing:'Aqua, Cocamidopropyl Hydroxysultaine, Glycerin, Sodium Lauroyl Sarcosinate, Niacinamide, PEG-150 Pentaerythrityl Tetrastearate, Propylene Glycol, Sodium Methyl Cocoyl Taurate, Sodium Chloride, Sodium Lauroyl Lactylate, Ceramide NP, Ceramide AP, Ceramide EOP, Carbomer, Methylparaben, Cholesterol, Phenoxyethanol, Disodium EDTA, Sodium Hydroxide, Propylparaben, Phytosphingosine, Xanthan Gum, Sodium Hyaluronate, Tocopherol' },

{ b:'CeraVe', n:'Hydrating Facial Cleanser', c:'Cleanser', k:['normal to dry'],
  ing:'Aqua, Glycerin, Behentrimonium Methosulfate, Cetearyl Alcohol, Phenoxyethanol, Cetyl Alcohol, Ceramide NP, Ceramide AP, Ceramide EOP, Carbomer, Dimethicone, Methylparaben, Propylparaben, Sodium Lauroyl Lactylate, Cholesterol, Sodium Hyaluronate, Disodium EDTA, Tocopherol, Phytosphingosine, Xanthan Gum' },

{ b:'CeraVe', n:'SA Smoothing Cleanser', c:'Cleanser', k:['salicylic','bumpy skin','keratosis'],
  ing:'Aqua, Glycerin, Sodium Lauroyl Sarcosinate, Cocamidopropyl Hydroxysultaine, Niacinamide, Salicylic Acid, Sodium Methyl Cocoyl Taurate, Sodium Chloride, Ceramide NP, Ceramide AP, Ceramide EOP, Hyaluronic Acid, Cholesterol, Phytosphingosine, Carbomer, Xanthan Gum, Disodium EDTA, Sodium Hydroxide, Phenoxyethanol, Ethylhexylglycerin' },

{ b:'Cetaphil', n:'Gentle Skin Cleanser', c:'Cleanser', k:['sensitive'],
  ing:'Aqua, Glycerin, Cetyl Alcohol, Panthenol, Niacinamide, Pantolactone, Disodium EDTA, Sodium Benzoate, Citric Acid, Butylene Glycol, Hydroxyacetophenone, Sodium Hydroxide, Cocamidopropyl Betaine, Sodium Cocoyl Isethionate' },

{ b:'La Roche-Posay', n:'Toleriane Purifying Foaming Cleanser', c:'Cleanser', k:['toleriane','gel'],
  ing:'Aqua, Sodium Cocoamphoacetate, Coco-Betaine, Glycerin, Sodium Chloride, Sodium Lauroyl Sarcosinate, Coco-Glucoside, Niacinamide, Sodium Benzoate, Citric Acid, Disodium EDTA, Caprylyl Glycol, Zinc Gluconate' },

{ b:'La Roche-Posay', n:'Effaclar Medicated Gel Cleanser', c:'Cleanser', k:['acne wash','salicylic'],
  ing:'Aqua, Salicylic Acid, Sodium Cocoamphoacetate, Glycerin, Coco-Betaine, Sodium Chloride, Sodium Lauroyl Sarcosinate, Coco-Glucoside, Sodium Benzoate, Citric Acid, Disodium EDTA, Zinc Gluconate, Caprylyl Glycol, Menthol, Parfum' },

{ b:'PanOxyl', n:'Acne Foaming Wash 4% Benzoyl Peroxide', c:'Cleanser', k:['benzoyl peroxide','bp wash'],
  ing:'Benzoyl Peroxide, Aqua, Cocamidopropyl Betaine, Sodium Cocoyl Isethionate, Glycerin, Sodium Lauroyl Sarcosinate, Sodium Chloride, Xanthan Gum, Citric Acid, Disodium EDTA' },

{ b:'Vanicream', n:'Gentle Facial Cleanser', c:'Cleanser', k:['fragrance free','sensitive'],
  ing:'Aqua, Glycerin, Coco-Glucoside, Cetearyl Alcohol, Sodium Cocoyl Isethionate, Propanediol, Glyceryl Stearate, Cetearyl Glucoside, Sodium Chloride, Caprylyl Glycol, Phenoxyethanol, Citric Acid, Sodium Citrate' },

{ b:'Neutrogena', n:'Hydro Boost Hydrating Cleansing Gel', c:'Cleanser', k:['hydro boost'],
  ing:'Aqua, Glycerin, Coco-Betaine, Sodium Cocoyl Glutamate, Sodium Methyl Cocoyl Taurate, Sodium Chloride, Sodium Hyaluronate, Polyquaternium-10, Citric Acid, Sodium Benzoate, Disodium EDTA, Parfum' },

{ b:'COSRX', n:'Low pH Good Morning Gel Cleanser', c:'Cleanser', k:['low ph','korean'],
  ing:'Aqua, Cocamidopropyl Betaine, Sodium Lauroyl Methyl Isethionate, Butylene Glycol, Glycerin, 1,2-Hexanediol, Sodium Methyl Cocoyl Taurate, Sodium Chloride, Tea Tree Leaf Oil, Saccharomyces Ferment Filtrate, Ethylhexylglycerin, Allantoin, Betaine Salicylate, Panthenol, Xanthan Gum, Citric Acid' },

{ b:'The Ordinary', n:'Squalane Cleanser', c:'Cleanser', k:['balm','makeup remover'],
  ing:'Aqua, Squalane, Coco-Caprylate/Caprate, Glycerin, Cetyl Alcohol, Sucrose Laurate, Sucrose Stearate, Isohexadecane, Aminomethyl Propanol, Acrylates/C10-30 Alkyl Acrylate Crosspolymer, Trisodium Ethylenediamine Disuccinate, Phenoxyethanol, Chlorphenesin' },

{ b:'Bioderma', n:'Sensibio H2O Micellar Water', c:'Cleanser', k:['micellar','sensitive'],
  ing:'Aqua, PEG-6 Caprylic/Capric Glycerides, Fructooligosaccharides, Mannitol, Xylitol, Rhamnose, Cucumis Sativus Fruit Extract, Propylene Glycol, Cetrimonium Bromide, Disodium EDTA' },

{ b:'Nizoral', n:'Anti-Dandruff Shampoo 1%', c:'Treatment', k:['ketoconazole','fungal acne','malassezia'],
  ing:'Ketoconazole, Aqua, Sodium Laureth Sulfate, Cocamide MEA, Glycol Distearate, Cocamidopropyl Betaine, Sodium Chloride, Sodium Cocoyl Isethionate, Polyquaternium-7, Parfum, Sodium Hydroxide, Butylated Hydroxytoluene' },

/* ——— TREATMENTS & SERUMS ————————————————————————————————— */
{ b:'The Ordinary', n:'Niacinamide 10% + Zinc 1%', c:'Serum', k:['oil control','pores'],
  ing:'Aqua, Niacinamide, Pentylene Glycol, Zinc PCA, Dimethyl Isosorbide, Tamarindus Indica Seed Gum, Xanthan Gum, Isoceteth-20, Ethoxydiglycol, Phenoxyethanol, Chlorphenesin' },

{ b:'The Ordinary', n:'Salicylic Acid 2% Solution', c:'Treatment', k:['bha','blackheads'],
  ing:'Aqua, Salicylic Acid, Hydroxyethylcellulose, Polysorbate 20, Dimethyl Isosorbide, Trisodium Ethylenediamine Disuccinate, Citric Acid, Sodium Hydroxide, Hydroxypropyl Cyclodextrin, Panthenol, Isoceteth-20, Ethoxydiglycol, Phenoxyethanol, Chlorphenesin' },

{ b:'The Ordinary', n:'Glycolic Acid 7% Exfoliating Toner', c:'Treatment', k:['aha','toner'],
  ing:'Aqua, Glycolic Acid, Rosa Damascena Flower Water, Centaurea Cyanus Flower Water, Aloe Barbadensis Leaf Water, Propanediol, Glycerin, Triethanolamine, Aminomethyl Propanol, Panthenol, Sodium Hyaluronate, Allantoin, Hexylene Glycol, Polysorbate 20, Trisodium Ethylenediamine Disuccinate, Hexyl Cinnamal, Potassium Sorbate, Sodium Benzoate' },

{ b:'The Ordinary', n:'Azelaic Acid Suspension 10%', c:'Treatment', k:['azelaic','redness','marks'],
  ing:'Aqua, Isodecyl Neopentanoate, Dimethicone, Azelaic Acid, Dimethicone/Bis-Isobutyl PPG-20 Crosspolymer, Dimethyl Isosorbide, Hydroxyethyl Acrylate/Sodium Acryloyldimethyl Taurate Copolymer, Tocopherol, Polysilicone-11, Isohexadecane, Polysorbate 60, Trisodium Ethylenediamine Disuccinate, Ethylhexylglycerin, Triethoxycaprylylsilane, Phenoxyethanol, Chlorphenesin' },

{ b:'The Ordinary', n:'Hyaluronic Acid 2% + B5', c:'Serum', k:['hydration','ha'],
  ing:'Aqua, Sodium Hyaluronate, Pentylene Glycol, Propanediol, Sodium Hyaluronate Crosspolymer, Panthenol, Ahnfeltia Concinna Extract, Glycerin, Trisodium Ethylenediamine Disuccinate, Citric Acid, Isoceteth-20, Ethoxydiglycol, Phenoxyethanol, Chlorphenesin' },

{ b:'The Ordinary', n:'Retinol 0.5% in Squalane', c:'Retinoid', k:['retinol','anti-aging'],
  ing:'Squalane, Caprylic/Capric Triglyceride, Retinol, Jojoba Oil, Solanum Lycopersicum Fruit Extract, Simmondsia Chinensis Seed Oil, BHT' },

{ b:'The Ordinary', n:'Granactive Retinoid 2% Emulsion', c:'Retinoid', k:['hpr','gentle retinoid'],
  ing:'Aqua, Glycerin, Dimethyl Isosorbide, Hydroxypinacolone Retinoate, Retinol, Dimethicone, Sodium Hyaluronate, Simmondsia Chinensis Seed Oil, Squalane, Caprylic/Capric Triglyceride, Ethylhexyl Palmitate, Polysorbate 20, Carrageenan, Xanthan Gum, Phenoxyethanol, Chlorphenesin, BHT' },

{ b:'The Ordinary', n:'Vitamin C Suspension 23% + HA Spheres 2%', c:'Serum', k:['vitamin c','brightening'],
  ing:'Ascorbic Acid, Squalane, Isodecyl Neopentanoate, Isononyl Isononanoate, Ethylhexyl Palmitate, Polysilicone-11, Ethylene/Propylene/Styrene Copolymer, Sodium Hyaluronate, Silica Dimethyl Silylate, Trihydroxystearin, Butylene Glycol/Ethylene/Propylene Copolymer, BHT' },

{ b:'Paula’s Choice', n:'Skin Perfecting 2% BHA Liquid Exfoliant', c:'Treatment', k:['bha','salicylic','blackheads'],
  ing:'Aqua, Methylpropanediol, Butylene Glycol, Salicylic Acid, Polysorbate 20, Camellia Oleifera Leaf Extract, Sodium Hydroxide, Tetrasodium EDTA' },

{ b:'Paula’s Choice', n:'10% Azelaic Acid Booster', c:'Treatment', k:['azelaic','rosacea'],
  ing:'Aqua, Azelaic Acid, Dimethicone, Glycerin, Cetearyl Alcohol, Salicylic Acid, Adenosine, Allantoin, Bisabolol, Glycyrrhiza Glabra Root Extract, Sodium Hyaluronate, Tocopherol, Dimethicone Crosspolymer, Ceteareth-20, Xanthan Gum, Disodium EDTA, Phenoxyethanol, Benzoic Acid' },

{ b:'Differin', n:'Adapalene Gel 0.1%', c:'Retinoid', k:['adapalene','acne gel'],
  ing:'Adapalene, Carbomer 940, Edetate Disodium, Methylparaben, Poloxamer 182, Propylene Glycol, Purified Water, Sodium Hydroxide' },

{ b:'La Roche-Posay', n:'Effaclar Duo+ M', c:'Treatment', k:['effaclar','spots'],
  ing:'Aqua, Glycerin, Dimethicone, Isocetyl Stearate, Niacinamide, Silica, Zinc PCA, Procerad, Piroctone Olamine, Salicylic Acid, Capryloyl Salicylic Acid, Mannose, Sodium Hyaluronate, Dimethiconol, Isohexadecane, Carbomer, Sodium Hydroxide, Disodium EDTA, Caprylyl Glycol, Phenoxyethanol' },

{ b:'COSRX', n:'Advanced Snail 96 Mucin Power Essence', c:'Serum', k:['snail','essence','korean'],
  ing:'Snail Secretion Filtrate, Betaine, Butylene Glycol, 1,2-Hexanediol, Sodium Hyaluronate, Panthenol, Arginine, Allantoin, Ethyl Hexanediol, Sodium Polyacrylate, Carbomer, Phenoxyethanol' },

{ b:'COSRX', n:'BHA Blackhead Power Liquid', c:'Treatment', k:['bha','betaine salicylate'],
  ing:'Aqua, Butylene Glycol, Betaine Salicylate, Niacinamide, Arginine, Panthenol, Sodium Hyaluronate, 1,2-Hexanediol, Ethyl Hexanediol, Xanthan Gum' },

{ b:'Beauty of Joseon', n:'Glow Serum : Propolis + Niacinamide', c:'Serum', k:['propolis','korean'],
  ing:'Propolis Extract, Aqua, Butylene Glycol, Niacinamide, 1,2-Hexanediol, Glycerin, Panthenol, Betaine, Sodium Hyaluronate, Allantoin, Ethylhexylglycerin, Carbomer, Tromethamine, Adenosine, Xanthan Gum, Disodium EDTA' },

{ b:'SKIN1004', n:'Madagascar Centella Ampoule', c:'Serum', k:['centella','cica','korean'],
  ing:'Centella Asiatica Extract, Butylene Glycol, 1,2-Hexanediol, Glycerin, Betaine, Panthenol, Sodium Hyaluronate, Madecassoside, Xanthan Gum, Ethylhexylglycerin' },

{ b:'Anua', n:'Heartleaf 77% Soothing Toner', c:'Toner', k:['heartleaf','houttuynia','korean'],
  ing:'Houttuynia Cordata Extract, Aqua, Butylene Glycol, Glycerin, 1,2-Hexanediol, Niacinamide, Panthenol, Sodium Hyaluronate, Dipotassium Glycyrrhizate, Allantoin, Ethylhexylglycerin, Carbomer, Tromethamine, Disodium EDTA' },

{ b:'Naturium', n:'Niacinamide Serum 12% Plus Zinc 2%', c:'Serum', k:['niacinamide','oil control'],
  ing:'Aqua, Niacinamide, Propanediol, Zinc PCA, Glycerin, Hydroxyethyl Acrylate/Sodium Acryloyldimethyl Taurate Copolymer, Sodium Hyaluronate, Allantoin, Panthenol, Polysorbate 60, Xanthan Gum, Citric Acid, Sodium Citrate, Caprylyl Glycol, Ethylhexylglycerin, Phenoxyethanol' },

{ b:'Good Molecules', n:'Discoloration Correcting Serum', c:'Serum', k:['tranexamic','dark marks'],
  ing:'Aqua, Niacinamide, Propanediol, Tranexamic Acid, Glycerin, 4-Butylresorcinol, Sodium Hyaluronate, Ethyl Ascorbic Acid, Allantoin, Xanthan Gum, Caprylyl Glycol, Ethylhexylglycerin, Phenoxyethanol' },

{ b:'SkinCeuticals', n:'C E Ferulic', c:'Serum', k:['vitamin c','antioxidant'],
  ing:'Aqua, Ethoxydiglycol, Ascorbic Acid, Propylene Glycol, Glycerin, Laureth-23, Phenoxyethanol, Tocopherol, Triethanolamine, Ferulic Acid, Panthenol, Sodium Hyaluronate' },

{ b:'Drunk Elephant', n:'T.L.C. Framboos Glycolic Night Serum', c:'Treatment', k:['glycolic','aha bha'],
  ing:'Aqua, Glycolic Acid, Butylene Glycol, Glycerin, Sodium Hydroxide, Lactic Acid, Salicylic Acid, Citric Acid, Tartaric Acid, Rubus Idaeus Fruit Extract, Opuntia Ficus-Indica Extract, Aloe Barbadensis Leaf Juice, Allantoin, Panthenol, Sodium Hyaluronate, Hydroxyethylcellulose, Disodium EDTA, Phenoxyethanol' },

{ b:'Krave Beauty', n:'Great Barrier Relief', c:'Serum', k:['barrier','tamanu'],
  ing:'Aqua, Butylene Glycol, Glycerin, Niacinamide, Calophyllum Inophyllum Seed Oil, Centella Asiatica Extract, Panthenol, Sodium Hyaluronate, Allantoin, Tocopherol, Madecassoside, Caprylyl Glycol, Xanthan Gum, Ethylhexylglycerin, 1,2-Hexanediol' },

{ b:'The Inkey List', n:'Niacinamide Serum', c:'Serum', k:['niacinamide','budget'],
  ing:'Aqua, Niacinamide, Propanediol, Zinc PCA, Hyaluronic Acid, Allantoin, Sodium Hydroxide, Xanthan Gum, Caprylyl Glycol, Ethylhexylglycerin, Phenoxyethanol' },

/* ——— MOISTURISERS ————————————————————————————————————————— */
{ b:'CeraVe', n:'Moisturizing Cream', c:'Moisturiser', k:['tub','body','dry skin'],
  ing:'Aqua, Glycerin, Cetearyl Alcohol, Caprylic/Capric Triglyceride, Cetyl Alcohol, Ceteareth-20, Petrolatum, Dimethicone, Behentrimonium Methosulfate, Ceramide NP, Ceramide AP, Ceramide EOP, Sodium Hyaluronate, Cholesterol, Phenoxyethanol, Disodium EDTA, Sodium Lauroyl Lactylate, Ethylhexylglycerin, Tocopherol, Phytosphingosine, Xanthan Gum, Polyglyceryl-3 Diisostearate' },

{ b:'CeraVe', n:'PM Facial Moisturizing Lotion', c:'Moisturiser', k:['night','niacinamide'],
  ing:'Aqua, Glycerin, Caprylic/Capric Triglyceride, Niacinamide, Cetearyl Alcohol, Ceteareth-20, Hyaluronic Acid, Ceramide NP, Ceramide AP, Ceramide EOP, Cholesterol, Dimethicone, Phytosphingosine, Sodium Lauroyl Lactylate, Phenoxyethanol, Disodium EDTA, Xanthan Gum, Tocopherol, Ethylhexylglycerin' },

{ b:'La Roche-Posay', n:'Toleriane Double Repair Face Moisturizer', c:'Moisturiser', k:['toleriane','barrier'],
  ing:'Aqua, Glycerin, Dimethicone, Niacinamide, Isononyl Isononanoate, Isopropyl Lauroyl Sarcosinate, Dimethiconol, Tocopherol, Ceramide NP, Sodium Hyaluronate, Carbomer, Sodium Hydroxide, Disodium EDTA, Caprylyl Glycol, Phenoxyethanol, Zinc PCA' },

{ b:'Vanicream', n:'Daily Facial Moisturizer', c:'Moisturiser', k:['fragrance free','sensitive'],
  ing:'Aqua, Glycerin, Squalane, Cetearyl Alcohol, Ceteareth-20, Dimethicone, Ceramide NP, Ceramide AP, Ceramide EOP, Cholesterol, Sodium Hyaluronate, Phytosphingosine, Behentrimonium Methosulfate, Caprylyl Glycol, Xanthan Gum, Disodium EDTA, Phenoxyethanol' },

{ b:'Neutrogena', n:'Hydro Boost Water Gel', c:'Moisturiser', k:['hydro boost','gel cream'],
  ing:'Aqua, Dimethicone, Glycerin, Dimethicone/Vinyl Dimethicone Crosspolymer, Phenoxyethanol, Cetearyl Olivate, Polyacrylamide, Sorbitan Olivate, C13-14 Isoparaffin, Chlorphenesin, Carbomer, Sodium Hyaluronate, Dimethiconol, Laureth-7, Ethylhexylglycerin, Sodium Hydroxide, Blue 1, Parfum' },

{ b:'First Aid Beauty', n:'Ultra Repair Cream', c:'Moisturiser', k:['eczema','oatmeal'],
  ing:'Aqua, Stearic Acid, Glycerin, Caprylic/Capric Triglyceride, Cetearyl Alcohol, Squalane, Glyceryl Stearate, Avena Sativa Kernel Flour, Dimethicone, Allantoin, Ceramide NP, Butyrospermum Parkii Butter, Panthenol, Tocopheryl Acetate, Sodium Hyaluronate, Ceteareth-20, Xanthan Gum, Disodium EDTA, Phenoxyethanol, Caprylyl Glycol' },

{ b:'Byoma', n:'Moisturizing Rich Cream', c:'Moisturiser', k:['barrier','ceramides'],
  ing:'Aqua, Glycerin, Caprylic/Capric Triglyceride, Cetearyl Alcohol, Squalane, Glyceryl Stearate, Niacinamide, Ceramide NP, Ceramide AP, Ceramide EOP, Cholesterol, Phytosphingosine, Panthenol, Sodium Hyaluronate, Ceteareth-20, Beta-Glucan, Xanthan Gum, Caprylyl Glycol, Ethylhexylglycerin, Phenoxyethanol' },

{ b:'Beauty of Joseon', n:'Dynasty Cream', c:'Moisturiser', k:['ginseng','korean'],
  ing:'Aqua, Glycerin, Butylene Glycol, Caprylic/Capric Triglyceride, Cetearyl Alcohol, Panax Ginseng Root Extract, Niacinamide, Squalane, Glyceryl Stearate, Cetearyl Olivate, Sorbitan Olivate, Hydrogenated Lecithin, Adenosine, Sodium Hyaluronate, Panthenol, 1,2-Hexanediol, Xanthan Gum, Ethylhexylglycerin, Parfum' },

{ b:'Nivea', n:'Creme (Blue Tin)', c:'Moisturiser', k:['body','classic'],
  ing:'Aqua, Paraffinum Liquidum, Cera Microcristallina, Glycerin, Lanolin Alcohol, Paraffin, Panthenol, Magnesium Sulfate, Decyl Oleate, Octyldodecanol, Aluminum Stearates, Citric Acid, Magnesium Stearate, Parfum, Limonene, Geraniol, Linalool, Citronellol, Eugenol' },

{ b:'Vaseline', n:'Original Petroleum Jelly', c:'Occlusive', k:['slugging','vaseline'],
  ing:'Petrolatum' },

{ b:'Aquaphor', n:'Healing Ointment', c:'Occlusive', k:['slugging','cracked skin'],
  ing:'Petrolatum, Mineral Oil, Ceresin, Lanolin Alcohol, Panthenol, Glycerin, Bisabolol' },

{ b:'Weleda', n:'Skin Food', c:'Moisturiser', k:['rich','dry patches'],
  ing:'Helianthus Annuus Seed Oil, Aqua, Lanolin, Glycerin, Alcohol, Beeswax, Hydrolyzed Beeswax, Viola Tricolor Extract, Chamomilla Recutita Flower Extract, Calendula Officinalis Flower Extract, Rosmarinus Officinalis Leaf Extract, Parfum, Limonene, Linalool, Geraniol, Citral, Coumarin' },

{ b:'Clinique', n:'Dramatically Different Moisturizing Lotion+', c:'Moisturiser', k:['yellow bottle'],
  ing:'Aqua, Mineral Oil, Glycerin, Petrolatum, Isohexadecane, Butylene Glycol, Cetearyl Alcohol, Ceteareth-20, Sesamum Indicum Seed Oil, Sodium Hyaluronate, Caffeine, Cucumis Sativus Fruit Extract, Tocopheryl Acetate, Dimethicone, Carbomer, Sodium Hydroxide, Disodium EDTA, Phenoxyethanol' },

{ b:'Laneige', n:'Water Sleeping Mask', c:'Moisturiser', k:['sleeping mask','korean'],
  ing:'Aqua, Butylene Glycol, Cyclopentasiloxane, Glycerin, Trehalose, Cyclohexasiloxane, Dimethicone, Betaine, Squalane, Sodium Hyaluronate, Panthenol, Hydrogenated Lecithin, Ammonium Acryloyldimethyltaurate/VP Copolymer, Xanthan Gum, Disodium EDTA, Ethylhexylglycerin, Parfum, Linalool, Limonene' },

{ b:'Illiyoon', n:'Ceramide Ato Concentrate Cream', c:'Moisturiser', k:['ceramide','body','eczema'],
  ing:'Aqua, Glycerin, Caprylic/Capric Triglyceride, Butylene Glycol, Cetearyl Alcohol, Glyceryl Stearate, Squalane, Ceramide NP, Panthenol, Beta-Glucan, Allantoin, Dipotassium Glycyrrhizate, Hydrogenated Lecithin, Stearic Acid, Xanthan Gum, Caprylyl Glycol, 1,2-Hexanediol, Disodium EDTA' },

/* ——— SUNSCREENS ——————————————————————————————————————————— */
{ b:'La Roche-Posay', n:'Anthelios UVMune 400 Invisible Fluid SPF50+', c:'Sunscreen', k:['anthelios','uvmune'],
  ing:'Aqua, Alcohol Denat., Diisopropyl Sebacate, Dibutyl Adipate, Ethylhexyl Salicylate, Methylene Bis-Benzotriazolyl Tetramethylbutylphenol, Drometrizole Trisiloxane, Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine, Butyl Methoxydibenzoylmethane, Glycerin, Propanediol, Dimethicone, Isohexadecane, Tocopherol, Caprylyl Glycol, Xanthan Gum, Disodium EDTA, Parfum' },

{ b:'EltaMD', n:'UV Clear Broad-Spectrum SPF 46', c:'Sunscreen', k:['acne','niacinamide','mineral'],
  ing:'Zinc Oxide, Octinoxate, Aqua, Cyclopentasiloxane, Niacinamide, Phenyl Trimethicone, Dimethicone, Lactic Acid, Sodium Hyaluronate, Tocopheryl Acetate, Thioctic Acid, Iodopropynyl Butylcarbamate, Sodium Chloride, Triethoxycaprylylsilane, Butyloctyl Salicylate' },

{ b:'Supergoop!', n:'Unseen Sunscreen SPF 40', c:'Sunscreen', k:['primer','invisible'],
  ing:'Isododecane, Dimethicone, Homosalate, Octisalate, Avobenzone, Octocrylene, Isohexadecane, Dimethicone Crosspolymer, Silica, Butyloctyl Salicylate, Tocopherol, Bisabolol, Caprylyl Glycol, Ethylhexylglycerin' },

{ b:'Beauty of Joseon', n:'Relief Sun : Rice + Probiotics SPF50+', c:'Sunscreen', k:['korean','rice sunscreen'],
  ing:'Aqua, Oryza Sativa Extract, Dibutyl Adipate, Diethylamino Hydroxybenzoyl Hexyl Benzoate, Glycerin, Ethylhexyl Triazone, Niacinamide, Butyl Methoxydibenzoylmethane, Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine, Dicaprylyl Carbonate, Cetearyl Alcohol, Glyceryl Stearate, Panthenol, Lactobacillus Ferment, Centella Asiatica Extract, 1,2-Hexanediol, Xanthan Gum, Ethylhexylglycerin, Adenosine' },

{ b:'Round Lab', n:'Birch Juice Moisturizing Sun Cream SPF50+', c:'Sunscreen', k:['korean','birch'],
  ing:'Betula Platyphylla Japonica Juice, Aqua, Dibutyl Adipate, Glycerin, Diethylamino Hydroxybenzoyl Hexyl Benzoate, Ethylhexyl Triazone, Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine, Butylene Glycol, Cetearyl Alcohol, Glyceryl Stearate, Panthenol, Sodium Hyaluronate, Allantoin, 1,2-Hexanediol, Xanthan Gum, Ethylhexylglycerin, Adenosine' },

{ b:'Neutrogena', n:'Ultra Sheer Dry-Touch SPF 55', c:'Sunscreen', k:['dry touch'],
  ing:'Avobenzone, Homosalate, Octisalate, Octocrylene, Oxybenzone, Aqua, Silica, Butylene Glycol, Styrene/Acrylates Copolymer, Dimethicone, Caprylyl Methicone, Chlorphenesin, Ethylhexylglycerin, Trisodium EDTA, Xanthan Gum, Parfum' },

{ b:'CeraVe', n:'Hydrating Mineral Sunscreen SPF 30', c:'Sunscreen', k:['mineral','zinc'],
  ing:'Zinc Oxide, Titanium Dioxide, Aqua, Glycerin, Isododecane, Caprylic/Capric Triglyceride, Niacinamide, Ceramide NP, Ceramide AP, Ceramide EOP, Hyaluronic Acid, Cholesterol, Phytosphingosine, Dimethicone, Silica, Tocopherol, Xanthan Gum, Disodium EDTA, Phenoxyethanol' },

{ b:'Bioré', n:'UV Aqua Rich Watery Essence SPF50+', c:'Sunscreen', k:['japanese','watery'],
  ing:'Aqua, Alcohol Denat., Ethylhexyl Methoxycinnamate, Butylene Glycol, Dimethicone, Diethylamino Hydroxybenzoyl Hexyl Benzoate, Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine, Isopropyl Palmitate, Hydroxyethylcellulose, Sodium Hyaluronate, Citrus Grandis Extract, Silica, Agar, Dimethicone Crosspolymer, EDTA-2Na, Phenoxyethanol, Parfum' },

{ b:'Black Girl Sunscreen', n:'Broad Spectrum SPF 30', c:'Sunscreen', k:['no white cast'],
  ing:'Avobenzone, Homosalate, Octisalate, Octocrylene, Aqua, Butyrospermum Parkii Butter, Cocos Nucifera Oil, Persea Gratissima Oil, Glycerin, Carthamus Tinctorius Seed Oil, Aloe Barbadensis Leaf Juice, Tocopheryl Acetate, Cetearyl Alcohol, Glyceryl Stearate, Xanthan Gum, Phenoxyethanol, Ethylhexylglycerin' },

/* ——— MAKEUP ——————————————————————————————————————————————— */
{ b:'Estée Lauder', n:'Double Wear Stay-in-Place Foundation', c:'Foundation', k:['long wear','full coverage'],
  ing:'Aqua, Cyclopentasiloxane, Trimethylsiloxysilicate, Butylene Glycol, PEG-10 Dimethicone, Alcohol Denat., Cyclohexasiloxane, Nylon-12, Sodium Chloride, Methyl Methacrylate Crosspolymer, Dimethicone, Aluminum Hydroxide, Tocopheryl Acetate, Caffeine, Disodium EDTA, Phenoxyethanol, Mica, Titanium Dioxide, Iron Oxides' },

{ b:'Maybelline', n:'Fit Me Matte + Poreless Foundation', c:'Foundation', k:['fit me','drugstore','matte'],
  ing:'Aqua, Dimethicone, Isododecane, Talc, Isohexadecane, PEG-10 Dimethicone, Sodium Chloride, Nylon-12, Silica, Dimethicone Crosspolymer, Aluminum Starch Octenylsuccinate, Disteardimonium Hectorite, Tocopherol, Phenoxyethanol, Parfum, Titanium Dioxide, Iron Oxides' },

{ b:'Fenty Beauty', n:'Pro Filt’r Soft Matte Longwear Foundation', c:'Foundation', k:['fenty','matte'],
  ing:'Aqua, Cyclopentasiloxane, Isododecane, Dimethicone, PEG-10 Dimethicone, Trimethylsiloxysilicate, Butylene Glycol, Sodium Chloride, Silica, Dimethicone Crosspolymer, Polymethylsilsesquioxane, Synthetic Fluorphlogopite, Tocopheryl Acetate, Disodium EDTA, Phenoxyethanol, Mica, Titanium Dioxide, Iron Oxides' },

{ b:'e.l.f.', n:'Halo Glow Liquid Filter', c:'Complexion', k:['glow','filter','dupe'],
  ing:'Aqua, Dimethicone, Glycerin, Isododecane, Butylene Glycol, Dimethicone Crosspolymer, Squalane, Sodium Hyaluronate, Polymethylsilsesquioxane, Synthetic Fluorphlogopite, Silica, Tocopheryl Acetate, Disodium EDTA, Phenoxyethanol, Ethylhexylglycerin, Mica, Titanium Dioxide, Iron Oxides' },

{ b:'NARS', n:'Radiant Creamy Concealer', c:'Concealer', k:['nars','concealer'],
  ing:'Aqua, Cyclopentasiloxane, Dimethicone, Butylene Glycol, PEG-10 Dimethicone, Isododecane, Glycerin, Boron Nitride, Nylon-12, Dimethicone Crosspolymer, Sodium Chloride, Tocopheryl Acetate, Magnesium Sulfate, Disodium EDTA, Phenoxyethanol, Mica, Titanium Dioxide, Iron Oxides' },

{ b:'Rare Beauty', n:'Soft Pinch Liquid Blush', c:'Blush', k:['rare beauty','liquid blush'],
  ing:'Aqua, Dimethicone, Glycerin, Isododecane, Butylene Glycol, Dimethicone Crosspolymer, Silica, Trimethylsiloxysilicate, Polymethylsilsesquioxane, Tocopheryl Acetate, Sodium Hyaluronate, Phenoxyethanol, Ethylhexylglycerin, Disodium EDTA, Mica, Titanium Dioxide, Iron Oxides, Red 7 Lake, Red 6' },

{ b:'Milk Makeup', n:'Hydro Grip Primer', c:'Primer', k:['grip','hydrating primer'],
  ing:'Aqua, Glycerin, Butylene Glycol, Propanediol, Cannabis Sativa Seed Oil, Sodium Hyaluronate, Aloe Barbadensis Leaf Juice, Hydroxyethylcellulose, Sclerotium Gum, Xanthan Gum, Caprylyl Glycol, 1,2-Hexanediol, Phenoxyethanol, Disodium EDTA' },

{ b:'Laura Mercier', n:'Translucent Loose Setting Powder', c:'Powder', k:['setting powder','baking'],
  ing:'Talc, Zinc Stearate, Magnesium Myristate, Dimethicone, Methicone, Tocopheryl Acetate, Silica, Mica, Titanium Dioxide, Iron Oxides' },

{ b:'Charlotte Tilbury', n:'Airbrush Flawless Setting Powder', c:'Powder', k:['setting powder'],
  ing:'Mica, Silica, Boron Nitride, Zinc Stearate, Dimethicone, Nylon-12, Methyl Methacrylate Crosspolymer, Tocopheryl Acetate, Caprylyl Glycol, Phenoxyethanol, Titanium Dioxide, Iron Oxides' },

{ b:'Clinique', n:'Even Better Makeup SPF 15', c:'Foundation', k:['even better','dark spots'],
  ing:'Aqua, Cyclopentasiloxane, Titanium Dioxide, Butylene Glycol, PEG-10 Dimethicone, Glycerin, Octinoxate, Trimethylsiloxysilicate, Sodium Chloride, Ascorbyl Glucoside, Sodium Hyaluronate, Tocopheryl Acetate, Silica, Dimethicone, Disodium EDTA, Phenoxyethanol, Mica, Iron Oxides' }
];
