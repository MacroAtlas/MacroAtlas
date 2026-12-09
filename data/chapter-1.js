window.COURS_DATA = window.COURS_DATA || [];
window.COURS_DATA.push(...[
 {
  "id": "1",
  "title": "Introduction : comprendre la croissance",
  "type": "chapter",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Deux pays peuvent avoir le même PIB par habitant aujourd'hui mais des perspectives de croissance très différentes. L'un a peut-être des usines, des écoles et des institutions solides, l'autre non : à long terme, leurs niveaux de vie n'auront plus rien à voir.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Ce chapitre pose le décor du cours : **pourquoi certains pays sont riches et d'autres pauvres, et pourquoi la richesse d'un pays change au fil du temps ?** On y apprend à mesurer la richesse (le PIB par habitant), à calculer une croissance (avec des pourcentages et des logarithmes), à reconnaître les grandes régularités observées dans le monde (les « faits stylisés ») et à distinguer les causes immédiates de la croissance de ses causes profondes.\n\nTout le reste du cours (Malthus, Solow, Lucas, Romer, environnement, puis court terme avec IS-LM et OA-DA) répond à des questions posées ici.",
  "short": "Ce chapitre pose le décor du cours : pourquoi certains pays sont riches et d'autres pauvres, et pourquoi la richesse d'un pays change au fil du temps ?",
  "graph": null
 },
 {
  "id": "1.1",
  "title": "Long terme",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Cette section fixe le vocabulaire : on distingue le **court terme** (les fluctuations autour d'une tendance) du **long terme** (la tendance elle-même), puis on pose les trois grandes questions du cours et on constate que le monde est très inégal.",
  "short": "Cette section fixe le vocabulaire : on distingue le court terme (les fluctuations autour d'une tendance) du long terme (la tendance elle-même), puis on pose les trois grandes questions du cours et on constate que le monde est très inégal.",
  "graph": null
 },
 {
  "id": "1.1.1",
  "title": "Court terme VS long terme",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Après une panne de demande, une entreprise peut réduire ses heures de travail tout de suite (court terme) ; construire une nouvelle usine ou former des ingénieurs prend des années (long terme). Une récession de deux ans ne détruit pas la capacité de production de long terme du pays.",
  "graphs": [
   "cycle_trend"
  ],
  "figs": [
   {
    "src": "img/c1-pib-us-log.jpg",
    "caption": "Figure du cours : PIB réel des États-Unis en dollars de 2009 (échelle logarithmique)",
    "note": "La droite verte en pointillés est la tendance de long terme : pente d'environ 2 % par an (g ≈ 0,02). Les écarts au-dessus ou en dessous de cette tendance sont les fluctuations conjoncturelles, qu'il faut analyser avec les outils du court terme."
   }
  ],
  "proofs": [],
  "remember": [
   "Croissance = tendance de long terme ; fluctuations = écarts autour de cette tendance.",
   "Court terme : prix et salaires encore rigides, peu d'accumulation. Long terme : prix ajustés, stocks de capital et technologie qui changent beaucoup.",
   "Règle de pouce : < 10 ans = court terme, > 10 ans = long terme."
  ],
  "explanation": "Une économie ne progresse pas en ligne droite. Son PIB suit une **tendance** (la croissance de long terme) mais il fait aussi des **zigzags** autour de cette tendance (crises, reprises). Pour étudier ces deux phénomènes, on les sépare.\n\n**Les théories de la croissance** se concentrent sur le **taux de croissance moyen de longue période**, c'est-à-dire sur la pente de la tendance, en laissant de côté les zigzags.\n\n**Deux marqueurs** permettent de dire si l'on est « à court » ou « à long terme » :\n1. **L'ajustement des prix et des salaires** : à court terme, ils ne s'ajustent pas tout de suite (ils sont « rigides »). À long terme, ils ont eu le temps de s'adapter.\n2. **L'accumulation significative des stocks** de capital physique (machines, bâtiments), de capital humain (compétences, éducation) et de technologie : à long terme, ces stocks ont eu le temps de beaucoup changer.\n\n**Dichotomie approximative** (c'est une règle de pouce, pas une date exacte) :\n- **Court terme (moins de 10 ans)** : on analyse les **fluctuations** (récessions, booms). C'est le sujet de la deuxième moitié du cours (chapitres 6 à 9).\n- **Long terme (plus de 10 ans)** : on analyse la **tendance**. C'est le sujet des chapitres 2 à 5.",
  "short": "Une économie ne progresse pas en ligne droite.",
  "graph": "cycle_trend"
 },
 {
  "id": "1.1.2",
  "title": "Questions auxquelles on va répondre plus tard :",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Question 1 : pourquoi le PIB par habitant des États-Unis double environ tous les 35 ans ? Question 2 : pourquoi un habitant du Niger est-il environ 100 fois moins riche qu'un habitant de la Suisse ? Question 3 : l'économie mondiale peut-elle continuer à croître à 2 % par an sans épuiser les ressources ?",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Le cours est organisé autour de trois grandes questions.\n1. **Quels sont les moteurs de la croissance à long terme ?** Qu'est-ce qui fait augmenter la production par habitant année après année ? Réponses : le capital physique (Solow), le capital humain (Lucas), les idées et la technologie (Romer).\n2. **Pourquoi certains pays sont-ils plus riches que d'autres ?** C'est ce qu'on appelle le **développement comparatif** : comparer les niveaux de vie entre pays et comprendre l'origine des écarts.\n3. **Existe-t-il des limites à la croissance ? Peut-on croître sans détruire l'environnement ?** Réponse au chapitre 5 : ressources épuisables, pollution, climat.",
  "short": "Le cours est organisé autour de trois grandes questions.",
  "graph": null
 },
 {
  "id": "1.1.3",
  "title": "Citation de Lucas (1988)",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Une différence de croissance de seulement 1 point de pourcentage par an (1 % contre 2 %) paraît minuscule. Après 70 ans, un pays aura doublé son niveau de vie et l'autre l'aura multiplié par 4 : c'est la raison pour laquelle « il devient impossible de penser à autre chose ».",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "« Le gouvernement de l'Inde peut-il agir de sorte que son pays croisse au même taux que l'Indonésie ou l'Égypte ? Si oui, que doit-il faire au juste ? Sinon, que peut-il y avoir dans la nature de l'Inde pour qu'il en soit ainsi ? »\n\n« Les conséquences que les réponses à ces questions entraînent pour le bien-être humain sont immenses : si on commence à y réfléchir, il devient impossible de penser à autre chose. »\n\n**Ce que Lucas veut dire :** il ne s'agit pas d'un jeu intellectuel. Comprendre pourquoi un pays croît plus vite qu'un autre, c'est comprendre comment améliorer concrètement la vie de millions de personnes. Et la question est double : *une politique publique peut-elle changer le taux de croissance ?* (si oui, laquelle ?) ou *y a-t-il quelque chose dans la nature même d'un pays (géographie, culture, histoire) qui l'en empêche ?*",
  "short": "« Le gouvernement de l'Inde peut-il agir de sorte que son pays croisse au même taux que l'Indonésie ou l'Égypte ?",
  "graph": null
 },
 {
  "id": "1.1.4",
  "title": "Monde inégal",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Une personne ne dispose pas du même pouvoir d'achat selon le pays où elle vit, même quand les montants affichés se ressemblent. C'est pourquoi on compare les pays en PIB par tête ajusté pour la PPA.",
  "graphs": [],
  "figs": [
   {
    "src": "img/c1-nuit-nasa.jpg",
    "caption": "Luminosité nocturne (2012, NASA)",
    "note": "Les zones éclairées correspondent aux économies riches et densément peuplées."
   },
   {
    "src": "img/c1-pib-carte-2022.jpg",
    "caption": "Carte du PIB par habitant en 2022 (avec correction PPA)",
    "note": "Les valeurs sont ajustées pour l'inflation et pour les différences de coût de la vie entre pays."
   },
   {
    "src": "img/c1-world-100-people.jpg",
    "caption": "« The World as 100 People over the last two centuries » (Our World in Data)",
    "note": "Perspective historique de long terme : progrès considérables depuis la révolution industrielle (pauvreté extrême, éducation de base, mortalité infantile, vaccination, démocratie)."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "Le monde est profondément inégal : les écarts de richesse entre pays sont gigantesques. Le cours part de ce constat, puis cherche à l'expliquer.\n\nLes figures ci-dessous le montrent de trois façons :\n- **La nuit vue depuis l'espace (NASA, 2012)** : les zones très éclairées sont les régions riches et peuplées, les zones sombres (Afrique, une partie de l'Asie) sont celles où l'accès à l'électricité et l'activité économique sont faibles.\n- **Le PIB par habitant en 2022**, ajusté pour l'inflation et pour les différences de coût de la vie (c'est-à-dire « avec correction PPA » : parité de pouvoir d'achat). Les pays les plus riches sont en bleu foncé.\n- **« Le monde en 100 personnes sur les deux derniers siècles »** (Our World in Data) : sur le long terme, la pauvreté extrême, l'analphabétisme et la mortalité infantile ont reculé de façon spectaculaire depuis la révolution industrielle, tandis que la vaccination, l'éducation de base et la démocratie ont progressé.",
  "short": "Le monde est profondément inégal : les écarts de richesse entre pays sont gigantesques.",
  "graph": null
 },
 {
  "id": "1.2",
  "title": "PIB",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Le PIB mesure la valeur de ce qu'un pays produit. Pour comparer les niveaux de vie, on le rapporte au nombre d'habitants, on enlève l'effet de l'inflation et on tient compte des écarts de prix entre pays. On apprend ensuite à calculer un taux de croissance, à utiliser les logarithmes et à retenir la règle des 70.",
  "short": "Le PIB mesure la valeur de ce qu'un pays produit.",
  "graph": null
 },
 {
  "id": "1.2.1",
  "title": "Rappel Pib par tête",
  "type": "point",
  "formulas": [
   {
    "title": "PIB par tête",
    "tex": "y_t=\\frac{Y_t}{Pop_t}",
    "intuition": "On partage la production totale entre tous les habitants : c'est le revenu « moyen » par personne.",
    "vars": [
     [
      "y_t",
      "PIB (ou revenu) par tête à la date t"
     ],
     [
      "Y_t",
      "PIB total (valeur de la production du pays)"
     ],
     [
      "Pop_t",
      "population (nombre d'habitants)"
     ]
    ],
    "effects": [
     "Si Y_t augmente (population inchangée) → y_t augmente : chacun est en moyenne plus riche.",
     "Si Pop_t augmente (production inchangée) → y_t diminue : la même production doit être partagée entre plus de personnes.",
     "Si Y_t et Pop_t augmentent au même rythme → y_t ne bouge pas : il n'y a pas d'enrichissement par personne."
    ],
    "example": "Un pays produit 600 milliards et compte 10 millions d'habitants : y = 60 000 par tête. Si la population passe à 12 millions sans hausse de la production, y tombe à 50 000."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Un pays très peuplé peut avoir un PIB total énorme mais un faible PIB par habitant (l'Inde ou la Chine en comparaison de la Suisse). Et 100 USD achètent beaucoup plus de choses à New Delhi qu'à New York : sans PPA, on sous-estimerait le niveau de vie des pays à prix bas.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Comment mesurer la richesse d'une nation ? On utilise le **PIB par tête** (PIB divisé par le nombre d'habitants) comme indicateur du niveau de vie.\n\nPour pouvoir **comparer au cours du temps et entre pays**, il faut faire trois corrections :\n- **Ajustement pour l'inflation : le PIB réel.** Si les prix doublent, le PIB « nominal » double sans que l'on produise plus. Le PIB réel est mesuré à prix constants.\n- **Comparaison entre pays (1) : utiliser une même monnaie.** On ne peut pas comparer des francs, des roupies et des dollars sans les convertir.\n- **Comparaison entre pays (2) : utiliser un taux de conversion qui reflète le pouvoir d'achat.** 100 USD n'offrent pas le même pouvoir d'achat à New York et à New Delhi. On utilise donc le **PIB par tête ajusté pour la PPA** (Parité de Pouvoir d'Achat).",
  "short": "Comment mesurer la richesse d'une nation ?",
  "graph": null
 },
 {
  "id": "1.2.2",
  "title": "Pourquoi regarder le PIB par tête ?",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Passer d'un revenu de 1 000 à 2 000 dollars par an améliore énormément la vie (nourriture, soins). Passer de 100 000 à 101 000 ne change presque rien : c'est l'utilité marginale décroissante.",
  "graphs": [
   "wellbeing_gdp"
  ],
  "figs": [
   {
    "src": "img/c1-gapminder.jpg",
    "caption": "Revenu, santé et autres indicateurs (type Gapminder)",
    "note": "Les pays riches sont aussi, en général, ceux où l'espérance de vie et les autres indicateurs de développement humain sont élevés."
   },
   {
    "src": "img/c1-idh-revenu.jpg",
    "caption": "IDH vs revenu national par tête (Perkins et al., 2013)",
    "note": "Corrélation très nette entre IDH et revenu par tête (en échelle log)."
   },
   {
    "src": "img/c1-bonheur-carte.jpg",
    "caption": "Géographie du bonheur : World Happiness Report 2015",
    "note": "De nouveau, la carte est corrélée avec le PIB par habitant."
   },
   {
    "src": "img/c1-pib-carte-ppa.jpg",
    "caption": "PIB par habitant (avec correction PPA)",
    "note": "À comparer avec la carte du bonheur ci-dessus."
   },
   {
    "src": "img/c1-bonheur-log-revenu.jpg",
    "caption": "Bonheur et revenu : échelle linéaire (à gauche) vs échelle log (à droite)",
    "note": "De 0 à 100 000 : plus le revenu augmente, plus le bonheur augmente, puis le bonheur marginal baisse et devient plat (utilité marginale décroissante)."
   }
  ],
  "proofs": [],
  "remember": [
   "PIB/tête : un seul chiffre, corrélé à l'IDH et au bonheur → pratique.",
   "Limite : très réducteur, le bien-être humain ne se réduit pas à l'économie.",
   "Bonheur ≈ droite en fonction du logarithme du revenu (utilité marginale décroissante)."
  ],
  "explanation": "**Le PIB par tête est fortement corrélé aux mesures de développement humain** (espérance de vie, éducation, etc., résumées par l'IDH, l'Indice de Développement Humain).\n\n**Avantages :**\n- Il y a **une seule variable à expliquer** (indicateur monodimensionnel, donc plus simple).\n- Il est **corrélé avec beaucoup d'autres indicateurs** du développement humain.\n\n**Inconvénient :**\n- Il est **très réducteur** : le progrès d'un être humain ne se réduit pas à sa croissance économique (santé, liberté, environnement, relations, etc.).\n\n**Mais** : bien que monodimensionnel, le PIB capture de bonnes données sur l'**épanouissement personnel (bonheur subjectif)**. Les cartes du « World Happiness Report 2015 » et du PIB par habitant se ressemblent fortement. La relation bonheur–revenu est **concave** : plus le revenu augmente, plus le bonheur augmente, mais de moins en moins vite (utilité marginale décroissante) ; en échelle logarithmique du revenu, elle devient une droite.",
  "short": "Le PIB par tête est fortement corrélé aux mesures de développement humain (espérance de vie, éducation, etc., résumées par l'IDH, l'Indice de Développement Humain).",
  "graph": "wellbeing_gdp"
 },
 {
  "id": "1.2.3",
  "title": "Croissance du PIB",
  "type": "point",
  "formulas": [
   {
    "title": "Définition du taux de croissance",
    "tex": "g_t\\equiv\\frac{y_{t+1}-y_t}{y_t}=\\frac{\\Delta y_t/\\Delta t}{y_t}\\approx\\frac{\\Delta\\log y_t}{\\Delta t}",
    "intuition": "Variation divisée par le niveau de départ : un pourcentage. Pour de petites variations, c'est aussi la variation du logarithme.",
    "vars": [
     [
      "g_t",
      "taux de croissance de y entre t et t+1 (en décimal, 0,02 = 2 %)"
     ],
     [
      "y_t",
      "niveau de la variable (ex. PIB par tête) à la date t"
     ],
     [
      "\\Delta y_t",
      "variation de y_t sur la période (y_{t+1} − y_t)"
     ],
     [
      "\\Delta t",
      "durée de la période (ici 1 an)"
     ]
    ],
    "effects": [
     "Si y_{t+1} est plus grand que y_t → g_t > 0 (croissance) ; s'il est plus petit → g_t < 0 (récession).",
     "À variation \\(\\Delta y\\) égale, un niveau de départ y_t plus élevé donne un g_t plus faible : il est plus difficile de croître vite quand on est déjà haut."
    ],
    "example": "Taux de croissance sur 25 ans (exemple du cours) : (y_{2025} − y_{2000}) / y_{2000}, divisé par 25 si l'on veut un taux annuel moyen. Si y passe de 100 à 110, g = (110 − 100)/100 = 10 %."
   },
   {
    "title": "Évolution temporelle du niveau",
    "tex": "y_{t+1}=(1+g_t)\\times y_t",
    "intuition": "Pour obtenir le niveau de l'an prochain, on multiplie le niveau actuel par (1 + taux de croissance).",
    "vars": [
     [
      "y_{t+1}",
      "niveau l'an prochain"
     ],
     [
      "g_t",
      "taux de croissance entre t et t+1"
     ],
     [
      "y_t",
      "niveau actuel"
     ]
    ],
    "effects": [
     "↑ g_t ⇒ ↑ y_{t+1} : plus de croissance donne un niveau futur plus haut.",
     "↑ y_t ⇒ ↑ y_{t+1} proportionnellement : une économie plus riche aujourd'hui sera plus riche demain, à taux identique.",
     "g_t = 0 ⇒ y_{t+1} = y_t : stagnation."
    ],
    "example": "y_t = 100 et g_t = 3 % → y_{t+1} = 1,03 × 100 = 103."
   }
  ],
  "steps": [
   "Choisir deux dates (par exemple 2000 et 2025) et relever le niveau du PIB par tête à chacune.",
   "Calculer (niveau final − niveau initial) / niveau initial.",
   "Si l'on veut un taux annuel, diviser par le nombre d'années (approximation) ou utiliser les logarithmes (voir 1.2.4).",
   "Convertir : G % = 100 × g (et g = G/100)."
  ],
  "warning": "Ne pas confondre g (décimal, 0,02) et G (pourcentage, 2). Dans les formules, on utilise g ; dans le langage courant, G.",
  "example": "",
  "graphs": [
   "growth"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Le **taux de croissance** d'une variable (ici le PIB par tête \\(y\\)) mesure de combien elle varie, en proportion, d'une période à la suivante : **(valeur finale − valeur initiale) / valeur initiale**.\n\nOn le définit sur une période \\(\\Delta t = 1\\) (un an en général). Pour des variations **petites**, il est (presque) égal à la **différence de logarithmes** : c'est le lien entre le « pourcentage » et le « log » qui servira tout le long du cours. Mathématiquement, la dérivée du log de \\(f\\) par rapport à \\(x\\) est \\(f'(x)/f(x)\\) : une petite différence de log représente donc un taux de croissance.\n\n**Évolution temporelle du niveau :** si l'on connaît le niveau d'aujourd'hui et le taux de croissance, on obtient le niveau de demain en multipliant par \\(1+g\\).\n\n**Attention (annotation du cours) :** un petit changement du taux de croissance à court terme aura beaucoup d'impact à long terme !\n\n**Ordre de grandeur et unité :**\n- 1 pourcent de croissance ↔ \\(g = 0{,}01 = 1/100\\)\n- 2,5 pourcents de croissance ↔ \\(g = 0{,}025 = 2{,}5/100\\)\n- G pourcent de croissance ↔ \\(g = G/100\\)",
  "short": "Le taux de croissance d'une variable (ici le PIB par tête ) mesure de combien elle varie, en proportion, d'une période à la suivante :",
  "graph": "growth"
 },
 {
  "id": "1.2.4",
  "title": "De l'utilité du log",
  "type": "point",
  "formulas": [
   {
    "title": "Croissance cumulée (exponentielle)",
    "tex": "y_t=(1+g)\\times y_{t-1}=(1+g)(1+g)\\,y_{t-2}=\\dots=y_0\\times(1+g)^t",
    "intuition": "Un taux de croissance constant fait croître le niveau de façon exponentielle : chaque année, la croissance s'applique à un niveau déjà plus haut.",
    "vars": [
     [
      "y_t",
      "niveau à la date t"
     ],
     [
      "y_0",
      "niveau initial"
     ],
     [
      "g",
      "taux de croissance annuel moyen (décimal)"
     ],
     [
      "t",
      "nombre d'années"
     ]
    ],
    "effects": [
     "↑ y_0 ⇒ ↑ y_t proportionnellement (le doublement de y_0 double y_t).",
     "↑ g ⇒ ↑ y_t, et l'effet devient **énorme** quand t est grand (effet exponentiel).",
     "↑ t ⇒ ↑ y_t si g > 0."
    ],
    "example": "100 pendant 100 ans : à 1,2 % → 100 × 1,012^100 ≈ 330 ; à 1,5 % → 100 × 1,015^100 ≈ 443. Un écart de 0,3 point donne un niveau final 34 % plus élevé."
   },
   {
    "title": "Taux de croissance moyen par les logarithmes",
    "tex": "\\frac{\\log y_t-\\log y_0}{t}=\\log(1+g)\\approx g",
    "intuition": "La pente de la droite qui relie log y à t est le taux de croissance moyen.",
    "vars": [
     [
      "\\log y_t - \\log y_0",
      "variation totale du log du revenu entre 0 et t"
     ],
     [
      "t",
      "nombre d'années écoulées"
     ],
     [
      "g",
      "taux de croissance annuel moyen"
     ]
    ],
    "effects": [
     "Plus la droite (log y en fonction de t) est pentue, plus g est élevé.",
     "Deux pays qui ont la même pente ont le même taux de croissance, même si leurs niveaux sont très différents."
    ],
    "example": "Un revenu passe de 100 à 200 en 35 ans : (log 200 − log 100)/35 = 0,693/35 ≈ 0,0198, soit environ 2 % par an."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "On représente le PIB par habitant de plusieurs pays en échelle logarithmique : des droites parallèles signifient des taux de croissance identiques, même si le pays le plus riche est loin au-dessus. Une droite qui devient plus pentue signale une accélération de la croissance.",
  "graphs": [
   "log_trajectories"
  ],
  "figs": [],
  "proofs": [
   {
    "title": "Du niveau cumulé au taux de croissance moyen",
    "steps": [
     {
      "text": "On part de la définition du niveau de demain :",
      "tex": "y_t=(1+g)\\,y_{t-1}"
     },
     {
      "text": "On remplace y_{t-1} par (1+g)·y_{t-2}, puis encore une fois, etc., jusqu'à la date 0 :",
      "tex": "y_t=(1+g)(1+g)\\,y_{t-2}=\\dots=y_0\\times(1+g)^t"
     },
     {
      "text": "On prend le logarithme de chaque côté :",
      "tex": "\\log y_t=\\log y_0+t\\,\\log(1+g)"
     },
     {
      "text": "On isole le taux de croissance moyen :",
      "tex": "\\frac{\\log y_t-\\log y_0}{t}=\\log(1+g)\\approx g"
     }
    ]
   }
  ],
  "remember": [
   "Niveau cumulé : \\(y_t = y_0 (1+g)^t\\).",
   "En log : \\(\\log y_t = \\log y_0 + t\\log(1+g)\\), droite de pente \\(\\log(1+g)\\approx g\\)."
  ],
  "explanation": "**Croissance cumulée avec un taux de croissance annuel moyen \\(g\\) :** si l'on applique la formule du niveau de demain à chaque période, on remonte jusqu'au début. Le niveau à la date \\(t\\) est le niveau initial multiplié par \\((1+g)^t\\).\n\nCette relation illustre la **nature exponentielle de la croissance**. **Processus exponentiel :** croître à 1,2 % sur 100 ans ou à 1,5 % sur 100 ans résultera d'une différence majeure.\n\n**La fonction log est très utile**, par exemple pour calculer le **taux de croissance moyen** d'une variable \\(y_t\\) entre 0 et t. En prenant le log de chaque côté, la puissance devient une multiplication et la formule devient une droite.\n\n**Évolution temporelle en log :** la **pente du trend linéaire représente donc le taux de croissance moyen** (graphique du cours : \\(\\log y_t\\) en fonction du temps = une droite de pente \\(g\\)).\n\nRappel : \\(\\log(1+x)\\approx x\\) pour tout \\(x\\) petit. C'est pourquoi \\(\\log(1+g)\\approx g\\).",
  "short": "Croissance cumulée avec un taux de croissance annuel moyen :",
  "graph": "log_trajectories"
 },
 {
  "id": "1.2.5",
  "title": "Quelques rappels sur les log",
  "type": "point",
  "formulas": [
   {
    "title": "Dérivée du logarithme",
    "tex": "\\frac{d\\log(x)}{dx}=\\frac{1}{x}\\qquad\\Longrightarrow\\qquad\\Delta\\log(x)\\approx\\frac{\\Delta x}{x}",
    "intuition": "Quand x varie un tout petit peu, le log de x varie du même pourcentage.",
    "vars": [
     [
      "\\log(x)",
      "logarithme naturel de x"
     ],
     [
      "\\Delta x / x",
      "variation relative (le taux de croissance) de x"
     ]
    ],
    "effects": [
     "Plus x est grand, plus il faut une grande variation absolue \\(\\Delta x\\) pour obtenir le même \\(\\Delta\\log x\\).",
     "Si x augmente de 2 % → \\(\\Delta\\log x \\approx 0{,}02\\)."
    ],
    "example": ""
   },
   {
    "title": "Log d'un produit et d'un quotient",
    "tex": "\\log(xy)=\\log(x)+\\log(y)\\qquad\\text{et}\\qquad\\log\\!\\left(\\frac{x}{y}\\right)=\\log(x)-\\log(y)",
    "intuition": "Le log transforme les multiplications en additions et les divisions en soustractions.",
    "vars": [
     [
      "x, y",
      "deux variables positives"
     ]
    ],
    "effects": [
     "Si x et y croissent, le log de leur produit croît de la somme des deux croissances."
    ],
    "example": ""
   },
   {
    "title": "Taux de croissance d'un produit et d'un quotient",
    "tex": "g_{xy}=g_x+g_y\\qquad\\text{et}\\qquad g_{x/y}=g_x-g_y",
    "intuition": "Si deux grandeurs se multiplient, leurs croissances s'ajoutent ; si on les divise, elles se soustraient.",
    "vars": [
     [
      "g_x, g_y",
      "taux de croissance de x et de y"
     ],
     [
      "g_{xy}",
      "taux de croissance du produit xy"
     ],
     [
      "g_{x/y}",
      "taux de croissance du rapport x/y"
     ]
    ],
    "effects": [
     "↑ g_x ⇒ ↑ g_{xy} et ↑ g_{x/y} (de la même quantité) ; ↑ g_y ⇒ ↑ g_{xy} mais ↓ g_{x/y}.",
     "Application : le PIB par tête est Y/Pop, donc sa croissance est la croissance du PIB moins la croissance de la population."
    ],
    "example": "Le PIB croît de 3 % et la population de 1 % → le PIB par tête croît d'environ 3 % − 1 % = 2 %."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Le chiffre d'affaires est « prix × quantité ». Si les prix augmentent de 2 % et les quantités vendues de 3 %, le chiffre d'affaires augmente d'environ 5 %.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Quelques propriétés du logarithme à connaître par cœur pour la suite du cours :\n- La dérivée de \\(\\log x\\) est \\(1/x\\). Donc, pour une petite variation, \\(\\Delta\\log x\\approx\\Delta x/x\\) : **la variation du log, c'est le taux de croissance**.\n- Le log transforme un **produit en somme** et un **quotient en différence**.\n- Conséquence pour les **taux de croissance** : le taux de croissance d'un produit est la somme des taux ; celui d'un quotient est la différence des taux.",
  "short": "Quelques propriétés du logarithme à connaître par cœur pour la suite du cours :",
  "graph": null
 },
 {
  "id": "1.2.6",
  "title": "La règle des 70",
  "type": "point",
  "formulas": [
   {
    "title": "Règle des 70",
    "tex": "t\\approx\\frac{70}{G}",
    "intuition": "Pour trouver en combien d'années une grandeur double, il suffit de diviser 70 par son taux de croissance en pourcents.",
    "vars": [
     [
      "t",
      "nombre d'années pour doubler"
     ],
     [
      "G",
      "taux de croissance annuel en pourcents (G = 100 g)"
     ]
    ],
    "effects": [
     "↑ G ⇒ ↓ t : plus la croissance est rapide, plus le doublement est rapide.",
     "Le niveau initial y_0 n'a aucun effet sur t."
    ],
    "example": "G = 1 % → 70 ans ; G = 2 % → 35 ans ; G = 3,5 % → 20 ans ; G = 7 % → 10 ans."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Avec 2 % de croissance, le niveau de vie double tous les 35 ans : un enfant né aujourd'hui vivra dans une économie 4 fois plus riche à 70 ans. Avec 1 %, elle ne sera que 2 fois plus riche.",
  "graphs": [
   "rule70"
  ],
  "figs": [],
  "proofs": [
   {
    "title": "Démonstration de la règle des 70",
    "steps": [
     {
      "text": "On veut que le revenu double :",
      "tex": "y_t=2y_0=y_0\\times\\left(1+\\frac{G}{100}\\right)^t"
     },
     {
      "text": "On simplifie par y_0 :",
      "tex": "2=\\left(1+\\frac{G}{100}\\right)^t"
     },
     {
      "text": "On prend le log de chaque côté :",
      "tex": "\\log(2)=t\\times\\log\\!\\left(1+\\frac{G}{100}\\right)"
     },
     {
      "text": "On utilise log(2) ≈ 0,7 et log(1+x) ≈ x pour x petit :",
      "tex": "0{,}7=t\\times\\frac{G}{100}"
     },
     {
      "text": "On isole t :",
      "tex": "\\frac{70}{G}=t"
     }
    ]
   }
  ],
  "remember": [
   "Temps de doublement = 70 / G (G en %).",
   "Il ne dépend pas du niveau de départ.",
   "Petites différences de taux ⇒ grosses différences de niveaux à long terme."
  ],
  "explanation": "**Question :** combien de temps faut-il pour qu'une quantité \\(y_0\\) double lorsqu'elle croît à un taux de \\(G\\) pourcents par an ?\n\nOn résout \\(y_t = 2y_0\\) en utilisant la formule de croissance. On obtient que le temps de doublement est approximativement **70 / G** années.\n\n- Si **G = 1 %**, t ≈ 70 : il faut **70 ans** à l'économie pour doubler.\n- Si **G = 2 %**, t ≈ 35 : **tous les 35 ans**, l'économie américaine double son PIB par habitant.\n\n**Conséquences :**\n- **De petites différences de taux de croissance font de grosses différences de niveaux !**\n- **Le temps que prend le PIB pour doubler ne dépend pas du niveau initial mais de G.** (Il faut autant de temps pour passer de 100 à 200 que de 1 000 à 2 000.)",
  "short": "Question : combien de temps faut-il pour qu'une quantité double lorsqu'elle croît à un taux de pourcents par an ?",
  "graph": "rule70"
 },
 {
  "id": "1.3",
  "title": "Faits stylisés de la croissance et du développement",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Les « faits stylisés » sont des régularités frappantes observées dans les données. Un bon modèle de croissance doit pouvoir les expliquer. Il y en a cinq : les niveaux de revenu diffèrent énormément d'un pays à l'autre ; les taux de croissance aussi ; ils changent dans le temps ; les pays changent donc de rang ; et croissance et commerce international avancent ensemble.",
  "short": "Les « faits stylisés » sont des régularités frappantes observées dans les données.",
  "graph": null
 },
 {
  "id": "1.3.1",
  "title": "Fait stylisé 1: il existe une variation considérable du niveau de revenu par tête (y) entre les économies.",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Un habitant d'un pays très pauvre dispose d'un revenu annuel moyen d'environ 1 % de celui d'un habitant d'un pays très riche : si le second gagne 100 000 par an, le premier en gagne environ 1 000.",
  "graphs": [
   "theil"
  ],
  "figs": [
   {
    "src": "img/c1-theil.jpg",
    "caption": "Décomposition des inégalités mondiales (indice de Theil, 1820–1992)",
    "note": "Inégalité globale ≈ inégalité au sein des pays + inégalité entre pays. Ce sont les écarts entre pays qui expliquent l'essentiel de la hausse."
   },
   {
    "src": "img/c1-dispersion-log.jpg",
    "caption": "Dispersion des niveaux de vie en longue période (log du PIB par habitant)",
    "note": "La pente de chaque courbe = taux de croissance g. Les courbes s'éloignent les unes des autres : les écarts de niveau se sont creusés."
   },
   {
    "src": "img/c1-croissance-vs-niveau.jpg",
    "caption": "PIB/tête rapporté à celui des USA vs taux de croissance du PIB/tête (Jones, 2016)",
    "note": "Axe horizontal en échelle log : 1/64, 1/32, … 1 (= même PIB/tête que les USA). Les pays les plus pauvres (Mozambique, Burundi, Congo…) sont à environ 1 % du niveau des États-Unis."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "**Ordre de grandeur :** les pays les plus « pauvres » ont des revenus par tête représentant **1 % de ceux des pays les plus riches**.\n\n**Décomposition des inégalités de revenus.** Les inégalités sont mesurées ici avec un **indice de Theil**.\n- **L'indice de Theil** est une mesure statistique des inégalités de revenus ou de salaires, basée sur l'entropie. Il est apprécié pour sa capacité à être **décomposé** en une partie **intragroupe** (inégalités au sein d'un groupe, ici à l'intérieur d'un pays) et une partie **intergroupe** (écarts entre les moyennes de différents groupes, ici entre pays).\n- Un indice de **0** représente une égalité parfaite ; plus l'indice est élevé, plus l'inégalité est grande.\n\n**Lecture de la figure (1820–1992) :**\n- L'inégalité **globale** passe de 0,42 (1820) à 0,69 (1929) puis 0,83 (1992) : elle a **doublé**.\n- L'inégalité **entre pays** passe de 0,05 à 0,33 puis 0,50 : **forte augmentation**.\n- L'inégalité **au sein des pays** reste à peu près stable (0,37 → 0,36 → 0,33).\n\n**Interprétation :** si l'on choisit 2 individus au hasard dans le monde, leur inégalité a doublé en 200 ans : ils ont tendance à avoir des écarts de revenu 2 fois plus importants qu'il y a 200 ans, car **les différences entre les pays ont augmenté** (pas bon signe).\n\n**Dispersion des niveaux de vie en longue période :** sur la figure en log, les pays partent de niveaux proches vers 1820 et s'écartent ensuite. La pente de chaque courbe est son taux de croissance \\(g\\).",
  "short": "Ordre de grandeur : les pays les plus « pauvres » ont des revenus par tête représentant 1 % de ceux des pays les plus riches.",
  "graph": "theil"
 },
 {
  "id": "1.3.2",
  "title": "Faits stylisés 2 : Les taux de croissance varient considérablement d'un pays à l'autre.",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Deux pays qui commencent au même niveau peuvent finir très loin l'un de l'autre : 5,9 % par an (Botswana) pendant 38 ans multiplie le revenu par environ 9 ; −1,2 % par an (Niger) le divise par 1,6.",
  "graphs": [
   "growth"
  ],
  "figs": [
   {
    "src": "img/c1-tableau-miracles.jpg",
    "caption": "Désastres et miracles de la croissance (1960–1998)",
    "note": "PIB réel par travailleur relatif aux États-Unis, en 1960 et 1998, et taux de croissance annuel moyen."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "Le tableau du cours montre des **écarts importants de taux de croissance moyens** (1960–1998) : on y trouve les « désastres de la croissance » et les « miracles de la croissance ». Les écarts entre pays, **même en log, ne sont pas constants** : les courbes ne sont pas des droites parallèles.\n\n- **Désastres** (taux annuel moyen du PIB par travailleur, 1960–1998) : République centrafricaine −1,4 %, Nicaragua −1,4 %, Niger −1,2 %, Mali −1,1 %, Venezuela −0,7 %, Zimbabwe −0,7 %…\n- **Miracles** : Taïwan +6,1 %, Botswana +5,9 %, Hong Kong +5,6 %, Corée +5,2 %, Thaïlande +4,4 %, Japon +4,2 %…\n\nExemple : Taïwan passe d'un PIB réel par travailleur de 12,7 (1960) à 64,2 (1998), c'est-à-dire plus de 5 fois ; le Venezuela passe de 83,5 à 31,9 (il s'est appauvri).",
  "short": "Le tableau du cours montre des écarts importants de taux de croissance moyens (1960–1998) :",
  "graph": "growth"
 },
 {
  "id": "1.3.3",
  "title": "Fait stylisé 3: Les taux de croissance ne sont pas nécessairement constants dans le temps",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Un pays qui croît à 1,3 % pendant 20 ans double son revenu en environ 54 ans ; s'il passe à 6,4 %, il double en 11 ans. Le changement de régime de croissance modifie complètement le destin du pays.",
  "graphs": [
   "india_growth"
  ],
  "figs": [
   {
    "src": "img/c1-inde-croissance.jpg",
    "caption": "Exemple de l'Inde : taux de croissance par sous-période",
    "note": "À partir de 1980-90, succès économique."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "Un même pays peut connaître des taux de croissance **très différents selon les périodes**. L'exemple du cours est l'**Inde** (croissance annuelle du PIB par tête) :\n\n| 1960-90 | 1960-80 | 1980-90 | 1990-00 | 2000-08 |\n|---|---|---|---|---|\n| 2 % | 1,3 % | 3,4 % | 4 % | 6,4 % |\n\nOn lit : à partir de 1980, un **succès économique** (la croissance est passée de 1,3 % à 3,4 %, puis 4 %, puis 6,4 %).\n\n**Conclusion : la pauvreté n'est pas nécessairement définitive.**",
  "short": "Un même pays peut connaître des taux de croissance très différents selon les périodes.",
  "graph": "india_growth"
 },
 {
  "id": "1.3.4",
  "title": "Fait stylisé 4: La position relative d'un pays du point de vue de la distribution mondiale des revenus/tête n'est pas immuable.",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "C'est comme un classement sportif sur plusieurs saisons : un pays champion peut ralentir, un pays « outsider » peut accélérer et le dépasser.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Si l'on combine :\n- le **fait 1** (niveaux différents entre pays),\n- le **fait 2** (taux de croissance différents entre pays),\n- et le **fait 3** (taux de croissance variables dans le temps),\n\nalors **les pays « riches » peuvent devenir « pauvres » et vice versa.**\n\n**L'exemple de l'Argentine est frappant** : c'était l'un des pays les plus riches du monde à la fin du 19e siècle, et elle a ensuite perdu du terrain par rapport aux pays riches. À l'inverse, la Corée du Sud ou Taïwan étaient pauvres dans les années 1960 et sont devenus riches.",
  "short": "Si l'on combine : le fait 1 (niveaux différents entre pays), le fait 2 (taux de croissance différents entre pays), et le fait 3 (taux de croissance variables dans le temps),",
  "graph": null
 },
 {
  "id": "1.3.5",
  "title": "Fait stylisé 5: La croissance du PIB/tête et la croissance du commerce international sont étroitement liées",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "La Chine, la Corée du Sud ou l'Irlande ont à la fois fortement augmenté leurs exportations et fortement fait croître leur PIB par habitant.",
  "graphs": [],
  "figs": [
   {
    "src": "img/c1-commerce-croissance.jpg",
    "caption": "Croissance du PIB et du commerce, 1945 à 2014",
    "note": "Chaque bulle est un pays (taille = population) : plus la croissance du PIB/tête est élevée, plus la hausse des exportations en % du PIB est élevée."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "Les pays dont le **commerce international** (exportations en part du PIB) croît rapidement sont, en général, aussi ceux dont le **PIB par tête** croît rapidement. La figure du cours (« Growth of GDP and trade, 1945 to 2014 ») le montre : la croissance annuelle moyenne du PIB par tête est en abscisse et la variation annuelle moyenne des exportations en part du PIB en ordonnée, avec une relation globalement croissante.\n\n**Attention :** une corrélation ne dit pas quelle variable cause l'autre. L'ouverture peut aider la croissance (marchés plus grands, technologies importées) mais un pays qui croît peut aussi commercer davantage.",
  "short": "Les pays dont le commerce international (exportations en part du PIB) croît rapidement sont, en général, aussi ceux dont le PIB par tête croît rapidement.",
  "graph": null
 },
 {
  "id": "1.4",
  "title": "Les causes proximales et fondamentales de la croissance",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Pour expliquer la croissance, on distingue deux niveaux : les causes **proximales** (« proches », directement mesurables dans la fonction de production) et les causes **fondamentales** (« profondes », qui influencent les premières : chance, géographie, institutions, culture).",
  "short": "Pour expliquer la croissance, on distingue deux niveaux :",
  "graph": null
 },
 {
  "id": "1.4.1",
  "title": "Les causes proximales",
  "type": "point",
  "formulas": [
   {
    "title": "Fonction de production",
    "tex": "Y_t=F(A_t,K_t,H_t)",
    "intuition": "La production dépend de trois ingrédients : la technologie (productivité), le capital physique et le capital humain (travail qualifié).",
    "vars": [
     [
      "Y_t",
      "PIB (production totale)"
     ],
     [
      "A_t",
      "productivité / niveau de technologie"
     ],
     [
      "K_t",
      "capital physique (machines, bâtiments, infrastructures)"
     ],
     [
      "H_t",
      "capital humain et travail (nombre de travailleurs et leurs compétences)"
     ]
    ],
    "effects": [
     "↑ K_t (toutes choses égales par ailleurs) ⇒ ↑ Y_t.",
     "↑ H_t ⇒ ↑ Y_t.",
     "↑ A_t ⇒ ↑ Y_t : mieux produire avec les mêmes quantités de facteurs.",
     "Une économie peut donc croître en accumulant plus de facteurs (\\(\\Delta K\\), \\(\\Delta H\\)) ou en les utilisant mieux (\\(\\Delta A\\))."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Une boulangerie produit plus de pain si elle achète un deuxième four (capital physique), embauche des boulangers formés (capital humain) ou adopte une meilleure recette (productivité).",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Acemoglu (2009) distingue **les causes proximales de la croissance**, celles ayant un **effet directement mesurable sur le PIB/tête** :\n- **Accumulation de capital physique** : \\(\\Delta K_t\\)\n- **Accumulation de capital humain et de travail** : \\(\\Delta H_t\\)\n- **Gains de productivité et progrès technique** : \\(\\Delta A_t\\)\n\n**Définition (cours) :** les causes proximales de la croissance sont les **mécanismes immédiats et stimuli qui déclenchent ou influencent un processus de croissance**, qu'il s'agisse de croissance économique (disponibilité des facteurs de production, innovation) ou de croissance d'un organisme (hormones, nutrition, génétique).\n\n**Analyse fondée sur la fonction de production** : PIB \\(Y_t\\) ; capital physique \\(K_t\\) ; capital humain \\(H_t\\) ; productivité \\(A_t\\). On étudie comment **les mécanismes de marché et les incitations** conduisent à accumuler ces facteurs.",
  "short": "Acemoglu (2009) distingue les causes proximales de la croissance, celles ayant un effet directement mesurable sur le PIB/tête :",
  "graph": null
 },
 {
  "id": "1.4.2",
  "title": "Les causes fondamentales",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "Corrélation ≠ causalité. Un pays peut avoir de bonnes institutions parce qu'il est riche (causalité inverse) plutôt que l'inverse.",
  "example": "Les pays tempérés sont, en moyenne, plus riches que les pays tropicaux. Mais est-ce la géographie qui cause directement la pauvreté, ou ses effets passent-ils par les institutions et les maladies ? Distinguer les causes est difficile, c'est pourquoi le cours se concentre sur les causes proximales.",
  "graphs": [],
  "figs": [
   {
    "src": "img/c1-geographie-latitude.jpg",
    "caption": "Le PIB par habitant selon la latitude",
    "note": "Très faible près de l'équateur, nettement plus élevé aux latitudes tempérées."
   },
   {
    "src": "img/c1-geographie-carte.jpg",
    "caption": "Carte du PIB par habitant en 1995",
    "note": "Zone « tempérée centrale » en rouge (riche), zones équatoriales plus pauvres."
   },
   {
    "src": "img/c1-institutions.jpg",
    "caption": "PIB par habitant, droits de propriété et état de droit",
    "note": "Relation positive, mais corrélationnelle : attention à la causalité inverse et aux facteurs confondants."
   },
   {
    "src": "img/c1-confiance-carte.jpg",
    "caption": "Distribution spatiale des mesures de confiance",
    "note": "Corrélation très nette entre confiance et PIB/hab."
   },
   {
    "src": "img/c1-confiance-scatter.jpg",
    "caption": "Confiance et PIB/tête à différents niveaux d'agrégation (entre pays, régions européennes, États américains)",
    "note": "La relation positive se retrouve à tous les niveaux d'analyse."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "Les causes fondamentales **influencent les causes proximales** : elles expliquent pourquoi un pays accumule plus ou moins de capital, d'éducation et de technologie.\n- **La « (mal-)chance »** : décolonisation, esclavage, conflits.\n- **La géographie** : terres, climat, accès aux ressources.\n- **Les institutions** : droits de propriété, état de droit.\n- **Les différences culturelles** : confiance, coopération sociale.\n- **À chaque force, sa réponse de politique publique.**\n- **Le développement de long terme est multi-factoriel** : toutes ces forces y contribuent. La question pertinente porte sur leur **contribution quantitative** (= \\(R^2\\) dans les régressions).\n\n**La géographie : quelle place pour les réponses de politique publique ?** Question posée par le cours : « Est-ce que la géographie joue un rôle dans les différences de croissance ? → oui sûrement ». La figure montre le PIB par habitant selon la latitude : très bas près de l'équateur, plus haut loin de l'équateur (zones tempérées).\n\n**Les institutions : attention à l'évidence corrélationnelle !** On voit que les pays avec de meilleures institutions (protection de la propriété, état de droit) sont plus riches. Mais c'est **corrélationnel et pas causal** : l'un ne cause pas forcément l'autre. Problèmes possibles : **causalité** (A cause B), **causalité inverse** (B cause A : un pays riche peut se payer de meilleures institutions) et **facteurs confondants**.\n- **Facteur confondant** = variable aléatoire qui influence à la fois la variable dépendante et les variables explicatives. Ces facteurs sont notamment à l'origine de la différence entre **corrélation et causalité**.\n\n**Les différences culturelles : la confiance.** La carte de la distribution spatiale des mesures de confiance, et les nuages de points (entre pays, entre régions européennes, entre États américains) montrent une corrélation très nette entre le niveau de confiance et le PIB/tête. Notes du cours : *« incomplétudes des contrats, tout ne peut pas être mis dans un contrat → si il y a de la confiance dans le pays, c'est ok »* ; *« haut PIB car haut niveau de confiance, mais aussi parce que le PIB/hab est élevé que je peux faire confiance (facteurs confondants) »*.",
  "short": "Les causes fondamentales influencent les causes proximales :",
  "graph": null
 },
 {
  "id": "1.5",
  "title": "Histoire rapide des théories de la croissance",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Chaque théorie répond à une limite de la précédente : Malthus ne peut pas expliquer la croissance moderne → Solow explique la croissance par le capital → mais le progrès technique reste « tombé du ciel » chez Solow → Lucas et Romer l'expliquent par l'éducation et les idées → et les écologistes demandent si tout cela est soutenable.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Dans ce cours, on **insiste sur les causes proximales**, plus « faciles » à mesurer et à étudier. Les causes fondamentales sont souvent sujettes à des problèmes d'**identification** et d'**endogénéité**.\n\nL'histoire des théories de la croissance se résume en quatre étapes :\n1. **19e siècle : Malthus et Ricardo (classiques).** Population et rendements décroissants. Contradiction avec la croissance soutenue du 19e et du 20e siècle (chapitre 2).\n2. **Renouveau avec Solow (1950).** Fonction de production et capital physique ; progrès technique (exogène, c'est-à-dire non expliqué) (chapitre 3).\n3. **Années 80 : repousser la frontière de production.** Capital humain (Lucas, chapitre 3) ; économie des idées (Romer, chapitre 4).\n4. **Depuis les années 70 et plus récemment : les limites de la croissance.** Épuisement des ressources ; pollution et changement climatique (chapitre 5).",
  "short": "Dans ce cours, on insiste sur les causes proximales, plus « faciles » à mesurer et à étudier.",
  "graph": null
 }
]);
