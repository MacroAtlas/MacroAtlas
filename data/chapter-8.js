window.COURS_DATA = window.COURS_DATA || [];
window.COURS_DATA.push(...[
 {
  "id": "8",
  "title": "Marché du travail et offre agrégée",
  "type": "chapter",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Pense à une boulangerie : combien de baguettes elle peut sortir dépend du nombre de boulangers qu'elle emploie. Le patron embauche tant qu'un boulanger de plus lui rapporte plus qu'il ne lui coûte. Ce chapitre fait exactement ça, mais pour toute l'économie.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Ce chapitre construit **le côté « offre »** de l'économie à court terme. Idée centrale : **ce que les entreprises produisent dépend du nombre de personnes qu'elles embauchent**, et ce nombre se décide sur le **marché du travail**, où deux forces se confrontent : les **salaires négociés (WS)** et les **prix fixés par les entreprises (PS)**. On en déduit deux courbes : l'**offre agrégée de long terme (OALT)**, verticale, et l'**offre agrégée de court terme (OACT)**, croissante (c'est la **courbe de Phillips** exprimée avec le PIB).",
  "short": "Ce chapitre construit le côté « offre » de l'économie à court terme.",
  "graph": null
 },
 {
  "id": "8.1",
  "title": "Introduction : définition de l'OA",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Si la demande augmente d'un coup, les entreprises produisent plus tout de suite (court terme). Mais à long terme, elles ne peuvent pas produire plus que ce que leur équipe et leurs machines permettent : seul le niveau des prix change.",
  "graphs": [
   "oa_da"
  ],
  "figs": [
   {
    "src": "img/c8-apercu-oa-da.jpg",
    "caption": "Aperçu : OALT verticale, OACT croissante, DA décroissante",
    "note": "Selon l'horizon (CT ou LT), un choc de demande n'a pas le même effet : à CT il déplace le PIB et l'inflation ; à LT seulement l'inflation (le PIB revient à Yₙ)."
   }
  ],
  "proofs": [],
  "remember": [
   "OA = production Yˢ des entreprises pour chaque niveau d'inflation π.",
   "OACT : croissante (prix et salaires visqueux). OALT : verticale (structurel).",
   "Le marché du travail (WS-PS) explique le chômage structurel et le chômage conjoncturel."
  ],
  "explanation": "**Définition de l'OA :** la courbe d'**Offre Agrégée (OA)** correspond à la **quantité de biens et services \\(Y^s_t\\) produits par l'ensemble des entreprises pour chaque niveau d'inflation \\(\\pi_t\\) possible** (\\(\\neq\\) observé).\n\n**Le « réacteur nucléaire » de l'OA : le marché du travail et les relations WS & PS.**\n- La forme de l'OA **diffère entre court terme et long terme** : **OACT\\((\\pi_t)\\)** (croissante, notée \\((+)\\)) **vs OALT** (indépendante de l'inflation de long terme \\(\\pi_{LT}\\)).\n- **Dans l'OALT** : le travail et le capital jouent un rôle **vertical** quel que soit le niveau d'inflation → c'est le côté **structurel**.\n- **Dans l'OACT** : l'essentiel de « l'action conjoncturelle » se passe sur le **marché du travail**, dont le fonctionnement est complexe.\n- **WS-PS explique le niveau de chômage structurel ET conjoncturel.**\n\n**Aperçu des résultats.** Pour rappel, la différence entre OACT et OALT a d'importantes conséquences quant à **l'effet réel des chocs sur la demande agrégée (DA)**, qui auront un impact **différent à court terme (CT) et à long terme (LT)**.",
  "short": "Définition de l'OA : la courbe d'Offre Agrégée (OA) correspond à la quantité de biens et services produits par l'ensemble des entreprises pour chaque niveau d'inflation possible ( observé).",
  "graph": "oa_da"
 },
 {
  "id": "8.2",
  "title": "Macroéconomie du marché du travail",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Cette section construit le modèle **WS-PS** : comment on passe des **salaires** et des **prix** au **nombre d'emplois** \\(N_t\\) et au **chômage**.",
  "short": "Cette section construit le modèle WS-PS :",
  "graph": null
 },
 {
  "id": "8.2.1",
  "title": "Contexte",
  "type": "point",
  "formulas": [
   {
    "title": "Les entreprises embauchent tant que la productivité dépasse le salaire",
    "tex": "\\text{embauche tant que } A\\,F'_L(N)\\;>\\;\\frac{W}{P}",
    "intuition": "Une entreprise ajoute un employé tant que ce que cet employé rapporte (sa productivité) est plus grand que ce qu'il coûte (son salaire réel). Elle s'arrête quand les deux sont égaux.",
    "vars": [
     [
      "A\\,F'_L(N)",
      "productivité marginale du travail (ce que rapporte la dernière personne embauchée)"
     ],
     [
      "W/P",
      "salaire réel (coût d'embauche en biens)"
     ],
     [
      "N",
      "nombre de personnes employées"
     ]
    ],
    "effects": [
     "↑ W/P (salaire réel plus élevé) ⇒ moins de personnes sont assez productives pour être « rentables » ⇒ ↓ N (et ↑ chômage).",
     "↑ A (meilleure technologie) ⇒ la productivité de chacun monte ⇒ davantage de personnes deviennent rentables ⇒ ↑ N."
    ],
    "example": "Un restaurant paie 15 CHF/h. Un serveur supplémentaire rapporte 20 CHF/h de chiffre d'affaires utile : on l'embauche. Le suivant rapporte 12 CHF/h : on ne l'embauche pas."
   },
   {
    "title": "Productivités marginales décroissantes",
    "tex": "F'_K>0,\\;F'_L>0\\qquad\\text{et}\\qquad F''_{KK}<0,\\;F''_{LL}<0",
    "intuition": "Chaque machine (ou chaque personne) de plus aide à produire, mais un peu moins que la précédente.",
    "vars": [
     [
      "F'_K,\\;F'_L",
      "productivités marginales du capital et du travail"
     ],
     [
      "F''_{LL}",
      "variation de la productivité marginale quand on embauche (négative)"
     ]
    ],
    "effects": [
     "↑ N ⇒ ↓ F'_L(N) (la nouvelle personne embauchée est moins productive que la précédente)."
    ],
    "example": "1ᵉʳ ouvrier : +100 pièces/jour ; 2ᵉ : +80 ; 3ᵉ : +60. La productivité marginale baisse."
   },
   {
    "title": "Répartition des actifs : emploi et chômage",
    "tex": "L=N_t+U_t",
    "intuition": "Les personnes actives sont soit en emploi, soit au chômage. Il n'y a pas d'autre catégorie.",
    "vars": [
     [
      "L",
      "nombre d'actifs (offre de travail, fixe à court terme)"
     ],
     [
      "N_t",
      "nombre de personnes en emploi"
     ],
     [
      "U_t",
      "nombre de chômeurs"
     ]
    ],
    "effects": [
     "↑ N_t ⇒ ↓ U_t (à L donné)."
    ],
    "example": "L = 100 millions d'actifs, N = 94 millions ⇒ U = 6 millions."
   },
   {
    "title": "Taux de chômage",
    "tex": "u_t=\\frac{L-N_t}{L}=\\frac{U_t}{L}",
    "intuition": "Le taux de chômage est la part des actifs qui n'ont pas d'emploi.",
    "vars": [
     [
      "u_t",
      "taux de chômage"
     ],
     [
      "L-N_t",
      "nombre de chômeurs"
     ]
    ],
    "effects": [
     "↑ N_t ⇒ ↓ u_t.",
     "↑ L (plus d'actifs) à N donné ⇒ ↑ u_t."
    ],
    "example": "L = 100, N = 94 ⇒ u = (100 − 94)/100 = 6 %."
   },
   {
    "title": "Capital pleinement utilisé",
    "tex": "K^d=K",
    "intuition": "Les machines ne restent jamais « au chômage » : le prix des machines s'ajuste pour qu'elles soient toutes utilisées. Seul le travail peut rester inutilisé.",
    "vars": [
     [
      "K^d",
      "demande de capital physique"
     ],
     [
      "K",
      "stock de capital physique"
     ]
    ],
    "effects": [
     "Seule la quantité de travail N_t (et donc le chômage) varie à court terme."
    ],
    "example": "Si une usine a 10 machines, toutes tournent ; ce qui change d'un trimestre à l'autre, c'est le nombre d'ouvriers pour les servir."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Dans un pays de 100 actifs, la liste des personnes classées de la plus à la moins productive donne l'embauche : on embauche jusqu'à la personne qui rapporte juste autant qu'elle coûte. Les personnes moins productives que le salaire restent au chômage — même si elles voudraient travailler.",
  "graphs": [
   "hiring_hist"
  ],
  "figs": [
   {
    "src": "img/c8-productivite-marginale.jpg",
    "caption": "Productivité individuelle et embauche",
    "note": "Les personnes dont la productivité est supérieure au salaire réel W/P sont embauchées (jaune, Nₜ) ; les autres sont au chômage (Uₜ). Lₜ = Uₜ + Nₜ."
   },
   {
    "src": "img/c8-offre-travail.jpg",
    "caption": "Offre de travail : fixe dans le cours, croissante dans la « vraie vie »",
    "note": "Dans le cours : L est fixe (droite verticale). Dans la vraie vie : L(W/P) augmente avec le salaire réel (taux d'activité)."
   },
   {
    "src": "img/c8-chomage-conjoncturel-structurel.jpg",
    "caption": "Chômage conjoncturel uₜ et structurel uₙ (USA, 1960-2015)",
    "note": "uₜ (en rouge) fluctue fortement autour de uₙ (en bleu), qui évolue lentement (taux de chômage « naturel »)."
   }
  ],
  "proofs": [],
  "remember": [
   "Fondamentaux de l'offre donnés à CT : K (pleinement utilisé, Kᵈ = K) et L (actifs).",
   "L = Nₜ + Uₜ ; uₜ = (L − Nₜ)/L.",
   "On embauche tant que la productivité marginale dépasse le salaire réel ; WS-PS détermine Nₜ."
  ],
  "explanation": "**Les entreprises sont résumées par la fonction de production néoclassique :** \\(Y=A\\,F(K,L)\\) avec \\(F'_K\\) et \\(F'_L\\) **décroissantes** : chaque machine ou chaque travailleur supplémentaire rapporte **un peu moins** que le précédent (productivités marginales décroissantes).\n\n**Interprétation de \\(F'_L\\) par l'hétérogénéité des productivités individuelles.** Toutes les personnes ne sont pas aussi productives. Classons-les de la plus à la moins productive :\n- \\(W\\) (le salaire, ou plus exactement le salaire réel \\(W/P\\)) = **coût marginal d'embauche** d'une personne.\n- Les entreprises **embauchent tant que la productivité de la personne embauchée est supérieure au salaire** (« productivité \\(>w\\) »). Le but : **trouver des gens qui génèrent plus que ce qu'ils coûtent.**\n- **Plus \\(N_t\\) est grand, plus la productivité marginale du travail \\(F'_L(N_t)\\) est faible** (on est descendu dans la liste jusqu'aux personnes les moins productives).\n- Sur le graphique du cours (histogramme jaune/bleu) : la partie **jaune** = personnes embauchées (\\(N_t\\)), la partie **bleue** à gauche = chômeurs (\\(U_t\\)) ; la frontière est au niveau du salaire réel \\(W/P\\), et **\\(F'_L(N_t)\\) est la productivité de la dernière personne embauchée**.\n**Analyse macroéconomique de court terme (échelle de temps < 10 ans) : on prend les fondamentaux de l'offre comme donnés.**\n- Le **stock de capital \\(K\\)** est donné.\n- L'**offre de travail \\(L\\)** (nombre d'actifs) est donnée.\n- Les très fortes pressions de concurrence sur le marché du capital physique (les machines) conduisent à la **pleine utilisation du stock de capital** : tout excès d'offre ou de demande de machines est résorbé par un mouvement de leurs prix. **\\(K\\) sera toujours pleinement utilisé dans ce cours : \\(K^d=K\\)** (demande de capital physique = stock de capital physique).\n- C'est un peu moins extrême dans les données, mais c'est « techniquement » très utile : on simplifie les équations en **modélisant uniquement le marché du travail** (qui demeure empiriquement le facteur explicatif de premier ordre des fluctuations conjoncturelles).\n- La concurrence sur le marché du travail est **régulée** et **tous les actifs ne sont pas employés** : ils se répartissent de manière **endogène** entre travailleurs et chômeurs : \\(L=N_t+U_t\\).\n- **La résolution de WS-PS permet de calculer \\(N_t\\)** (et donc \\(U_t\\)).",
  "short": "Les entreprises sont résumées par la fonction de production néoclassique :",
  "graph": "hiring_hist"
 },
 {
  "id": "8.2.2",
  "title": "Chômage : vue d'ensemble",
  "type": "point",
  "formulas": [
   {
    "title": "Décomposition du chômage",
    "tex": "u_t=u^{frictionnel}+u^{attente}\\quad\\text{avec}\\quad u^{attente}=u_n+(u_t-u_n)",
    "intuition": "Le chômage total = un petit chômage de transition (frictionnel) + un chômage d'attente. Le chômage d'attente se découpe en une partie structurelle (uₙ) et une partie conjoncturelle (ce qui dépasse uₙ ou lui manque).",
    "vars": [
     [
      "u^{frictionnel}",
      "chômage dû au temps de recherche (2 à 4 %)"
     ],
     [
      "u_n",
      "chômage structurel (déterminé par WS-PS)"
     ],
     [
      "u_t-u_n",
      "chômage conjoncturel"
     ]
    ],
    "effects": [
     "Récession ⇒ u_t − u_n > 0 (chômage conjoncturel positif).",
     "Forte expansion ⇒ u_t − u_n < 0."
    ],
    "example": "u_t = 7 %, frictionnel 3 %, structurel d'attente 3,5 % ⇒ conjoncturel = 0,5 point."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Le chômage frictionnel, c'est le temps entre deux jobs : un cuisinier qui a quitté son restaurant cherche une autre cuisine. Le chômage d'attente, c'est quand il n'y a tout simplement pas assez de postes ouverts aux salaires pratiqués.",
  "graphs": [
   "wsps"
  ],
  "figs": [
   {
    "src": "img/c8-beveridge.jpg",
    "caption": "Courbe de Beveridge, USA 2001-2017",
    "note": "Relation décroissante entre taux de chômage et taux d'offres d'emploi ; en récession, le taux de chômage « explose » et le taux d'offres d'emploi baisse."
   }
  ],
  "proofs": [],
  "remember": [
   "Chômage = frictionnel (2-4 %, non modélisé) + d'attente (structurel + conjoncturel).",
   "Structurel : rigidités réelles (WS) + faible concurrence / marges (PS).",
   "Conjoncturel : rigidités nominales (CT) + erreurs d'anticipation."
  ],
  "explanation": "Le chômage a **2 grandes composantes**.\n\n**1. Chômage « frictionnel » (2 à 4 % du chômage ; partie importante des mouvements de personnes) :**\n- Des **flux permanents** de **créations** (un peu plus conjoncturelles) et de **destructions** (relativement stables, sauf en cas de récession) d'emplois : **environ 10-15 % des emplois par an**, liés à la création/destruction d'activité sur le marché des produits.\n- Des **frictions informationnelles** pour former les « matchs » entre employeurs et employés. Il peut y avoir en même temps des personnes qui cherchent du travail et des entreprises qui cherchent des personnes, mais **cela prend du temps** pour que les entreprises identifient leurs personnes idéales et que les personnes trouvent leur entreprise idéale.\n- **Non modélisé dans ce cours** (modélisation « difficile » car dynamique).\n\n**2. Chômage « d'attente » (structurel et conjoncturel) :** **demande de travail < nombre d'actifs.** Trois mécanismes y contribuent :\n- **(a) Rigidités réelles (LT)** [**Wage Setting, WS**] : elles limitent l'ajustement vers le bas du salaire réel, donc l'embauche, donc la résorption du chômage **structurel**. En effet : même si \\(w\\uparrow\\), \\(p\\) augmente aussi pour que \\(w/p\\) reste inchangé…\n- **(b) Faibles pressions concurrentielles entre firmes** [**Price Setting, PS**] : la **prise de marge** (en augmentant les prix) limite les ventes et donc l'embauche structurelle. En effet : plus les entreprises ont du pouvoir de marché, plus les prix augmentent, donc elles vendent moins, le volume de vente diminue, **donc cela réduit le travail et augmente le chômage**.\n- **(c) Rigidités nominales (CT)** : elles affectent la fixation des prix (PS) et des salaires (WS) → cela génère des **variations conjoncturelles** du chômage **autour de son niveau structurel**. Dans la vraie vie, lorsque les conditions macroéconomiques changent, il faut du temps pour que les agents changent leurs habitudes ; les ajustements des salaires et des prix prennent du temps ! Au niveau agrégé, **les salaires sont visqueux**.\n\n**Chômage frictionnel : la courbe de Beveridge.** Elle relie le **taux de chômage** (en abscisse) au **taux d'offres d'emploi** (en ordonnée), c'est-à-dire à la **capacité d'absorption des chômeurs** : quand le chômage explose, le taux d'offres d'emploi baisse (courbe décroissante).",
  "short": "Le chômage a 2 grandes composantes.",
  "graph": "wsps"
 },
 {
  "id": "8.2.3",
  "title": "Rigidités réelles : la relation WS",
  "type": "point",
  "formulas": [
   {
    "title": "Relation WS (Wage Setting)",
    "tex": "W_t=\\omega\\big(\\underset{(+)}{N^a_t},\\,z\\big)\\times P^a_t",
    "intuition": "Le salaire nominal de la période t est fixé à l'avance (en t−1) : on vise un pouvoir d'achat cible ω, multiplié par le niveau de prix que l'on prévoit. Ce pouvoir d'achat visé est d'autant plus élevé que l'on s'attend à beaucoup d'emploi (donc peu de chômage).",
    "vars": [
     [
      "W_t",
      "salaire nominal (prédéterminé, négocié en t−1)"
     ],
     [
      "\\omega(\\cdot)",
      "salaire réel cible (= pouvoir d'achat visé)"
     ],
     [
      "N^a_t",
      "emploi anticipé pour la période t (croissant ⇒ signe +)"
     ],
     [
      "z",
      "variable composite des facteurs exogènes (objectif des syndicats, cadre légal, etc.)"
     ],
     [
      "P^a_t",
      "niveau de prix anticipé en t−1 pour la période t"
     ]
    ],
    "effects": [
     "↑ N^a_t (moins de chômage anticipé) ⇒ ↑ ω ⇒ ↑ W_t (les salariés sont en position de force).",
     "↑ P^a_t (on s'attend à plus d'inflation) ⇒ ↑ W_t (on indexe les salaires sur les prix prévus).",
     "↑ z (syndicats plus puissants, protections légales plus fortes) ⇒ ↑ ω ⇒ ↑ W_t."
    ],
    "example": "On prévoit P^a = 102 et un pouvoir d'achat cible ω = 0,5 ⇒ W = 51."
   },
   {
    "title": "Relation WS simplifiée",
    "tex": "W_t=\\omega^*\\times P^a_t",
    "intuition": "Pour simplifier, on suppose que le pouvoir d'achat visé est une valeur fixe, ω*. Le salaire nominal est alors simplement ce pouvoir d'achat fixe multiplié par le prix prévu.",
    "vars": [
     [
      "\\omega^*",
      "salaire réel cible structurel (valeur fixe)"
     ],
     [
      "P^a_t",
      "niveau de prix anticipé"
     ]
    ],
    "effects": [
     "↑ ω* (syndicats plus exigeants, protections plus fortes) ⇒ ↑ W_t pour un P^a donné ⇒ (à terme) ↓ N_n, ↑ u_n.",
     "↑ P^a_t ⇒ ↑ W_t proportionnellement.",
     "Si P_t = P^a_t (pas d'erreur de prévision) : W_t / P_t = ω*."
    ],
    "example": "ω* = 0,5 et P^a = 100 ⇒ W = 50. Si le prix réel est 100, le salaire réel est 50/100 = 0,5 = ω*."
   }
  ],
  "steps": [],
  "warning": "Rigidité nominale (le salaire en francs est lent à changer) ≠ rigidité réelle (le pouvoir d'achat W/P ne descend pas, même quand on laisse du temps). La première explique le chômage conjoncturel, la seconde le chômage structurel.",
  "example": "Les négociations salariales de décembre fixent les salaires de l'année suivante en francs, en tenant compte du prix prévu. Si les prix montent plus que prévu, le salaire en francs ne bouge pas (il est déjà signé) : le salaire réel baisse. C'est la rigidité nominale.",
  "graphs": [
   "min_wage"
  ],
  "figs": [
   {
    "src": "img/c8-salaire-minimum-tableau.jpg",
    "caption": "Salaire minimum : États-Unis vs France",
    "note": "Tableau du cours : SMIC horaire, nombre et % de salariés au SMIC, jeunes payés au SMIC, salaire horaire moyen."
   },
   {
    "src": "img/c8-salaire-minimum-effet.jpg",
    "caption": "Effet théorique d'un salaire minimum trop élevé",
    "note": "Si W_min/P dépasse la productivité de certains travailleurs, ils ne sont plus embauchés : le chômage augmente et Nₜ diminue."
   },
   {
    "src": "img/c8-syndicalisation.jpg",
    "caption": "Syndicalisation et couverture par les conventions collectives",
    "note": "Plus on est proche de la droite à 45°, plus les salariés couverts sont ceux qui paient la cotisation (« intérêts bien compris »). La France est loin au-dessus de cette droite."
   }
  ],
  "proofs": [],
  "remember": [
   "Rigidité réelle = W/P ne baisse pas (syndicats, salaire minimum, salaires d'efficience).",
   "WS : Wₜ = ω(Nᵃₜ, z) × Pᵃₜ ; version simplifiée : Wₜ = ω* × Pᵃₜ.",
   "Wₜ est prédéterminé (négocié en t−1) ⇒ les erreurs de prévision créent le chômage conjoncturel."
  ],
  "explanation": "**Les causes des rigidités réelles (= coût du travail structurellement élevé) :**\n- Des **forces d'économie politique** représentent les intérêts des travailleurs (partis politiques, lobbys, syndicats, normes sociales) et poussent à un maintien élevé du coût du travail (lorsque \\(w/p\\) augmente, le pouvoir d'achat des salariés augmente).\n- Cela peut aussi être dans **l'intérêt des entreprises** de maintenir des salaires élevés (par exemple pour inciter à la performance).\n\n**Le coût du travail prend diverses formes :** conventions collectives sur les grilles salariales, ergonomie des postes de travail, congés payés, mesures de sécurité, horaires, indemnités de licenciement, etc.\n\n**Point de sémantique (à ne pas confondre !)** :\n- **Rigidité nominale du salaire** : \\(W_t\\) est « visqueux » et **prend du temps à s'ajuster** au régime macro ; phénomène de **court terme**.\n- **Rigidité réelle du salaire** : \\(W_t\\) est « flexible » à **long terme** et a le temps de s'ajuster, **mais le ratio \\(W_t/P_t\\) reste rigide**.\n- (Les prix \\(P_t\\) sont aussi visqueux, mais ce n'est pas modélisé dans ce cours.)\n\n**Quatre sources de rigidité réelle :** le salaire minimum, les négociations collectives, les salaires d'efficience, et, au niveau macro, la relation WS.\n\n**(1) Le salaire minimum.** Un salaire minimum légal existe dans la plupart des économies développées. Son niveau **par rapport au reste des salaires** varie selon les pays :\n| | États-Unis (niveau fédéral) | France (1.01.2013) |\n|---|---|---|\n| SMIC horaire | 7,25 $/h | 7,38 € net/h |\n| Salariés au SMIC | 1,7 million | 2,6 millions |\n| % du total des salariés | 1,6 % | 11 % |\n| Jeunes (< 25 ans) payés au SMIC | 50 % | 29 % |\n| Salaire horaire moyen (privé) | 23,47 $ | 17,10 € |\n- **Prédiction théorique :** le salaire minimum **augmente le chômage parmi les catégories de travailleurs à faible productivité** (jeunes, peu qualifiés). Graphiquement : si \\(W_{min}/P\\) est supérieur à la productivité de certaines personnes, **elles ne sont plus embauchables** (le chômage augmente, \\(N_t\\) diminue).\n- **Dans les données**, cette prédiction n'est **pas systématiquement observée**. Le « consensus » est qu'elle n'est pertinente que **pour un niveau élevé du salaire minimum (rapporté au salaire médian)**.\n\n**(2) Les négociations collectives.** Des **conventions collectives**, portant sur les conditions de travail et les grilles salariales, sont négociées entre **organisations syndicales (salariés)** et **organisations patronales**.\n- **2 objectifs** sont poursuivis, souvent avec des pondérations inégales : **(1) « Salaire »** (au sens large : rémunérations, congés payés, etc.) ; **(2) « Emploi »** : préserver les emplois existants, voire faciliter l'embauche.\n- **En général, ces 2 objectifs s'opposent** : une fois les conventions collectives négociées, les entreprises choisissent leur niveau d'emploi de façon à maximiser leurs profits ⇒ **plus le salaire négocié est élevé, plus l'emploi sera faible.**\n- **Taux de syndicalisation** : être syndicalisé = être un actif qui paye sa cotisation pour faire partie du syndicat. **On observe une tendance à la baisse du taux de syndicalisation depuis les années 90.**\n- **Lecture du graphique** : en abscisse, le **taux de syndicalisation** ; en ordonnée, le **taux de couverture par des conventions collectives** (part des salariés dont le salaire est négocié par convention). **Si on est proche de la droite de 45°**, on est dans un **régime des « intérêts bien compris »** (ceux qui paient la cotisation sont ceux qui sont couverts). **La France est « loin » de la droite de 45°** : l'essentiel de ses salaires est régulé par des conventions collectives, bien que peu de salariés soient syndiqués.\n\n**(3) Les salaires d'efficience.** Quatre situations où la rigidité réelle vient du fait que **les firmes n'ont pas intérêt à baisser les salaires réels**, car cela nuirait à la profitabilité de l'entreprise :\n1. **Un salaire plus élevé améliore le bien-être des travailleurs** (mieux se nourrir, meilleure santé, plus heureux…) donc ils sont **plus productifs** ⇒ plus de profits.\n2. **Un salaire plus élevé diminue la rotation de la main-d'œuvre** : cette rotation est coûteuse pour la firme (recrutement, formation…). Avec des salaires élevés, les travailleurs souhaitent rester.\n3. **Un salaire plus élevé augmente la qualité moyenne des travailleurs recrutés** : certains travailleurs sont plus productifs que d'autres ; avec des salaires plus faibles, les travailleurs souhaiteront quitter la firme ; ceux qui partiront sont **les plus productifs**, qui retrouvent plus facilement un emploi ailleurs : on parle de **sélection adverse** (ou antisélection).\n4. **Un salaire plus élevé augmente l'effort fourni par les employés** : l'effort n'est pas parfaitement observé par la firme (**risque moral**). Si l'effort est insuffisant : risque de licenciement. Avec un salaire élevé, être licencié est « coûteux » (il est difficile de retrouver un aussi bon emploi) ⇒ les travailleurs sont incités à fournir l'effort.\n\n**(4) La relation WS (Wage Setting) au niveau macro.** Les rigidités réelles et nominales sont modélisées par la relation WS, qui détermine le **salaire nominal** :\n- **Rigidités nominales :** le salaire nominal \\(W_t\\) est une variable dite **« prédéterminée »**. Il est **négocié entre employeurs et employés à la période \\((t-1)\\)** sous un scénario de niveau de prix anticipé \\(P^a_t\\) pour atteindre un **salaire réel cible \\(\\omega(\\cdot)\\)** (= pouvoir d'achat). **D'éventuelles erreurs d'anticipation mènent à des fluctuations conjoncturelles du chômage.**\n- **Rigidités réelles :** le salaire réel cible \\(\\omega(\\cdot)\\) **dépend négativement du taux de chômage en \\(t\\) tel qu'anticipé** au moment de la négociation, \\(u^a_t=1-(N^a_t/L)\\). Il dépend donc **positivement de l'emploi anticipé \\(N^a_t\\)** :\n  - le **pouvoir de négociation des employés** en \\((t-1)\\) est d'autant plus élevé que le chômage sera faible en \\(t\\) ;\n  - le **salaire d'efficience** versé par les entreprises en \\(t\\) est d'autant plus élevé que le chômage sera faible en \\(t\\).\n- **Lien avec le cours de BSc1 :** c'est la même relation WS, avec une notation différente pour \\(\\omega(\\cdot)\\), modélisée avec une dépendance **positive** en l'emploi anticipé \\(N^a_t\\) (plutôt qu'une dépendance négative en \\(u_t\\)).",
  "short": "Les causes des rigidités réelles (= coût du travail structurellement élevé) :",
  "graph": "min_wage"
 },
 {
  "id": "8.2.4",
  "title": "Fixation des prix : la relation PS",
  "type": "point",
  "formulas": [
   {
    "title": "Demande adressée à une entreprise (concurrence monopolistique)",
    "tex": "y_{it}=D\\times p_{it}^{-(1+\\epsilon)}",
    "intuition": "Plus une entreprise fait payer son produit cher, moins elle en vend. La rapidité de cette baisse est mesurée par (1+ε).",
    "vars": [
     [
      "y_{it}",
      "quantité vendue par l'entreprise i à la date t"
     ],
     [
      "D",
      "dépense totale nominale consacrée à ce marché (« taille du marché » ; dépend de la DA, donc de l'équilibre)"
     ],
     [
      "p_{it}",
      "prix fixé par l'entreprise i"
     ],
     [
      "1+\\epsilon",
      "élasticité-prix de la demande"
     ]
    ],
    "effects": [
     "↑ p_{it} ⇒ ↓ y_{it} (la demande baisse d'autant plus que 1+ε est grand).",
     "↑ D (marché plus grand, DA plus forte) ⇒ ↑ y_{it} pour un même prix."
    ],
    "example": "Avec ε = 3 (élasticité 4) : si l'entreprise augmente son prix de 1 %, ses ventes baissent d'environ 4 %."
   },
   {
    "title": "Élasticité-prix de la demande",
    "tex": "\\frac{dy}{y}=-(1+\\epsilon)\\frac{dp}{p}\\qquad\\Longleftrightarrow\\qquad \\Delta\\log y_{it}=-(1+\\epsilon)\\,\\Delta\\log p_{it}",
    "intuition": "Si l'entreprise augmente son prix de 1 %, sa quantité vendue baisse de (1+ε) %.",
    "vars": [
     [
      "dy/y",
      "variation relative de la quantité vendue"
     ],
     [
      "dp/p",
      "variation relative du prix"
     ],
     [
      "1+\\epsilon",
      "élasticité-prix"
     ]
    ],
    "effects": [
     "ε grand ⇒ les consommateurs sont très sensibles au prix (beaucoup de concurrents proches) ⇒ l'entreprise ne peut guère augmenter son prix.",
     "ε petit ⇒ clients « fidèles à la marque » ⇒ l'entreprise a du pouvoir de marché."
    ],
    "example": "ε = 1 ⇒ élasticité 2 : +5 % sur le prix ⇒ −10 % sur les ventes."
   },
   {
    "title": "Maximisation du profit de l'entreprise",
    "tex": "p^*_{it}=\\underset{p_{it}}{\\arg\\max}\\;(p_{it}-c_t)\\times y_{it}",
    "intuition": "L'entreprise choisit le prix qui lui laisse le plus grand profit : (prix − coût d'un produit) × quantité vendue.",
    "vars": [
     [
      "p^*_{it}",
      "prix optimal"
     ],
     [
      "c_t",
      "coût unitaire de production"
     ],
     [
      "(p_{it}-c_t)",
      "marge sur chaque unité"
     ],
     [
      "y_{it}",
      "nombre d'unités vendues"
     ]
    ],
    "effects": [
     "Prix trop bas : on vend beaucoup mais on gagne peu sur chaque unité.",
     "Prix trop élevé : on gagne beaucoup par unité mais on vend peu. L'optimum est entre les deux."
    ],
    "example": "Coût c = 10. À p = 11 on vend 100 unités (profit 100) ; à p = 14 on en vend 60 (profit 240) ; à p = 20 on en vend 15 (profit 150). Le meilleur prix est intermédiaire."
   },
   {
    "title": "Prix optimal et taux de marge",
    "tex": "p^*_{it}=\\Big(1+\\frac{1}{\\epsilon}\\Big)\\times c_t\\qquad\\text{donc}\\quad m=\\frac{1}{\\epsilon}",
    "intuition": "Le prix optimal est le coût unitaire multiplié par (1 + m) : l'entreprise ajoute une marge m = 1/ε à son coût. Plus ε est petit, plus la marge est grande.",
    "vars": [
     [
      "p^*_{it}",
      "prix optimal"
     ],
     [
      "c_t",
      "coût unitaire"
     ],
     [
      "m=1/\\epsilon",
      "taux de marge optimal"
     ]
    ],
    "effects": [
     "↓ ε (moins de concurrence, produits plus différenciés) ⇒ ↑ m ⇒ ↑ p*.",
     "ε → ∞ (concurrence parfaite) ⇒ m → 0 ⇒ p* = c (pas de marge).",
     "↑ c_t ⇒ ↑ p* proportionnellement."
    ],
    "example": "ε = 4 ⇒ m = 25 % : c = 10 ⇒ p* = 12,5. ε = 10 ⇒ m = 10 % : p* = 11. Concurrence parfaite : p* = 10."
   },
   {
    "title": "Prix agrégé (agrégation sur les entreprises)",
    "tex": "P_t=(1+m)\\times c_t",
    "intuition": "En moyenne sur toutes les entreprises, le niveau général des prix est le coût unitaire moyen multiplié par (1 + marge moyenne).",
    "vars": [
     [
      "P_t",
      "niveau général des prix"
     ],
     [
      "m",
      "marge moyenne"
     ],
     [
      "c_t",
      "coût unitaire moyen"
     ]
    ],
    "effects": [
     "↑ m ⇒ ↑ P_t (à coût donné).",
     "↑ c_t ⇒ ↑ P_t."
    ],
    "example": "m = 20 % et c = 50 ⇒ P = 60."
   },
   {
    "title": "Technologie : coût unitaire",
    "tex": "c_t\\approx\\frac{W_t}{A\\,F'_L(N_t,K)}",
    "intuition": "Le coût de produire une unité = le salaire divisé par ce que rapporte un travailleur (sa productivité). Un salaire élevé fait monter le coût ; une productivité élevée le fait baisser. (On ignore le coût du capital pour simplifier.)",
    "vars": [
     [
      "W_t",
      "salaire nominal (négocié en t−1, donc prédéterminé)"
     ],
     [
      "A\\,F'_L(N_t,K)",
      "productivité marginale du travail (décroissante en N_t)"
     ],
     [
      "c_t",
      "coût unitaire"
     ]
    ],
    "effects": [
     "↑ W_t ⇒ ↑ c_t.",
     "↑ N_t ⇒ ↓ F'_L ⇒ ↑ c_t (on embauche des personnes moins productives).",
     "↑ A ⇒ ↓ c_t."
    ],
    "example": "W = 40 et productivité = 20 unités/heure ⇒ c = 2 par unité. Si la productivité baisse à 16 : c = 2,5."
   },
   {
    "title": "Relation PS (Price Setting)",
    "tex": "P_t=(1+m)\\times\\frac{W_t}{A\\,F'_L(N_t,K)}",
    "intuition": "Le prix fixé par les entreprises = (1 + marge) × le salaire corrigé de la productivité. On obtient PS en combinant P = (1+m)c et c = W / (AF'_L).",
    "vars": [
     [
      "1+m",
      "marge prise en moyenne par les entreprises"
     ],
     [
      "W_t",
      "salaire nominal"
     ],
     [
      "A\\,F'_L(N_t,K)",
      "productivité marginale du travail (signe − en N)"
     ]
    ],
    "effects": [
     "↑ m ⇒ ↑ P_t ⇒ moins de ventes ⇒ ↓ N (plus de chômage).",
     "↑ W_t ⇒ ↑ P_t.",
     "↑ N_t ⇒ ↓ F'_L ⇒ ↑ P_t (pour un W donné).",
     "↑ A ⇒ ↓ P_t."
    ],
    "example": "m = 0,2 ; W = 40 ; AF'_L = 20 ⇒ P = 1,2 × 40/20 = 2,4."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Chanel peut vendre un parfum bien plus cher que son coût : ses clientes ne le remplaceraient pas facilement. Mais si elle augmente trop son prix, certaines passent à un autre parfum. Les entreprises choisissent donc leur marge, ni trop faible, ni trop forte. Si toutes les entreprises ont de grosses marges, les prix sont élevés, on achète moins, et on embauche moins.",
  "graphs": [
   "markup"
  ],
  "figs": [
   {
    "src": "img/c8-marge-elasticite.jpg",
    "caption": "Prix optimal p* en fonction de ε",
    "note": "Quand ε est petit (« petit ε »), p* est grand ; quand ε → ∞ (concurrence parfaite), p* tend vers le coût cₜ (ligne pointillée)."
   }
  ],
  "proofs": [
   {
    "title": "Démonstration : le prix optimal avec taux de marge m = 1/ε",
    "steps": [
     {
      "text": "On part du profit à maximiser, avec y = D·p^{-(1+ε)} :",
      "tex": "\\Pi(p)=(p-c)\\,D\\,p^{-(1+\\epsilon)}"
     },
     {
      "text": "Condition du premier ordre (dérivée par rapport à p égale à 0) :",
      "tex": "D\\,p^{-(1+\\epsilon)}-(1+\\epsilon)(p-c)\\,D\\,p^{-(2+\\epsilon)}=0"
     },
     {
      "text": "On divise par D·p^{-(2+ε)} :",
      "tex": "p-(1+\\epsilon)(p-c)=0"
     },
     {
      "text": "On développe :",
      "tex": "p-(1+\\epsilon)p+(1+\\epsilon)c=0\\;\\Rightarrow\\;-\\epsilon\\,p+(1+\\epsilon)\\,c=0"
     },
     {
      "text": "On isole p :",
      "tex": "p^*=\\frac{1+\\epsilon}{\\epsilon}\\,c=\\Big(1+\\frac{1}{\\epsilon}\\Big)c"
     }
    ]
   }
  ],
  "remember": [
   "Demande à l'entreprise : y = D · p^−(1+ε). Prix optimal : p* = (1 + 1/ε) c ⇒ marge m = 1/ε.",
   "ε petit ⇒ gros pouvoir de marché ⇒ grande marge. ε → ∞ : concurrence parfaite (m = 0).",
   "PS : Pₜ = (1 + m) Wₜ / (A F′_L(Nₜ, K))."
  ],
  "explanation": "On s'intéresse maintenant à la **2ᵉ cause du chômage d'attente : le pouvoir de marché des firmes**, qui émerge lorsque les pressions concurrentielles sur le marché des biens sont bridées : dès lors, la **prise de marge** par les entreprises (en augmentant leurs prix) **limite les quantités vendues** et donc **limite l'embauche**.\n\nIl faut comprendre le comportement de **fixation des prix** par les entreprises [**Price Setting**] ⇒ objet du modèle très utilisé de la **concurrence monopolistique**. Les entreprises possèdent leur marque, elles ont le monopole sur leur marque ⇒ elles choisissent leur prix.\n\n**Intuition fondamentale :**\n1. Les entreprises produisent des **biens différenciés** (par la publicité, le marketing, l'historique de la marque…) qui ne sont donc que **partiellement substituables** avec ceux de la concurrence.\n2. Les entreprises ont donc un « **monopole local** » sur leur produit (seul Chanel produit des parfums… Chanel !).\n3. Elles acquièrent donc un **pouvoir de marché** qui leur permet de fixer une « **marge** » sur le coût de leur produit… mais pas trop élevée, sinon le consommateur se met à acheter les produits de la concurrence (par ex. du Dior).\n4. Ce principe s'applique à beaucoup de marchés différents (cosmétiques, voiture, agroalimentaire, habillement…) et **ne peut être négligé au niveau macro-économique**.\n5. Mais certains marchés y échappent (biens standardisés et marchés matures ; stratégie de réduction des coûts plutôt que recherche de marge).\n\n**Prise de marge.** Le marché est constitué de nombreux biens différenciés. En « concurrence monopolistique », les quantités vendues par chaque entreprise \\(i\\) à la date \\(t\\) sont données par la fonction de demande ci-dessous.\n- **Intuition :** on veut **ε petit ⇒ plus de pouvoir de marché ⇒ plus de marge**. **La concurrence parfaite correspond au cas limite \\(\\epsilon\\to\\infty\\).**\n- **1 + m = marge prise en moyenne par les entreprises.**\n- **La marge est « isomorphe » à un choc négatif de productivité** (elle agit comme si la productivité était divisée par 1 + m).\n- **Au niveau macro, la prise de marge génère du chômage additionnel.**\n- (Même relation qu'en BSc1, excepté qu'ici la productivité n'est pas constante.)",
  "short": "On s'intéresse maintenant à la 2ᵉ cause du chômage d'attente :",
  "graph": "markup"
 },
 {
  "id": "8.2.5",
  "title": "Le modèle WS-PS",
  "type": "point",
  "formulas": [
   {
    "title": "Le système WS-PS",
    "tex": "\\begin{cases}P_t=(1+m)\\dfrac{W_t}{A\\,F'_L(N_t,K)}&\\text{(PS)}\\\\[2mm]W_t=\\omega^*\\times P^a_t&\\text{(WS)}\\end{cases}",
    "intuition": "Deux équations, deux inconnues (le prix Pₜ et l'emploi Nₜ, une fois le salaire négocié). PS dit comment les entreprises fixent leurs prix ; WS dit comment les salaires sont négociés.",
    "vars": [
     [
      "P_t",
      "niveau des prix"
     ],
     [
      "W_t",
      "salaire nominal"
     ],
     [
      "N_t",
      "emploi"
     ],
     [
      "P^a_t",
      "prix anticipé (fixé en t−1)"
     ]
    ],
    "effects": [
     "↑ P^a_t ⇒ ↑ W_t ⇒ ↑ P_t (boucle prix-salaires).",
     "↑ ω* ⇒ ↑ W_t ⇒ ↑ P_t, puis ↓ N."
    ],
    "example": "ω* = 0,5 ; P^a = 100 ⇒ W = 50 ; avec m = 0,2 et AF'_L = 25 ⇒ P = 1,2 × 50/25 = 2,4 (unités d'indice)."
   },
   {
    "title": "Équilibre WS-PS : emploi Nₜ",
    "tex": "\\underbrace{\\frac{W_t}{P_t}}_{\\text{WS}}=\\frac{\\omega^*}{P_t/P^a_t}\\;=\\;\\underbrace{\\frac{1}{1+m}\\,A\\,F'_L(N_t,K)}_{\\text{PS}}",
    "intuition": "À gauche : le salaire réel que visent les salariés (ω*), corrigé de l'erreur de prévision sur les prix (Pₜ/Pᵃₜ). À droite : le salaire réel que les entreprises sont prêtes à payer, compte tenu de leur marge. L'égalité des deux donne l'emploi Nₜ.",
    "vars": [
     [
      "W_t/P_t",
      "salaire réel"
     ],
     [
      "\\omega^*/(P_t/P^a_t)",
      "salaire réel obtenu via WS (horizontal en N)"
     ],
     [
      "\\frac{1}{1+m}AF'_L(N_t,K)",
      "salaire réel compatible avec la marge des firmes (décroissant en N)"
     ],
     [
      "P_t/P^a_t",
      "erreur de prévision sur les prix"
     ]
    ],
    "effects": [
     "↑ ω* ⇒ WS monte ⇒ N_t diminue, chômage ↑.",
     "↑ m ⇒ PS descend ⇒ N_t diminue, chômage ↑.",
     "↑ A ⇒ PS monte ⇒ N_t augmente.",
     "↑ P_t/P^a_t (prix plus élevés que prévu) ⇒ le salaire réel obtenu baisse ⇒ WS descend ⇒ N_t augmente (voir la courbe de Phillips)."
    ],
    "example": "Si ω* = 0,6 et PS(N) = 0,6 en N = 94 (millions) ⇒ N_t = 94 ; avec L = 100, le chômage est de 6 %."
   }
  ],
  "steps": [],
  "warning": "PS est décroissante en N parce que la productivité marginale baisse quand on embauche. WS est horizontale (version simplifiée du cours). Ne pas inverser les deux !",
  "example": "Si les prix montent plus que prévu (Pₜ > Pᵃₜ), le salaire réel visé par WS « s'effondre » (les salaires étaient fixés sur des prix plus bas) : les entreprises, dont les coûts salariaux n'ont pas bougé, embauchent plus. Plus de prix inattendus ⇒ plus d'emploi ⇒ plus de production : c'est l'OACT croissante.",
  "graphs": [
   "wsps"
  ],
  "figs": [
   {
    "src": "img/c8-ws-ps-conjoncturel.jpg",
    "caption": "Équilibre conjoncturel du marché du travail (WS-PS)",
    "note": "PS décroissante, WS horizontale (ω*/(Pₜ/Pᵃₜ)). L'intersection donne Nₜ ; l'écart avec L est le chômage d'attente. À droite : l'allure de l'OACT (croissante dans le plan (Y, π))."
   }
  ],
  "proofs": [],
  "remember": [
   "WS-PS : Wₜ/Pₜ = ω*/(Pₜ/Pᵃₜ) = (1/(1+m)) A F′_L(Nₜ, K).",
   "PS décroissante en N, WS horizontale ; l'intersection donne Nₜ ; chômage = L − Nₜ (+ frictionnel).",
   "Pₜ et Nₜ (donc Yˢₜ) covarient positivement ⇒ OACT croissante."
  ],
  "explanation": "**La confrontation de WS et PS détermine l'équilibre du marché du travail.** La combinaison des rigidités réelles [WS] et des prises de marge [PS] détermine **le niveau d'emploi \\(N_t\\)** pour un niveau de prix \\(P_t\\) donné (avec des anticipations des marchés \\(P^a_t\\) **fixées dans le passé en \\((t-1)\\)** par les prévisionnistes).\n- **Graphique** (W_t/P_t en ordonnée, N en abscisse) : **PS est une fonction décroissante en N** ; **WS est une droite horizontale** à la hauteur \\(\\omega^*/(P_t/P^a_t)\\). L'intersection donne l'**équilibre conjoncturel \\(N_t\\)**. La verticale en \\(L\\) représente l'offre de travail : **l'écart \\(L-N_t\\) est le chômage d'attente** (il faudrait y ajouter le chômage de friction).\n- **Avant (BSc1) :** WS était \\(\\omega^*(N_t)\\) croissante. **Maintenant :** WS simplifié avec \\(\\omega^*\\), donc horizontal.\n**Prix et quantité à court terme :** \\(P_t\\) et l'emploi \\(N_t\\) (donc \\(Y^s_t\\)) **covarient positivement**. C'est la logique de la courbe **OACT**.",
  "short": "La confrontation de WS et PS détermine l'équilibre du marché du travail.",
  "graph": "wsps"
 },
 {
  "id": "8.2.6",
  "title": "Chômage structurel",
  "type": "point",
  "formulas": [
   {
    "title": "Emploi structurel Nₙ",
    "tex": "\\frac{W}{P}=\\omega^*=\\frac{1}{1+m}\\,A\\,F'_L(N_n,K)",
    "intuition": "Quand il n'y a plus d'erreur de prévision sur les prix (Pₜ = Pᵃₜ), le rapport Pₜ/Pᵃₜ vaut 1 et WS devient simplement ω*. L'emploi Nₙ est alors celui où le salaire réel visé ω* est égal au salaire réel que les entreprises acceptent de payer.",
    "vars": [
     [
      "N_n",
      "emploi structurel (« naturel »)"
     ],
     [
      "\\omega^*",
      "salaire réel cible"
     ],
     [
      "m",
      "marge des entreprises"
     ],
     [
      "A\\,F'_L(N_n,K)",
      "productivité marginale du travail"
     ]
    ],
    "effects": [
     "↑ ω* (salariés plus exigeants) ⇒ ↓ N_n ⇒ ↑ u_n.",
     "↑ m (plus de pouvoir de marché des firmes) ⇒ ↓ N_n ⇒ ↑ u_n.",
     "↑ A (progrès technique) ⇒ ↑ N_n ⇒ ↓ u_n.",
     "↑ L, ↑ K n'ont pas d'effet direct sur la condition d'équilibre (K ↑ augmente F'_L : ↑ N_n)."
    ],
    "example": "ω* = 0,6 ; m = 20 % ; PS(N) = A F'_L / 1,2. Si A F'_L(N) = 0,72 en N = 94, alors 0,72/1,2 = 0,6 : N_n = 94."
   },
   {
    "title": "Taux de chômage structurel",
    "tex": "u_n=1-\\frac{N_n}{L}",
    "intuition": "Le taux de chômage structurel est la part des actifs qui n'ont pas d'emploi quand les prévisions de prix sont justes.",
    "vars": [
     [
      "u_n",
      "taux de chômage structurel"
     ],
     [
      "N_n",
      "emploi structurel"
     ],
     [
      "L",
      "nombre d'actifs"
     ]
    ],
    "effects": [
     "↓ N_n ⇒ ↑ u_n.",
     "↑ ω* ou ↑ m ⇒ ↑ u_n."
    ],
    "example": "N_n = 94 et L = 100 ⇒ u_n = 6 %."
   },
   {
    "title": "Les trois équations de la boucle prix-salaire-ventes",
    "tex": "\\begin{cases}W_t=\\omega^*\\times P^a_t&\\text{(WS)}\\\\P_t=(1+m)\\dfrac{W_t}{A\\,F'_L(N_t,K)}&\\text{(PS)}\\\\A\\,F(N_t,K)=D\\times P_t^{-(1+\\epsilon)}&\\text{(ventes)}\\end{cases}",
    "intuition": "D'abord le salaire est fixé (WS), puis les entreprises fixent leurs prix (PS), enfin les clients achètent, ce qui détermine combien les entreprises doivent produire, donc embaucher. À la période suivante, le nouveau prix sert de base aux salaires.",
    "vars": [
     [
      "D",
      "dépense nominale totale (≈ DA)"
     ],
     [
      "\\epsilon",
      "paramètre d'élasticité-prix"
     ],
     [
      "A\\,F(N_t,K)",
      "production (offre)"
     ]
    ],
    "effects": [
     "↑ D (demande plus forte) ⇒ ventes ↑ ⇒ N_t ↑ ⇒ productivité ↓ ⇒ coûts ↑ ⇒ P_t ↑.",
     "↑ P^a_t ⇒ ↑ W_t ⇒ ↑ P_t ⇒ ↓ ventes ⇒ ↓ N_t."
    ],
    "example": "Si la demande totale D double, les entreprises doivent produire plus, donc embaucher des personnes moins productives : leurs coûts et leurs prix montent."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "**Ajustement du marché du travail à LT : exemple.** Scénario : **baisse permanente du pouvoir de négociation des syndicats** pour \\(t>0\\) (ω₀ → ω∞ < ω₀). Pour simplifier, on suppose des anticipations **adaptatives** \\(P^a_{t+1}=P_t\\).\n- Le salaire diminue : \\(W_1=P_0\\times\\omega_\\infty<W_0=P_0\\times\\omega_0\\).\n- Les coûts baissent, \\(c_t\\downarrow\\).\n- Les firmes baissent leurs prix \\(P_1<P_0\\) et les quantités vendues augmentent ⇒ \\(N_1>N_0\\).\n- Les salaires baissent encore plus : \\(W_2=P_1\\times\\omega_\\infty<W_1=P_0\\times\\omega_\\infty\\).\n- \\(P_2<P_1\\) et \\(N_2>N_1\\).\n- […] ⇒ **convergence monotone** vers \\(\\omega_\\infty\\) et \\(N_\\infty\\) (les salaires et les prix ont baissé, l'emploi a augmenté : **augmentation de l'emploi structurel**).",
  "graphs": [
   "wsps",
   "ws_ps_lt"
  ],
  "figs": [
   {
    "src": "img/c8-ws-ps-structurel.jpg",
    "caption": "Équilibre structurel du marché du travail",
    "note": "WS horizontale à ω* ; l'intersection avec PS donne Nₙ ; l'écart avec L est le chômage structurel. À gauche : l'OALT verticale, qui ne dépend pas des prix."
   },
   {
    "src": "img/c8-ajustement-lt.jpg",
    "caption": "Baisse permanente de ω : de E₀ à E∞",
    "note": "WS descend de ω₀ à ω∞ ; l'emploi structurel passe de N₀ à N∞ (plus élevé). Les salaires et les prix ont baissé, l'emploi a augmenté."
   }
  ],
  "proofs": [],
  "remember": [
   "À LT, Pᵃ = P ⇒ Wₙ/P = ω* = (1/(1+m)) A F′_L(Nₙ, K) ⇒ Nₙ ; uₙ = 1 − Nₙ/L.",
   "Nₙ ne dépend pas de P (ni de π) ⇒ OALT verticale.",
   "Boucle prix-salaire-ventes : Wₜ ⇒ (Pₜ, Nₜ) ⇒ Wₜ₊₁ ⇒ … converge vers Nₙ.",
   "↑ ω*, ↑ m ⇒ ↓ Nₙ ; ↑ A ⇒ ↑ Nₙ."
  ],
  "explanation": "**Équilibre structurel du marché du travail.** Moyennées sur un horizon de long terme (\\(\\approx 10\\) ans), **les prévisions de prix et d'inflation tendent à être correctes : \\(P^a_t=P_t\\)**. En réinjectant dans WS-PS, on obtient **l'emploi structurel (ou « naturel ») \\(N_n\\)**.\n**Prix et quantité à long terme :** l'emploi structurel \\(N_n\\) est **indépendant du niveau moyen des prix \\(P\\)** (ou de l'inflation \\(\\pi_{LT}\\)). À long terme, **quel que soit \\(P\\)**, le salaire nominal \\(W\\) a le temps de s'ajuster pour maintenir le ratio \\(W/P\\) égal au salaire réel cible \\(\\omega^*\\). **C'est la logique de la courbe OALT.**\n\n**Quelques intuitions :**\n1. **(WS)** Les négociations tendent à limiter l'écart entre le prix \\(P\\) et le salaire nominal \\(W\\).\n2. **(PS)** Les firmes cherchent à maintenir une marge optimale \\((1+m)\\) entre le prix \\(P\\) et le coût du travail, c'est-à-dire le salaire nominal corrigé de la productivité, \\(W/AF'_L(N,K)\\).\n3. Pour résoudre cette tension, **les firmes cherchent à atteindre une productivité du travail élevée** :\n   - cela implique de **limiter l'emploi** (embauche limitée aux salariés les plus productifs) ⇒ **c'est la raison pour laquelle il y a du chômage**.\n   - **Plus les négociations salariales sont exigeantes, plus les firmes doivent atteindre une productivité élevée pour rétablir leur marge ; donc elles embauchent moins.**\n\n**« Mécanismes d'ajustement » (la boucle prix-salaire-ventes) :**\n1. Les **négociations salariales** ont lieu d'abord : \\(W_t=\\omega^*\\times P^a_t\\).\n2. Les **firmes fixent ensuite leur prix** : \\(P_t=(1+m)\\times W_t/\\big(A\\,F'_L(N_t,K)\\big)\\).\n3. Les **ventes se réalisent** : \\(A\\,F(N_t,K)=D\\times P_t^{-(1+\\epsilon)}\\).\n4. La **boucle prix-salaire-vente** est l'enchaînement \\(W_t\\Rightarrow(P_t,N_t)\\Rightarrow W_{t+1}\\Rightarrow(P_{t+1},N_{t+1})\\Rightarrow[\\dots]\\).\n5. **Le niveau d'emploi structurel (\\(N_n\\)) est l'emploi vers lequel la boucle prix-salaire-vente converge à moyen terme.**",
  "short": "Équilibre structurel du marché du travail.",
  "graph": "wsps"
 },
 {
  "id": "8.3",
  "title": "Courbe de Phillips et offre agrégée",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Cette section transforme le marché du travail en **deux courbes d'offre** dans le plan \\((Y,\\pi)\\) : l'**OALT** (verticale) et l'**OACT** (croissante, équivalente à la courbe de Phillips).",
  "short": "Cette section transforme le marché du travail en deux courbes d'offre dans le plan :",
  "graph": null
 },
 {
  "id": "8.3.1",
  "title": "Offre agrégée de long terme (OALT)",
  "type": "point",
  "formulas": [
   {
    "title": "OALT : emploi et PIB structurels",
    "tex": "N_n:\\;\\;\\omega^*=\\frac{A\\,F'_L(N_n,K)}{1+m}\\;\\;\\Longrightarrow\\;\\;Y_n=A\\,F(N_n,K)",
    "intuition": "On résout d'abord WS-PS pour trouver l'emploi structurel Nₙ (indépendant de l'inflation), puis on le met dans la fonction de production pour obtenir le PIB structurel Yₙ.",
    "vars": [
     [
      "N_n",
      "emploi structurel (du marché du travail)"
     ],
     [
      "Y_n",
      "PIB structurel (PIB « naturel »)"
     ],
     [
      "A,\\;K",
      "technologie et capital (fondamentaux)"
     ]
    ],
    "effects": [
     "↑ A ⇒ ↑ N_n et ↑ Y_n (OALT se déplace vers la droite).",
     "↑ K ⇒ ↑ Y_n.",
     "↑ ω* ou ↑ m ⇒ ↓ N_n ⇒ ↓ Y_n (OALT se déplace vers la gauche)."
    ],
    "example": "Si N_n = 94 et que chaque personne produit en moyenne 2 unités, Y_n ≈ 188 (ordre de grandeur)."
   },
   {
    "title": "PIB maximal (irréaliste)",
    "tex": "Y_{max}=A\\,F(L,K)\\qquad\\text{et}\\qquad Y_n<Y_{max}",
    "intuition": "Si tous les actifs travaillaient, on produirait Y_max. Mais en pratique il y a toujours du chômage d'attente structurel : le PIB structurel est donc inférieur.",
    "vars": [
     [
      "Y_{max}",
      "PIB si tous les actifs étaient employés (situation irréaliste)"
     ],
     [
      "Y_n",
      "PIB structurel"
     ]
    ],
    "effects": [
     "Y_n < Y_max laisse de la marge pour les fluctuations conjoncturelles (output gap)."
    ],
    "example": "Y_max = 200 et Y_n = 188 : en période de forte expansion le PIB peut dépasser Y_n (jusqu'à Y_max au plus)."
   },
   {
    "title": "Output gap",
    "tex": "Y^s_t-Y_n\\gtrless0",
    "intuition": "L'output gap est l'écart entre ce que les entreprises produisent réellement et le PIB structurel. Positif : on produit plus que d'habitude ; négatif : moins.",
    "vars": [
     [
      "Y^s_t",
      "production courante"
     ],
     [
      "Y_n",
      "PIB structurel"
     ]
    ],
    "effects": [
     "Y^s_t > Y_n ⇒ N_t > N_n (chômage inférieur à son niveau structurel).",
     "Y^s_t < Y_n ⇒ N_t < N_n (chômage supérieur à son niveau structurel)."
    ],
    "example": "Y_t = 190 et Y_n = 188 ⇒ output gap = +2."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Même si tous les prix doublaient du jour au lendemain, avec des salaires qui suivent, le nombre de boulangers embauchés et la quantité de pain produite à long terme ne changeraient pas : à long terme, seul le niveau des prix change.",
  "graphs": [
   "oalt"
  ],
  "figs": [
   {
    "src": "img/c8-oalt.jpg",
    "caption": "OALT : verticale en Yₙ = A·F(Nₙ, K)",
    "note": "Dans le plan (Y, π), l'OALT est une droite verticale : le PIB structurel ne dépend pas de l'inflation."
   }
  ],
  "proofs": [],
  "remember": [
   "Nₙ : ω* = A F′_L(Nₙ,K)/(1+m) ⇒ Yₙ = A F(Nₙ, K) ; Yₙ < Y_max = A F(L, K).",
   "OALT verticale : Yₙ indépendant de π.",
   "Output gap : Yˢₜ − Yₙ ≷ 0."
  ],
  "explanation": "**OALT :** l'emploi structurel est obtenu implicitement avec WS-PS **en l'absence d'erreur d'anticipation \\(P^a_{t+1}=P_t\\)**. On en déduit le **PIB structurel**.\n- **\\(N_n\\) et \\(Y_n\\) sont indépendants des prix \\(P_t\\) (ou de l'inflation \\(\\pi_t\\)).** L'OALT est donc **verticale dans le plan \\((Y,\\pi)\\)** du marché des biens et des services (en \\(Y_n=A\\,F(N_n,K)\\)).",
  "short": "OALT : l'emploi structurel est obtenu implicitement avec WS-PS en l'absence d'erreur d'anticipation .",
  "graph": "oalt"
 },
 {
  "id": "8.3.2",
  "title": "Courbe de Phillips",
  "type": "point",
  "formulas": [
   {
    "title": "Courbe de Phillips",
    "tex": "\\frac{\\omega^*}{P_t/P^a_t}=\\frac{1}{1+m}A\\,F'_L(N_t,K)\\;\\Longrightarrow\\;\\pi_t-\\pi^a_t=-\\alpha\\times(u_t-u_n)",
    "intuition": "Quand le chômage est inférieur à son niveau structurel, l'inflation est supérieure à celle qui était prévue. Quand le chômage est supérieur, l'inflation est plus faible que prévu. α mesure l'intensité de ce lien.",
    "vars": [
     [
      "\\pi_t",
      "inflation réalisée"
     ],
     [
      "\\pi^a_t",
      "inflation anticipée"
     ],
     [
      "\\pi_t-\\pi^a_t",
      "inflation « surprise »"
     ],
     [
      "u_t-u_n",
      "écart entre chômage réalisé et chômage structurel"
     ],
     [
      "\\alpha",
      "sensibilité de l'inflation surprise au chômage (> 0)"
     ]
    ],
    "effects": [
     "↓ u_t (en dessous de u_n) ⇒ ↑ π_t − π^a_t (inflation surprise positive).",
     "↑ u_t (au-dessus de u_n) ⇒ ↓ π_t − π^a_t (inflation inférieure aux prévisions).",
     "↑ α ⇒ une même baisse du chômage génère plus d'inflation surprise."
    ],
    "example": "α = 0,5 ; u_t = 4 % ; u_n = 6 % ⇒ π_t − π^a_t = −0,5 × (4 − 6) = +1 point. Si π^a = 2 %, alors π_t = 3 %."
   },
   {
    "title": "Inflation surprise et écart d'emploi (approximations)",
    "tex": "\\pi_t-\\pi^a_t=\\log\\Big(\\frac{P_t}{P^a_t}\\Big)\\qquad\\text{et}\\qquad u_t-u_n\\approx-(N_t-N_n)",
    "intuition": "Pour de petites variations, l'écart entre l'inflation réalisée et attendue est l'écart (en log) entre le prix réalisé et le prix attendu. Et l'écart de chômage est l'opposé de l'écart d'emploi (en proportion des actifs).",
    "vars": [
     [
      "\\log(P_t/P^a_t)",
      "écart relatif entre prix réalisé et prix attendu"
     ],
     [
      "N_t-N_n",
      "écart d'emploi"
     ]
    ],
    "effects": [
     "P_t > P^a_t ⇔ π_t > π^a_t ; N_t > N_n ⇔ u_t < u_n."
    ],
    "example": "P_t = 102 et P^a_t = 100 ⇒ π_t − π^a_t ≈ ln(1,02) ≈ 2 %."
   },
   {
    "title": "Le coût augmente par la productivité, pas par le salaire",
    "tex": "c_t=\\underbrace{\\frac{W_t}{\\,A\\,F'_L(N_t,K)\\,}}_{\\text{salaire négocié en }t-1,\\;\\text{productivité}\\downarrow}>c^a_t",
    "intuition": "Le salaire est déjà fixé. Si le coût unitaire monte plus que prévu, c'est que la productivité du travail a baissé.",
    "vars": [
     [
      "W_t",
      "salaire négocié en t−1 (prédéterminé)"
     ],
     [
      "A\\,F'_L(N_t,K)",
      "productivité marginale (baisse si N_t ↑)"
     ]
    ],
    "effects": [
     "↑ N_t (au-dessus de N^a_t) ⇒ ↓ F'_L ⇒ ↑ c_t ⇒ ↑ P_t > P^a_t."
    ],
    "example": "W = 40 prévu ; productivité prévue 20 ⇒ c^a = 2. Si on embauche plus et que la productivité marginale tombe à 18, c_t = 40/18 ≈ 2,22 > 2."
   },
   {
    "title": "Les deux composantes de l'inflation réalisée",
    "tex": "\\pi_t=\\underbrace{\\pi^a_t}_{\\text{hausse des coûts salariaux (prédéterminés)}}\\;-\\;\\underbrace{\\alpha\\times(u_t-u_n)}_{\\text{gains de productivité conjoncturels}}",
    "intuition": "L'inflation observée = l'inflation déjà « dans les contrats » (les salaires négociés en tenant compte de l'inflation prévue) + (ou −) un terme qui dépend de la productivité. Quand le chômage est bas, on embauche des gens moins productifs : le coût monte, donc l'inflation aussi.",
    "vars": [
     [
      "\\pi^a_t",
      "part de l'inflation qui vient des salaires déjà négociés"
     ],
     [
      "\\alpha(u_t-u_n)",
      "effet conjoncturel du chômage via la productivité"
     ]
    ],
    "effects": [
     "↑ π^a_t ⇒ ↑ π_t (un pour un).",
     "↓ u_t ⇒ ↑ π_t."
    ],
    "example": "π^a = 2 %, α = 0,5, u_t − u_n = −2 points ⇒ π_t = 2 + 0,5 × 2 = 3 %."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Imaginons une fabrique de meubles qui a promis des salaires fixes pour l'année. Pendant une année très favorable, elle embauche des ouvriers moins expérimentés pour répondre à la demande. Le coût par meuble augmente (moins de productivité), donc elle augmente ses prix : inflation plus élevée que prévue. Ce n'est pas l'inflation qui crée l'emploi, c'est le surplus d'emploi qui crée l'inflation.",
  "graphs": [
   "phillips"
  ],
  "figs": [
   {
    "src": "img/c8-phillips-ws-ps.jpg",
    "caption": "De WS-PS à la courbe de Phillips",
    "note": "WS_t^{CT} est sous WS^{LT} quand Pₜ > Pᵃₜ : l'emploi Nₜ dépasse Nₙ (et inversement)."
   }
  ],
  "proofs": [
   {
    "title": "Pourquoi π_t − π^a_t = log(P_t / P^a_t)",
    "steps": [
     {
      "text": "Définition de l'inflation (variation en log du prix) :",
      "tex": "\\pi_t\\approx\\log P_t-\\log P_{t-1}"
     },
     {
      "text": "Même chose pour l'inflation anticipée (en t−1 on prévoit P^a_t) :",
      "tex": "\\pi^a_t\\approx\\log P^a_t-\\log P_{t-1}"
     },
     {
      "text": "On soustrait :",
      "tex": "\\pi_t-\\pi^a_t=\\log P_t-\\log P^a_t=\\log\\Big(\\frac{P_t}{P^a_t}\\Big)"
     }
    ]
   }
  ],
  "remember": [
   "Phillips : πₜ − πᵃₜ = −α (uₜ − uₙ), avec πₜ − πᵃₜ = log(Pₜ/Pᵃₜ) et uₜ − uₙ ≈ −(Nₜ − Nₙ)/L.",
   "Causalité : emploi > structurel ⇒ productivité ↓ ⇒ coûts ↑ ⇒ inflation surprise.",
   "πₜ = πᵃₜ − α(uₜ − uₙ) : salaires prédéterminés + gains de productivité conjoncturels."
  ],
  "explanation": "**L'emploi conjoncturel (\\(N_t\\)) est obtenu avec WS-PS.** On en déduit la **courbe de Phillips** (cf. cours de BSc 1).\n- **Courbe de Phillips (CP) : inflation surprise et chômage covarient négativement.**\n**Intuition = graphique WS-PS.** Quand \\(P_t>P^a_t\\) (⇔ \\(\\pi_t>\\pi^a_t\\)), la droite **WS\\(_t\\) de court terme** (située à \\(\\omega^*/(P_t/P^a_t)\\)) se trouve **sous** la droite WS de long terme (\\(\\omega^*\\)) : l'intersection avec PS se déplace vers la droite ⇒ **\\(N_t>N_n\\) ⇔ \\(Y_t=AF(N_t,K)>Y_n=AF(N_n,K)\\)**. Dans le cas inverse, \\(P_t<P^a_t\\) ⇔ \\(N_t<N_n\\) ⇔ \\(Y_t<Y_n\\).\n\n**Quelques intuitions : la logique de WS-PS et de la CP peut être trompeuse.**\n- L'idée **n'est pas** que l'emploi réagit à l'inflation surprise.\n- En fait, **le lien causal va dans l'autre sens : un niveau d'emploi supérieur à son niveau structurel va générer de l'inflation surprise.**\n\nPour fixer cette intuition, **supposons que \\(P_t>P^a_t\\)** :\n- Cela signifie qu'à la date \\(t\\), les firmes, pour **maintenir leur marge**, ont dû de manière non anticipée **réajuster à la hausse leur prix** : \\(P_t=(1+m)\\,c_t>P^a_t=(1+m)\\,c^a_t\\).\n- Cela signifie donc que \\(c_t>c^a_t\\) : **les coûts de l'entreprise ont augmenté !** (Puisque les prix sont fixés en fonction des coûts, et que la marge est constante.)\n- Cette hausse non anticipée des coûts **ne peut pas être tirée par le salaire \\(W_t\\)** : celui-ci a été négocié dans le passé en \\((t-1)\\), il n'y a **aucune hausse non attendue des salaires**. C'est donc **l'autre composante du coût (la productivité) qui s'est dégradée de manière non anticipée** :\n- **Comment expliquer que la productivité a baissé ?** Cela signifie que l'emploi \\(N_t\\) est **plus élevé** que ce qui avait été anticipé (chômage plus faible qu'anticipé). La courbe de Phillips capture les **2 composantes de l'inflation réalisée** :",
  "short": "L'emploi conjoncturel () est obtenu avec WS-PS.",
  "graph": "phillips"
 },
 {
  "id": "8.3.3",
  "title": "Offre agrégée de court terme (OACT)",
  "type": "point",
  "formulas": [
   {
    "title": "OACT",
    "tex": "\\pi_t-\\pi^a_t=\\lambda\\times(Y^s_t-Y_n)",
    "intuition": "Quand la production dépasse le niveau structurel (output gap positif), l'inflation dépasse celle qui était prévue. Quand la production est inférieure, l'inflation est plus faible que prévue.",
    "vars": [
     [
      "\\pi_t",
      "inflation réalisée"
     ],
     [
      "\\pi^a_t",
      "inflation anticipée (fixée en t−1)"
     ],
     [
      "\\lambda",
      "pente de l'OACT (λ > 0)"
     ],
     [
      "Y^s_t-Y_n",
      "output gap"
     ]
    ],
    "effects": [
     "↑ output gap ⇒ ↑ π_t (pour π^a_t donné).",
     "↑ π^a_t ⇒ OACT se déplace vers le haut (même Y, plus d'inflation).",
     "↑ λ ⇒ OACT plus pentue (l'inflation réagit plus à l'output gap)."
    ],
    "example": "λ = 0,005 ; π^a = 2 % ; Y_t − Y_n = +2 (chômage 2 points sous uₙ, L = 100) ⇒ π_t − π^a = 0,005 × 2 = 0,01 = 1 point ⇒ π_t = 3 %."
   },
   {
    "title": "Loi d'Okun",
    "tex": "(Y^s_t-Y_n)=-L\\times(u_t-u_n)",
    "intuition": "Quand la production dépasse son niveau structurel, le chômage est inférieur à son niveau structurel (et inversement). L (nombre d'actifs) convertit un écart de taux de chômage en écart de production.",
    "vars": [
     [
      "Y^s_t-Y_n",
      "output gap"
     ],
     [
      "u_t-u_n",
      "écart de chômage"
     ],
     [
      "L",
      "nombre d'actifs"
     ]
    ],
    "effects": [
     "↑ Y^s_t − Y_n ⇒ ↓ u_t − u_n.",
     "↑ L ⇒ le même écart de chômage correspond à un écart de PIB plus grand."
    ],
    "example": "L = 100 ; u_t − u_n = −2 points = −0,02 ⇒ output gap = −100 × (−0,02) = +2."
   },
   {
    "title": "Pente de l'OACT",
    "tex": "\\lambda=\\frac{\\alpha}{L}",
    "intuition": "La pente de l'OACT (en output gap) vient de la sensibilité de la courbe de Phillips (en chômage) divisée par le nombre d'actifs.",
    "vars": [
     [
      "\\lambda",
      "pente de l'OACT"
     ],
     [
      "\\alpha",
      "pente de la courbe de Phillips"
     ],
     [
      "L",
      "nombre d'actifs"
     ]
    ],
    "effects": [
     "↑ α ⇒ ↑ λ.",
     "↑ L ⇒ ↓ λ (un point de PIB représente alors une plus petite fraction du marché du travail)."
    ],
    "example": "α = 0,5 et L = 100 ⇒ λ = 0,5/100 = 0,005. Un output gap de +2 (le chômage baisse de 2 points) donne +0,005 × 2 = +0,01, soit 1 point d'inflation surprise : on retrouve bien α × 0,02 = 0,01 de la courbe de Phillips."
   }
  ],
  "steps": [],
  "warning": "Dans OACT : πₜ = πᵃₜ + λ(Yˢₜ − Yₙ), le terme πᵃₜ est fixé à l'avance (en t−1) et Yₙ est fixé par les fondamentaux (WS-PS). Seul Yˢₜ est « libre » : il lie πₜ et Yˢₜ.",
  "example": "Si tout le monde s'attend à 3 % d'inflation, les syndicats demandent des salaires 3 % plus élevés ; les entreprises répercutent ces coûts dans leurs prix : l'inflation atteint 3 % même avec une production normale (Y = Yₙ). Les anticipations s'auto-réalisent.",
  "graphs": [
   "oact",
   "okun"
  ],
  "figs": [
   {
    "src": "img/c8-oact.jpg",
    "caption": "OACT pour π^a = 2 % et π^a = 3 %",
    "note": "Les deux droites sont parallèles (pente λ) et passent par (Yₙ, π^a). Si π^a augmente, toute la droite se déplace vers le haut ; Yₙ ne bouge pas."
   }
  ],
  "proofs": [
   {
    "title": "Démonstration : λ = α / L (la courbe de Phillips et l'OACT sont le même objet)",
    "steps": [
     {
      "text": "Courbe de Phillips :",
      "tex": "\\pi_t=\\pi^a_t-\\alpha\\,(u_t-u_n)"
     },
     {
      "text": "OACT :",
      "tex": "\\pi_t=\\pi^a_t+\\lambda\\,(Y^s_t-Y_n)"
     },
     {
      "text": "Loi d'Okun :",
      "tex": "Y^s_t-Y_n=-L\\,(u_t-u_n)"
     },
     {
      "text": "On remplace l'output gap dans l'OACT :",
      "tex": "\\pi_t=\\pi^a_t-\\lambda L\\,(u_t-u_n)"
     },
     {
      "text": "On identifie avec la courbe de Phillips (même coefficient devant u_t − u_n) :",
      "tex": "-\\alpha=-\\lambda L\\;\\Longrightarrow\\;\\lambda=\\frac{\\alpha}{L}"
     }
    ]
   }
  ],
  "remember": [
   "OACT : πₜ = πᵃₜ + λ (Yˢₜ − Yₙ) ; croissante, ancrée sur πᵃₜ, passe par (Yₙ, πᵃₜ).",
   "Okun : (Yˢₜ − Yₙ) = −L (uₜ − uₙ) ; λ = α / L.",
   "↑ πᵃₜ ⇒ OACT monte ; Yₙ ne bouge pas."
  ],
  "explanation": "**L'OACT correspond à la courbe de Phillips exprimée dans une métrique différente : celle de l'output gap.**\n- **Si l'output gap est positif, les entreprises produisent plus qu'au structurel (et vice versa).** *(NB : le PDF écrit « moins » par erreur ; c'est bien « plus » : output gap > 0 signifie Yˢₜ > Yₙ.)*\n- **Une variation positive de l'output gap correspond à une variation négative du taux de chômage par rapport à son niveau structurel ⇒ loi d'Okun.**\n- **L'OACT est une relation linéaire croissante dans le plan \\((Y_t,\\pi_t)\\) des biens et des services.** Elle est représentée pour 2 niveaux différents d'anticipations d'inflation : \\(\\pi^a_t=2\\,\\%\\) et \\(\\pi^a_t=3\\,\\%\\). **\\(Y_n\\) est déterminé grâce à l'équilibre structurel du marché du travail ; il ne bouge pas quand \\(\\pi^a_t\\) augmente.** La pente vaut \\(\\lambda\\).\n- Si \\(\\pi^a_t\\) augmente, **les salaires sont négociés à la hausse** → les coûts augmentent → les prix de vente augmentent → **l'inflation augmente** !\n- **L'équilibre macro (OA avec DA) de 2026 dépendra des prévisions faites en 2025 !** → important de faire de bonnes prévisions.",
  "short": "L'OACT correspond à la courbe de Phillips exprimée dans une métrique différente :",
  "graph": "oact"
 },
 {
  "id": "8.3.4",
  "title": "Les anticipations des marchés",
  "type": "point",
  "formulas": [
   {
    "title": "Les trois types d'anticipations",
    "tex": "\\text{(1) }\\pi^a_t=\\pi_t\\qquad\\text{(2) }\\pi^a_t\\neq\\pi_t\\ (\\text{bon modèle, mauvaise information})\\qquad\\text{(3) }\\pi^a_t=\\pi_{t-1}",
    "intuition": "(1) Les prévisionnistes comprennent le système et savent tout : ils ne se trompent pas. (2) Ils comprennent le système mais ne savent pas tout ce qui va se passer en t : ils se trompent. (3) Ils se contentent de supposer que demain ressemblera à hier.",
    "vars": [
     [
      "\\pi^a_t",
      "inflation anticipée pour t (faite en t−1)"
     ],
     [
      "\\pi_t",
      "inflation réalisée en t"
     ],
     [
      "\\pi_{t-1}",
      "inflation de la période précédente"
     ]
    ],
    "effects": [
     "Cas (1) : OACT passe toujours par l'équilibre ⇒ pas d'effet réel des chocs anticipés.",
     "Cas (2) : erreurs à l'annonce d'un choc non anticipé, corrigées à la période suivante.",
     "Cas (3) : erreurs corrigées progressivement (ajustement plus lent)."
    ],
    "example": "Un choc de demande fait passer l'inflation de 2 % à 4 %. Cas 1 : on prévoyait 4 % dès le départ. Cas 2 : on prévoyait 2 % puis, informé, 4 %. Cas 3 : on prévoit 2 %, puis 2,7 %, puis 3,2 %…"
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Cas 1 : le météorologue sait qu'il va pleuvoir et le dit. Cas 2 : il utilise le bon modèle mais n'avait pas reçu les données du jour. Cas 3 : il dit simplement « il fera le même temps qu'hier ».",
  "graphs": [
   "oact"
  ],
  "figs": [],
  "proofs": [],
  "remember": [
   "Eₜ = OACTₜ ∩ DA dépend des anticipations.",
   "3 cas : (1) rationnels et informés : πᵃ = π ; (2) rationnels mais mal informés : πᵃ ≠ π ; (3) adaptatives : πᵃₜ = πₜ₋₁."
  ],
  "explanation": "- **L'OACT vient s'ancrer sur les anticipations d'inflation faites par les marchés.**\n- L'équilibre macro (observé dans les données), **\\(E_t=OACT_t\\cap DA\\)**, **dépendra des anticipations !** → essentiel de comprendre comment se forment les anticipations ⇒ concepts de **rationalité** et d'**ensemble d'informations**.\n- Il y aura des **erreurs d'anticipation** lorsque les prévisionnistes **n'ont pas toute l'information** sur les fondamentaux macro **ou** lorsqu'ils **n'utilisent pas la bonne représentation du système économique** (mauvais modèle prédictif).\n- Les anticipations résultent des **prévisions économétriques** faites par des agents sophistiqués (services économiques des banques, des entreprises, du FMI, de la BCE, de l'OCDE…).\n- On dit que les prévisionnistes sont **rationnels** lorsqu'ils **comprennent le fonctionnement de l'économie** ; ils ont le **bon modèle prédictif**.\n\n**Dans ce cours, nous discuterons souvent de 3 cas :**\n1. **Agents rationnels et parfaitement informés.** Ils ne commettent aucune erreur systématique d'anticipation : \\(\\pi^a_t=\\pi_t\\).\n2. **Agents rationnels mais imparfaitement informés.** Les prévisions sont basées sur le **bon modèle mais sur le mauvais ensemble d'information** : cela génère des erreurs d'anticipation \\(\\pi^a_t\\neq\\pi_t\\).\n3. **Anticipations adaptatives** : les prévisionnistes utilisent **le passé** du système macro-économique pour prédire l'inflation ; par exemple, ils pensent que le régime macroéconomique restera le même entre \\(t-1\\) et \\(t\\) (soit parce qu'ils sont irrationnels ; soit parce qu'ils sont rationnels mais sans information sur ce qui se passera en \\(t\\)) : \\(\\pi^a_t=\\pi_{t-1}\\).\n→ **2 sources d'erreur : mauvaise information et/ou être irrationnel.**",
  "short": "L'OACT vient s'ancrer sur les anticipations d'inflation faites par les marchés.",
  "graph": "oact"
 },
 {
  "id": "8.3.5",
  "title": "Chocs sur les fondamentaux de l'offre",
  "type": "point",
  "formulas": [
   {
    "title": "Choc de productivité A (A₁ > A₀)",
    "tex": "A_1>A_0\\;\\Rightarrow\\;N_n\\uparrow\\;\\Rightarrow\\;Y_n=A_1F(N_n,K)\\uparrow,\\quad OALT\\text{ et }OACT\\to\\text{ droite}",
    "intuition": "Plus de productivité signifie que la courbe PS monte : à salaire réel visé ω* donné, les entreprises peuvent embaucher plus de personnes. Le PIB structurel augmente doublement (plus de productivité et plus d'emploi). Les deux courbes d'offre se déplacent vers la droite.",
    "vars": [
     [
      "A_0,\\;A_1",
      "productivité avant et après le choc"
     ],
     [
      "N_n",
      "emploi structurel"
     ],
     [
      "Y_n",
      "PIB structurel"
     ]
    ],
    "effects": [
     "↑ A ⇒ ↑ PS ⇒ ↑ N_n ⇒ ↓ u_n.",
     "↑ A ⇒ ↑ Y_n : OALT → droite ; OACT → droite (elle passe par (Y_n, π^a))."
    ],
    "example": "Une nouvelle technologie (par ex. un outil d'IA qui fait gagner du temps) augmente A de 2 % : les entreprises peuvent embaucher davantage pour le même coût par unité : Y_n monte plus que de 2 %."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Un nouvel outil permet à chaque ouvrier de produire plus. Les entreprises embauchent plus (pour le même coût par unité produite) : l'emploi et la production d'équilibre augmentent.",
  "graphs": [
   "supply_tfp"
  ],
  "figs": [
   {
    "src": "img/c8-choc-tfp.jpg",
    "caption": "Choc de progrès technique : marché du travail et marché des biens",
    "note": "À gauche : PS monte de A₀ à A₁ ; Nₙ passe de N_{n,0} à N_{n,1}. À droite : OALT et OACT se déplacent vers la droite ; Y_{n,1} = A₁ F(N_{n,1}, K)."
   }
  ],
  "proofs": [],
  "remember": [
   "Choc d'offre sur A ⇒ PS se déplace ⇒ Nₙ et Yₙ changent ⇒ OALT et OACT se déplacent (même sens).",
   "↑ A ⇒ ↑ Nₙ, ↑ Yₙ : déplacement vers la droite."
  ],
  "explanation": "**Rappels fondamentaux de l'offre :** WS-PS et fonction de production \\(Y=A\\,F(K,N)\\).\n\n**Exemple d'un choc sur le progrès technique \\(A\\).** Scénario : augmentation de \\(A_0\\) (en \\(E_0\\)) à \\(A_1\\), en supposant que \\(\\pi^a_t\\) reste inchangé.\n1. La **productivité du travail augmente** ↑.\n2. L'**emploi structurel augmente \\(N_n\\uparrow\\)** (car les entreprises peuvent embaucher plus de personnes tout en restant dans leurs coûts puisque la productivité augmente).\n3. Le **PIB structurel augmente \\(Y_n\\uparrow\\)** ; **OALT et OACT se déplacent vers la droite.**",
  "short": "Rappels fondamentaux de l'offre : WS-PS et fonction de production .",
  "graph": "supply_tfp"
 }
]);
