import type { Locale } from "./content";

export type Week = {
  n: number;
  trimester: 1 | 2 | 3;
  size: Record<Locale, string>;
  dim: string;
  baby: Record<Locale, string>;
  mother: Record<Locale, string>;
};

export const WEEKS: Week[] = [
  {
    n: 1, trimester: 1,
    size: { en: "—", fr: "—" }, dim: "Pre-conception",
    baby: { en: "The cycle has just begun. The uterus is shedding last month's lining. Conception has not yet occurred — yet by convention, this is counted as week one of the pregnancy.", fr: "Le cycle vient de commencer. L'utérus évacue la muqueuse du mois dernier. La conception n'a pas encore eu lieu — pourtant, par convention, on compte cette semaine comme la première de la grossesse." },
    mother: { en: "You feel ordinary. There is no way to know yet.", fr: "Vous vous sentez ordinaire. Il n'y a aucun moyen de savoir, pour l'instant." },
  },
  {
    n: 2, trimester: 1,
    size: { en: "—", fr: "—" }, dim: "Pre-ovulation",
    baby: { en: "An egg is ripening inside its follicle. Estrogen climbs and the uterus begins to thicken its lining in quiet preparation.", fr: "Un ovule mûrit dans son follicule. L'œstrogène monte et l'utérus commence à épaissir sa muqueuse, en silence." },
    mother: { en: "Often a high-energy week. Skin tends to be clearer.", fr: "Souvent une semaine pleine d'énergie. La peau est plus claire." },
  },
  {
    n: 3, trimester: 1,
    size: { en: "A grain of salt", fr: "Un grain de sel" }, dim: "0.1 mm",
    baby: { en: "The egg meets sperm in the fallopian tube. A single cell divides — into two, four, eight — drifting slowly toward the uterus over six days.", fr: "L'ovule rencontre le spermatozoïde dans la trompe de Fallope. Une cellule unique se divise — en deux, quatre, huit — dérivant lentement vers l'utérus sur six jours." },
    mother: { en: "You may notice nothing. A few feel a faint, almost imagined twinge.", fr: "Vous pouvez ne rien remarquer. Quelques-unes ressentent un infime tiraillement, presque imaginaire." },
  },
  {
    n: 4, trimester: 1,
    size: { en: "A poppy seed", fr: "Un grain de pavot" }, dim: "1 mm",
    baby: { en: "Implantation. The cluster of cells settles into the uterus wall and divides into two — one part will become the baby, the other the placenta.", fr: "L'implantation. L'amas de cellules s'installe dans la paroi de l'utérus et se divise en deux — une partie deviendra le bébé, l'autre le placenta." },
    mother: { en: "A period that doesn't arrive. Tender breasts, slight cramping. Some are convinced; some are unsure.", fr: "Des règles qui n'arrivent pas. Seins sensibles, légères crampes. Certaines en sont sûres ; d'autres ne le sont pas." },
  },
  {
    n: 5, trimester: 1,
    size: { en: "A sesame seed", fr: "Un grain de sésame" }, dim: "2 mm",
    baby: { en: "The neural tube — the future spine and brain — closes. The heart begins to form, though it does not yet beat.", fr: "Le tube neural — la future colonne et le futur cerveau — se referme. Le cœur commence à se former, mais ne bat pas encore." },
    mother: { en: "A positive test, most often. Fatigue arrives like a heavy curtain. Smells become sharper.", fr: "Un test positif, le plus souvent. La fatigue arrive comme un rideau lourd. Les odeurs deviennent plus vives." },
  },
  {
    n: 6, trimester: 1,
    size: { en: "A lentil", fr: "Une lentille" }, dim: "4 mm",
    baby: { en: "The heart begins to beat — around 110 times a minute, audible on an early ultrasound. Tiny buds appear where arms and legs will grow.", fr: "Le cœur commence à battre — environ 110 fois par minute, audible à l'échographie précoce. De minuscules bourgeons apparaissent là où pousseront bras et jambes." },
    mother: { en: "Nausea may begin. Eating little and often helps more than three large meals.", fr: "Les nausées peuvent commencer. Manger peu et souvent aide plus que trois grands repas." },
  },
  {
    n: 7, trimester: 1,
    size: { en: "A blueberry", fr: "Une myrtille" }, dim: "1 cm",
    baby: { en: "The face begins to take shape — dark spots for eyes, small openings for nostrils. The brain doubles in size this week alone.", fr: "Le visage prend forme — des points sombres pour les yeux, de petites ouvertures pour les narines. Le cerveau double de taille rien qu'à cette semaine." },
    mother: { en: "Sleepiness is profound. Frequent trips to the bathroom — the kidneys are working harder.", fr: "Une somnolence profonde. Des allers-retours fréquents à la salle de bain — les reins travaillent plus." },
  },
  {
    n: 8, trimester: 1,
    size: { en: "A raspberry", fr: "Une framboise" }, dim: "1.6 cm",
    baby: { en: "Fingers and toes are forming, still webbed. The embryo moves — though it is far too small to be felt.", fr: "Les doigts et les orteils se forment, encore palmés. L'embryon bouge — bien trop petit pour être senti." },
    mother: { en: "Morning sickness, despite the name, can strike at any hour. Many find ginger and dry crackers help.", fr: "Les nausées, malgré le nom de « matinales », peuvent frapper à toute heure. Beaucoup trouvent que le gingembre et les biscottes aident." },
  },
  {
    n: 9, trimester: 1,
    size: { en: "A grape", fr: "Un raisin" }, dim: "2.3 cm",
    baby: { en: "From now on, called a fetus rather than an embryo. The tail has gone. The basic body is in place; everything from here is refinement.", fr: "À partir de maintenant, on dit « fœtus » plutôt qu'« embryon ». La queue a disparu. Le corps de base est en place ; tout, désormais, est affinement." },
    mother: { en: "Emotions move in waves. This is hormonal, not personality.", fr: "Les émotions vont par vagues. C'est hormonal, pas un trait de caractère." },
  },
  {
    n: 10, trimester: 1,
    size: { en: "A strawberry", fr: "Une fraise" }, dim: "3 cm",
    baby: { en: "Vital organs are formed and beginning to function. Nails start to grow. The first kidney work begins.", fr: "Les organes vitaux sont formés et commencent à fonctionner. Les ongles poussent. Les premiers travaux des reins commencent." },
    mother: { en: "The uterus is the size of a large orange. Your favourite jeans may begin to argue.", fr: "L'utérus a la taille d'une grosse orange. Votre jean préféré pourrait commencer à protester." },
  },
  {
    n: 11, trimester: 1,
    size: { en: "A fig", fr: "Une figue" }, dim: "4 cm",
    baby: { en: "The fetus practises breathing, swallows, and yawns. The diaphragm forms — soon to be the source of occasional hiccups.", fr: "Le fœtus s'exerce à respirer, avale et bâille. Le diaphragme se forme — bientôt à l'origine de petits hoquets." },
    mother: { en: "Nausea often begins to ease. Hair and nails grow with surprising speed.", fr: "Les nausées s'estompent souvent. Cheveux et ongles poussent avec une vitesse surprenante." },
  },
  {
    n: 12, trimester: 1,
    size: { en: "A lime", fr: "Un citron vert" }, dim: "5.4 cm",
    baby: { en: "Reflexes appear — the fetus will curl tiny fingers if the belly is poked. The risk of miscarriage drops sharply.", fr: "Les réflexes apparaissent — le fœtus replie ses petits doigts si le ventre est touché. Le risque de fausse couche chute fortement." },
    mother: { en: "Many choose to share the news around now. Energy begins to return.", fr: "Beaucoup choisissent d'annoncer la nouvelle. L'énergie revient." },
  },
  {
    n: 13, trimester: 1,
    size: { en: "A peach", fr: "Une pêche" }, dim: "7.4 cm",
    baby: { en: "Vocal cords form, though there is nothing yet to hear. Tiny fingerprints are taking shape — utterly unique already.", fr: "Les cordes vocales se forment, bien qu'il n'y ait encore rien à entendre. De minuscules empreintes prennent forme — déjà uniques." },
    mother: { en: "The end of the first trimester. A small bump may begin to show.", fr: "La fin du premier trimestre. Un petit ventre commence parfois à se voir." },
  },
  {
    n: 14, trimester: 2,
    size: { en: "A lemon", fr: "Un citron" }, dim: "8.7 cm",
    baby: { en: "Facial expressions begin — squinting, frowning, the first hint of a smile. The liver and spleen begin work.", fr: "Les expressions du visage commencent — plisser les yeux, froncer, un premier sourire esquissé. Le foie et la rate se mettent au travail." },
    mother: { en: "The well-known second-trimester glow. Appetite returns.", fr: "Le fameux éclat du deuxième trimestre. L'appétit revient." },
  },
  {
    n: 15, trimester: 2,
    size: { en: "An apple", fr: "Une pomme" }, dim: "10 cm",
    baby: { en: "Bones harden. The fetus can sense light, though the eyes are still closed.", fr: "Les os se durcissent. Le fœtus perçoit la lumière, bien que les yeux soient encore fermés." },
    mother: { en: "Some find a stuffy nose or mild nosebleeds — extra blood flow. Drink water.", fr: "Certaines ont le nez bouché ou de petits saignements — surplus de sang. Buvez de l'eau." },
  },
  {
    n: 16, trimester: 2,
    size: { en: "An avocado", fr: "Un avocat" }, dim: "11.6 cm",
    baby: { en: "Eyes move beneath closed lids. Tiny ears are positioned correctly and begin to hear muffled sound.", fr: "Les yeux bougent sous les paupières fermées. De petites oreilles bien placées commencent à entendre des sons étouffés." },
    mother: { en: "From now on, avoid lying flat on your back for long. Side-lying is kinder to circulation.", fr: "À partir de maintenant, évitez de rester longtemps sur le dos. Le côté est plus doux pour la circulation." },
  },
  {
    n: 17, trimester: 2,
    size: { en: "A pomegranate", fr: "Une grenade" }, dim: "13 cm",
    baby: { en: "A protective coating called vernix forms on the skin. Fat begins to accumulate.", fr: "Une enveloppe protectrice, le vernix, se forme sur la peau. La graisse commence à s'accumuler." },
    mother: { en: "A few feel the first faint flutters — like a goldfish, like a bubble.", fr: "Quelques-unes sentent les premiers frémissements — comme un poisson rouge, comme une bulle." },
  },
  {
    n: 18, trimester: 2,
    size: { en: "A bell pepper", fr: "Un poivron" }, dim: "14.2 cm",
    baby: { en: "Yawning, hiccupping, stretching. The fetus has its own sleep and waking pattern now.", fr: "Bâillements, hoquets, étirements. Le fœtus a déjà son propre rythme de sommeil et d'éveil." },
    mother: { en: "An anatomy ultrasound is usually scheduled around this point — the chance, often, to learn the sex.", fr: "Une échographie morphologique est généralement programmée — l'occasion, souvent, de connaître le sexe." },
  },
  {
    n: 19, trimester: 2,
    size: { en: "A mango", fr: "Une mangue" }, dim: "15.3 cm",
    baby: { en: "A waxy white coating covers the skin. Sensory development accelerates — touch, taste, hearing, sight.", fr: "Une couche cireuse blanche recouvre la peau. Le développement sensoriel s'accélère — toucher, goût, ouïe, vue." },
    mother: { en: "Round ligament pain — a sharp pull on either side of the belly when standing fast. Harmless.", fr: "Les douleurs ligamentaires — une traction vive de chaque côté du ventre. Sans gravité." },
  },
  {
    n: 20, trimester: 2,
    size: { en: "A banana", fr: "Une banane" }, dim: "16.4 cm",
    baby: { en: "Halfway. Hair grows on the head. The fetus produces meconium — its very first dark, sticky stool, kept inside until birth.", fr: "À mi-chemin. Les cheveux poussent. Le fœtus produit du méconium — sa toute première selle, conservée jusqu'à la naissance." },
    mother: { en: "Movement is increasingly distinct. Mostly little fish, sometimes little kicks.", fr: "Les mouvements deviennent distincts. Souvent de petits poissons, parfois de petits coups." },
  },
  {
    n: 21, trimester: 2,
    size: { en: "A carrot", fr: "Une carotte" }, dim: "26.7 cm",
    baby: { en: "Taste buds work. The fetus swallows amniotic fluid and tastes whatever you have just eaten.", fr: "Les papilles fonctionnent. Le fœtus avale du liquide amniotique et goûte tout ce que vous venez de manger." },
    mother: { en: "Stretch marks may begin to appear. They fade with time. Skin loves moisture.", fr: "Les vergetures peuvent apparaître. Elles s'estompent avec le temps. La peau aime l'hydratation." },
  },
  {
    n: 22, trimester: 2,
    size: { en: "A spaghetti squash", fr: "Une courge spaghetti" }, dim: "27.8 cm",
    baby: { en: "Lips, eyelids, and eyebrows are well defined. The pancreas develops to make insulin.", fr: "Lèvres, paupières et sourcils sont bien dessinés. Le pancréas se développe pour produire de l'insuline." },
    mother: { en: "Hormones can soften the gums; brush gently and floss kindly.", fr: "Les hormones peuvent rendre les gencives sensibles ; brossez et passez le fil dentaire avec douceur." },
  },
  {
    n: 23, trimester: 2,
    size: { en: "A grapefruit", fr: "Un pamplemousse" }, dim: "28.9 cm",
    baby: { en: "Lungs begin to develop the surfactant they will need to breathe air. Movements become noticeable to others if they place a hand on your belly.", fr: "Les poumons développent le surfactant nécessaire pour respirer. Les mouvements deviennent perceptibles si quelqu'un pose la main sur le ventre." },
    mother: { en: "Swollen ankles by evening — rest, elevate, drink. Compression socks are unglamorous and excellent.", fr: "Chevilles enflées le soir — reposez, élevez, buvez. Les bas de contention sont peu glamour et excellents." },
  },
  {
    n: 24, trimester: 2,
    size: { en: "An ear of corn", fr: "Un épi de maïs" }, dim: "30 cm",
    baby: { en: "Viability threshold — should birth occur now, intensive care would give a real chance, though every week from here adds enormous strength.", fr: "Seuil de viabilité — en cas de naissance maintenant, les soins intensifs offriraient une vraie chance, mais chaque semaine ajoutée compte énormément." },
    mother: { en: "Glucose screening for gestational diabetes is usually scheduled between now and week 28.", fr: "Le test de glycémie pour le diabète gestationnel est généralement programmé entre maintenant et la semaine 28." },
  },
  {
    n: 25, trimester: 2,
    size: { en: "A rutabaga", fr: "Un rutabaga" }, dim: "34.6 cm",
    baby: { en: "Skin reddens and crinkles. Hair gains pigment. The fetus startles at loud sounds.", fr: "La peau rougit et se plisse. Les cheveux prennent de la pigmentation. Le fœtus sursaute aux sons forts." },
    mother: { en: "Heartburn becomes common. Smaller meals and avoiding lying down right after eating help.", fr: "Les remontées acides deviennent fréquentes. Repas plus petits et ne pas se coucher juste après manger." },
  },
  {
    n: 26, trimester: 2,
    size: { en: "A lettuce head", fr: "Une laitue" }, dim: "35.6 cm",
    baby: { en: "Eyes open for the first time. The fetus blinks against light passing through your skin.", fr: "Les yeux s'ouvrent pour la première fois. Le fœtus cligne face à la lumière qui traverse votre peau." },
    mother: { en: "Braxton-Hicks contractions — practice tightenings that don't progress to labour.", fr: "Les contractions de Braxton-Hicks — des resserrements d'entraînement qui ne mènent pas au travail." },
  },
  {
    n: 27, trimester: 2,
    size: { en: "A cauliflower", fr: "Un chou-fleur" }, dim: "36.6 cm",
    baby: { en: "Brain tissue develops rapidly. Patterns of rest and activity become more regular.", fr: "Le tissu cérébral se développe rapidement. Les rythmes de repos et d'activité deviennent plus réguliers." },
    mother: { en: "Leg cramps at night — magnesium-rich foods, gentle stretching, hydration.", fr: "Crampes nocturnes — aliments riches en magnésium, étirements doux, hydratation." },
  },
  {
    n: 28, trimester: 3,
    size: { en: "An eggplant", fr: "Une aubergine" }, dim: "37.6 cm",
    baby: { en: "Welcome to the third trimester. The fetus dreams — REM sleep cycles begin.", fr: "Bienvenue dans le troisième trimestre. Le fœtus rêve — les cycles de sommeil paradoxal commencent." },
    mother: { en: "Visits to the midwife or doctor move from monthly to fortnightly.", fr: "Les visites chez la sage-femme passent de mensuelles à toutes les deux semaines." },
  },
  {
    n: 29, trimester: 3,
    size: { en: "A butternut squash", fr: "Une courge butternut" }, dim: "38.6 cm",
    baby: { en: "Bones harden further. The fetus needs more calcium — most of it pulled from yours.", fr: "Les os se durcissent. Le fœtus a besoin de plus de calcium — la plupart vient du vôtre." },
    mother: { en: "A cup of yoghurt, a slice of cheese, a glass of milk — your bones need them too.", fr: "Un yaourt, une tranche de fromage, un verre de lait — vos os en ont besoin aussi." },
  },
  {
    n: 30, trimester: 3,
    size: { en: "A cabbage", fr: "Un chou" }, dim: "39.9 cm",
    baby: { en: "The fine downy hair, called lanugo, begins to disappear. Eyesight develops, though it will remain blurry at birth.", fr: "Le fin duvet, appelé lanugo, commence à disparaître. La vue se développe, encore floue à la naissance." },
    mother: { en: "Shortness of breath as the uterus presses upward. Stand tall, breathe slowly.", fr: "Essoufflement, l'utérus pressant vers le haut. Tenez-vous droite, respirez lentement." },
  },
  {
    n: 31, trimester: 3,
    size: { en: "A coconut", fr: "Une noix de coco" }, dim: "41.1 cm",
    baby: { en: "Movements feel less like kicks and more like rolls. The fetus is running out of room.", fr: "Les mouvements deviennent moins des coups et plus des rotations. Le fœtus manque de place." },
    mother: { en: "Pelvic floor exercises now — squeeze, hold five seconds, release. Several times a day.", fr: "Exercices du périnée — serrez, tenez cinq secondes, relâchez. Plusieurs fois par jour." },
  },
  {
    n: 32, trimester: 3,
    size: { en: "A jicama", fr: "Un jicama" }, dim: "42.4 cm",
    baby: { en: "Toenails grow. The fetus turns head-down in most cases, settling for the final descent.", fr: "Les ongles des orteils poussent. Le fœtus se met tête en bas dans la plupart des cas, prêt pour la descente finale." },
    mother: { en: "Colostrum — the first milk — may leak from the breasts. Cotton pads inside the bra help.", fr: "Le colostrum — le premier lait — peut s'écouler. Des compresses de coton dans le soutien-gorge aident." },
  },
  {
    n: 33, trimester: 3,
    size: { en: "A pineapple", fr: "Un ananas" }, dim: "43.7 cm",
    baby: { en: "The immune system develops; antibodies pass from your blood to the fetus.", fr: "Le système immunitaire se développe ; les anticorps passent de votre sang au fœtus." },
    mother: { en: "Sleep is harder. A pillow between the knees, lying on the left side, often helps.", fr: "Le sommeil est plus difficile. Un coussin entre les genoux, sur le côté gauche, aide souvent." },
  },
  {
    n: 34, trimester: 3,
    size: { en: "A cantaloupe", fr: "Un melon" }, dim: "45 cm",
    baby: { en: "Lungs are nearly ready. If born now, most babies do beautifully with brief breathing support.", fr: "Les poumons sont presque prêts. À cette étape, la plupart des bébés vont très bien avec un peu d'aide à la respiration." },
    mother: { en: "Consider packing a hospital bag this week. Slippers, lip balm, a book you'll never finish.", fr: "Pensez à préparer le sac de maternité. Chaussons, baume à lèvres, un livre que vous ne finirez jamais." },
  },
  {
    n: 35, trimester: 3,
    size: { en: "A honeydew", fr: "Un melon miel" }, dim: "46.2 cm",
    baby: { en: "Most of the rapid development is done. From here, the work is gaining weight — about 200 grams a week.", fr: "L'essentiel du développement rapide est terminé. Désormais, le travail est de prendre du poids — environ 200 grammes par semaine." },
    mother: { en: "Group B strep screening is usually offered around now.", fr: "Le dépistage du streptocoque B est généralement proposé maintenant." },
  },
  {
    n: 36, trimester: 3,
    size: { en: "A papaya", fr: "Une papaye" }, dim: "47.4 cm",
    baby: { en: "The fetus drops lower in the pelvis — engagement. Breathing becomes easier; bathroom visits more frequent.", fr: "Le fœtus descend dans le bassin — l'engagement. Respirer redevient plus facile ; les passages aux toilettes plus fréquents." },
    mother: { en: "From this week, weekly appointments begin.", fr: "À partir de cette semaine, les rendez-vous deviennent hebdomadaires." },
  },
  {
    n: 37, trimester: 3,
    size: { en: "A bunch of swiss chard", fr: "Une botte de blettes" }, dim: "48.6 cm",
    baby: { en: "Considered early-term. Sucking, blinking, gripping — all reflexes are sharp and ready.", fr: "Considéré comme « terme précoce ». Sucer, cligner, agripper — tous les réflexes sont prêts." },
    mother: { en: "The mucus plug may pass — a sign labour could come within hours or weeks. Both are normal.", fr: "Le bouchon muqueux peut s'évacuer — signe que le travail peut arriver dans les heures ou les semaines. Les deux sont normaux." },
  },
  {
    n: 38, trimester: 3,
    size: { en: "A leek", fr: "Un poireau" }, dim: "49.8 cm",
    baby: { en: "Fingernails reach the ends of the fingers. The vernix coating thins.", fr: "Les ongles atteignent le bout des doigts. La couche de vernix s'amincit." },
    mother: { en: "Nesting instinct: a sudden urge to scrub, fold, organise. Indulge it; rest also.", fr: "Instinct de nidification : un besoin soudain de récurer, plier, ranger. Cédez ; reposez aussi." },
  },
  {
    n: 39, trimester: 3,
    size: { en: "A small pumpkin", fr: "Une petite citrouille" }, dim: "50.7 cm",
    baby: { en: "Full term. The brain still develops rapidly — and will continue to long after birth.", fr: "À terme. Le cerveau continue son développement rapide — bien après la naissance." },
    mother: { en: "Sleep when you can. The first weeks after birth are tender and tired.", fr: "Dormez quand vous le pouvez. Les premières semaines sont tendres et fatiguées." },
  },
  {
    n: 40, trimester: 3,
    size: { en: "A small watermelon", fr: "Une petite pastèque" }, dim: "51.2 cm",
    baby: { en: "Due date. Only around 5% of babies arrive on it. Most come within two weeks either side. They are listening for your voice.", fr: "Terme prévu. Environ 5 % des bébés arrivent ce jour précis. La plupart viennent dans les deux semaines avant ou après. Ils écoutent déjà votre voix." },
    mother: { en: "Whenever you meet them — soon, very soon — this is the last quiet you will share alone.", fr: "Quand vous les rencontrerez — bientôt, très bientôt — c'est le dernier silence partagé seule." },
  },
];
