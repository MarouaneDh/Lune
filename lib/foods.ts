import type { Locale } from "./content";

export type FoodVerdict = "safe" | "moderate" | "avoid";

export type Food = {
  key: string;
  name: Record<Locale, string>;
  verdict: FoodVerdict;
  why: Record<Locale, string>;
  group: Record<Locale, string>;
};

export const FOODS: Food[] = [
  {
    key: "leafy",
    name: { en: "Dark leafy greens", fr: "Légumes verts foncés" },
    verdict: "safe",
    group: { en: "Vegetables", fr: "Légumes" },
    why: {
      en: "Rich in folate, iron and calcium — every one of these is in higher demand during pregnancy. Wash thoroughly to remove any soil residue.",
      fr: "Riches en folate, fer et calcium — tous trois en plus grande demande pendant la grossesse. Lavez soigneusement pour ôter la terre.",
    },
  },
  {
    key: "salmon",
    name: { en: "Salmon, sardines, mackerel (cooked)", fr: "Saumon, sardines, maquereau (cuits)" },
    verdict: "safe",
    group: { en: "Fish & seafood", fr: "Poissons et fruits de mer" },
    why: {
      en: "Excellent source of omega-3 DHA, essential for fetal brain and eye development. Two portions a week is the recommended target.",
      fr: "Excellente source d'oméga-3 DHA, essentiel au développement du cerveau et des yeux. Deux portions par semaine.",
    },
  },
  {
    key: "eggs-cooked",
    name: { en: "Eggs (fully cooked)", fr: "Œufs (bien cuits)" },
    verdict: "safe",
    group: { en: "Proteins", fr: "Protéines" },
    why: {
      en: "Complete protein, choline for brain development. Cook until both white and yolk are firm.",
      fr: "Protéine complète, choline pour le développement cérébral. Cuisez jusqu'à ce que blanc et jaune soient fermes.",
    },
  },
  {
    key: "legumes",
    name: { en: "Lentils, beans, chickpeas", fr: "Lentilles, haricots, pois chiches" },
    verdict: "safe",
    group: { en: "Proteins", fr: "Protéines" },
    why: {
      en: "Iron, fibre, folate and plant protein in one humble bowl. Great for combating constipation, which is common in pregnancy.",
      fr: "Fer, fibres, folate et protéines végétales dans un seul bol simple. Excellent contre la constipation, fréquente.",
    },
  },
  {
    key: "berries",
    name: { en: "Berries and citrus", fr: "Baies et agrumes" },
    verdict: "safe",
    group: { en: "Fruits", fr: "Fruits" },
    why: {
      en: "Vitamin C helps you absorb iron. Antioxidants help with everything else.",
      fr: "La vitamine C facilite l'absorption du fer. Les antioxydants aident à tout le reste.",
    },
  },
  {
    key: "wholegrain",
    name: { en: "Whole grains, oats, brown rice", fr: "Céréales complètes, avoine, riz complet" },
    verdict: "safe",
    group: { en: "Carbohydrates", fr: "Glucides" },
    why: {
      en: "Slow energy and steady fibre. Helpful against fatigue and sluggish digestion.",
      fr: "Énergie lente et fibres régulières. Utiles contre la fatigue et la digestion paresseuse.",
    },
  },
  {
    key: "yogurt",
    name: { en: "Plain yoghurt and pasteurised milk", fr: "Yaourt nature et lait pasteurisé" },
    verdict: "safe",
    group: { en: "Dairy", fr: "Produits laitiers" },
    why: {
      en: "Calcium for the baby's bones, probiotics for your gut. Pasteurised is the key word.",
      fr: "Calcium pour les os du bébé, probiotiques pour votre flore. Pasteurisé est le mot clé.",
    },
  },
  {
    key: "nuts",
    name: { en: "Nuts and seeds", fr: "Noix et graines" },
    verdict: "safe",
    group: { en: "Snacks", fr: "Collations" },
    why: {
      en: "Good fats, magnesium, protein. Walnuts in particular contain omega-3s. A small handful at a time.",
      fr: "Bonnes graisses, magnésium, protéines. Les noix en particulier contiennent des oméga-3. Une petite poignée à la fois.",
    },
  },
  {
    key: "avocado",
    name: { en: "Avocado", fr: "Avocat" },
    verdict: "safe",
    group: { en: "Fruits", fr: "Fruits" },
    why: {
      en: "Folate, potassium, healthy fats. One of nature's quietly perfect foods.",
      fr: "Folate, potassium, bonnes graisses. L'un des aliments discrètement parfaits de la nature.",
    },
  },
  {
    key: "water",
    name: { en: "Water — eight to ten glasses", fr: "Eau — huit à dix verres" },
    verdict: "safe",
    group: { en: "Drinks", fr: "Boissons" },
    why: {
      en: "Blood volume rises by nearly 50%. The body needs more water than ever. Listen to thirst, and then drink a little more.",
      fr: "Le volume sanguin augmente de près de 50 %. Le corps a besoin de plus d'eau. Écoutez la soif, et buvez un peu plus.",
    },
  },

  {
    key: "tuna",
    name: { en: "Tuna (limit to two portions a week)", fr: "Thon (limiter à deux portions par semaine)" },
    verdict: "moderate",
    group: { en: "Fish & seafood", fr: "Poissons et fruits de mer" },
    why: {
      en: "Tuna can carry traces of mercury that may build up. Two cans, or one fresh steak, per week is the usual upper bound.",
      fr: "Le thon peut contenir du mercure qui s'accumule. Deux boîtes, ou un steak frais, par semaine en limite habituelle.",
    },
  },
  {
    key: "caffeine",
    name: { en: "Coffee, tea, dark chocolate", fr: "Café, thé, chocolat noir" },
    verdict: "moderate",
    group: { en: "Drinks", fr: "Boissons" },
    why: {
      en: "Caffeine crosses the placenta. Stay below roughly 200 mg per day — about one and a half small coffees.",
      fr: "La caféine traverse le placenta. Restez sous environ 200 mg par jour — environ un café et demi.",
    },
  },
  {
    key: "honey",
    name: { en: "Raw honey", fr: "Miel cru" },
    verdict: "moderate",
    group: { en: "Sweets", fr: "Sucreries" },
    why: {
      en: "Safe for the mother, but never for a baby under one. Pasteurised honey is fine throughout.",
      fr: "Sans danger pour la mère, mais jamais pour un bébé de moins d'un an. Le miel pasteurisé convient.",
    },
  },
  {
    key: "deli",
    name: { en: "Deli meats and pâté", fr: "Charcuterie et pâté" },
    verdict: "moderate",
    group: { en: "Proteins", fr: "Protéines" },
    why: {
      en: "Risk of listeria. If eaten, heat thoroughly until steaming. Cold-cut sandwiches are best left for after.",
      fr: "Risque de listeria. Si consommés, réchauffer jusqu'à fumant. Les sandwichs froids, mieux vaut après la grossesse.",
    },
  },
  {
    key: "soft-cheese",
    name: { en: "Soft cheeses — brie, camembert, roquefort", fr: "Fromages à pâte molle — brie, camembert, roquefort" },
    verdict: "moderate",
    group: { en: "Dairy", fr: "Produits laitiers" },
    why: {
      en: "Only if made from pasteurised milk and well within date. Otherwise listeria risk. Cooked into a dish (baked camembert) is fine.",
      fr: "Seulement si pasteurisés et bien dans la date. Sinon risque de listeria. Cuits dans un plat (camembert au four), aucun souci.",
    },
  },
  {
    key: "sushi-cooked",
    name: { en: "Sushi (with cooked fish only)", fr: "Sushi (poisson cuit uniquement)" },
    verdict: "moderate",
    group: { en: "Fish & seafood", fr: "Poissons et fruits de mer" },
    why: {
      en: "Cooked salmon, tempura, vegetable rolls — yes. Raw fish — better skipped for the next few months.",
      fr: "Saumon cuit, tempura, makis aux légumes — oui. Poisson cru — mieux vaut éviter quelques mois.",
    },
  },

  {
    key: "alcohol",
    name: { en: "Alcohol", fr: "Alcool" },
    verdict: "avoid",
    group: { en: "Drinks", fr: "Boissons" },
    why: {
      en: "No level has been proven safe in pregnancy. The kindest path is to skip it for now and return to the wine cellar later.",
      fr: "Aucune dose n'a été prouvée sans danger. Le plus bienveillant : reporter, et retrouver la cave plus tard.",
    },
  },
  {
    key: "raw-fish",
    name: { en: "Raw fish, oysters, sashimi", fr: "Poisson cru, huîtres, sashimi" },
    verdict: "avoid",
    group: { en: "Fish & seafood", fr: "Poissons et fruits de mer" },
    why: {
      en: "Risk of listeria and parasites. The food itself isn't villainous — only the timing is.",
      fr: "Risque de listeria et de parasites. L'aliment n'est pas un mal — seul le moment l'est.",
    },
  },
  {
    key: "large-fish",
    name: { en: "Shark, swordfish, king mackerel", fr: "Requin, espadon, maquereau roi" },
    verdict: "avoid",
    group: { en: "Fish & seafood", fr: "Poissons et fruits de mer" },
    why: {
      en: "Top predators concentrate the most mercury. There are kinder fish that do the same nutritional job.",
      fr: "Les prédateurs concentrent le plus de mercure. D'autres poissons font le même travail nutritionnel, plus doucement.",
    },
  },
  {
    key: "raw-eggs",
    name: { en: "Raw or runny eggs", fr: "Œufs crus ou coulants" },
    verdict: "avoid",
    group: { en: "Proteins", fr: "Protéines" },
    why: {
      en: "Salmonella risk. This includes homemade mousse, mayonnaise, and tiramisu — restaurant versions usually use pasteurised eggs and are fine.",
      fr: "Risque de salmonelle. Cela inclut mousse maison, mayonnaise, tiramisu — les versions restaurant utilisent généralement des œufs pasteurisés et conviennent.",
    },
  },
  {
    key: "unpasteurised",
    name: { en: "Unpasteurised milk and juices", fr: "Lait et jus non pasteurisés" },
    verdict: "avoid",
    group: { en: "Drinks", fr: "Boissons" },
    why: {
      en: "Without pasteurisation, harmful bacteria are not removed. Cheese and milk should both say pasteurised on the label.",
      fr: "Sans pasteurisation, les bactéries nocives ne sont pas éliminées. Fromage et lait doivent mentionner « pasteurisé ».",
    },
  },
  {
    key: "raw-meat",
    name: { en: "Rare or raw meat, carpaccio, tartare", fr: "Viandes saignantes ou crues, carpaccio, tartare" },
    verdict: "avoid",
    group: { en: "Proteins", fr: "Protéines" },
    why: {
      en: "Risk of toxoplasmosis and salmonella. Cook to medium or well, just for now.",
      fr: "Risque de toxoplasmose et de salmonelle. Cuisez à point ou bien cuit, pour cette période seulement.",
    },
  },
  {
    key: "sprouts",
    name: { en: "Raw sprouts (alfalfa, mung)", fr: "Germes crus (alfalfa, soja)" },
    verdict: "avoid",
    group: { en: "Vegetables", fr: "Légumes" },
    why: {
      en: "The humid conditions sprouts need to grow are also ideal for bacteria. Cooked sprouts are fine.",
      fr: "Les conditions humides nécessaires aux germes sont aussi idéales pour les bactéries. Cuits, ils conviennent.",
    },
  },
  {
    key: "liver",
    name: { en: "Liver and pâté", fr: "Foie et pâté" },
    verdict: "avoid",
    group: { en: "Proteins", fr: "Protéines" },
    why: {
      en: "Very high in vitamin A, which in large amounts can affect early development. A taste is not catastrophic; a habit is what to avoid.",
      fr: "Très riche en vitamine A, qui à forte dose peut affecter le développement précoce. Un goût n'est pas catastrophique ; c'est l'habitude qu'il faut éviter.",
    },
  },
];
