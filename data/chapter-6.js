window.COURS_DATA = window.COURS_DATA || [];
window.COURS_DATA.push(...[
 {
  "id": "6",
  "title": "Introduction au court terme",
  "type": "chapter",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Imagine une randonnée en montagne : la pente générale du chemin, c'est la tendance (le long terme) ; les petits montées-descentes du sentier, ce sont les fluctuations (le court terme).",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Jusqu'ici, on a étudié la **tendance** de l'économie sur de nombreuses décennies (la croissance). Ici, on s'intéresse aux **fluctuations** : pourquoi le PIB, le chômage et l'inflation montent et descendent autour de cette tendance sur quelques années. Ce chapitre est l'introduction : il définit ce qu'on appelle « court terme » et « structurel », montre les conséquences des fluctuations et annonce les résultats des chapitres 7 à 9.",
  "short": "Jusqu'ici, on a étudié la tendance de l'économie sur de nombreuses décennies (la croissance).",
  "graph": null
 },
 {
  "id": "6.1",
  "title": "Conjoncturel et structurel I",
  "type": "section",
  "formulas": [
   {
    "title": "Tendance structurelle par moyenne mobile",
    "tex": "Y_T^{struc}\\equiv\\sum_{t=T-5}^{T-1}\\frac{Y_t}{5}",
    "intuition": "Le PIB « structurel » d'une année est la moyenne des 5 PIB précédents : on lisse les hauts et les bas pour ne garder que la tendance.",
    "vars": [
     [
      "Y_T^{struc}",
      "PIB structurel (tendance) de l'année T"
     ],
     [
      "Y_t",
      "PIB observé de l'année t"
     ]
    ],
    "effects": [
     "↑ Y_t des 5 dernières années ⇒ ↑ Y_T^{struc}.",
     "Une fenêtre plus longue lisse davantage la série (la tendance réagit plus lentement)."
    ],
    "example": "PIB des années 48 à 52 : 100, 102, 104, 106, 108 ⇒ PIB structurel de l'année 53 = 520/5 = 104."
   },
   {
    "title": "Fluctuation conjoncturelle",
    "tex": "f_T\\equiv Y_T-Y_T^{struc}",
    "intuition": "La fluctuation est l'écart entre le PIB observé et le PIB structurel : positive en période de boom, négative en récession.",
    "vars": [
     [
      "f_T",
      "fluctuation conjoncturelle (écart conjoncturel)"
     ],
     [
      "Y_T",
      "PIB observé"
     ]
    ],
    "effects": [
     "f_T < 0 : l'économie fait moins bien que son niveau structurel (récession).",
     "f_T > 0 : l'économie dépasse son niveau structurel (expansion)."
    ],
    "example": "Y_53 = 110 et Y_53^{struc} = 104 ⇒ f_53 = +6 (en % : environ +5,8 %). Dans les graphiques du cours, on utilise souvent les logarithmes : log Y − log Y^{struc} ≈ écart en %."
   }
  ],
  "steps": [],
  "warning": "La séparation court terme / long terme est « approximative » : c'est un outil pour s'organiser, pas une frontière exacte.",
  "example": "Si ton salaire moyen des 5 dernières années est de 4 000 CHF et que ce mois-ci tu touches 4 500 CHF (prime), la fluctuation est de +500 CHF : un « boom » personnel, qui ne change pas ta tendance.",
  "graphs": [
   "moving_average"
  ],
  "figs": [
   {
    "src": "img/c6-pib-structurel.jpg",
    "caption": "PIB observé et structurel (USA) ; fluctuations",
    "note": "À gauche : log du PIB réel (noir : observé ; magenta : structurel). En 1934, log Y₃₄ − log Y₃₄^{struc} ≈ −0,2 soit −20 % : grosse récession, l'économie fait beaucoup moins bien que son niveau structurel. À droite : les fluctuations en pourcentage (de +2 % à −8 % vers 1979-1984, soit −10 points)."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "**Une dichotomie « approximative » :**\n- **Théories et phénomènes de court terme** (< 10 années) : analyse des **fluctuations** → **conjoncturel**.\n- **Théories et phénomènes de long terme** (> 10 années) : analyse de la **tendance** → **structurel**.\n\n**Opérationnalisation : extraction de la tendance structurelle et des fluctuations conjoncturelles à partir d'une série macro observée \\(Y_t\\) :**\n- **Étape 1 : moyenne mobile**, par exemple sur une fenêtre de 5 années. Exemple : moyenne des PIB 48, 49, …, 52 → **PIB structurel de 53**.\n- **Étape 2 : la fluctuation conjoncturelle est la série filtrée de la tendance.**",
  "short": "Une dichotomie « approximative » : Théories et phénomènes de court terme (< 10 années) :",
  "graph": "moving_average"
 },
 {
  "id": "6.1.1",
  "title": "Conséquences des fluctuations : chômage",
  "type": "point",
  "formulas": [
   {
    "title": "Taux de chômage",
    "tex": "u_t=\\frac{L-N_t}{L}=1-\\frac{\\text{nb travailleurs (en emploi)}}{\\text{nb actifs}}",
    "intuition": "Le chômage est la part des actifs qui n'ont pas d'emploi.",
    "vars": [
     [
      "u_t",
      "taux de chômage"
     ],
     [
      "L",
      "nombre d'actifs (population active)"
     ],
     [
      "N_t",
      "nombre de personnes en emploi"
     ]
    ],
    "effects": [
     "↓ N_t (récession) ⇒ ↑ u_t.",
     "↑ N_t (expansion) ⇒ ↓ u_t."
    ],
    "example": "L = 150 millions, N = 142,5 millions ⇒ u = 7,5/150 = 5 %. 1 point de chômage de plus = 1,5 million de chômeurs en plus."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Quand le chômage passe de 5 % à 9,5 % dans un pays de 150 millions d'actifs, ce sont plus de 6 millions de personnes qui perdent leur travail : les fluctuations ont un coût humain énorme.",
  "graphs": [],
  "figs": [
   {
    "src": "img/c6-chomage.jpg",
    "caption": "Taux de chômage : USA, Suisse, UE28 (1970-2020)",
    "note": "USA 1979 : 150 millions d'actifs ; 1 % = 1,5 million de chômeurs ; +4,5 points de chômage entre 1979 et 1984 ⇒ ≈ +6,75 millions de chômeurs en 5 ans."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "**Évolution du taux de chômage** : \\(u_t=\\dfrac{L-N_t}{L}=1-\\left(\\dfrac{\\text{nb travailleurs en emploi}}{\\text{nb actifs}}\\right)_t\\).\n\n**Lecture du graphique (USA, Suisse, UE28)** : le chômage fluctue fortement dans le temps. Exemple du cours : aux **USA en 1979, 150 millions de personnes actives** ; **1 % de chômage = 1,5 million de chômeurs** ; entre **1979 et 1984**, le taux de chômage augmente d'environ **+4,5 points** → environ **6,75 millions de personnes au chômage en plus** en 5 ans.",
  "short": "Évolution du taux de chômage : .",
  "graph": null
 },
 {
  "id": "6.1.2",
  "title": "Conséquences des fluctuations : inflation",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "Contrôler l'inflation a un coût réel : plus de chômage à court terme. On le retrouvera avec la courbe de Phillips (chapitre 8).",
  "example": "Pour faire baisser la fièvre de l'inflation, la banque centrale a augmenté très fortement ses taux : le « remède » a fonctionné, mais il a provoqué une récession et beaucoup de chômage.",
  "graphs": [],
  "figs": [
   {
    "src": "img/c6-inflation-taux.jpg",
    "caption": "Taux directeur américain (Fed funds) et inflation",
    "note": "Période 1981-1982 : récession, taux à ≈ 18 % ; en 15 ans l'inflation baisse grâce à l'autonomie des banques centrales, au prix d'un coût humain massif (+ 6 millions de chômeurs). Remontée de l'inflation après le Covid."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "**Lecture du graphique (taux directeur de la Réserve fédérale américaine vs inflation en glissement annuel)** :\n- **1981-1982 : récession.** L'inflation est très élevée (≈ 15 %) ; le taux directeur grimpe jusqu'à environ **18 %**. (À ce moment, les banques centrales n'étaient pas autonomes.)\n- En **15 ans, l'inflation baisse** grâce à l'autonomie des banques centrales, **mais au coût humain massif** (environ + 6 millions de chômeurs).\n- Ensuite : **2001** (bulle internet & 9/11), **2008** (crise financière), **2020** (pandémie de Covid), **2023** (faillite de la SVB). L'inflation **est restée basse** (autour de 3 % : « inflation structurelle ») jusqu'à la **remontée due au Covid**.",
  "short": "Lecture du graphique (taux directeur de la Réserve fédérale américaine vs inflation en glissement annuel) :",
  "graph": null
 },
 {
  "id": "6.1.3",
  "title": "Aperçu des résultats",
  "type": "point",
  "formulas": [
   {
    "title": "PIB structurel déterminé par l'offre",
    "tex": "Y_t^{struct}=A_t\\times F(K_t,L_t)",
    "intuition": "Le PIB de tendance dépend seulement de la technologie et des quantités de capital et de travail disponibles (le côté offre).",
    "vars": [
     [
      "A_t",
      "productivité totale des facteurs"
     ],
     [
      "K_t",
      "capital physique"
     ],
     [
      "L_t",
      "travail (capital humain)"
     ],
     [
      "F(\\cdot)",
      "fonction de production"
     ]
    ],
    "effects": [
     "↑ A_t, ↑ K_t ou ↑ L_t ⇒ ↑ PIB structurel.",
     "Ces trois fondamentaux sont pris comme donnés à court terme (ils évoluent lentement)."
    ],
    "example": "Si A passe de 1 à 1,02 (+2 %) et que K et L ne changent pas, le PIB structurel augmente de 2 %."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "La taille de ton garage (K, L, A) fixe le nombre maximal de voitures que tu peux réparer à long terme. À court terme, c'est la demande des clients (DA) qui décide combien tu en répares réellement : certains jours c'est plein, d'autres jours c'est vide.",
  "graphs": [
   "oa_da"
  ],
  "figs": [
   {
    "src": "img/c6-schema-da-oa.jpg",
    "caption": "Schéma du cours : DA, OACT, OALT",
    "note": "Les chocs de demande ont un impact réel à CT (équilibre CT) et nominal à LT (équilibre LT)."
   }
  ],
  "proofs": [],
  "remember": [
   "Court terme (< 10 ans) : fluctuations (conjoncturel). Long terme : tendance (structurel).",
   "PIB structurel = A × F(K, L) (offre). Court terme : fondamentaux donnés, prix visqueux ⇒ la demande agrégée compte.",
   "Chocs de demande : effet réel à CT, nominal à LT."
  ],
  "explanation": "**Ce que l'on va montrer :**\n- **Le PIB structurel est déterminé par le côté « offre » de l'économie** (c'est-à-dire la production des firmes) : la raison est que les prix sont **flexibles** et les **anticipations** (par les « marchés », les prévisionnistes…) de l'évolution future de l'économie sont **en moyenne correctes** dans le long terme.\n- La production dépend de la **productivité totale des facteurs \\(A\\)** et des stocks de facteurs : **capital physique \\(K\\)** et **travail (capital humain) \\(L\\)**. Parfois appelés les « **fondamentaux** » de l'offre : \\(Y_t^{struct}=A_t\\times F(K_t,L_t)\\).\n  - **Analyse macroéconomique de long terme :** étude de la dynamique d'accumulation de \\(A\\), \\(K\\) et \\(L\\) sur des échelles de temps longues (« plusieurs décennies »).\n  - **Analyse macroéconomique de court terme (cette partie du cours) :** on prend les **fondamentaux comme donnés** (ils bougent « à bas bruit » sur une échelle de temps < 10 ans).\n- **On montrera que dans le court terme, la viscosité des prix** (ils mettent du temps à changer : ils bougent tout le temps mais lentement ; synonyme : **rigidité**) **et/ou les erreurs d'anticipations donnent un rôle crucial à la demande agrégée.**\n- Le **PIB conjoncturel fluctue** alors **autour de sa valeur structurelle** en fonction de l'offre agrégée et de la demande agrégée.\n\n**Trois horizons :**\n- **Long terme** = temps de la croissance des fondamentaux.\n- **Moyen terme** = (approx.) une décennie. Les fondamentaux structurels macro sont relativement stables.\n- **Court terme** : intra-décennie, avec des fluctuations de l'équilibre macroéconomique autour de sa valeur structurelle.\n\n**Les briques du modèle (schéma du cours) :**\n- **Demande Agrégée (DA).**\n- **Offre Agrégée de Court Terme (OACT)** : prix visqueux + erreurs d'anticipations.\n- **Offre Agrégée de Long Terme (OALT)** : prix flexibles + pas d'erreurs d'anticipations en moyenne.\n- **Seul l'équilibre macroéconomique est observé !**\n- **Les chocs sur la demande agrégée (DA) ont un impact réel sur l'équilibre de court terme (CT), nominal sur l'équilibre de long terme (LT).**",
  "short": "Ce que l'on va montrer : Le PIB structurel est déterminé par le côté « offre » de l'économie (c'est-à-dire la production des firmes) :",
  "graph": "oa_da"
 }
]);
