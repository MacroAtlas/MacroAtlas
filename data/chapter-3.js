window.COURS_DATA = window.COURS_DATA || [];
window.COURS_DATA.push(...[
 {
  "id": "3",
  "title": "Capital physique et capital humain",
  "type": "chapter",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Un pays épargne 20 % de son revenu pour construire des machines. Au début, chaque machine supplémentaire fait beaucoup progresser la production ; plus le pays s'équipe, moins chaque nouvelle machine rapporte. Le pays finit par atteindre un niveau stable de richesse, sauf si la technologie ou l'éducation progresse.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Ce chapitre construit les deux premiers grands modèles de croissance moderne. Le **modèle de Solow** explique la croissance par l'**accumulation de capital physique** (machines, usines) : on épargne, on investit, le capital grandit… mais avec des rendements décroissants. Le **modèle de Lucas** ajoute le **capital humain** (éducation) : parce que l'on peut accumuler à la fois des machines et des compétences, la croissance peut être **soutenable à long terme**.\n\nOn apprend à lire un **diagramme de phase**, à calculer un **état stationnaire**, à analyser l'effet d'un changement d'épargne (**statique comparative**) et à comprendre pourquoi certains pays sont plus riches que d'autres.",
  "short": "Ce chapitre construit les deux premiers grands modèles de croissance moderne.",
  "graph": null
 },
 {
  "id": "3.1",
  "title": "Modèle de Solow",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Le modèle de Solow (« A Contribution to the Theory of Economic Growth », *Quarterly Journal of Economics*, p. 65-94 ; prix Nobel 1987) modélise la **fonction de production** et la **dynamique d'accumulation du capital physique**. Question : permet-il d'expliquer les faits stylisés ? La démarche porte sur les facteurs de production : l'**évolution du capital** (lien dynamique entre le flux d'épargne/investissement et le stock de capital) et l'**évolution de la force de travail** (croissance de la population), d'où l'évolution de la production et du revenu.",
  "short": "Le modèle de Solow (« A Contribution to the Theory of Economic Growth », *Quarterly Journal of Economics*, p.",
  "graph": null
 },
 {
  "id": "3.1.1",
  "title": "Épistémologie",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "La carte du métro de Paris ignore les distances réelles, mais elle répond parfaitement à la question « quelle ligne prendre ? ». Un modèle économique est pareil : il garde seulement ce qui sert à répondre à la question posée.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "« **Tous les modèles sont faux, certains sont utiles** » (George Box).\n- **Bon modèle :** un modèle bien spécifié en fonction de ce qu'il cherche à expliquer.\n- **Modélisation :** on cherche à comprendre le monde en **simplifiant les dimensions les moins utiles**, les moins pertinentes au regard des problèmes étudiés. Métaphore de la **carte** : une carte du métro n'est pas fidèle à la géographie, mais elle est utile pour se déplacer.\n- **Approche hypothético-déductive :**\n  1. Dégager des régularités empiriques.\n  2. Construire un modèle basé sur des hypothèses simplificatrices.\n  3. Dériver les prédictions / implications testables du modèle.\n  4. Confronter ces prédictions aux données / régularités empiriques.\n  5. Conclusion : la ou les hypothèses sont **fausses** (rejetées par les données) ou **non-fausses** (non-rejetées).",
  "short": "« Tous les modèles sont faux, certains sont utiles » (George Box).",
  "graph": null
 },
 {
  "id": "3.1.2",
  "title": "Analyse guidée par les faits stylisés",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Si les salaires représentent environ 2/3 du PIB, alors les profits du capital en représentent 1/3, que l'économie soit pauvre ou riche, au 20e siècle comme aujourd'hui. Le modèle de Solow est construit pour reproduire cette stabilité.",
  "graphs": [],
  "figs": [
   {
    "src": "img/c3-part-travail.jpg",
    "caption": "Part du travail dans le revenu aux USA",
    "note": "Elle a tendanciellement légèrement baissé mais reste stable autour de 0,6 à 0,7 (2/3)."
   },
   {
    "src": "img/c3-pib-us.jpg",
    "caption": "Log du PIB US réel par tête (dollars de 2009)",
    "note": "Très stable : 2,0 % par an."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "**Faits stylisés 1-4 :** il existe des écarts de niveaux de PIB/tête (1), des variations des taux de croissance entre pays (2) et dans le temps (3), donc des positions variables dans la distribution des PIB/tête (4).\n\n**Fait stylisé 5 :** au cours du 20e siècle aux USA (et dans plusieurs pays développés) :\n1. **Le rendement réel du capital**, \\(r\\), n'a pas de tendance croissante ou décroissante.\n2. **Les parts des facteurs de production dans le revenu** (\\(rK/Y\\), \\(wL/Y\\)) n'ont pas de tendance particulière → environ **2/3 du revenu agrégé est redistribué au travailleur**, valeur stable dans le temps et entre pays.\n3. **Le taux de croissance moyen du produit par tête** a été positif et relativement constant (≈ 2 % par an aux USA).\n\nUn bon modèle de croissance doit donc reproduire : un rendement du capital stable, des parts de revenu stables, et une croissance du PIB par tête positive et régulière.",
  "short": "Faits stylisés 1-4 : il existe des écarts de niveaux de PIB/tête (1), des variations des taux de croissance entre pays (2) et dans le temps (3), donc des positions variables dans la distribution des PIB/tête (4).",
  "graph": null
 },
 {
  "id": "3.1.3",
  "title": "Hypothèses : un modèle très simple",
  "type": "point",
  "formulas": [
   {
    "title": "Consommation et épargne",
    "tex": "C_t=c\\times Y_t\\quad\\Rightarrow\\quad S_t\\equiv Y_t-C_t=(1-c)\\times Y_t=s\\,Y_t",
    "intuition": "Les ménages consomment toujours la même fraction c de leur revenu et épargnent le reste (s = 1 − c).",
    "vars": [
     [
      "C_t",
      "consommation"
     ],
     [
      "c",
      "propension marginale à consommer (constante, ~0,9 dans la vraie vie)"
     ],
     [
      "S_t",
      "épargne"
     ],
     [
      "s",
      "taux d'épargne = 1 − c (constant, ~0,1)"
     ]
    ],
    "effects": [
     "↑ s (↓ c) ⇒ ↑ épargne S_t ⇒ ↑ investissement I_t = S_t ⇒ plus de capital accumulé.",
     "↑ Y_t (à s donné) ⇒ ↑ S_t : un pays plus riche épargne davantage en valeur absolue."
    ],
    "example": "Y = 1 000, c = 0,9 : C = 900, S = 100 (s = 0,1). Si s passe à 0,2 : C = 800, S = 200."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Chaque ménage met automatiquement de côté 10 % de chaque salaire, sans réfléchir : c'est cela, un taux d'épargne constant.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Les hypothèses du modèle sont volontairement simples :\n- **Les pays produisent un seul bien homogène** (\\(Y\\)).\n- **Pas de commerce international** ni de flux de capitaux internationaux : chaque pays utilise sa propre épargne pour financer sa croissance : **I = S** (économie fermée).\n- **La technologie est exogène** (pas de R&D) : elle évolue à un rythme donné de l'extérieur.\n- **Des consommateurs aux comportements « automatiques » : pas d'optimisation.** Propension marginale à consommer constante (\\(c\\)) et donc taux d'épargne constant (\\(s\\)), comme dans le modèle IS/LM. Note : \\((1-c)\\equiv s\\) ; dans la vraie vie, \\(c\\approx0{,}9\\) donc \\(s\\approx0{,}1\\).\n- **Les firmes optimisent** les facteurs de production en **concurrence pure et parfaite**.",
  "short": "Les hypothèses du modèle sont volontairement simples :",
  "graph": null
 },
 {
  "id": "3.1.4",
  "title": "Firmes et fonction de production",
  "type": "point",
  "formulas": [
   {
    "title": "Fonction de production Cobb-Douglas",
    "tex": "Y_t=F(K_t,A_tL_t)=K_t^{\\alpha}\\,(A_tL_t)^{1-\\alpha}",
    "intuition": "La production vient du capital et du travail « efficace » (nombre de travailleurs × leur productivité). \\(\\alpha\\) mesure l'importance du capital.",
    "vars": [
     [
      "Y_t",
      "production (PIB)"
     ],
     [
      "K_t",
      "stock de capital physique"
     ],
     [
      "A_t",
      "productivité (progrès technique)"
     ],
     [
      "L_t",
      "nombre de travailleurs"
     ],
     [
      "\\alpha",
      "part du capital dans le revenu (≈ 1/3), 0 < α < 1"
     ]
    ],
    "effects": [
     "↑ K_t ⇒ ↑ Y_t (mais de moins en moins vite, car α < 1).",
     "↑ L_t ⇒ ↑ Y_t.",
     "↑ A_t ⇒ ↑ Y_t : chaque travailleur produit plus.",
     "Si K_t et L_t doublent, Y_t double (rendements d'échelle constants)."
    ],
    "example": ""
   },
   {
    "title": "Rémunération du capital (rendement réel)",
    "tex": "\\alpha\\,\\frac{P_tY_t}{K_t}=r_t\\;\\Rightarrow\\;\\alpha\\,\\frac{Y_t}{K_t}=r_t\\qquad\\text{donc}\\qquad\\alpha=\\frac{r_tK_t}{P_tY_t}",
    "intuition": "Le capital est payé à sa productivité marginale. α est la part des revenus du capital dans le PIB nominal (≈ 1/3).",
    "vars": [
     [
      "r_t",
      "rendement réel du capital"
     ],
     [
      "P_t",
      "prix du bien (normalisé à 1)"
     ],
     [
      "\\alpha",
      "part du capital dans la valeur ajoutée"
     ]
    ],
    "effects": [
     "↑ Y_t/K_t (production par unité de capital) ⇒ ↑ r_t : un capital rare rapporte plus.",
     "↑ K_t (Y_t fixé) ⇒ ↓ r_t : à mesure que l'on accumule, le rendement baisse."
    ],
    "example": ""
   },
   {
    "title": "Rémunération du travail (salaire réel)",
    "tex": "(1-\\alpha)\\,\\frac{P_tY_t}{L_t}=w_t\\;\\Rightarrow\\;(1-\\alpha)\\,\\frac{Y_t}{L_t}=w_t\\qquad\\text{donc}\\qquad 1-\\alpha=\\frac{w_tL_t}{P_tY_t}",
    "intuition": "Le travail est payé à sa productivité marginale. 1 − α est la part des salaires dans le PIB nominal (≈ 2/3).",
    "vars": [
     [
      "w_t",
      "salaire réel"
     ],
     [
      "Y_t/L_t",
      "production par travailleur"
     ],
     [
      "1-\\alpha",
      "part du travail dans la valeur ajoutée"
     ]
    ],
    "effects": [
     "↑ Y_t/L_t (productivité du travail) ⇒ ↑ w_t : les salaires suivent la productivité."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Une boulangerie fait 100 000 de chiffre d'affaires par an. Si le Cobb-Douglas est vrai avec α = 1/3, environ 33 000 rémunèrent les fours (le capital) et 67 000 les boulangers (le travail).",
  "graphs": [
   "solow_production"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "C'est une **forme réduite** qui capture le comportement agrégé des firmes.\n\n**Fonction de production :** \\(Y_t = F(K_t, A_tL_t)=K_t^{\\alpha}(A_tL_t)^{1-\\alpha}\\), où :\n- \\(Y_t\\) : production (PIB) ;\n- \\(K_t\\) : stock de capital physique ;\n- \\(A_t\\) : PTF (= progrès technique = productivité totale des facteurs) ;\n- \\(L_t\\) (~ \\(pop_t\\)) : travailleurs (= population ; attention, toute la population ne travaille pas).\n\n→ Écrit ainsi, le progrès technique est « **labor augmenting** » : il n'affecte que la productivité du travail (un travailleur avec un meilleur outillage compte comme plusieurs « travailleurs efficaces »).\n\n**Rendements d'échelle constants** par rapport à \\(K_t\\) et \\(L_t\\) (si \\(K_t\\) × 3 et \\(L_t\\) × 3 → \\(Y_t\\) × 3) :\n- **Maths :** homogénéité de degré 1.\n- **Interprétation :** l'économie est « **duplicable** » : le doublement des ressources double la production (= les limites planétaires ne sont pas contraignantes) → pas d'effet lié à la taille (on est au 19e siècle, donc pas encore de question de limite planétaire).\n\n**Concurrence pure et parfaite** (= « intense ») : le prix de marché de \\(Y_t\\) est pris comme donné par les entreprises (et normalisé à 1 sans perte de généralité). Chaque firme maximise son profit : \\(\\max_{K_t,L_t}\\;P_tK_t^{\\alpha}(A_tL_t)^{1-\\alpha}-w_tL_t-r_tK_t\\). En annulant les dérivées, on trouve que **chaque facteur est payé à sa productivité marginale** :\n- Le capital reçoit \\(r_t = \\alpha Y_t/K_t\\) (\\(r_t\\) = **rendement réel du capital**) : \\(\\alpha\\) est la **part du capital dans la valeur ajoutée** (≈ 1/3).\n- Le travail reçoit \\(w_t=(1-\\alpha)Y_t/L_t\\) : \\(1-\\alpha\\) est la **part du travail dans la valeur ajoutée** (≈ 2/3 dans les économies modernes).",
  "short": "C'est une forme réduite qui capture le comportement agrégé des firmes.",
  "graph": "solow_production"
 },
 {
  "id": "3.1.5",
  "title": "Rendement du Capital décroissant",
  "type": "point",
  "formulas": [
   {
    "title": "Production par travailleur",
    "tex": "y_t=\\frac{Y_t}{L_t}=\\frac{K_t^{\\alpha}(A_tL_t)^{1-\\alpha}}{L_t}=K_t^{\\alpha}A_t^{1-\\alpha}L_t^{-\\alpha}=A_t^{1-\\alpha}\\left(\\frac{K_t}{L_t}\\right)^{\\alpha}=A_t^{1-\\alpha}k_t^{\\alpha}",
    "intuition": "La production par travailleur dépend du capital par travailleur, avec un exposant α < 1 : chaque machine supplémentaire rapporte moins que la précédente.",
    "vars": [
     [
      "y_t",
      "production par travailleur"
     ],
     [
      "k_t",
      "capital par travailleur K_t/L_t"
     ],
     [
      "A_t",
      "productivité"
     ],
     [
      "\\alpha",
      "élasticité de la production au capital (0 < α < 1)"
     ]
    ],
    "effects": [
     "↑ k_t ⇒ ↑ y_t mais de moins en moins vite (courbe concave).",
     "↑ A_t ⇒ la courbe y(k) se déplace vers le haut : le progrès technique compense les rendements décroissants.",
     "↑ α ⇒ courbe moins concave (le capital pèse plus dans la production)."
    ],
    "example": "α = 1/3 : doubler k multiplie y par 2^{1/3} ≈ 1,26 seulement (+26 %)."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Le 1er ordinateur d'un bureau double la productivité ; le 20e ne change presque rien. C'est pourquoi un pays qui accumule seulement des machines finit par plafonner.",
  "graphs": [
   "solow_decreasing"
  ],
  "figs": [
   {
    "src": "img/c3-rendement-capital.jpg",
    "caption": "Rendement décroissant du capital et progrès technique (ΔA)",
    "note": "À droite, à ΔK = 1 donné, le gain de production Δy est petit (rendements décroissants) ; une hausse de A déplace toute la courbe vers le haut : le progrès technique vient compenser la baisse de productivité du capital."
   }
  ],
  "proofs": [
   {
    "title": "Production par travailleur",
    "steps": [
     {
      "text": "On divise la fonction de production par L_t :",
      "tex": "y_t=\\frac{Y_t}{L_t}=\\frac{K_t^{\\alpha}(A_tL_t)^{1-\\alpha}}{L_t}"
     },
     {
      "text": "On sépare les puissances de L_t :",
      "tex": "=K_t^{\\alpha}A_t^{1-\\alpha}L_t^{-\\alpha}"
     },
     {
      "text": "On regroupe K_t et L_t :",
      "tex": "=A_t^{1-\\alpha}\\left(\\frac{K_t}{L_t}\\right)^{\\alpha}=A_t^{1-\\alpha}\\,k_t^{\\alpha}"
     }
    ]
   }
  ],
  "remember": [],
  "explanation": "**Production par travailleur :** en divisant la fonction de production par \\(L_t\\), on obtient une fonction du **capital par travailleur** \\(k_t=K_t/L_t\\).\n\nPour \\(A_t\\) donné, la **productivité marginale de \\(k_t\\) est décroissante** :\n- Les **premières unités de \\(k\\)** ont un rendement très élevé en termes de PIB/hab. Exemple : la reconstruction d'usines après une guerre ou une catastrophe naturelle.\n- Lorsque le **stock de capital est déjà élevé**, les unités additionnelles ont un retour plus faible → **l'accumulation de capital physique seule ne peut pas soutenir la croissance de long terme** (au-delà de ≈ 25 ans).\n- **L'accumulation d'idées et de connaissances** est nécessaire pour maintenir une croissance soutenue.\n\nSur le graphique du cours (\\(y_t\\) en fonction de \\(k_t\\)) : une unité de capital de plus (\\(\\Delta k=1\\)) donne un grand \\(\\Delta y_t\\) quand \\(k\\) est faible (Allemagne 1945) et un petit \\(\\Delta y_t\\) quand \\(k\\) est élevé (Allemagne 2025). **Le progrès technique** (\\(\\Delta^{+}A\\)) **déplace la courbe vers le haut** et vient **compenser la baisse de productivité du capital**.",
  "short": "Production par travailleur : en divisant la fonction de production par , on obtient une fonction du capital par travailleur .",
  "graph": "solow_decreasing"
 },
 {
  "id": "3.1.6",
  "title": "Comportement, population et technologie",
  "type": "point",
  "formulas": [
   {
    "title": "Population et technologie exogènes",
    "tex": "L_{t+1}=(1+n)L_t\\;\\Rightarrow\\;L_t=L_0(1+n)^t\\qquad\\qquad A_{t+1}=(1+g)A_t\\;\\Rightarrow\\;A_t=A_0(1+g)^t",
    "intuition": "La population croît au taux n et la technologie au taux g, sans que le modèle explique pourquoi.",
    "vars": [
     [
      "n",
      "taux de croissance de la population"
     ],
     [
      "g",
      "taux de croissance de la technologie (PTF)"
     ],
     [
      "L_0, A_0",
      "valeurs initiales"
     ]
    ],
    "effects": [
     "↑ n ⇒ ↑ L_t : plus de travailleurs, mais le capital par travailleur se dilue.",
     "↑ g ⇒ ↑ A_t : chaque travailleur devient plus productif, ce qui fait croître le revenu par tête à long terme."
    ],
    "example": "n = 1 % et g = 2 % ⇒ le travail efficace A_tL_t croît d'environ 3 % par an."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Chaque année, 1 % de travailleurs en plus (n) et des outils 2 % plus efficaces (g) : au total, 3 % de « travail efficace » en plus.",
  "graphs": [
   "solow_exogenous"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Le modèle fixe trois règles simples, toutes exogènes :\n- **Règle exogène d'arbitrage entre épargne et consommation :** \\(C_t=cY_t\\) → \\(S_t=(1-c)Y_t=sY_t\\).\n- **Taux d'obsolescence du capital \\(\\delta\\) :** une fraction \\(\\delta\\) du capital disparaît à chaque période (usure, obsolescence).\n- **Démographie exogène :** le taux de croissance de la population est fixé à \\(n\\) : \\(L_{t+1}=(1+n)L_t\\) avec \\(n>0\\) → \\(L_t=L_0(1+n)^t\\).\n- **Nature du progrès technique (PT) :** on suppose un **taux de croissance \\(g\\) exogène de la PTF**. Solow parle de « **manne céleste** » (le progrès technique tombe du ciel). Cf. chapitre 4 pour l'expliquer. \\(A_{t+1}=(1+g)A_t\\) avec \\(g>0\\) → \\(A_t=A_0(1+g)^t\\).",
  "short": "Le modèle fixe trois règles simples, toutes exogènes :",
  "graph": "solow_exogenous"
 },
 {
  "id": "3.1.7",
  "title": "Équations fondamentales et techniques de résolution",
  "type": "point",
  "formulas": [
   {
    "title": "Accumulation du capital physique",
    "tex": "K_{t+1}=(1-\\delta)K_t+sY_t",
    "intuition": "Le capital de demain = ce qui reste du capital d'aujourd'hui (après usure) + l'investissement (= épargne).",
    "vars": [
     [
      "K_{t+1}",
      "capital de la période suivante"
     ],
     [
      "\\delta",
      "taux d'obsolescence / dépréciation (part de capital qui disparaît)"
     ],
     [
      "sY_t",
      "épargne = investissement I_t"
     ]
    ],
    "effects": [
     "↑ s ⇒ ↑ K_{t+1} (plus d'investissement).",
     "↑ \\(\\delta\\) ⇒ ↓ \\(K_{t+1}\\) (plus de capital qui disparaît).",
     "↑ Y_t ⇒ ↑ K_{t+1} (plus de revenu à épargner)."
    ],
    "example": "K = 1 000, δ = 5 %, s = 20 %, Y = 400 : K' = 950 + 80 = 1 030."
   },
   {
    "title": "Variables en grandeur par unité de travail efficace",
    "tex": "\\widetilde y_t\\equiv\\frac{Y_t}{A_tL_t}=\\frac{y_t}{A_t},\\qquad\\widetilde c_t\\equiv\\frac{C_t}{A_tL_t}=\\frac{c_t}{A_t},\\qquad\\widetilde k_t\\equiv\\frac{K_t}{A_tL_t}=\\frac{k_t}{A_t}",
    "intuition": "On divise tout par le travail efficace A_tL_t pour obtenir des variables qui, à long terme, ne croissent plus (stationnaires).",
    "vars": [
     [
      "\\widetilde y_t, \\widetilde c_t, \\widetilde k_t",
      "production, consommation et capital par unité de travail efficace"
     ],
     [
      "A_tL_t",
      "travail efficace (nombre de travailleurs × productivité)"
     ]
    ],
    "effects": [
     "Si le capital K_t croît moins vite que A_tL_t ⇒ k̃ baisse (dilution) ; s'il croît plus vite ⇒ k̃ augmente."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "On compare des PIB en « euros par habitant » plutôt qu'en milliards, pour éviter que la taille du pays ne brouille la comparaison. Ici, on corrige en plus de la productivité.",
  "graphs": [
   "solow_exogenous"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "**Les deux équations fondamentales** du modèle sont :\n1. **Fonction de production :** \\(Y_t=K_t^{\\alpha}(A_tL_t)^{1-\\alpha}\\).\n2. **Accumulation du capital physique :** \\(K_{t+1}=(1-\\delta)K_t+sY_t\\). Le premier terme est la **partie qui reste** après obsolescence ; le second est l'**investissement** (\\(I_t = S_t\\)).\n\n**Technique de résolution :** le modèle a des variables qui croissent sans cesse (\\(K\\), \\(Y\\), \\(A\\), \\(L\\)). Pour pouvoir le résoudre, on **recale les variables** en les exprimant en **grandeur par unité de travail efficace** (forme « intensive »), c'est-à-dire en divisant par \\(A_tL_t\\), « dans l'espoir de **stationnariser** le modèle dynamique ».\n\nLes étapes :\n1. On exprime le modèle en forme intensive.\n2. On résout l'**équilibre stationnaire de long terme** → concept de **sentier de croissance équilibrée (SCE)**.\n3. On résout pour les **trajectoires hors état stationnaire**.",
  "short": "Les deux équations fondamentales du modèle sont :",
  "graph": "solow_exogenous"
 },
 {
  "id": "3.1.8",
  "title": "Les deux équations fondamentales en forme intensive",
  "type": "point",
  "formulas": [
   {
    "title": "Production en forme intensive",
    "tex": "\\widetilde y_t=\\widetilde k_t^{\\alpha}",
    "intuition": "La production par unité de travail efficace augmente avec le capital par unité de travail efficace, mais de moins en moins vite (α < 1).",
    "vars": [
     [
      "\\widetilde y_t",
      "production par unité de travail efficace"
     ],
     [
      "\\widetilde k_t",
      "capital par unité de travail efficace"
     ],
     [
      "\\alpha",
      "élasticité de la production au capital"
     ]
    ],
    "effects": [
     "↑ k̃_t ⇒ ↑ ỹ_t (concave).",
     "↑ α ⇒ ỹ plus élevée pour k̃ > 1 (le capital compte plus)."
    ],
    "example": ""
   },
   {
    "title": "Accumulation du capital par unité de travail efficace",
    "tex": "\\widetilde k_{t+1}=\\frac{(1-\\delta)\\,\\widetilde k_t}{(1+g)(1+n)}+\\frac{s\\,\\widetilde k_t^{\\alpha}}{(1+g)(1+n)}",
    "intuition": "Le capital de demain par unité de travail efficace = (capital non usé + épargne) divisé par la croissance du travail efficace (dilution).",
    "vars": [
     [
      "(1-\\delta)\\widetilde k_t",
      "capital qui reste après obsolescence"
     ],
     [
      "s\\widetilde k_t^{\\alpha}",
      "épargne (investissement)"
     ],
     [
      "(1+g)(1+n)",
      "facteur de dilution : le travail efficace augmente à ce rythme"
     ]
    ],
    "effects": [
     "↑ s ⇒ ↑ k̃_{t+1} (plus d'investissement).",
     "↑ δ ⇒ ↓ k̃_{t+1} (plus d'usure).",
     "↑ n ou ↑ g ⇒ ↓ k̃_{t+1} (le capital doit se partager entre plus de travail efficace)."
    ],
    "example": "α = 1/3, s = 0,2, δ = 0,05, n = 0,01, g = 0,02, k̃_t = 1 : k̃_{t+1} = (0,95 + 0,2)/(1,02×1,01) = 1,15/1,0302 ≈ 1,116."
   },
   {
    "title": "Loi de mouvement du capital intensif",
    "tex": "\\widetilde k_{t+1}-\\widetilde k_t=\\frac{s\\,\\widetilde k_t^{\\alpha}}{(1+n)(1+g)}-\\frac{n+g+\\delta}{(1+n)(1+g)}\\,\\widetilde k_t\\qquad\\text{(en posant }n\\times g\\approx0\\text{)}",
    "intuition": "Le capital intensif augmente quand l'épargne s·k̃^α dépasse ce qu'il faut pour compenser l'usure et la dilution, (n+g+δ)·k̃.",
    "vars": [
     [
      "\\Delta\\widetilde k_t=\\widetilde k_{t+1}-\\widetilde k_t",
      "variation du capital par unité de travail efficace"
     ],
     [
      "s\\widetilde k_t^{\\alpha}",
      "investissement (épargne)"
     ],
     [
      "(n+g+\\delta)\\widetilde k_t",
      "investissement « de remplacement » (usure δ + dilution par n et g)"
     ]
    ],
    "effects": [
     "↑ s ⇒ ↑ Δk̃_t (plus d'accumulation).",
     "↑ n, ↑ g ou ↑ δ ⇒ ↓ Δk̃_t.",
     "Δk̃_t > 0 si s·k̃^α > (n+g+δ)·k̃ (le capital s'accumule) ; Δk̃_t < 0 dans le cas inverse."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Remplir une baignoire (épargne) avec une fuite (usure δ) tandis que la baignoire s'agrandit (n, g) : le niveau monte tant que le robinet remplit plus vite que ce qui fuit et que ce qui « dilue ».",
  "graphs": [
   "solow_phase"
  ],
  "figs": [],
  "proofs": [
   {
    "title": "Calcul de l'accumulation en forme intensive (à savoir refaire)",
    "steps": [
     {
      "text": "On part de l'accumulation du capital :",
      "tex": "K_{t+1}=(1-\\delta)K_t+sY_t"
     },
     {
      "text": "On divise par A_tL_t :",
      "tex": "\\frac{K_{t+1}}{A_tL_t}=(1-\\delta)\\widetilde k_t+s\\widetilde y_t"
     },
     {
      "text": "Le terme de gauche s'écrit avec k̃_{t+1} : on multiplie et on divise par A_{t+1}L_{t+1}. Comme A_{t+1}L_{t+1}=(1+g)(1+n)A_tL_t :",
      "tex": "\\frac{K_{t+1}}{A_tL_t}=\\frac{K_{t+1}}{A_{t+1}L_{t+1}}\\cdot\\frac{A_{t+1}L_{t+1}}{A_tL_t}=(1+g)(1+n)\\,\\widetilde k_{t+1}"
     },
     {
      "text": "On remplace :",
      "tex": "(1+g)(1+n)\\,\\widetilde k_{t+1}=(1-\\delta)\\widetilde k_t+s\\widetilde y_t"
     },
     {
      "text": "Puisque ỹ_t = k̃_t^α :",
      "tex": "\\widetilde k_{t+1}=\\frac{(1-\\delta)\\widetilde k_t}{(1+g)(1+n)}+\\frac{s\\widetilde k_t^{\\alpha}}{(1+g)(1+n)}"
     }
    ]
   },
   {
    "title": "Loi de mouvement : de l'accumulation à Δk̃",
    "steps": [
     {
      "text": "On soustrait k̃_t des deux côtés et on met sur le même dénominateur :",
      "tex": "\\widetilde k_{t+1}-\\widetilde k_t=\\frac{s\\widetilde k_t^{\\alpha}}{(1+n)(1+g)}+\\frac{(1-\\delta)\\widetilde k_t}{(1+n)(1+g)}-\\widetilde k_t"
     },
     {
      "text": "On regroupe les termes en k̃_t :",
      "tex": "=\\frac{s\\widetilde k_t^{\\alpha}}{(1+n)(1+g)}-\\frac{(1+n)(1+g)-(1-\\delta)}{(1+n)(1+g)}\\,\\widetilde k_t"
     },
     {
      "text": "Avec 1−δ−(1+n)(1+g) ≈ −(n+g+δ) puisqu'on suppose n×g ≈ 0 :",
      "tex": "\\widetilde k_{t+1}-\\widetilde k_t=\\frac{s\\widetilde k_t^{\\alpha}}{(1+n)(1+g)}-\\frac{n+g+\\delta}{(1+n)(1+g)}\\,\\widetilde k_t"
     }
    ]
   }
  ],
  "remember": [],
  "explanation": "**La fonction de production devient** \\(\\widetilde y_t=\\widetilde k_t^{\\alpha}\\) (courbe **concave**).\n\n**L'accumulation du capital par unité de travail efficace :**\n\\(\\widetilde k_{t+1}=\\dfrac{(1-\\delta)\\widetilde k_t}{(1+g)(1+n)}+\\dfrac{s\\widetilde k_t^{\\alpha}}{(1+g)(1+n)}\\)\n\n**Calcul à savoir faire pour les exercices et l'examen !** (démonstration ci-dessous)\n\n**Intuitions pour l'accumulation :**\n- a) L'épargne (\\(s\\widetilde y_t=s\\widetilde k_t^{\\alpha}\\)) est « **transportée** » en \\(t+1\\).\n- b) Le capital non obsolète est « **transporté** » en \\(t+1\\) (\\(1-\\delta\\) au numérateur).\n- c) L'ensemble du capital par unité de travail efficace transporté depuis la période \\(t\\) est « **dilué** » car le travail efficace augmente au rythme \\((1+g)(1+n)\\) (dénominateur des 2 termes de droite).\n\n**Loi de mouvement du capital intensif :** en retranchant \\(\\widetilde k_t\\) des deux côtés, on obtient la variation du capital intensif \\(\\Delta\\widetilde k_t\\), la « loi de mouvement » qui **gouverne la « variable d'état » \\(\\widetilde k_t\\)** de ce système économique. Variable d'état → si on la connaît, on peut connaître la dynamique future de notre économie.\n- Caractérise un **système dynamique non-linéaire de dimension 1**.\n- **État stationnaire :** \\(\\widetilde k_{t+1}-\\widetilde k_t=0\\) → résolution **graphique et analytique**.\n- **Hors état stationnaire :** \\(\\widetilde k_{t+1}-\\widetilde k_t\\neq0\\) → résolution **graphique uniquement** (car le système est non-linéaire).\n- La **linéarisation** du système (= approximation du 1er ordre) permet d'obtenir des solutions analytiques (hors-programme).",
  "short": "La fonction de production devient (courbe concave).",
  "graph": "solow_phase"
 },
 {
  "id": "3.1.9",
  "title": "Diagramme de phase",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Comme une balle dans un bol : où que l'économie démarre, elle roule vers le fond (k̃*). Un pays pauvre en capital accumule vite ; un pays déjà équipé ne fait plus que compenser l'usure.",
  "graphs": [
   "solow_phase"
  ],
  "figs": [
   {
    "src": "img/c3-phase.jpg",
    "caption": "Diagramme de phase du cours",
    "note": "Le système ne bouge plus à l'état stationnaire, qui est stable."
   }
  ],
  "proofs": [],
  "remember": [
   "Intersection de s·k̃^α et (n+g+δ)·k̃ = état stationnaire k̃*.",
   "À gauche : Δk̃ > 0 ; à droite : Δk̃ < 0 ⇒ état stationnaire stable."
  ],
  "explanation": "**Représenter graphiquement notre système dynamique.** Le système dynamique non linéaire de dimension 1 permet l'analyse de la **stabilité de l'état stationnaire**.\n\nLe diagramme comporte, en abscisse \\(\\widetilde k\\) et en ordonnée \\(\\widetilde y\\) :\n- la courbe de **production** \\(\\widetilde y_t=\\widetilde k_t^{\\alpha}\\) (orange) ;\n- la courbe d'**épargne/investissement** \\(s\\widetilde k_t^{\\alpha}\\) (verte, \\(s<1\\)) ;\n- la droite de **remplacement** \\((n+g+\\delta)\\widetilde k_t\\) (bleue).\n\n**Lecture :**\n- À gauche de \\(\\widetilde k^*\\) (point de départ \\((\\widetilde k_0,\\widetilde y_0)\\)) : l'épargne est au-dessus de la droite → \\(\\Delta\\widetilde k>0\\) : le capital s'accumule (flèche vers la droite).\n- À droite de \\(\\widetilde k^*\\) : l'épargne est en dessous de la droite → \\(\\Delta\\widetilde k<0\\) : le capital diminue (flèche vers la gauche).\n- Au point d'intersection \\((\\widetilde k^*,\\widetilde y^*)\\) : **le système ne bouge plus : état stationnaire**, et il est **stable**.\n- L'écart vertical entre \\(\\widetilde y^*\\) et \\(s\\widetilde k^{*\\alpha}\\) est la **consommation** par unité de travail efficace.",
  "short": "Représenter graphiquement notre système dynamique.",
  "graph": "solow_phase"
 },
 {
  "id": "3.1.10",
  "title": "L'état stationnaire (long terme ≳ 25 ans)",
  "type": "point",
  "formulas": [
   {
    "title": "Capital intensif d'état stationnaire",
    "tex": "\\widetilde k^*=\\left(\\frac{s}{n+g+\\delta}\\right)^{\\frac{1}{1-\\alpha}}",
    "intuition": "À long terme, le capital par unité de travail efficace est d'autant plus élevé que l'on épargne beaucoup et que l'usure et la dilution sont faibles.",
    "vars": [
     [
      "\\widetilde k^*",
      "capital par unité de travail efficace d'état stationnaire"
     ],
     [
      "s",
      "taux d'épargne"
     ],
     [
      "n, g",
      "croissances de la population et de la technologie"
     ],
     [
      "\\delta",
      "taux de dépréciation"
     ],
     [
      "\\alpha",
      "part du capital"
     ]
    ],
    "effects": [
     "↑ s ⇒ ↑ k̃* (plus d'épargne, plus de capital à l'équilibre).",
     "↑ n, ↑ g, ↑ δ ⇒ ↓ k̃* (plus de dilution ou d'usure).",
     "↑ α ⇒ ↑ k̃* (si s > n+g+δ, cas usuel : le capital se reproduit plus facilement quand sa productivité décroît lentement)."
    ],
    "example": "s = 0,2 ; n + g + δ = 0,08 ; α = 1/3 : k̃* = (2,5)^{1,5} ≈ 3,95."
   },
   {
    "title": "Capital par tête de long terme",
    "tex": "\\widetilde k_t=\\frac{k_t}{A_t}\\;\\Rightarrow\\;k_t^*=A_t\\,\\widetilde k^*=A_t\\times\\left(\\frac{s}{n+g+\\delta}\\right)^{\\frac{1}{1-\\alpha}}",
    "intuition": "Pour revenir au capital par tête (pas par unité efficace), on multiplie par la technologie A_t, qui croît au taux g.",
    "vars": [
     [
      "k_t^*",
      "capital par tête de LT"
     ],
     [
      "A_t",
      "technologie"
     ]
    ],
    "effects": [
     "↑ A_t ⇒ ↑ k_t^* (proportionnellement).",
     "Les effets de s, n, δ sont les mêmes que sur k̃*."
    ],
    "example": ""
   },
   {
    "title": "Production et consommation par tête de long terme",
    "tex": "y_t^*=A_t^{1-\\alpha}k_t^{*\\alpha}=A_t\\times\\left(\\frac{s}{n+g+\\delta}\\right)^{\\frac{\\alpha}{1-\\alpha}}\\qquad\\text{et}\\qquad c_t^*=(1-s)\\,y_t^*",
    "intuition": "Le revenu par tête à l'état stationnaire dépend de la technologie A_t et du rapport s/(n+g+δ). La consommation est la part (1−s) de ce revenu.",
    "vars": [
     [
      "y_t^*",
      "production par tête de LT"
     ],
     [
      "c_t^*",
      "consommation par tête de LT"
     ]
    ],
    "effects": [
     "↑ s ⇒ ↑ y_t^* (plus de capital) mais ↓ la part (1−s) consommée.",
     "↑ n ⇒ ↓ y_t^* (la population croît plus vite que le capital, qui se dilue).",
     "↑ δ ⇒ ↓ y_t^* (usure plus rapide).",
     "↑ A_t ⇒ ↑ y_t^* proportionnellement."
    ],
    "example": "s = 0,2 ; n+g+δ = 0,08 ; α = 1/3 : (2,5)^{0,5} ≈ 1,58 → y* = 1,58 A_t ; c* = 0,8 × 1,58 ≈ 1,26 A_t."
   },
   {
    "title": "Taux de croissance de long terme",
    "tex": "g_y^*=\\frac{d\\log y_t^*}{dt}=\\frac{d}{dt}\\left[\\log A_t+\\frac{\\alpha}{1-\\alpha}\\log\\frac{s}{n+g+\\delta}\\right]=\\frac{d}{dt}\\log A_t=g",
    "intuition": "À long terme, le revenu par tête croît au rythme du progrès technique g, quel que soit le taux d'épargne s ou la croissance de la population n.",
    "vars": [
     [
      "g_y^*",
      "taux de croissance de LT du revenu par tête"
     ],
     [
      "g",
      "taux de croissance de la technologie"
     ]
    ],
    "effects": [
     "↑ g ⇒ ↑ g_y^* (seule la technologie fait croître durablement le revenu par tête).",
     "↑ s ou ↑ n ⇒ aucun effet sur g_y^* (seulement sur le niveau)."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "y_t* est un niveau qui croît à vitesse g ; k̃* (sans A_t) est un niveau constant. Ne pas confondre « par unité de travail efficace » (tilde) et « par tête ».",
  "example": "Un pays qui double son taux d'épargne de 10 % à 20 % devient durablement plus riche (niveau), mais il ne croîtra pas durablement plus vite : à long terme, c'est la technologie qui fixe la vitesse.",
  "graphs": [
   "solow_phase"
  ],
  "figs": [],
  "proofs": [
   {
    "title": "Calcul du capital intensif d'état stationnaire",
    "steps": [
     {
      "text": "À l'état stationnaire, l'épargne couvre exactement remplacement et dilution :",
      "tex": "s\\,\\widetilde k^{*\\alpha}=(n+g+\\delta)\\,\\widetilde k^*"
     },
     {
      "text": "On divise par k̃* :",
      "tex": "\\widetilde k^{*\\,\\alpha-1}=\\frac{n+g+\\delta}{s}"
     },
     {
      "text": "On élève à la puissance 1/(1−α) (en inversant) :",
      "tex": "\\widetilde k^*=\\left(\\frac{s}{n+g+\\delta}\\right)^{\\frac{1}{1-\\alpha}}"
     }
    ]
   },
   {
    "title": "Le taux de croissance de LT ne dépend ni de s ni de n",
    "steps": [
     {
      "text": "On prend le log de y*_t :",
      "tex": "\\log y_t^*=\\log A_t+\\frac{\\alpha}{1-\\alpha}\\log\\!\\left(\\frac{s}{n+g+\\delta}\\right)"
     },
     {
      "text": "Le deuxième terme est constant dans le temps. On dérive par rapport au temps :",
      "tex": "g_y^*=\\frac{d\\log y_t^*}{dt}=\\frac{d}{dt}\\left[\\log A_t+\\frac{\\alpha}{1-\\alpha}\\log\\frac{s}{n+g+\\delta}\\right]=\\frac{d}{dt}\\log A_t=g"
     }
    ]
   }
  ],
  "remember": [],
  "explanation": "**Caractérisation de l'état stationnaire \\(\\widetilde k^*\\) de très long terme (LT).** On pose \\(\\widetilde k_{t+1}-\\widetilde k_t=0\\), donc \\(\\widetilde k_{t+1}=\\widetilde k_t=\\widetilde k^*\\). À l'état stationnaire : \\(s\\widetilde k^{*\\alpha}=(n+g+\\delta)\\widetilde k^*\\).\n\nLe **capital par tête de LT** (et non par unité de travail efficace) vaut \\(k^*_t=A_t\\widetilde k^*\\) (car \\(\\widetilde k_t=k_t/A_t\\)). Découlent le **produit par tête** et la **consommation par tête** de LT :\n- \\(y_t^*\\) **diminue avec le taux de croissance de la population et le taux d'obsolescence du capital** (annotation) ; il **dépend de ce terme** \\(\\left(\\frac{s}{n+g+\\delta}\\right)\\).\n- **Sentier de croissance équilibrée (SCE) :** on parle aussi de SCE parce que **les 3 variables croissent au même taux \\(g\\)** (= rythme exogène du PT).\n\n**À LT (état stationnaire), \\(s\\) et \\(n\\) affectent le niveau de la production par tête mais pas son taux de croissance !**",
  "short": "Caractérisation de l'état stationnaire de très long terme (LT).",
  "graph": "solow_phase"
 },
 {
  "id": "3.1.11",
  "title": "Le sentier de croissance équilibrée SCE (long terme ≳ 25 ans)",
  "type": "point",
  "formulas": [
   {
    "title": "Taux de croissance sur le SCE : variables par tête",
    "tex": "g_y=g_k=g_c=g_A=g",
    "intuition": "Sur le SCE, le revenu, le capital et la consommation par tête croissent tous au rythme du progrès technique.",
    "vars": [
     [
      "g_y, g_k, g_c",
      "taux de croissance du revenu, du capital et de la consommation par tête"
     ],
     [
      "g_A",
      "taux de croissance de la technologie"
     ]
    ],
    "effects": [
     "↑ g ⇒ ↑ croissance de toutes les variables par tête.",
     "↑ s ou ↑ n ⇒ aucun effet sur ces taux (seulement sur les niveaux)."
    ],
    "example": ""
   },
   {
    "title": "Taux de croissance sur le SCE : variables agrégées",
    "tex": "g_Y=g_K=g_C=g_A+n=g+n",
    "intuition": "Les variables totales (non par tête) croissent aussi de la croissance de la population.",
    "vars": [
     [
      "g_Y, g_K, g_C",
      "taux de croissance de la production, du capital et de la consommation totales"
     ],
     [
      "n",
      "croissance de la population"
     ]
    ],
    "effects": [
     "↑ n ⇒ ↑ g_Y (le PIB total croît plus vite) mais pas g_y (le PIB par tête).",
     "↑ g ⇒ ↑ g_Y et ↑ g_y."
    ],
    "example": "g = 2 %, n = 1 % : le PIB total croît de ≈ 3 %, le PIB par tête de 2 %."
   },
   {
    "title": "Rendement du capital et salaires sur le SCE",
    "tex": "r_t=\\alpha\\,\\frac{Y_t}{K_t}=\\text{constante}\\qquad\\text{et}\\qquad w_t=(1-\\alpha)\\frac{Y_t}{L_t}\\;\\text{croît au taux }g",
    "intuition": "Comme Y et K croissent au même rythme, le rendement du capital ne change pas ; les salaires augmentent avec la productivité.",
    "vars": [
     [
      "r_t",
      "rendement réel du capital"
     ],
     [
      "w_t",
      "salaire réel"
     ]
    ],
    "effects": [
     "↑ g ⇒ ↑ croissance des salaires.",
     "Aucune tendance de r_t : cohérent avec les faits 5.1 et 5.2."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Une économie qui croît à 2 % par tête avec 1 % de population en plus voit son PIB total croître de 3 % ; le rapport capital/production reste le même, donc le rendement du capital reste stable comme dans les données.",
  "graphs": [
   "solow_sce"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Lorsque \\(Y_t\\), \\(K_t\\) et \\(C_t\\) (ou \\(y_t\\), \\(k_t\\) et \\(c_t\\)) **croissent au même taux, constant**, on parle de **sentier de croissance équilibrée (SCE)**.\n\nAvec un progrès technique exogène, les conditions de SCE impliquent le **taux de croissance de LT des variables par tête** :\n\\(g_y=g_k=g_c=g_A=g\\).\n\nPuisque la population croît au taux \\(n\\), on en déduit le taux de croissance de LT des **variables agrégées** :\n\\(g_Y=g_K=g_C=g_A+n=g+n\\).\n\n**Le SCE vérifie les faits stylisés :**\n- \\(Y_t\\) et \\(K_t\\) croissent au même taux, donc \\(r_t=\\alpha(Y_t/K_t)=\\) constante (faits 5.1 et 5.2).\n- \\(y_t\\) croît à un rythme constant car \\(g_y=g_A>0\\) (fait 5.3).\n- **Corollaire :** les salaires \\(w_t=(1-\\alpha)\\frac{Y_t}{L_t}\\) augmentent au taux \\(g\\).",
  "short": "Lorsque , et (ou , et ) croissent au même taux, constant, on parle de sentier de croissance équilibrée (SCE).",
  "graph": "solow_sce"
 },
 {
  "id": "3.1.12",
  "title": "Règle d'or sur le SCE",
  "type": "point",
  "formulas": [
   {
    "title": "Capital de la règle d'or",
    "tex": "\\max\\widetilde c^*=\\widetilde k^{*\\alpha}-s\\widetilde k^{*\\alpha}=\\widetilde k^{*\\alpha}-(\\delta+n+g)\\widetilde k^*\\;\\longrightarrow\\;\\widetilde k^{*OR}=\\left(\\frac{\\alpha}{n+g+\\delta}\\right)^{\\frac{1}{1-\\alpha}}",
    "intuition": "Le meilleur stock de capital (pour consommer le plus possible à long terme) est atteint quand la productivité marginale du capital égale n+g+δ.",
    "vars": [
     [
      "\\widetilde c^*",
      "consommation de LT par unité efficace"
     ],
     [
      "\\widetilde k^{*OR}",
      "capital intensif de la règle d'or"
     ]
    ],
    "effects": [
     "↑ α ⇒ ↑ k̃*^{OR} (le capital est plus productif, on veut davantage de capital).",
     "↑ (n+g+δ) ⇒ ↓ k̃*^{OR}."
    ],
    "example": ""
   },
   {
    "title": "Taux d'épargne de la règle d'or",
    "tex": "s^{OR}=\\alpha",
    "intuition": "Le taux d'épargne qui permet de consommer le plus possible à long terme est égal à la part du capital dans le revenu.",
    "vars": [
     [
      "s^{OR}",
      "taux d'épargne de la règle d'or"
     ],
     [
      "\\alpha",
      "part du capital (~1/3)"
     ]
    ],
    "effects": [
     "Si s < α : épargner plus augmente la consommation de long terme (on est en « sous-épargne »).",
     "Si s > α : épargner plus la réduit (sur-accumulation de capital) : il vaut mieux épargner moins."
    ],
    "example": "α = 1/3 : le taux d'épargne optimal pour consommer au maximum à long terme est 33 %."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Si tu mets 5 % de ton salaire de côté, tu consommes beaucoup aujourd'hui mais tu auras peu à long terme ; si tu mets 95 %, tu auras un gros capital mais plus rien à consommer. Entre les deux, il existe un optimum.",
  "graphs": [
   "solow_golden"
  ],
  "figs": [],
  "proofs": [
   {
    "title": "Maximiser la consommation de long terme",
    "steps": [
     {
      "text": "On écrit la consommation de LT par unité efficace :",
      "tex": "\\widetilde c^*=\\widetilde k^{*\\alpha}-s\\widetilde k^{*\\alpha}=\\widetilde k^{*\\alpha}-(\\delta+n+g)\\widetilde k^*"
     },
     {
      "text": "On la maximise par rapport à k̃* (dérivée nulle) :",
      "tex": "\\alpha\\widetilde k^{*\\alpha-1}=n+g+\\delta\\;\\Rightarrow\\;\\widetilde k^{*OR}=\\left(\\frac{\\alpha}{n+g+\\delta}\\right)^{\\frac{1}{1-\\alpha}}"
     },
     {
      "text": "Version avec s : on prend le log de la consommation et on maximise par rapport à s :",
      "tex": "\\max_s\\log\\widetilde c^*=\\log(1-s)+\\frac{\\alpha}{1-\\alpha}\\bigl[\\log s-\\log(n+g+\\delta)\\bigr]"
     },
     {
      "text": "Condition du premier ordre (CPO) :",
      "tex": "-\\frac{1}{1-s}+\\frac{\\alpha}{1-\\alpha}\\cdot\\frac{1}{s}=0"
     },
     {
      "text": "On résout :",
      "tex": "\\alpha(1-s)=(1-\\alpha)s\\;\\Rightarrow\\;s=\\alpha\\qquad(s^{OR}=\\alpha)"
     }
    ]
   }
  ],
  "remember": [],
  "explanation": "**Quelle est la « meilleure » propension à épargner \\(s\\) ?** Celle qui maximise la production \\(y^*\\) ? (s = 1 ?) La consommation ? Regardons plutôt celle qui **maximise la consommation de LT par unité de travail efficace**. Plus de \\(s\\) donne plus de revenu, mais avec une part plus faible réservée à la consommation : c'est un **arbitrage**.\n\nOn trouve \\(s^{OR}=\\alpha\\) : **le taux d'épargne de la règle d'or est égal à la part du capital dans le revenu** (≈ 1/3). On compare le stock de capital obtenu avec la règle d'or au stock \\(\\widetilde k^*=(s/(n+g+\\delta))^{1/(1-\\alpha)}\\) obtenu avec un \\(s\\) quelconque : ils coïncident quand \\(s=\\alpha\\).",
  "short": "Quelle est la « meilleure » propension à épargner ?",
  "graph": "solow_golden"
 },
 {
  "id": "3.1.13",
  "title": "Croissance hors SCE (moyen terme ≲ 25 ans)",
  "type": "point",
  "formulas": [
   {
    "title": "Trajectoire du PIB/tête : SCE × ajustement transitoire",
    "tex": "y_t\\equiv A_t\\widetilde y_t=A_t\\widetilde k_t^{\\alpha}=\\underbrace{A_t\\widetilde k^{*\\alpha}}_{=y_t^*}\\times\\left(\\frac{\\widetilde k_t}{\\widetilde k^*}\\right)^{\\alpha}\\;\\Rightarrow\\;y_t=y_t^*\\times\\left(\\frac{\\widetilde k_t}{\\widetilde k^*}\\right)^{\\alpha}",
    "intuition": "Le revenu par tête réel = le revenu du SCE × (écart au capital d'équilibre) élevé à la puissance α. Si k̃_t < k̃*, l'économie est en dessous de son SCE et rattrape.",
    "vars": [
     [
      "y_t^*",
      "revenu par tête sur le SCE"
     ],
     [
      "\\widetilde k_t/\\widetilde k^*",
      "écart du capital intensif à son état stationnaire"
     ]
    ],
    "effects": [
     "Si k̃_t < k̃* ⇒ y_t < y_t^* : l'économie est sous son potentiel et va croître plus vite que g.",
     "Si k̃_t > k̃* ⇒ y_t > y_t^* : elle croîtra moins vite que g.",
     "L'ajustement disparaît en ~20-30 ans."
    ],
    "example": ""
   },
   {
    "title": "Taux de croissance hors SCE",
    "tex": "g_y\\equiv\\frac{\\Delta y_t}{y_t}=\\Delta\\log y_t=\\frac{\\Delta y_t^*}{y_t^*}+\\alpha\\frac{\\Delta\\widetilde k_t}{\\widetilde k_t}=g+\\alpha\\,\\frac{s\\widetilde k_t^{\\alpha-1}-(n+g+\\delta)}{(1+n)(1+g)}=g+\\alpha\\,g_{\\widetilde k}",
    "intuition": "La croissance = croissance du progrès technique + α × croissance transitoire du capital intensif.",
    "vars": [
     [
      "g",
      "croissance du progrès technique (permanente)"
     ],
     [
      "g_{\\widetilde k}",
      "croissance du capital intensif (transitoire, s'annule à l'état stationnaire)"
     ]
    ],
    "effects": [
     "↑ g ⇒ ↑ g_y (permanent).",
     "Si k̃ < k̃* : g_k̃ > 0 ⇒ g_y > g (rattrapage). Si k̃ > k̃* : g_y < g.",
     "Plus l'écart |k̃ − k̃*| est grand, plus la composante transitoire est forte."
    ],
    "example": "g = 2 %, α = 1/3, g_k̃ = +6 % ⇒ g_y ≈ 2 % + 2 % = 4 %."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Un marathonien qui a pris du retard court plus vite pour revenir dans le peloton ; un coureur déjà dans le groupe maintient simplement l'allure g.",
  "graphs": [
   "solow_transition"
  ],
  "figs": [],
  "proofs": [
   {
    "title": "Trajectoire du PIB par tête hors SCE",
    "steps": [
     {
      "text": "On écrit y_t avec A_t et k̃_t :",
      "tex": "y_t\\equiv A_t\\widetilde y_t=A_t\\widetilde k_t^{\\alpha}"
     },
     {
      "text": "On introduit k̃* en multipliant et divisant :",
      "tex": "=A_t\\widetilde k^{*\\alpha}\\left(\\frac{\\widetilde k_t}{\\widetilde k^*}\\right)^{\\alpha}=y_t^*\\times\\left(\\frac{\\widetilde k_t}{\\widetilde k^*}\\right)^{\\alpha}"
     },
     {
      "text": "On passe aux taux de croissance (log) :",
      "tex": "g_y\\equiv\\frac{\\Delta y_t}{y_t}=\\Delta\\log y_t=\\frac{\\Delta y_t^*}{y_t^*}+\\alpha\\frac{\\Delta\\widetilde k_t}{\\widetilde k_t}=g+\\alpha g_{\\widetilde k}"
     },
     {
      "text": "Avec la loi de mouvement :",
      "tex": "g_y=g+\\alpha\\,\\frac{s\\widetilde k_t^{\\alpha-1}-(n+g+\\delta)}{(1+n)(1+g)}"
     }
    ]
   }
  ],
  "remember": [],
  "explanation": "**Au SCE, mais aussi en dehors, la trajectoire du PIB/tête est égale à :** le niveau du SCE (\\(y_t^*\\)) multiplié par un **ajustement transitoire** \\(\\left(\\widetilde k_t/\\widetilde k^*\\right)^{\\alpha}\\), qui **disparaît au bout de ~20-30 ans**.\n\nEn utilisant l'équation de mouvement du capital et l'analyse de SCE, on obtient le **taux de croissance** :\n**taux de croissance = progrès technique + accumulation/décumulation transitoire du capital intensif relativement à \\(\\widetilde k^*\\).**\n\n**Composante transitoire :** \\(g_{\\widetilde k}\\gtrless0\\), dont la **magnitude augmente avec l'écart** \\(\\widetilde k_t-\\widetilde k^*\\).",
  "short": "Au SCE, mais aussi en dehors, la trajectoire du PIB/tête est égale à :",
  "graph": "solow_transition"
 },
 {
  "id": "3.1.14",
  "title": "Croissance hors SCE (moyen terme ≲ 25 ans) : composante transitoire",
  "type": "point",
  "formulas": [
   {
    "title": "Taux de croissance du capital intensif",
    "tex": "g_{\\widetilde k}=\\frac{\\widetilde k_{t+1}-\\widetilde k_t}{\\widetilde k_t}=\\frac{s\\widetilde k_t^{\\alpha-1}-(n+g+\\delta)}{(1+n)(1+g)}=\\frac{s\\widetilde k_t^{\\alpha-1}-s\\widetilde k^{*\\alpha-1}}{(1+n)(1+g)}",
    "intuition": "Le capital intensif croît d'autant plus vite qu'il est loin et en dessous de son niveau d'équilibre ; la dernière égalité vient de s·k̃*^{α−1} = n+g+δ.",
    "vars": [
     [
      "g_{\\widetilde k}",
      "taux de croissance du capital intensif"
     ],
     [
      "s\\widetilde k_t^{\\alpha-1}",
      "productivité moyenne du capital × s (décroissante en k̃)"
     ],
     [
      "s\\widetilde k^{*\\alpha-1}",
      "la même grandeur à l'état stationnaire (= n+g+δ)"
     ]
    ],
    "effects": [
     "↓ k̃_t (plus loin sous k̃*) ⇒ ↑ g_k̃.",
     "↑ s ⇒ ↑ g_k̃ à k̃ donné (et k̃* augmente).",
     "↑ (n+g+δ) ⇒ ↓ g_k̃."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Une usine détruite par une inondation se reconstruit à toute vitesse au début (les premières machines rapportent beaucoup), puis le rythme ralentit à mesure qu'on retrouve l'équipement d'avant.",
  "graphs": [
   "solow_gk"
  ],
  "figs": [
   {
    "src": "img/c3-g-k.jpg",
    "caption": "Composante transitoire de la croissance (schéma du cours)",
    "note": "À gauche de l'état stationnaire g_k > 0 ; à droite g_k < 0."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "**Composante transitoire de la croissance : accumulation/décumulation du capital intensif.**\n\nOn représente le taux de croissance du capital intensif \\(g_{\\widetilde k}\\) en fonction de \\(\\widetilde k_t\\) : la courbe \\(s\\widetilde k_t^{\\alpha-1}\\) (**décroissante**, avec \\(\\alpha<1\\)) est comparée à la droite horizontale \\((n+g+\\delta)\\) (constante). Elles se coupent à l'**état stationnaire** \\(\\widetilde k^*\\).\n- À gauche de \\(\\widetilde k^*\\) : \\(g_{\\widetilde k}>0\\) (accumulation).\n- À droite : \\(g_{\\widetilde k}<0\\) (décumulation).\n- En \\(\\widetilde k^*\\) : \\(g_{\\widetilde k}=0\\).",
  "short": "Composante transitoire de la croissance :",
  "graph": "solow_gk"
 },
 {
  "id": "3.1.15",
  "title": "Trajectoires de moyen terme et convergence vers le SCE",
  "type": "point",
  "formulas": [
   {
    "title": "log du PIB/tête : SCE + ajustement",
    "tex": "\\log y_t=\\log y_t^*+\\alpha\\log\\frac{\\widetilde k_t}{\\widetilde k^*}\\qquad\\text{avec}\\qquad\\log y_t^*=\\log A_t+\\frac{\\alpha}{1-\\alpha}\\log\\!\\left(\\frac{s}{n+g+\\delta}\\right)",
    "intuition": "Le log du revenu est la somme d'une droite de pente g (le SCE) et d'un terme d'ajustement qui disparaît avec le temps.",
    "vars": [
     [
      "\\log y_t^*",
      "droite du SCE, de pente g"
     ],
     [
      "\\alpha\\log(\\widetilde k_t/\\widetilde k^*)",
      "ajustement transitoire (disparaît)"
     ],
     [
      "\\frac{\\alpha}{1-\\alpha}\\log\\frac{s}{n+g+\\delta}",
      "terme constant : il décale la droite vers le haut ou vers le bas"
     ]
    ],
    "effects": [
     "↑ s (ou ↓ n, ↓ δ) ⇒ le terme constant augmente : la droite du SCE se décale vers le haut (même pente g).",
     "↑ g ⇒ la pente de la droite augmente.",
     "Plus k̃_t est loin sous k̃*, plus le terme d'ajustement est négatif au départ mais augmente vite."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Deux élèves qui progressent à la même vitesse g en fin d'année, mais dont l'un a pris du retard au départ : il progresse plus vite pour rattraper son niveau « normal », mais ne dépassera pas celui qui avait de meilleures bases.",
  "graphs": [
   "solow_convergence"
  ],
  "figs": [
   {
    "src": "img/c3-convergence-gauche.jpg",
    "caption": "Convergence vers le SCE (schéma du cours, à gauche)",
    "note": "Pays H : convergence rapide ; pays L : convergence lente."
   },
   {
    "src": "img/c3-convergence-droite.jpg",
    "caption": "Convergence vers le SCE (schéma du cours, à droite)",
    "note": "H1 croît plus vite que L car il est plus éloigné de son SCE. Les deux pays ont ensuite la même pente g."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "Sur le graphique en \\(\\log y_t\\) en fonction du temps, chaque pays suit un **sentier de croissance équilibrée (BGP)** de **pente \\(g\\)** vers lequel il converge :\n- **Pays H (niveau haut)** : proche de son SCE, **convergence rapide** vers \\(SCE_H\\).\n- **Pays L (niveau bas)** : **convergence lente** vers \\(SCE_L\\).\n\nRappel : **taux de croissance = pente de \\(\\log(y_t)\\)**.\n\n**Lecture de la figure de droite (annotations du cours) :**\n- **H1 a un taux de croissance supérieur à L car H1 est plus éloigné de son SCE que L** : on croît d'autant plus vite que l'on est éloigné de son propre potentiel de croissance (« H1 est vraiment sous-capitalisé par rapport à son potentiel de croissance »).\n- Ensuite, **taux de croissance/rythme identique** (même pente \\(g\\) si les deux pays ont le même \\(\\log A_t\\)), mais les niveaux diffèrent : \\(y^*_{pays\\,H}>y^*_{pays\\,L}\\).",
  "short": "Sur le graphique en en fonction du temps, chaque pays suit un sentier de croissance équilibrée (BGP) de pente vers lequel il converge :",
  "graph": "solow_convergence"
 },
 {
  "id": "3.1.16",
  "title": "Convergence vers le SCE",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "Convergence conditionnelle ≠ convergence absolue : le modèle prédit un rattrapage vers *son propre* SCE, pas vers le niveau des pays riches.",
  "example": "Un pays pauvre qui a de bonnes institutions et épargne beaucoup rattrape les pays riches. Un pays pauvre qui épargne peu et a de mauvaises institutions peut rester pauvre : il converge vers son propre niveau, pas vers celui des autres (convergence conditionnelle).",
  "graphs": [
   "solow_convergence"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "**Les pays ont des caractéristiques structurelles hétérogènes** et donc des états stationnaires \\(\\log(\\widetilde y^*)\\) et des **SCE différents**.\n\n**Prédiction théorique :** les pays avec des niveaux de PIB/tête **relativement bas par rapport à leur SCE** (c'est-à-dire par rapport à leur potentiel de croissance à LT → ce qui compte : **de combien on est éloigné de son propre SCE**) vont **croître initialement plus rapidement** (pays H).\n\n**Implication pour la dynamique de long terme des inégalités :**\n- **Pas de convergence absolue :** les différentiels de niveau de développement ne vont pas se résorber mécaniquement. Les pays peuvent se trouver **piégés sur un SCE faible** à cause de « mauvaises » caractéristiques structurelles.\n- Néanmoins, les **politiques d'aide au développement** peuvent contribuer à **améliorer les caractéristiques structurelles du SCE** et donc à accélérer la **convergence conditionnelle** vers leur propre SCE. **Aide traditionnelle** [i.e. transferts] pour améliorer celles-ci : **système éducatif, système financier sain, institutions**.",
  "short": "Les pays ont des caractéristiques structurelles hétérogènes et donc des états stationnaires et des SCE différents.",
  "graph": "solow_convergence"
 },
 {
  "id": "3.1.17",
  "title": "Destruction de capital (Guerre, catastrophe) et rattrapage",
  "type": "point",
  "formulas": [
   {
    "title": "Trajectoire après une destruction de capital",
    "tex": "y_t=A_t(\\widetilde k^*)^{\\alpha}\\times\\left(\\frac{\\widetilde k_t}{\\widetilde k^*}\\right)^{\\alpha}\\qquad\\text{avec}\\qquad g_y=g+\\alpha\\,g_{\\widetilde k}",
    "intuition": "Le niveau d'équilibre (SCE) ne change pas ; seul le terme transitoire est affecté. Après la guerre, k̃_t < k̃* : la croissance dépasse g.",
    "vars": [
     [
      "A_t(\\widetilde k^*)^{\\alpha}",
      "y_t^*, niveau du SCE (inchangé)"
     ],
     [
      "(\\widetilde k_t/\\widetilde k^*)^{\\alpha}",
      "terme hors SCE (< 1 après la destruction)"
     ]
    ],
    "effects": [
     "↑ destruction de capital (↓ k̃_0) ⇒ ↓ y_0 immédiatement mais ↑ g_y ensuite (rattrapage plus rapide).",
     "Le niveau finit par retrouver la même trajectoire d'avant-guerre."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Après 1945, l'Allemagne a perdu environ un quart de son capital : sa croissance a ensuite dépassé celle du Royaume-Uni (peu touché) pendant 30 ans, jusqu'à retrouver sa trajectoire d'avant-guerre.",
  "graphs": [
   "solow_war"
  ],
  "figs": [
   {
    "src": "img/c3-guerre.jpg",
    "caption": "Destruction de capital et rattrapage (schéma du cours)",
    "note": "Les fondamentaux ne changent pas : l'économie converge à nouveau vers son état stationnaire d'avant-guerre."
   },
   {
    "src": "img/c3-apres-guerre.jpg",
    "caption": "Croissance et rattrapage après 1945",
    "note": "UK, Allemagne, USA retournent sur le même SCE ; le Japon change de SCE à la guerre."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "**Analyse d'une perturbation autour de l'équilibre stationnaire.** La guerre détruit une partie du capital : on passe de \\((\\widetilde k^*,\\widetilde y^*)\\) à \\((\\widetilde k_0,\\widetilde y_0)\\) (point plus bas). **Les fondamentaux de notre économie ne changent pas** (s, n, g, δ identiques) → **l'état stationnaire reste le même**.\n\n**Croissance post-conflit :** \\(g_y=g+\\alpha g_{\\widetilde k}\\) (SCE + transitoire) :\n- \\(g_y>g\\) pendant une phase transitoire (« **rattrapage** ») → \\(g_{\\widetilde k}>0\\) ;\n- puis **retour graduel au SCE** avec \\(g_y\\simeq g\\) → \\(g_{\\widetilde k}=0\\).\n\nSur le graphique en log : un choc (\\(-\\Delta k\\)) fait chuter \\(\\log y_t\\), puis la croissance est plus forte que \\(g\\) (« catch-up ») jusqu'à retrouver la droite du SCE.\n\n**Croissance et rattrapage après 1945 :**\n- UK, ALL, US retournent sur le même SCE (SCE parallèles).\n- **UK :** peu de destruction sur son territoire → croissance « molle ».\n- **Europe continentale & Japon :** destruction massive de capital physique (Allemagne ≈ 25 %, Japon ≈ 30 %). Effondrement économique suivi d'un **rattrapage avec croissance élevée** : France « Trente glorieuses », Allemagne « Wirtschaftswunder », Italie « Miracolo economico ». Le Japon change de SCE à la guerre.\n- **Rattrapage d'environ 30 ans (« catch up ~30 ans »).**\n- **Intuition ?** **Très forte productivité transitoire du capital physique après la guerre.**",
  "short": "Analyse d'une perturbation autour de l'équilibre stationnaire.",
  "graph": "solow_war"
 },
 {
  "id": "3.1.18",
  "title": "Effet sur le niveau d'une augmentation de s à s'",
  "type": "point",
  "formulas": [
   {
    "title": "Nouvel état stationnaire après une hausse de s",
    "tex": "\\widetilde k^{*\\prime}=\\left(\\frac{s'}{n+g+\\delta}\\right)^{\\frac{1}{1-\\alpha}}>\\widetilde k^*\\qquad\\text{et}\\qquad\\widetilde y^{*\\prime}=\\widetilde k^{*\\prime\\,\\alpha}>\\widetilde y^*",
    "intuition": "Un taux d'épargne plus élevé conduit, à long terme, à plus de capital et plus de production par unité de travail efficace.",
    "vars": [
     [
      "s'",
      "nouveau taux d'épargne (s' > s)"
     ],
     [
      "\\widetilde k^{*\\prime}, \\widetilde y^{*\\prime}",
      "nouveaux états stationnaires"
     ]
    ],
    "effects": [
     "↑ s ⇒ ↑ k̃*, ↑ ỹ* (niveau plus élevé).",
     "À court terme : ↓ c̃ immédiatement (on consomme moins pour épargner plus).",
     "À long terme : ↑ c̃ si on est en sous-épargne (s < α)."
    ],
    "example": "α = 1/3, n+g+δ = 0,08. s = 0,2 → k̃* ≈ 3,95. s' = 0,3 → k̃*′ = (3,75)^{1,5} ≈ 7,26 : le capital intensif presque double."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Une famille décide d'épargner plus : le mois suivant elle consomme moins (sacrifice), mais avec le temps son patrimoine grandit et ses revenus futurs sont plus élevés.",
  "graphs": [
   "solow_s_level"
  ],
  "figs": [
   {
    "src": "img/c3-statique-s.jpg",
    "caption": "Effet d'une hausse de s sur le niveau (schéma du cours)",
    "note": "Le nouvel état stationnaire est plus haut ; la consommation chute d'abord puis remonte."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "**Analyse de statique comparative : changement d'état stationnaire et de SCE.** On change les **fondamentaux** (le taux d'épargne \\(s\\) passe à \\(s'>s\\)) → **notre SCE change** !\n- La courbe de production \\(\\widetilde y=\\widetilde k^{\\alpha}\\) **ne dépend pas de \\(s\\)** : elle ne bouge pas.\n- La courbe d'épargne \\(s\\widetilde k^{\\alpha}\\) se déplace **vers le haut** (\\(s'\\widetilde k^{\\alpha}\\)) ; la droite \\((n+g+\\delta)\\widetilde k\\) ne bouge pas.\n- Le nouvel état stationnaire \\((\\widetilde k^{*\\prime},\\widetilde y^{*\\prime})\\) est plus **à droite et plus haut** : le **niveau** de capital et de production par unité efficace augmente.\n\n**Effet sur la consommation :**\n1. \\(\\widetilde c_{t=0^-}\\) = consommation **juste avant** le changement.\n2. \\(\\widetilde c_{t=0^+}\\) = consommation **juste après** : **elle baisse immédiatement** (le capital n'a pas encore changé, mais on épargne plus : \\((1-s')\\widetilde y_0<(1-s)\\widetilde y_0\\)).\n3. Puis le capital s'accumule, la production monte, et la **consommation remonte** jusqu'à sa « nouvelle conso » (\\(\\widetilde c_{t=1}\\)) à l'état stationnaire (supérieure à l'ancienne si \\(s<s^{OR}\\)).\n\n(Ex. cours : « les Japonais des années 60 épargnent beaucoup plus que ceux des années 30 ».)",
  "short": "Analyse de statique comparative : changement d'état stationnaire et de SCE.",
  "graph": "solow_s_level"
 },
 {
  "id": "3.1.19",
  "title": "Effet sur la croissance d'une augmentation de s à s'",
  "type": "point",
  "formulas": [
   {
    "title": "Effet transitoire de s sur la croissance",
    "tex": "g_y=g+\\alpha\\,g_{\\widetilde k}\\;\\;\\text{avec}\\;\\;g_{\\widetilde k}>0\\;(\\text{transition})\\;\\longrightarrow\\;g_{\\widetilde k}=0\\;\\Rightarrow\\;g_y=g",
    "intuition": "Après une hausse de s, le pays croît plus vite que g pendant la transition, puis revient à la croissance g.",
    "vars": [
     [
      "g_{\\widetilde k}",
      "composante transitoire de la croissance"
     ]
    ],
    "effects": [
     "↑ s ⇒ ↑ g_y temporairement (pendant ~20-30 ans), mais g_y de long terme inchangé (= g)."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Un pays qui passe de 10 % à 30 % d'épargne connaît quelques décennies de croissance supérieure à la moyenne mondiale, puis redevient normal : il est devenu plus riche, pas durablement plus rapide.",
  "graphs": [
   "solow_s_growth"
  ],
  "figs": [
   {
    "src": "img/c3-s-croissance.jpg",
    "caption": "Effet d'une hausse de s sur la croissance (schéma du cours)",
    "note": "La courbe s·k̃^(α−1) se déplace vers le haut : g_k̃ > 0 puis retour à 0 au nouvel état stationnaire."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "Dans le diagramme du taux de croissance du capital intensif, la courbe \\(s\\widetilde k_t^{\\alpha-1}\\) se déplace **vers le haut** quand \\(s\\) augmente (\\(s'\\widetilde k_t^{\\alpha-1}\\)). À l'ancien état stationnaire \\(\\widetilde k^*_0\\) : \\(g_{\\widetilde k}>0\\) (accumulation de capital) jusqu'à atteindre le **nouvel état stationnaire** \\(\\widetilde k^*_1\\), où \\(g_{\\widetilde k}=0\\).\n\n**Résultat :** \\(g_y=g+\\alpha g_{\\widetilde k}\\), avec \\(g_{\\widetilde k}>0\\) **pendant la transition** (donc croissance plus forte que \\(g\\) **temporairement**), puis \\(g_{\\widetilde k}=0\\) → **\\(g_y=g\\)**.\n\n**Une augmentation de \\(s\\) augmente le niveau de long terme mais n'a un effet que transitoire sur le taux de croissance.**",
  "short": "Dans le diagramme du taux de croissance du capital intensif, la courbe se déplace vers le haut quand augmente ().",
  "graph": "solow_s_growth"
 },
 {
  "id": "3.1.20",
  "title": "Effet d'une augmentation de s sur les variables intensives",
  "type": "point",
  "formulas": [
   {
    "title": "Investissement et consommation intensifs",
    "tex": "\\widetilde\\imath_t=s\\,\\widetilde y_t\\qquad\\text{et}\\qquad\\widetilde c_t=(1-s)\\,\\widetilde y_t",
    "intuition": "L'investissement est la part s de la production et la consommation la part (1−s). Quand s augmente, î saute et c̃ chute immédiatement.",
    "vars": [
     [
      "\\widetilde\\imath_t",
      "investissement par unité de travail efficace"
     ],
     [
      "\\widetilde c_t",
      "consommation par unité de travail efficace"
     ]
    ],
    "effects": [
     "↑ s ⇒ ↑ î_t (immédiatement) et ↓ c̃_t (immédiatement, à ỹ donné).",
     "Ensuite ỹ monte ⇒ î_t continue de monter, c̃ remonte."
    ],
    "example": "ỹ_0 = 1,58 ; s : 0,20 → 0,30. Juste après : î = 0,47 (au lieu de 0,32) et c̃ = 1,11 (au lieu de 1,26)."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Si tu passes d'épargner 20 % à 30 % de ton salaire, ton compte d'épargne bondit tout de suite, ta consommation baisse tout de suite, puis ta richesse accumulée augmente graduellement.",
  "graphs": [
   "solow_irf"
  ],
  "figs": [
   {
    "src": "img/c3-irf.jpg",
    "caption": "Fonctions de réponse (schéma du cours)",
    "note": "k̃ et ỹ montent progressivement ; c̃ baisse puis remonte ; î saute puis monte."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "**Avec la fonction de réponses de notre économie** : 4 graphiques en fonction du temps (variables par unité de travail efficace) :\n- **\\(\\widetilde k_t\\)** : augmente progressivement de \\(\\widetilde k_0^*\\) vers \\(\\widetilde k_1^*\\) (accumulation progressive).\n- **\\(\\widetilde y_t\\)** : augmente progressivement aussi (même forme).\n- **\\(\\widetilde c_t\\)** : **baisse immédiatement** (① choc), puis **remonte** (②, ③) au-dessus de son ancien niveau (cf. diagramme de phases).\n- **\\(\\widetilde\\imath_t\\)** (investissement) : **choc immédiat positif en \\(0^+\\)** : « ici I = S car économie fermée », puis augmente jusqu'au nouvel état stationnaire.",
  "short": "Avec la fonction de réponses de notre économie :",
  "graph": "solow_irf"
 },
 {
  "id": "3.1.21",
  "title": "Effet d'une augmentation de s sur les variables par tête",
  "type": "point",
  "formulas": [
   {
    "title": "Écart de niveau en log après une hausse de s",
    "tex": "\\log y_1^*-\\log y_0^*=\\frac{\\alpha}{1-\\alpha}\\left[\\log s'-\\log s\\right]",
    "intuition": "La droite du SCE se décale vers le haut d'une quantité proportionnelle au log du rapport s'/s, mais avec la même pente g.",
    "vars": [
     [
      "\\log y_0^*, \\log y_1^*",
      "log du revenu de SCE avant et après"
     ],
     [
      "\\alpha/(1-\\alpha)",
      "coefficient (= 0,5 si α = 1/3)"
     ]
    ],
    "effects": [
     "↑ s' ⇒ ↑ décalage du niveau.",
     "Aucun effet sur la pente g."
    ],
    "example": "α = 1/3, s' = 1,5 s : le revenu de LT augmente de 0,5 × log(1,5) ≈ 0,5 × 0,405 ≈ 20 %."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Deux droites parallèles : la droite d'après est plus haute mais pas plus pentue. Passer à un taux d'épargne plus élevé, c'est changer d'étage, pas de pente.",
  "graphs": [
   "solow_irf_log"
  ],
  "figs": [
   {
    "src": "img/c3-irf-log.jpg",
    "caption": "Fonctions de réponse en logarithmes (schéma du cours)",
    "note": "Les niveaux changent, la pente g ne change pas."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "En passant aux variables **par tête** et en **logarithmes** (\\(\\ln k_t,\\ln y_t,\\ln c_t,\\ln \\imath_t\\)) :\n- **\\(\\ln k_t\\)** : \\(k_t=A_t\\widetilde k_t\\) : le **niveau du SCE change**, mais **la pente \\(g\\) du SCE ne change pas**. Pendant la transition, **croissance très forte** (\\(\\log k_t-\\log A_t=\\log\\widetilde k_t\\)).\n- **\\(\\ln y_t\\)** : même forme : l'écart final est \\(\\alpha[\\log\\widetilde k_1^*-\\log\\widetilde k_0^*]\\) ; \\(y_t=A_t\\widetilde k_t^{\\alpha}\\). **Croissance très forte sur la transition.**\n- **\\(\\ln c_t\\)** : **baisse immédiate, puis recouvre vers son nouvel E.S** (« \\(\\ln c_t\\) reconverge »).\n- **\\(\\ln \\imath_t\\)** : saute vers le haut, puis suit une pente forte vers le nouveau SCE.\n\nLa **pente de long terme** reste \\(g\\) : les droites avant/après sont parallèles ; le niveau est décalé.",
  "short": "En passant aux variables par tête et en logarithmes () :",
  "graph": "solow_irf_log"
 },
 {
  "id": "3.2",
  "title": "Pourquoi certains pays sont-ils plus riches que d'autres ?",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "On utilise la formule du revenu par tête de long terme pour comparer les pays : ils sont plus riches s'ils épargnent et investissent davantage, s'ils ont moins de croissance de population, moins de dépréciation du capital et une meilleure technologie. Puis on teste ces prédictions avec les données.",
  "short": "On utilise la formule du revenu par tête de long terme pour comparer les pays :",
  "graph": null
 },
 {
  "id": "3.2.1",
  "title": "Prédictions théoriques de LT dans le modèle de Solow :",
  "type": "point",
  "formulas": [
   {
    "title": "Revenu par tête de long terme avec système bancaire",
    "tex": "y_t^*=A_t\\times\\left(\\frac{\\beta\\,s}{n+g+\\delta}\\right)^{\\frac{\\alpha}{1-\\alpha}}\\qquad(0<\\beta<1)",
    "intuition": "Le revenu de LT dépend de la technologie A_t, de l'épargne effectivement investie (βs), de la croissance de la population, de la croissance technologique et de la dépréciation.",
    "vars": [
     [
      "\\beta",
      "efficacité du système bancaire (part de l'épargne transformée en investissement)"
     ],
     [
      "s",
      "taux d'épargne"
     ],
     [
      "n",
      "croissance de la population"
     ],
     [
      "\\delta",
      "dépréciation du capital"
     ],
     [
      "A_t",
      "technologie"
     ]
    ],
    "effects": [
     "↑ s ou ↑ β ⇒ ↑ y_t^* (plus d'investissement).",
     "↑ n ⇒ ↓ y_t^* (dilution du capital).",
     "↑ δ ⇒ ↓ y_t^* (institutions faibles, guerres, mauvais climat : le capital disparaît plus vite).",
     "↑ A_t ⇒ ↑ y_t^* proportionnellement."
    ],
    "example": "s = 0,2 ; β = 0,5 ; n+g+δ = 0,08 ; α = 1/3 : (0,1/0,08)^{0,5} = 1,25^{0,5} ≈ 1,12 contre 1,58 avec β = 1."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Deux pays avec le même taux d'épargne : dans l'un, les banques canalisent l'épargne vers des usines ; dans l'autre, l'épargne dort sous le matelas ou fuit à l'étranger. Le premier sera beaucoup plus riche à long terme.",
  "graphs": [
   "solow_predictions"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Le revenu par tête de long terme s'écrit :\n\\(y^*_t=A_t\\times\\left(\\dfrac{\\beta s}{n+g+\\delta}\\right)^{\\alpha/(1-\\alpha)}\\), où \\(\\beta\\) (\\(0<\\beta<1\\)) **capture l'efficacité du système bancaire** : seule la part \\(\\beta s\\) de l'épargne est transformée en investissement \\(I\\). \\(A_t\\) vient impacter la pente du SCE.\n\n**Prédictions :**\n- **Fort taux d'épargne :** niveau de PIB/tête ↑.\n- **Démographie dynamique (n ↑) :** niveau de PIB/tête ↓.\n- **Forte dépréciation du capital (δ ↑)** (droits de propriété, système judiciaire, climat, fonctionnement des institutions, guerres) : niveau de PIB/tête ↓.\n- **Autres facteurs :** le taux de croissance du progrès technique est exogène dans Solow mais, en fait, réagit aux incitations économiques (endogène) ⇒ **knowledge-based economy** (chapitre 4) !\n\n**Note :** le **facteur proximal** de croissance du revenu par tête est en fait **l'investissement \\(I\\)**. **L'épargne \\(S\\) compte uniquement si elle est correctement canalisée par le système financier vers l'investissement.**",
  "short": "Le revenu par tête de long terme s'écrit :",
  "graph": "solow_predictions"
 },
 {
  "id": "3.2.2",
  "title": "Quelle validation empirique du modèle de Solow?",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Le modèle de Solow répond « oui » aux faits 1 à 4 et 5.1 à 5.3 : c'est pourquoi on le garde. Sa faiblesse est de ne pas expliquer d'où vient le progrès technique g (on le corrige au chapitre 4).",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Le modèle de Solow prédit :\n- **Une variation entre les niveaux du produit par tête entre les pays :**\n  - à **LT**, si les paramètres \\(\\{n,s,\\alpha,\\delta,g\\}\\) sont différents ;\n  - à **CT**, si les économies sont en dehors de l'état stationnaire (\\(\\widetilde k_0<\\widetilde k_t\\)).\n- **Une variation entre les taux de croissance du produit par tête entre les pays :**\n  - si \\(g\\) est différent à LT ;\n  - si les paramètres sont différents à CT.\n- **Des changements dans la distribution mondiale des richesses** (en combinant les deux faits ci-dessus) → faits stylisés 1 à 4.\n- **À LT, le ratio K/Y est constant, donc le rendement du capital est constant** (fait 5.1).\n- **Les parts des facteurs de production sont constantes** (lié à la fonction Cobb-Douglas) (fait 5.2).\n- **Le taux de croissance de LT est positif** (fait 5.3)… **mais exogène**.",
  "short": "Le modèle de Solow prédit : Une variation entre les niveaux du produit par tête entre les pays :",
  "graph": null
 },
 {
  "id": "3.2.3",
  "title": "Taux d'investissement et revenu/tête",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Les pays qui investissent 30 % de leur PIB (Corée, Singapour…) sont en moyenne plus riches que ceux qui investissent 10 %. Mais on ne peut pas exclure que ce soit la richesse qui permette d'investir (causalité inverse).",
  "graphs": [
   "solow_predictions"
  ],
  "figs": [
   {
    "src": "img/c3-scatter-invest.jpg",
    "caption": "PIB par habitant 2019 vs taux d'investissement (I/Y), moyenne 1970-2019",
    "note": "Plus le taux d'investissement est élevé, plus le PIB/hab est élevé (corrélationnel)."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "**Attention, évidence corrélationnelle ! causalité, causalité inverse et facteurs confondants.**\n\nLe nuage de points (PIB par habitant 2019 en PPP $ de 2017 en fonction du ratio \\(I/Y\\), moyenne 1970-2019) montre une relation **positive** : « si \\(I\\uparrow\\), \\(y^*_t\\uparrow\\) », en accord avec \\(y^*_t=A_t\\left(\\frac{s}{n+g+\\delta}\\right)^{\\alpha/(1-\\alpha)}\\).",
  "short": "Attention, évidence corrélationnelle ! causalité, causalité inverse et facteurs confondants.",
  "graph": "solow_predictions"
 },
 {
  "id": "3.2.4",
  "title": "Démographie et revenu/tête",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Un pays dont la population augmente de 3 % par an doit construire énormément d'écoles, de logements et de machines juste pour maintenir le niveau actuel par habitant : c'est l'effet de dilution du capital.",
  "graphs": [
   "solow_predictions"
  ],
  "figs": [
   {
    "src": "img/c3-scatter-demo.jpg",
    "caption": "PIB par habitant 2019 vs taux de croissance de la population (moyenne 1970-2019)",
    "note": "Plus la population croît vite, plus le PIB/hab est faible (corrélationnel)."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "**Attention, évidence corrélationnelle ! causalité, causalité inverse et facteurs confondants.**\n\nLe nuage de points (PIB par habitant 2019 en fonction du taux de croissance de la population, moyenne 1970-2019) montre une relation **négative** : « si \\(n\\uparrow\\), \\(y^*_t\\downarrow\\) ». → **Les données semblent ne pas contredire Solow !**",
  "short": "Attention, évidence corrélationnelle ! causalité, causalité inverse et facteurs confondants.",
  "graph": "solow_predictions"
 },
 {
  "id": "3.3",
  "title": "Modèle de Lucas",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Chez Solow, le capital physique a des rendements décroissants et la croissance de long terme vient d'un progrès technique mystérieux. Lucas fait de l'**éducation** (le capital humain) un facteur de production **accumulable** : on peut investir dans les compétences comme dans les machines.",
  "short": "Chez Solow, le capital physique a des rendements décroissants et la croissance de long terme vient d'un progrès technique mystérieux.",
  "graph": null
 },
 {
  "id": "3.3.1",
  "title": "Le modèle de Solow + capital humain = Lucas",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Un ouvrier qui a fait un apprentissage est plus productif que celui qui n'en a pas fait. Si tout le monde peut se former encore et encore, la productivité peut croître sans limite : il n'y a plus de rendements décroissants « fatals ».",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [
   "Solow : accumulation de capital physique seule ⇒ rendements décroissants.",
   "Lucas : capital humain accumulable + capital physique ⇒ rendements constants ⇒ croissance soutenue possible."
  ],
  "explanation": "- **La force de travail d'un individu est un stock accumulable.** Les dépenses de nourriture, de santé ou d'éducation sont une forme d'investissement : elles permettent de maintenir la capacité d'un individu à fournir du travail.\n- **Le travail devient un facteur reproductible, au même titre que le capital physique** : c'est le **capital humain** (Gary Becker, 1963).\n  ⇒ **Rendements d'échelle constants** par rapport aux facteurs accumulables (capital physique et capital humain)\n  ⇒ en conséquence, **la croissance sera soutenable dans le LT !!**\n- **Amélioration de la qualité du travail par l'éducation.**\n- **2 secteurs d'activité :** production d'un bien consommable et accumulable \\(Y_t\\) ; production de capital humain \\(H_t\\) (dépend du niveau d'éducation).\n- **On remplace \\(A_tL_t\\) (Solow) par \\(H_t\\) (Lucas)** dans la fonction de production.\n- Pour simplifier, on suppose la **population constante** (\\(n=0\\) donc \\(L_t=L=1\\)).\n- Pour mettre l'emphase sur le rôle du capital humain, on suppose **qu'il n'y a pas de progrès technique** → la PTF est normalisée \\(A_t=A=1\\).",
  "short": "La force de travail d'un individu est un stock accumulable.",
  "graph": null
 },
 {
  "id": "3.3.2",
  "title": "Le secteur de l'éducation",
  "type": "point",
  "formulas": [
   {
    "title": "Accumulation du capital humain",
    "tex": "H_{t+1}=(1-\\delta_H)\\,H_t+E_t\\qquad\\text{avec}\\qquad E_t=u\\times H_t",
    "intuition": "Le capital humain de demain = le capital humain qui reste (après vieillissement) + ce que l'on crée en se formant (une proportion u de son temps).",
    "vars": [
     [
      "H_t",
      "capital humain"
     ],
     [
      "\\delta_H",
      "dépréciation du capital humain"
     ],
     [
      "u",
      "part du temps passé à se former (0 < u < 1)"
     ],
     [
      "E_t",
      "capital humain créé par la formation"
     ]
    ],
    "effects": [
     "↑ u ⇒ ↑ E_t ⇒ ↑ H_{t+1} (plus de formation, plus de compétences).",
     "↑ δ_H ⇒ ↓ H_{t+1}.",
     "↑ u ⇒ ↓ (1−u) : moins de temps pour produire aujourd'hui."
    ],
    "example": "H_t = 100, δ_H = 0,02, u = 0,10 : H_{t+1} = 98 + 10 = 108."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Un étudiant qui passe 20 % de son temps à étudier produit moins aujourd'hui, mais sa productivité augmente chaque année.",
  "graphs": [
   "lucas_education"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Le secteur de l'éducation permet d'**accroître le stock de capital humain** qui sert d'input dans les deux secteurs. Il nécessite **du temps et… du capital humain.**\n\nSoit **\\(u\\)** (**exogène et fixe**) **la proportion du temps moyen passé par la population** (individu représentatif) **à se former** dans l'éducation. Le capital humain évolue selon \\(H_{t+1}=(1-\\delta_H)H_t+E_t\\) avec \\(E_t=u\\times H_t\\) : **fonction de production de capital humain** (« en passant \\(u\\) de sa vie à l'école, la population va créer \\(uH_t\\) de capital humain ») à **rendements constants** (quel que soit le niveau de départ, \\(u\\) a le même rendement).\n\n**Dépréciation \\(\\delta_H\\) du capital humain :** vieillissement, déqualification sur le marché du travail, etc.\n\n**Tension pour la société :** plus on passe de temps à se former, plus \\(H\\) augmente, mais pendant ce temps on n'est pas en train de travailler, donc \\(Y_t\\) n'augmente pas.",
  "short": "Le secteur de l'éducation permet d'accroître le stock de capital humain qui sert d'input dans les deux secteurs.",
  "graph": "lucas_education"
 },
 {
  "id": "3.3.3",
  "title": "Le modèle de Lucas : fonction de production",
  "type": "point",
  "formulas": [
   {
    "title": "Fonction de production de Lucas",
    "tex": "Y_t=K_t^{\\alpha}\\big((1-u)\\times H_t\\big)^{1-\\alpha}",
    "intuition": "La production dépend du capital physique et du capital humain effectivement utilisé pour travailler (la part 1−u de H).",
    "vars": [
     [
      "K_t",
      "capital physique"
     ],
     [
      "H_t",
      "capital humain (total)"
     ],
     [
      "u",
      "part du temps consacrée à la formation"
     ],
     [
      "(1-u)H_t",
      "capital humain disponible pour produire"
     ]
    ],
    "effects": [
     "↑ K_t ⇒ ↑ Y_t.",
     "↑ H_t ⇒ ↑ Y_t.",
     "↑ u ⇒ ↓ Y_t (à court terme, moins de temps pour produire), mais ↑ H_{t+1} (plus de production dans le futur)."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Si un cabinet de conseil passe 20 % du temps de ses consultants en formation, il facture moins cette année, mais ses consultants seront plus performants l'année suivante.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "**La fonction de production :** \\(Y_t=K_t^{\\alpha}\\big((1-u)\\times H_t\\big)^{1-\\alpha}\\).\n- \\(K_t\\) : stock de capital (comme dans le modèle de Solow).\n- \\((1-u)\\times H_t\\) : **stock de capital humain disponible pour la production**. Équivalent à \\(A_tL_t\\) dans Solow, mais **peut s'accumuler**.\n- **Rendements d'échelle constants par rapport aux 2 facteurs accumulables** (capital physique et capital humain).\n\n→ Une conséquence (intuitive) est que **la croissance sera soutenable dans le LT !!**",
  "short": "La fonction de production : . : stock de capital (comme dans le modèle de Solow).",
  "graph": null
 },
 {
  "id": "3.3.4",
  "title": "Le modèle de Lucas : SCE",
  "type": "point",
  "formulas": [
   {
    "title": "Croissance du PIB dans le modèle de Lucas",
    "tex": "g_y=g_Y=\\alpha\\,g_K+(1-\\alpha)\\,g_H",
    "intuition": "La croissance du PIB est une moyenne pondérée de la croissance du capital physique et de celle du capital humain.",
    "vars": [
     [
      "g_K, g_H",
      "taux de croissance du capital physique et du capital humain"
     ],
     [
      "\\alpha",
      "poids du capital physique"
     ]
    ],
    "effects": [
     "↑ g_K ⇒ ↑ g_Y (avec un poids α).",
     "↑ g_H ⇒ ↑ g_Y (avec un poids 1−α)."
    ],
    "example": ""
   },
   {
    "title": "Croissance du capital humain et SCE",
    "tex": "g_H=\\frac{H_{t+1}}{H_t}-1=u-\\delta_H\\qquad\\text{et, sur le SCE}\\quad g_Y=g_K=g_H=u-\\delta_H",
    "intuition": "Le capital humain croît d'autant plus vite que l'on consacre de temps à se former (u) et que son usure (δ_H) est faible. Sur le SCE, tout croît à ce rythme.",
    "vars": [
     [
      "u",
      "part du temps passé à se former"
     ],
     [
      "\\delta_H",
      "dépréciation du capital humain"
     ]
    ],
    "effects": [
     "↑ u ⇒ ↑ g_H ⇒ ↑ croissance de long terme de Y, K et H.",
     "↑ δ_H ⇒ ↓ g_H."
    ],
    "example": "u = 0,10 ; δ_H = 0,02 ⇒ g_H = 8 % (par période)."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Si chacun consacre davantage d'années à apprendre, le « stock de compétences » du pays croît plus vite, et avec lui le PIB.",
  "graphs": [
   "lucas_sce"
  ],
  "figs": [],
  "proofs": [
   {
    "title": "Taux de croissance du PIB dans le modèle de Lucas",
    "steps": [
     {
      "text": "On prend le log de la fonction de production :",
      "tex": "\\log Y_t=\\alpha\\log K_t+(1-\\alpha)\\log H_t+(1-\\alpha)\\log(1-u)"
     },
     {
      "text": "On prend les variations (le dernier terme est constant, donc disparaît) :",
      "tex": "\\Delta\\log Y_t=\\alpha\\,\\Delta\\log K_t+(1-\\alpha)\\,\\Delta\\log H_t"
     },
     {
      "text": "Soit, en taux de croissance :",
      "tex": "g_y=g_Y=\\alpha\\,g_K+(1-\\alpha)\\,g_H"
     }
    ]
   }
  ],
  "remember": [],
  "explanation": "**Existe-t-il un sentier de croissance équilibrée (SCE) ?** Le taux de croissance du PIB/tête est \\(g_y=g_Y=\\alpha g_K+(1-\\alpha)g_H\\) (le terme en \\(\\log(1-u)\\) est constant : il ne dépend pas de \\(t\\)).\n\nSur le SCE, toutes ces variables croissent au même taux : \\(g_Y=g_K=g_H\\). Or, d'après l'équation d'accumulation du capital humain, \\(g_H=\\dfrac{H_{t+1}}{H_t}-1=u-\\delta_H\\). **C'est donc le taux de croissance sur le SCE (état stationnaire).** C'est **équivalent à \\(n+g\\) dans le modèle de Solow avec progrès technique** ⇒ cela **confirme que \\(H_t\\approx\\) travail efficace chez Solow**. Crucial pour interpréter les mécanismes économiques ci-après.",
  "short": "Existe-t-il un sentier de croissance équilibrée (SCE) ?",
  "graph": "lucas_sce"
 },
 {
  "id": "3.3.5",
  "title": "Loi de mouvement",
  "type": "point",
  "formulas": [
   {
    "title": "Variables intensives dans Lucas",
    "tex": "\\widetilde k_t\\equiv\\frac{K_t}{H_t}\\qquad\\text{et}\\qquad\\widetilde y_t\\equiv\\frac{Y_t}{H_t}=\\widetilde k_t^{\\alpha}(1-u)^{1-\\alpha}",
    "intuition": "On rapporte tout au capital humain H_t (qui joue le rôle du travail efficace de Solow).",
    "vars": [
     [
      "\\widetilde k_t",
      "capital physique par unité de capital humain"
     ],
     [
      "\\widetilde y_t",
      "production par unité de capital humain"
     ]
    ],
    "effects": [
     "↑ u ⇒ ↓ ỹ_t (moins de temps pour produire).",
     "↑ k̃_t ⇒ ↑ ỹ_t (concave)."
    ],
    "example": ""
   },
   {
    "title": "Loi de mouvement du capital dans Lucas",
    "tex": "\\widetilde k_{t+1}-\\widetilde k_t=\\frac{s\\,\\widetilde k_t^{\\alpha}(1-u)^{1-\\alpha}}{1+u-\\delta_H}-\\frac{\\delta+u-\\delta_H}{1+u-\\delta_H}\\,\\widetilde k_t",
    "intuition": "Même structure que Solow : investissement moins remplacement. Ici « n+g » est remplacé par u − δ_H (la croissance du capital humain).",
    "vars": [
     [
      "s\\widetilde k_t^{\\alpha}(1-u)^{1-\\alpha}",
      "investissement par unité de capital humain"
     ],
     [
      "(\\delta+u-\\delta_H)\\widetilde k_t",
      "remplacement et dilution"
     ]
    ],
    "effects": [
     "↑ s ⇒ ↑ Δk̃_t.",
     "↑ u ⇒ ↓ Δk̃_t (la dilution augmente : le capital humain croît plus vite que K, et le temps de production baisse).",
     "↑ δ ⇒ ↓ Δk̃_t."
    ],
    "example": ""
   },
   {
    "title": "État stationnaire du modèle de Lucas",
    "tex": "\\widetilde k^*=(1-u)\\left(\\frac{s}{\\delta+u-\\delta_H}\\right)^{\\frac{1}{1-\\alpha}}\\qquad\\text{et}\\qquad y_t^*=H_t\\times\\widetilde k^{*\\alpha}(1-u)^{1-\\alpha}",
    "intuition": "Plus on épargne, plus le capital par unité de capital humain est élevé ; plus on se forme (u), plus ce rapport est faible (le capital humain grossit plus vite que le capital physique).",
    "vars": [
     [
      "\\widetilde k^*",
      "capital intensif d'état stationnaire"
     ],
     [
      "y_t^*",
      "PIB par tête sur le SCE"
     ],
     [
      "H_t",
      "capital humain, qui croît au rythme g_H"
     ]
    ],
    "effects": [
     "↑ s ⇒ ↑ k̃*.",
     "↑ u ⇒ ↓ k̃* (dilution du capital physique par le capital humain).",
     "↑ δ ⇒ ↓ k̃*."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Si les ingénieurs d'une usine se multiplient plus vite que les machines, chacun dispose de moins de machines : le ratio capital/compétences baisse.",
  "graphs": [
   "lucas_sce"
  ],
  "figs": [],
  "proofs": [
   {
    "title": "Accumulation du capital dans le modèle de Lucas",
    "steps": [
     {
      "text": "On part de l'accumulation de K :",
      "tex": "K_{t+1}=(1-\\delta)K_t+sY_t"
     },
     {
      "text": "On divise par H_t :",
      "tex": "\\frac{K_{t+1}}{H_t}=(1-\\delta)\\widetilde k_t+s\\widetilde y_t"
     },
     {
      "text": "On multiplie et divise le terme de gauche par H_{t+1} (avec H_{t+1}/H_t = 1+u−δ_H) :",
      "tex": "(1+u-\\delta_H)\\,\\widetilde k_{t+1}=(1-\\delta)\\widetilde k_t+s\\widetilde y_t"
     },
     {
      "text": "On isole k̃_{t+1} :",
      "tex": "\\widetilde k_{t+1}=\\frac{(1-\\delta)\\widetilde k_t}{1+u-\\delta_H}+\\frac{s\\widetilde y_t}{1+u-\\delta_H}"
     },
     {
      "text": "On soustrait k̃_t :",
      "tex": "\\widetilde k_{t+1}-\\widetilde k_t=\\frac{s(1-u)^{1-\\alpha}\\widetilde k_t^{\\alpha}}{1+u-\\delta_H}-\\frac{\\delta+u-\\delta_H}{1+u-\\delta_H}\\widetilde k_t"
     }
    ]
   }
  ],
  "remember": [],
  "explanation": "**L'économie en variables intensives :** \\(\\widetilde k_t\\equiv K_t/H_t\\) et \\(\\widetilde y_t\\equiv Y_t/H_t=\\widetilde k_t^{\\alpha}(1-u)^{1-\\alpha}\\).\n\n**Loi de mouvement du capital :** \\(\\widetilde k_{t+1}-\\widetilde k_t=\\dfrac{s\\widetilde k_t^{\\alpha}(1-u)^{1-\\alpha}}{1+u-\\delta_H}-\\dfrac{\\delta+u-\\delta_H}{1+u-\\delta_H}\\widetilde k_t\\). À l'état stationnaire (E.S.), \\(\\Delta\\widetilde k=0\\).\n\n**Sur le SCE (= état stationnaire de LT) :** \\(\\widetilde k^*=(1-u)\\left(\\dfrac{s}{\\delta+u-\\delta_H}\\right)^{\\frac{1}{1-\\alpha}}\\) et \\(y_t^*=H_t\\times\\widetilde k^{*\\alpha}(1-u)^{1-\\alpha}\\) (avec \\(H_t\\approx(1+g_H)^t\\)).\n\n**Le stock de capital intensif à l'E.S. dépend positivement du taux d'épargne et négativement de l'effort de formation \\(u\\).** Si \\(s\\uparrow\\), \\(\\widetilde k^*\\uparrow\\) ; si \\(u\\uparrow\\), \\(\\widetilde k^*\\downarrow\\).",
  "short": "L'économie en variables intensives : et .",
  "graph": "lucas_sce"
 },
 {
  "id": "3.3.6",
  "title": "Effort de formation sur le SCE",
  "type": "point",
  "formulas": [
   {
    "title": "PIB/tête sur le SCE dans le modèle de Lucas",
    "tex": "y_t^*=H_t\\times(1-u)\\times\\left(\\frac{s}{\\delta+u-\\delta_H}\\right)^{\\frac{\\alpha}{1-\\alpha}}\\qquad\\text{avec}\\quad g_H=u-\\delta_H",
    "intuition": "Le revenu par tête de SCE = capital humain (qui croît à g_H) × (1 − u) (temps de production) × un terme d'épargne comme chez Solow.",
    "vars": [
     [
      "H_t \\approx (1+g_H)^t",
      "capital humain qui croît dans le temps"
     ],
     [
      "(1-u)",
      "part du temps consacrée à produire"
     ],
     [
      "\\left(\\frac{s}{\\delta+u-\\delta_H}\\right)^{\\alpha/(1-\\alpha)}",
      "terme comme dans Solow"
     ]
    ],
    "effects": [
     "↑ u ⇒ ↑ g_H (croissance à LT plus forte) mais ↓ niveau initial via (1−u) : **arbitrage entre court terme et long terme**.",
     "↑ s ⇒ ↑ y_t^* (niveau).",
     "↑ δ_H ⇒ ↓ g_H."
    ],
    "example": "u = 0,10, δ_H = 0,02 → g_H = 8 %/période. Si u passe à 0,20 : g_H = 18 % ; la production courante baisse d'environ 11 % (1−u : 0,9 → 0,8) mais la croissance du capital humain plus que double."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Un étudiant en master (u élevé) gagne moins pendant ses études mais gagnera nettement plus toute sa vie : c'est l'arbitrage entre le niveau (aujourd'hui) et la croissance (demain).",
  "graphs": [
   "lucas_effort"
  ],
  "figs": [],
  "proofs": [],
  "remember": [
   "Effort de formation u : coûte à court terme (moins de production), rapporte à long terme (plus de croissance).",
   "Lucas : même sans progrès technique, la croissance reste possible grâce à l'accumulation de capital humain."
  ],
  "explanation": "**En poussant les calculs, on obtient la trajectoire du PIB/tête sur le SCE :**\n\\(y_t^*=H_t\\times(1-u)\\times\\left(\\dfrac{s}{\\delta+u-\\delta_H}\\right)^{\\alpha/(1-\\alpha)}\\) avec \\(g_H=u-\\delta_H\\) (et \\(H_t\\approx(1+g_H)^t\\)).\n- La **nouveauté de Lucas** : le facteur \\(H_t\\) qui croît.\n- Les autres facteurs rappellent le SCE de Solow.\n\n**Conséquences : l'effort de formation \\(u\\) :**\n- joue **positivement à LT** sur la croissance du capital humain, du capital physique et du produit ;\n- **réduit à CT** les ressources disponibles pour produire des biens ;\n- **Arbitrage entre CT et LT** (niveau vs croissance).\n\n**Comparaison :** Solow : si \\(A_t\\) stagne (\\(g=0\\)) → SCE plat, **pas de croissance**. Lucas : le progrès technique stagne, mais **il y a l'amélioration du capital humain → croissance soutenable à LT !**",
  "short": "En poussant les calculs, on obtient la trajectoire du PIB/tête sur le SCE :",
  "graph": "lucas_effort"
 },
 {
  "id": "3.3.7",
  "title": "Années d'éducation et PIB/tête",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Au Mali ou au Niger, la scolarisation moyenne est de moins de 3 ans ; en Allemagne ou aux États-Unis, elle dépasse 12 ans.",
  "graphs": [],
  "figs": [
   {
    "src": "img/c3-education-pib.jpg",
    "caption": "Années moyennes de scolarisation (2010) vs log du PIB par travailleur en PPP (2010)",
    "note": "Corrélation positive entre éducation et richesse."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "Le graphique (« Educational Attainment and Economic Development ») montre que le nombre moyen d'années d'éducation (en 2010) est **fortement et positivement corrélé** au log du PIB par travailleur en PPP (2010) : les pays plus riches sont aussi ceux où l'on passe plus de temps à l'école.",
  "short": "Le graphique (« Educational Attainment and Economic Development ») montre que le nombre moyen d'années d'éducation (en 2010) est fortement et positivement corrélé au log du PIB par travailleur en PPP (2010) :",
  "graph": null
 },
 {
  "id": "3.3.8",
  "title": "Le modèle de Lucas : externalité",
  "type": "point",
  "formulas": [
   {
    "title": "Production avec externalité de capital humain",
    "tex": "Y_t=K_t^{\\alpha}\\big((1-u)H_t\\big)^{1-\\alpha}\\,\\bar H_t^{\\,\\psi}",
    "intuition": "Chaque travailleur bénéficie du capital humain moyen de la société (\\(\\bar H_t\\)) sans le payer : c'est une externalité positive.",
    "vars": [
     [
      "\\bar H_t",
      "capital humain moyen de la société (pris comme donné par chaque individu)"
     ],
     [
      "\\psi",
      "intensité de l'externalité"
     ]
    ],
    "effects": [
     "↑ \\(\\bar H_t\\) ⇒ ↑ \\(Y_t\\) pour tous (effet de débordement).",
     "↑ ψ ⇒ ↑ l'écart entre l'optimum privé et l'optimum social ⇒ ↑ justification de la subvention."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Quand une ville compte beaucoup de diplômés, même les travailleurs non diplômés y gagnent plus (échanges d'idées, entreprises plus performantes) : mais chaque individu ne tient pas compte de ce bénéfice quand il décide de se former. Le résultat : trop peu de formation, d'où des subventions.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "*Les détails de cette version du modèle sont hors programme.*\n\nDans la version « complète » du modèle de Lucas, **les ménages arbitrent entre travail \\((1-u)\\) et formation \\(u\\)**. Il existe une **externalité positive** liée au capital humain : les individus formés augmentent la productivité des autres travailleurs dans les entreprises.\n\n**Ménages et entreprises font abstraction de \\(\\bar H_t\\)** dans leur choix de \\(u\\) et de \\(H_t\\) : les ménages ne sont pas « rémunérés » pour \\(\\bar H_t^{\\psi}\\) sous forme de salaires futurs. Un **planificateur bienveillant** considère \\(H_t=\\bar H_t\\) : il **internalise l'externalité** (optimum social).\n\n**Risque de sous-accumulation du capital humain** : le \\(u\\) choisi est trop bas par rapport à l'optimum social ⇒ **subvention de l'éducation par la puissance publique**.",
  "short": "*Les détails de cette version du modèle sont hors programme.*",
  "graph": null
 },
 {
  "id": "3.3.9",
  "title": "Le rôle des rendements de l'éducation",
  "type": "point",
  "formulas": [
   {
    "title": "Éducation à rendements décroissants",
    "tex": "H_{t+1}=(1-\\delta_H)H_t+uH_t^{\\phi}\\;(\\phi<1)\\qquad\\Longrightarrow\\qquad g_{H,t}=uH_t^{\\phi-1}\\quad\\text{et}\\quad\\Delta\\log g_{H,t}=(\\phi-1)\\,g_{H,t}<0",
    "intuition": "Quand chaque année d'éducation supplémentaire apporte moins, la croissance du capital humain ralentit et tend vers zéro : la croissance soutenue de Lucas disparaît.",
    "vars": [
     [
      "\\phi",
      "rendement de l'éducation (φ < 1 : décroissant ; φ = 1 : constant)"
     ],
     [
      "g_{H,t}",
      "taux de croissance du capital humain"
     ]
    ],
    "effects": [
     "↑ H_t ⇒ ↓ g_{H,t} (rendements décroissants).",
     "↑ u ⇒ ↑ g_{H,t} (mais toujours décroissant dans le temps).",
     "↑ φ (vers 1) ⇒ le ralentissement est plus lent ; φ = 1 ⇒ g_H constant (modèle de base)."
    ],
    "example": "u = 0,2 ; φ = 0,5 : H = 1 → g_H = 20 % ; H = 4 → g_H = 0,2 × 4^{−0,5} = 10 % ; H = 16 → 5 %."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Plus il y a de diplômés, moins un diplôme de plus apporte. Si on double le nombre de bacheliers, la valeur d'un bac diminue : l'éducation finit par ne plus soutenir la croissance.",
  "graphs": [
   "lucas_phi"
  ],
  "figs": [],
  "proofs": [
   {
    "title": "Rendements décroissants de l'éducation",
    "steps": [
     {
      "text": "On pose δ_H = 0 et on divise par H_t :",
      "tex": "\\frac{H_{t+1}}{H_t}=\\frac{H_t+uH_t^{\\phi}}{H_t}=1+uH_t^{\\phi-1}"
     },
     {
      "text": "Donc le taux de croissance du capital humain est :",
      "tex": "g_{H,t}=\\frac{H_{t+1}}{H_t}-1=u\\,H_t^{\\phi-1}"
     },
     {
      "text": "On prend le log, puis la variation :",
      "tex": "\\Delta\\log(g_{H,t})=\\Delta\\log u+(\\phi-1)\\,\\Delta\\log H_t"
     },
     {
      "text": "Δ log u = 0 (constante), Δ log H_t = g_{H,t} > 0 et φ − 1 < 0 :",
      "tex": "\\Delta\\log(g_{H,t})=(\\phi-1)\\,g_{H,t}<0"
     }
    ]
   }
  ],
  "remember": [],
  "explanation": "**De base, on croit que \\(\\phi=1\\)**, mais il y a des **externalités négatives** qui font que \\(\\phi<1\\) (rendement pas croissant car si on double le nombre de gens formés (500 → 1 000 personnes obtiennent leur bachelor), *ils seront moins productifs sur le marché, leur formation aura moins de valeur*).\n\n→ **Imaginons un secteur éducatif avec des rendements décroissants :** \\(H_{t+1}=(1-\\delta_H)H_t+uH_t^{\\phi}\\), avec \\(\\phi<1\\). **Hypothèse :** \\(\\phi<1\\), rendements de l'éducation décroissants.\n\nPour simplifier, on suppose \\(\\delta_H=0\\). On obtient \\(g_{H,t}=uH_t^{\\phi-1}\\). Comme \\(H_t\\) augmente, \\(H_t^{\\phi-1}\\) diminue : **\\(g_{H,t}\\) est décroissant**. **La croissance ralentit petit à petit jusqu'à tomber à zéro… (tend vers 0)**.",
  "short": "De base, on croit que , mais il y a des externalités négatives qui font que (rendement pas croissant car si on double le nombre de gens formés (500 → 1 000 personnes obtiennent leur bachelor), *ils seront moins productifs sur le marché, leu",
  "graph": "lucas_phi"
 },
 {
  "id": "3.4",
  "title": "Conclusion",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Subventionner l'école primaire dans un pays pauvre rapporte beaucoup ; subventionner un énième master dans un pays riche, peut-être moins.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Le modèle de Lucas conduit à des conclusions de politique économique sur l'éducation. Les points suivants résument ce que l'on retient de ce chapitre.\n- **La présence de l'externalité justifie les subventions à l'éducation** ; leur montant devrait dépendre de l'ampleur de l'externalité.\n- **Si les rendements de l'éducation sont décroissants, il est possible d'avoir trop d'éducation.** Tout dépend des évidences empiriques.\n- **Dans leur survey de la littérature, Sianesi et Van Reenen (2003) identifient des résultats empiriques clés :**\n  - L'éducation augmente avec le PIB par habitant : **primaire/secondaire pour les pays en développement (PED)**, **tertiaire pour les pays avancés**.\n  - Les **rendements scolaires (sur les salaires) sont généralement plus élevés dans les pays à faible revenu et en développement (PED)** que dans les pays de l'OCDE.\n  - **L'efficacité de la formation et le type d'éducation** (ex : ingénieurs) comptent également.",
  "short": "Le modèle de Lucas conduit à des conclusions de politique économique sur l'éducation.",
  "graph": null
 }
]);
