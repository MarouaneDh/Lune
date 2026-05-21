export type Locale = "en" | "fr";

export const LOCALES: Locale[] = ["en", "fr"];

type Bi<T = string> = Record<Locale, T>;

export const content = {
  brand: { en: "Lune", fr: "Lune" } as Bi,
  tagline: {
    en: "A gentle guide to the nine months ahead.",
    fr: "Un guide doux pour les neuf mois à venir.",
  } as Bi,
  nav: {
    home: { en: "Beginning", fr: "Commencer" } as Bi,
    cycle: { en: "Cycle", fr: "Cycle" } as Bi,
    conception: { en: "Conception", fr: "Conception" } as Bi,
    journey: { en: "Forty weeks", fr: "Quarante semaines" } as Bi,
    foods: { en: "Nourishment", fr: "Alimentation" } as Bi,
    movement: { en: "Movement", fr: "Le corps" } as Bi,
  },

  home: {
    eyebrow: { en: "A field guide, in nine chapters", fr: "Un guide, en neuf chapitres" } as Bi,
    heroLine1: { en: "Before the question", fr: "Avant la question" } as Bi,
    heroLine2: { en: "of motherhood,", fr: "de devenir mère," } as Bi,
    heroLine3: { en: "comes the wonder of", fr: "vient l'émerveillement" } as Bi,
    heroLine4: { en: "the body itself.", fr: "du corps lui-même." } as Bi,
    heroSub: {
      en: "Lune is a quiet, illustrated companion for anyone curious about pregnancy — what makes it possible, what unfolds over nine months, what to eat, what to do, what to feel.",
      fr: "Lune est un compagnon illustré et paisible pour celles qui s'interrogent sur la grossesse — ce qui la rend possible, ce qui se déploie sur neuf mois, ce qu'il faut manger, faire, ressentir.",
    } as Bi,
    ctaPrimary: { en: "Begin the journey", fr: "Commencer le voyage" } as Bi,
    ctaSecondary: { en: "Skip to the weeks", fr: "Voir les semaines" } as Bi,
    chaptersTitle: { en: "Chapters", fr: "Chapitres" } as Bi,
    reassureTitle: {
      en: "Read it slowly. There is no quiz at the end.",
      fr: "Lisez doucement. Il n'y aura pas d'examen.",
    } as Bi,
    reassureBody: {
      en: "Everything here is written to inform, never to alarm. We use the word usually a lot — because pregnancy varies, and most things you'll read about happen to most people, most of the time, with no cause for worry.",
      fr: "Tout ici est écrit pour informer, jamais pour alarmer. On utilise souvent le mot habituellement — la grossesse varie, et la plupart des choses arrivent à la plupart des personnes, sans raison de s'inquiéter.",
    } as Bi,
    chapters: [
      {
        key: "cycle",
        href: "/cycle",
        roman: "I",
        title: { en: "The cycle", fr: "Le cycle" } as Bi,
        kicker: { en: "Twenty-eight days, more or less", fr: "Vingt-huit jours, plus ou moins" } as Bi,
        body: {
          en: "How the menstrual cycle works, in four quiet phases. Why ovulation is the only week conception is possible.",
          fr: "Comment fonctionne le cycle menstruel, en quatre phases discrètes. Pourquoi l'ovulation est la seule semaine où la conception est possible.",
        } as Bi,
        seed: "cycle-moon",
      },
      {
        key: "conception",
        href: "/conception",
        roman: "II",
        title: { en: "Conception", fr: "La conception" } as Bi,
        kicker: { en: "Two ways a life begins", fr: "Deux façons dont une vie commence" } as Bi,
        body: {
          en: "The natural meeting of egg and sperm — and the laboratory route, IVF, explained step by step without jargon.",
          fr: "La rencontre naturelle entre l'ovule et le spermatozoïde — et la voie du laboratoire, la FIV, expliquée pas à pas, sans jargon.",
        } as Bi,
        seed: "conception-light",
      },
      {
        key: "journey",
        href: "/journey",
        roman: "III",
        title: { en: "Forty weeks", fr: "Quarante semaines" } as Bi,
        kicker: { en: "An interactive timeline", fr: "Une frise interactive" } as Bi,
        body: {
          en: "Week by week, from a poppyseed to a newborn. What's happening inside, what you might feel outside.",
          fr: "Semaine après semaine, du grain de pavot au nouveau-né. Ce qui se passe à l'intérieur, ce que l'on peut ressentir.",
        } as Bi,
        seed: "weeks-fern",
      },
      {
        key: "foods",
        href: "/foods",
        roman: "IV",
        title: { en: "Nourishment", fr: "L'alimentation" } as Bi,
        kicker: { en: "Yes, and yes in moderation", fr: "Oui, et oui avec mesure" } as Bi,
        body: {
          en: "A calm filter for foods — what nourishes, what's fine in moderation, what to skip and why. No fear-mongering.",
          fr: "Un filtre apaisé pour la nourriture — ce qui nourrit, ce qui est correct avec mesure, ce qu'il vaut mieux éviter et pourquoi.",
        } as Bi,
        seed: "foods-still",
      },
      {
        key: "movement",
        href: "/movement",
        roman: "V",
        title: { en: "Movement & body", fr: "Mouvement et corps" } as Bi,
        kicker: { en: "Yes, you can keep moving", fr: "Oui, vous pouvez continuer à bouger" } as Bi,
        body: {
          en: "What's safe, what's not, and how the body changes — pelvis, breath, ligaments, mood. A trimester guide.",
          fr: "Ce qui est sans danger, ce qui ne l'est pas, et comment le corps change — bassin, souffle, ligaments, humeur.",
        } as Bi,
        seed: "movement-water",
      },
    ],
    quote: {
      en: "“Pregnancy is not a condition to be managed. It is a passage to be witnessed.”",
      fr: "« La grossesse n'est pas un état à gérer. C'est un passage à observer. »",
    } as Bi,
    quoteAttr: { en: "— A midwife, Lyon, 1973", fr: "— Une sage-femme, Lyon, 1973" } as Bi,
  },

  cycle: {
    title: { en: "The cycle", fr: "Le cycle" } as Bi,
    sub: {
      en: "Most cycles last 28 days. Many do not. Both are normal.",
      fr: "La plupart des cycles durent 28 jours. Beaucoup ne le font pas. Les deux sont normaux.",
    } as Bi,
    intro: {
      en: "A menstrual cycle is the monthly rhythm in which the body prepares itself for a possible pregnancy. It is, in essence, a slow and elegant question — and the period is the answer when the question goes unmet.",
      fr: "Un cycle menstruel est le rythme mensuel par lequel le corps se prépare à une éventuelle grossesse. C'est, en essence, une lente et élégante question — et les règles sont la réponse lorsque la question reste sans suite.",
    } as Bi,
    phases: [
      {
        key: "menstrual",
        day: { en: "Day 1 — 5", fr: "Jour 1 — 5" } as Bi,
        name: { en: "Menstrual phase", fr: "Phase menstruelle" } as Bi,
        body: {
          en: "The uterus sheds its lining — the cushion it built last month for a pregnancy that did not occur. Energy is often lowest in these days. Rest is not weakness.",
          fr: "L'utérus évacue sa muqueuse — le coussin construit le mois dernier pour une grossesse qui n'a pas eu lieu. L'énergie est souvent au plus bas. Le repos n'est pas une faiblesse.",
        } as Bi,
      },
      {
        key: "follicular",
        day: { en: "Day 6 — 13", fr: "Jour 6 — 13" } as Bi,
        name: { en: "Follicular phase", fr: "Phase folliculaire" } as Bi,
        body: {
          en: "The ovaries ripen a single egg inside a small fluid sac called a follicle. Estrogen rises. Skin clears, energy returns, the lining of the uterus begins to thicken again.",
          fr: "Les ovaires mûrissent un seul ovule dans un petit sac de liquide appelé follicule. L'œstrogène monte. La peau s'éclaircit, l'énergie revient, la muqueuse utérine s'épaissit à nouveau.",
        } as Bi,
      },
      {
        key: "ovulation",
        day: { en: "Day 14 (approx)", fr: "Jour 14 (environ)" } as Bi,
        name: { en: "Ovulation", fr: "Ovulation" } as Bi,
        body: {
          en: "The follicle releases its egg into the fallopian tube. The egg lives for 12 to 24 hours. This is the only window each month in which conception is possible.",
          fr: "Le follicule libère son ovule dans la trompe de Fallope. L'ovule vit de 12 à 24 heures. C'est la seule fenêtre du mois où la conception est possible.",
        } as Bi,
      },
      {
        key: "luteal",
        day: { en: "Day 15 — 28", fr: "Jour 15 — 28" } as Bi,
        name: { en: "Luteal phase", fr: "Phase lutéale" } as Bi,
        body: {
          en: "If the egg meets sperm, it implants. If not, hormones fall, the lining is shed, and the cycle quietly begins again.",
          fr: "Si l'ovule rencontre un spermatozoïde, il s'implante. Sinon, les hormones chutent, la muqueuse est évacuée, et le cycle recommence doucement.",
        } as Bi,
      },
    ],
    facts: [
      { value: "28", label: { en: "Average cycle (days)", fr: "Cycle moyen (jours)" } as Bi },
      { value: "21 – 35", label: { en: "Normal range", fr: "Plage normale" } as Bi },
      { value: "1", label: { en: "Egg released per cycle", fr: "Ovule libéré par cycle" } as Bi },
      { value: "≈ 400", label: { en: "Cycles in a lifetime", fr: "Cycles dans une vie" } as Bi },
    ],
  },

  conception: {
    title: { en: "Conception, in two ways", fr: "La conception, de deux façons" } as Bi,
    sub: {
      en: "The body's way, and the laboratory's way. Both are gentle. Both are remarkable.",
      fr: "La voie du corps, et celle du laboratoire. Toutes deux sont délicates. Toutes deux sont remarquables.",
    } as Bi,
    naturalTitle: { en: "The natural way", fr: "La voie naturelle" } as Bi,
    naturalIntro: {
      en: "Around three hundred million sperm begin the journey. Fewer than two hundred reach the egg. Only one is invited inside. Conception, by any reading, is improbable — which is part of why it feels miraculous.",
      fr: "Environ trois cents millions de spermatozoïdes commencent le voyage. Moins de deux cents atteignent l'ovule. Un seul est invité à entrer. La conception, à toute lecture, est improbable — c'est en partie pourquoi elle semble miraculeuse.",
    } as Bi,
    naturalSteps: [
      {
        n: "01",
        title: { en: "Release", fr: "Libération" } as Bi,
        body: {
          en: "An egg is released from the ovary and drawn into the fallopian tube by feathery fimbriae — soft fingers of tissue.",
          fr: "Un ovule est libéré par l'ovaire et entraîné dans la trompe de Fallope par les fimbriae — de doux doigts de tissu.",
        } as Bi,
      },
      {
        n: "02",
        title: { en: "Encounter", fr: "Rencontre" } as Bi,
        body: {
          en: "Sperm swim from the cervix, through the uterus, into the tubes. The journey takes from minutes to several hours.",
          fr: "Les spermatozoïdes nagent du col de l'utérus, à travers l'utérus, jusqu'aux trompes. Le voyage prend de quelques minutes à plusieurs heures.",
        } as Bi,
      },
      {
        n: "03",
        title: { en: "Fusion", fr: "Fusion" } as Bi,
        body: {
          en: "A single sperm enters the egg. The outer shell hardens instantly so no other sperm may follow. Two sets of DNA combine into one.",
          fr: "Un seul spermatozoïde entre dans l'ovule. La coque externe durcit instantanément pour que nul autre ne puisse suivre. Deux ensembles d'ADN se combinent en un.",
        } as Bi,
      },
      {
        n: "04",
        title: { en: "Travel", fr: "Voyage" } as Bi,
        body: {
          en: "The fertilised egg drifts toward the uterus over five to seven days, dividing as it goes — 2 cells, 4, 8, 16, then a hollow ball.",
          fr: "L'ovule fécondé dérive vers l'utérus pendant cinq à sept jours, se divisant en chemin — 2 cellules, 4, 8, 16, puis une sphère creuse.",
        } as Bi,
      },
      {
        n: "05",
        title: { en: "Implantation", fr: "Implantation" } as Bi,
        body: {
          en: "It nestles into the prepared uterine lining. From this small landing, the placenta and the embryo will grow side by side.",
          fr: "Il se niche dans la muqueuse utérine préparée. De ce petit atterrissage, le placenta et l'embryon grandiront côte à côte.",
        } as Bi,
      },
    ],
    ivfTitle: { en: "The laboratory way — IVF", fr: "La voie du laboratoire — la FIV" } as Bi,
    ivfIntro: {
      en: "In-vitro fertilisation means, simply, fertilisation in glass. When the body's path is not possible, doctors gently borrow the early steps and perform them outside — then return the result home.",
      fr: "La fécondation in vitro signifie, simplement, fécondation dans le verre. Lorsque la voie du corps n'est pas possible, les médecins empruntent doucement les premières étapes pour les effectuer à l'extérieur — puis ramènent le résultat à la maison.",
    } as Bi,
    ivfSteps: [
      {
        n: "01",
        title: { en: "Stimulation", fr: "Stimulation" } as Bi,
        body: {
          en: "Daily hormone injections, for roughly two weeks, encourage the ovaries to ripen several eggs at once rather than just one.",
          fr: "Des injections hormonales quotidiennes, pendant environ deux semaines, encouragent les ovaires à mûrir plusieurs ovules à la fois plutôt qu'un seul.",
        } as Bi,
      },
      {
        n: "02",
        title: { en: "Retrieval", fr: "Ponction" } as Bi,
        body: {
          en: "Under light sedation, the doctor uses a fine needle guided by ultrasound to gather the mature eggs from each follicle. The procedure takes around 20 minutes.",
          fr: "Sous légère sédation, le médecin utilise une fine aiguille guidée par échographie pour recueillir les ovules matures dans chaque follicule. L'intervention prend environ 20 minutes.",
        } as Bi,
      },
      {
        n: "03",
        title: { en: "Fertilisation", fr: "Fécondation" } as Bi,
        body: {
          en: "In the lab, eggs and sperm meet in a small dish. Sometimes a single sperm is placed directly inside an egg by hand — this is called ICSI.",
          fr: "Au laboratoire, ovules et spermatozoïdes se rencontrent dans une petite boîte. Parfois, un spermatozoïde unique est placé directement dans un ovule à la main — c'est l'ICSI.",
        } as Bi,
      },
      {
        n: "04",
        title: { en: "Culture", fr: "Culture" } as Bi,
        body: {
          en: "The fertilised eggs grow in a temperature-controlled incubator for three to five days. Embryologists watch them divide, photographing every few minutes.",
          fr: "Les ovules fécondés se développent dans un incubateur à température contrôlée pendant trois à cinq jours. Les embryologistes les observent, prenant des photos toutes les quelques minutes.",
        } as Bi,
      },
      {
        n: "05",
        title: { en: "Transfer", fr: "Transfert" } as Bi,
        body: {
          en: "One embryo (sometimes two) is placed back into the uterus through a thin, soft catheter. The procedure is brief and usually painless. Then comes the wait.",
          fr: "Un embryon (parfois deux) est replacé dans l'utérus à travers un fin cathéter souple. L'intervention est brève et généralement indolore. Puis vient l'attente.",
        } as Bi,
      },
    ],
    successTitle: { en: "What the numbers say", fr: "Ce que disent les chiffres" } as Bi,
    successBody: {
      en: "IVF success depends on age, biology, and luck. A 32-year-old has roughly a 45% chance of pregnancy per cycle; a 40-year-old, around 20%. Many people require two or three cycles. Patience is not a side effect — it is the work itself.",
      fr: "Le succès de la FIV dépend de l'âge, de la biologie et de la chance. Une femme de 32 ans a environ 45 % de chances de grossesse par cycle ; à 40 ans, environ 20 %. Beaucoup ont besoin de deux ou trois cycles. La patience n'est pas un effet secondaire — c'est le travail lui-même.",
    } as Bi,
  },

  journey: {
    title: { en: "Forty weeks", fr: "Quarante semaines" } as Bi,
    sub: {
      en: "Drag the marker, tap a week. Each one is a small story.",
      fr: "Glissez le repère, touchez une semaine. Chacune est une petite histoire.",
    } as Bi,
    trimesterLabel: { en: "Trimester", fr: "Trimestre" } as Bi,
    weekLabel: { en: "Week", fr: "Semaine" } as Bi,
    sizeLabel: { en: "Roughly the size of", fr: "À peu près la taille d'un" } as Bi,
    babyLabel: { en: "Inside", fr: "À l'intérieur" } as Bi,
    motherLabel: { en: "What you might feel", fr: "Ce que vous pouvez ressentir" } as Bi,
  },

  foods: {
    title: { en: "Nourishment, not fear", fr: "Nourrir, sans peur" } as Bi,
    sub: {
      en: "A calm filter. Tap a category to see what eats well, what to moderate, what to skip — and why.",
      fr: "Un filtre apaisé. Touchez une catégorie pour voir ce qui se mange bien, ce qu'il faut modérer, ce qu'il faut éviter — et pourquoi.",
    } as Bi,
    filters: {
      all: { en: "All", fr: "Tout" } as Bi,
      safe: { en: "Eats well", fr: "Mange bien" } as Bi,
      moderate: { en: "In moderation", fr: "Avec mesure" } as Bi,
      avoid: { en: "Better skipped", fr: "À éviter" } as Bi,
    },
    encouragement: {
      en: "If you ate a bite of something on the avoid list before you knew, breathe. Almost nothing causes harm from a single exposure. The list is for habits, not accidents.",
      fr: "Si vous avez goûté quelque chose de la liste à éviter avant de savoir, respirez. Presque rien ne cause de tort à partir d'une seule exposition. La liste concerne les habitudes, pas les accidents.",
    } as Bi,
  },

  movement: {
    title: { en: "The body, in motion", fr: "Le corps, en mouvement" } as Bi,
    sub: {
      en: "Pregnancy is not a sentence to the sofa. For most people, gentle movement is one of the kindest things they can do for themselves.",
      fr: "La grossesse n'est pas une condamnation au canapé. Pour la plupart, un mouvement doux est l'une des choses les plus bienveillantes à s'offrir.",
    } as Bi,
    trimesters: [
      {
        roman: "I",
        weeks: { en: "Weeks 1 – 13", fr: "Semaines 1 — 13" } as Bi,
        title: { en: "First trimester", fr: "Premier trimestre" } as Bi,
        body: {
          en: "The body is doing extraordinary invisible work. Fatigue is normal. Walking, swimming, gentle yoga, and any exercise you already did before pregnancy are usually fine. Listen carefully.",
          fr: "Le corps accomplit un travail invisible et extraordinaire. La fatigue est normale. Marcher, nager, le yoga doux, et tout exercice que vous pratiquiez déjà avant la grossesse sont généralement très bien. Écoutez-vous.",
        } as Bi,
      },
      {
        roman: "II",
        weeks: { en: "Weeks 14 – 27", fr: "Semaines 14 — 27" } as Bi,
        title: { en: "Second trimester", fr: "Deuxième trimestre" } as Bi,
        body: {
          en: "Often the most energetic stretch. Continue moderate cardio, add some light strength work for the back and pelvic floor. From week 16, avoid exercises lying flat on the back for long.",
          fr: "Souvent la période la plus énergique. Continuez un cardio modéré, ajoutez un peu de renforcement léger du dos et du périnée. À partir de la semaine 16, évitez les exercices allongée sur le dos longtemps.",
        } as Bi,
      },
      {
        roman: "III",
        weeks: { en: "Weeks 28 – 40", fr: "Semaines 28 — 40" } as Bi,
        title: { en: "Third trimester", fr: "Troisième trimestre" } as Bi,
        body: {
          en: "The pelvis softens, ligaments loosen, balance shifts. Switch to swimming, walking, prenatal yoga, and breathing practice. Movement now is preparation for labour.",
          fr: "Le bassin s'assouplit, les ligaments se relâchent, l'équilibre change. Préférez la natation, la marche, le yoga prénatal et la respiration. Le mouvement, désormais, prépare l'accouchement.",
        } as Bi,
      },
    ],
    safeTitle: { en: "Gentle, recommended", fr: "Doux, recommandé" } as Bi,
    safe: [
      { en: "Walking, daily, at a conversational pace", fr: "La marche, quotidienne, à un rythme de conversation" } as Bi,
      { en: "Swimming and water aerobics", fr: "La natation et l'aquagym" } as Bi,
      { en: "Prenatal yoga and pilates", fr: "Yoga et pilates prénatals" } as Bi,
      { en: "Stationary cycling", fr: "Vélo stationnaire" } as Bi,
      { en: "Light strength training", fr: "Musculation légère" } as Bi,
      { en: "Pelvic floor exercises", fr: "Exercices du périnée" } as Bi,
    ] as Bi[],
    avoidTitle: { en: "Better avoided", fr: "Mieux vaut éviter" } as Bi,
    avoid: [
      { en: "Contact sports — boxing, rugby, hockey", fr: "Sports de contact — boxe, rugby, hockey" } as Bi,
      { en: "Activities with a high fall risk — skiing, horse-riding", fr: "Activités à risque de chute — ski, équitation" } as Bi,
      { en: "Scuba diving (decompression risk)", fr: "Plongée sous-marine (risque de décompression)" } as Bi,
      { en: "Hot yoga, saunas above 39 °C", fr: "Yoga chaud, saunas au-dessus de 39 °C" } as Bi,
      { en: "Heavy weightlifting beyond what was usual", fr: "Haltérophilie lourde au-delà de l'habitude" } as Bi,
      { en: "Long periods flat on the back, after week 16", fr: "Longues périodes sur le dos, après la semaine 16" } as Bi,
    ] as Bi[],
    bodyTitle: { en: "What the body is doing", fr: "Ce que fait le corps" } as Bi,
    bodyItems: [
      {
        title: { en: "Blood volume", fr: "Volume sanguin" } as Bi,
        body: {
          en: "Increases by nearly 50%. This is why you may feel hot, breathless, or lightheaded standing too quickly.",
          fr: "Augmente de près de 50 %. C'est pourquoi vous pouvez vous sentir chaude, essoufflée ou étourdie en vous levant trop vite.",
        } as Bi,
      },
      {
        title: { en: "Relaxin", fr: "Relaxine" } as Bi,
        body: {
          en: "A hormone that loosens joints and ligaments to prepare for birth. It also makes injury easier — hence gentler exercise.",
          fr: "Une hormone qui assouplit articulations et ligaments pour préparer la naissance. Elle facilite aussi les blessures — d'où l'exercice plus doux.",
        } as Bi,
      },
      {
        title: { en: "Centre of gravity", fr: "Centre de gravité" } as Bi,
        body: {
          en: "Migrates forward as the belly grows. The lower back arches to compensate, which is why posture and core matter.",
          fr: "Se déplace vers l'avant à mesure que le ventre grandit. Le bas du dos se cambre pour compenser — d'où l'importance de la posture et du centre.",
        } as Bi,
      },
      {
        title: { en: "Linea nigra", fr: "Ligne brune" } as Bi,
        body: {
          en: "The dark vertical line that may appear down the belly. Caused by hormones; harmless; usually fades after birth.",
          fr: "La ligne verticale foncée qui peut apparaître sur le ventre. Due aux hormones ; sans danger ; s'estompe généralement après la naissance.",
        } as Bi,
      },
    ],
  },

  common: {
    languageToggle: { en: "FR", fr: "EN" } as Bi,
    next: { en: "Next chapter", fr: "Chapitre suivant" } as Bi,
    backToTop: { en: "Back to top", fr: "Retour en haut" } as Bi,
    readMore: { en: "Read more", fr: "Lire plus" } as Bi,
    footerNote: {
      en: "Lune is an educational companion, not a substitute for medical advice. For anything that worries you, speak to a midwife or doctor — they are there for exactly this.",
      fr: "Lune est un compagnon éducatif, pas un substitut à un avis médical. Pour toute inquiétude, parlez à une sage-femme ou à un médecin — c'est exactement pour cela qu'ils sont là.",
    } as Bi,
  },
};

export type Content = typeof content;
