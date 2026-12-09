window.COURS_DATA = window.COURS_DATA || [];
window.COURS_DATA.push(...[
 {
  "id": "7",
  "title": "IS/LM et demande agrégée",
  "type": "chapter",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "IS/LM, c'est comme la boîte de vitesses de la demande : IS dit « combien les gens et les entreprises veulent acheter » ; LM dit « combien de monnaie il y a, et à quel taux d'intérêt elle circule ».",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Ce chapitre construit **le côté « demande »** de l'économie à court terme. On part de deux marchés : celui des **biens et services** (relation **IS**) et celui de la **monnaie** (relation **LM**). On voit ensuite comment la banque centrale et le gouvernement peuvent les faire bouger, et on en déduit la **courbe de demande agrégée (DA)** : combien de biens et services les agents veulent acheter pour chaque niveau d'inflation.",
  "short": "Ce chapitre construit le côté « demande » de l'économie à court terme.",
  "graph": null
 },
 {
  "id": "7.0",
  "title": "Introduction : définition de la DA",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Pense à un magasin : l'offre, c'est ce qu'il peut mettre en rayon (usine, employés) ; la demande, c'est ce que les clients veulent acheter. Ce chapitre étudie les clients.",
  "graphs": [],
  "figs": [
   {
    "src": "img/c7-schema-offre-demande.jpg",
    "caption": "Schéma du cours : offre (chap. 8) et demande (chap. 7)",
    "note": "Offre : F(K,AL) = Y^S, marché du travail → OA. Demande : Y^D = C + I + G + (NX), relations IS et LM → DA."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "**Définition de la DA :** la courbe de **Demande Agrégée (DA)** correspond à la **quantité de biens et services demandée \\(Y^d_t\\) pour chaque niveau d'inflation possible** (\\(\\neq\\) observé). Ici, on ne considère que la demande, on ne cherche pas encore l'équilibre offre = demande (O = D).\n\n**Le « réacteur nucléaire » de la DA : les relations IS & LM.** Elles concernent deux marchés : le **marché « réel »** des biens et services et le **marché « financier »** des produits monétaires (= interbancaire).\n\n**Objectif :**\n- Identifier les variables qui impactent la DA et peuvent donc être à l'origine de fluctuations du PIB.\n- Parmi ces variables, celles susceptibles d'être manipulées par la puissance publique (Gouvernement, Banque centrale) pour affecter la DA : **politiques macroéconomiques de la demande** (fiscale ; budgétaire ; monétaire ; dette).\n\n**Schéma du cours :** offre (chap. 8) : \\(F(K_t,A_tL_t)=Y^S_t\\) (production ; marché du travail → OA) ; demande (chap. 7) : \\(Y^D_t=C_t+I_t+G_t+(NX_t)\\) (« on travaille en économie fermée » : \\(NX\\) est mis entre parenthèses) → IS + LM (monnaie) → DA. L'inflation \\(\\pi_t\\) relie les deux côtés.",
  "short": "Définition de la DA : la courbe de Demande Agrégée (DA) correspond à la quantité de biens et services demandée pour chaque niveau d'inflation possible ( observé).",
  "graph": null
 },
 {
  "id": "7.1",
  "title": "Relations IS et LM",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "",
  "short": "",
  "graph": null
 },
 {
  "id": "7.1.1",
  "title": "La relation IS – Invest & Savings",
  "type": "point",
  "formulas": [
   {
    "title": "Relation IS (économie fermée)",
    "tex": "Y^d_t=C\\big(\\underset{(+)}{Y^d_t-T},\\;\\underset{(-)}{i_{LT}-\\pi^a_{LT}}\\big)+I\\big(\\underset{(+)}{Y^d_t},\\;\\underset{(-)}{i_{LT}-\\pi^a_{LT}}\\big)+G",
    "intuition": "La demande totale de biens et services est la somme de ce que consomment les ménages, de ce qu'investissent les entreprises et de ce que dépense l'État.",
    "vars": [
     [
      "Y^d_t",
      "demande agrégée (= revenu agrégé à l'équilibre du marché des biens)"
     ],
     [
      "C(\\cdot)",
      "consommation"
     ],
     [
      "I(\\cdot)",
      "investissement"
     ],
     [
      "G",
      "dépenses publiques (exogènes)"
     ],
     [
      "T",
      "taxes"
     ],
     [
      "i_{LT}-\\pi^a_{LT}",
      "taux d'intérêt réel de long terme"
     ]
    ],
    "effects": [
     "↑ G ⇒ ↑ Y^d (directement et via le multiplicateur).",
     "↑ T ⇒ ↓ Y^d (le revenu disponible baisse, donc C baisse).",
     "↑ r_LT ⇒ ↓ I et ↓ C ⇒ ↓ Y^d."
    ],
    "example": "G passe de 100 à 110 : la demande augmente d'au moins 10 (et plus, grâce au multiplicateur)."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Dans une ville, la demande totale de pain = ce que les ménages achètent + ce que les boulangers investissent en fours + ce que la mairie commande pour les cantines.",
  "graphs": [
   "is_curve"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "**Ventilation de \\(Y^d\\) sur le marché des biens et services — relation (IS) en économie fermée :**\n\\(Y^d_t=C\\big(Y^d_t-T,\\;i_{LT}-\\pi^a_{LT}\\big)+I\\big(Y^d_t,\\;i_{LT}-\\pi^a_{LT}\\big)+G\\), avec : \\(Y^d_t-T\\) = **revenu disponible** ; \\(T\\) = taxes ; \\(i_{LT}\\) = taux nominal de long terme ; \\(\\pi^a_{LT}\\) = inflation anticipée de long terme (donc \\(i_{LT}-\\pi^a_{LT}=r_{LT}\\), le taux réel de long terme) ; \\(G\\) = **dépenses publiques (exogènes)**. Signes : \\(C\\) augmente avec \\(Y^d-T\\) (+) et baisse avec \\(r_{LT}\\) (−) ; \\(I\\) augmente avec \\(Y^d\\) (+) et baisse avec \\(r_{LT}\\) (−).\n\n- Les agrégats **consommation \\(C\\)** et **investissement \\(I\\)** agrègent le comportement microéconomique des agents. **On simplifie les millions d'entreprises et de ménages à seulement 2 agrégats !**\n- Dans ce cours, on suit l'approche dite « **réductionniste** » : on les modélise avec des **fonctions de comportement** (cette « boîte noire » sera explicitement modélisée en master).",
  "short": "Ventilation de sur le marché des biens et services — relation (IS) en économie fermée :",
  "graph": "is_curve"
 },
 {
  "id": "7.1.2",
  "title": "La consommation agrégée",
  "type": "point",
  "formulas": [
   {
    "title": "Budget des ménages",
    "tex": "(Y-T)=C+S^{privée}",
    "intuition": "Le revenu qui reste après impôts est soit consommé, soit épargné.",
    "vars": [
     [
      "Y-T",
      "revenu disponible"
     ],
     [
      "C",
      "consommation"
     ],
     [
      "S^{privée}",
      "épargne privée"
     ]
    ],
    "effects": [
     "↑ T ⇒ ↓ (Y − T) ⇒ ↓ C et/ou ↓ S.",
     "↑ C ⇒ ↓ S^{privée} (à revenu donné)."
    ],
    "example": "Y = 100, T = 20, C = 64 ⇒ S = 16."
   },
   {
    "title": "Propension marginale à consommer et multiplicateur",
    "tex": "0<C'_Y<1\\qquad\\text{et}\\qquad\\text{multiplicateur keynésien}=\\frac{1}{1-C'_Y}",
    "intuition": "Sur 1 franc de revenu en plus, une part C' (entre 0 et 1) est dépensée. Cette dépense devient le revenu de quelqu'un d'autre, qui en dépense à son tour une part C'…",
    "vars": [
     [
      "C'_Y",
      "propension marginale à consommer"
     ]
    ],
    "effects": [
     "↑ C'_Y ⇒ ↑ multiplicateur 1/(1 − C'_Y).",
     "C'_Y proche de 1 ⇒ multiplicateur très grand ; C'_Y = 0 ⇒ multiplicateur = 1."
    ],
    "example": "C' = 0,9 ⇒ multiplicateur = 10. C' = 0,5 ⇒ 2. C' = 0,8 ⇒ 5."
   },
   {
    "title": "Taux réel de long terme (relation de Fisher)",
    "tex": "r_{LT}=i_{LT}-\\pi^a_{LT}",
    "intuition": "Le taux qui compte pour emprunter ou placer est le taux nominal moins l'inflation attendue.",
    "vars": [
     [
      "r_{LT}",
      "taux d'intérêt réel de long terme"
     ],
     [
      "i_{LT}",
      "taux nominal de long terme"
     ],
     [
      "\\pi^a_{LT}",
      "inflation anticipée de long terme"
     ]
    ],
    "effects": [
     "↑ i_LT ⇒ ↑ r_LT ⇒ ↓ C et ↓ I.",
     "↑ π^a_LT (à i donné) ⇒ ↓ r_LT ⇒ ↑ C et ↑ I."
    ],
    "example": "i_LT = 4 % et π^a = 2 % ⇒ r_LT = 2 %."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Si tu gagnes 5 000 CHF et que tu payes 1 000 d'impôts, tes 4 000 restants sont répartis entre dépenses et épargne. Si les taux d'intérêt montent, épargner devient plus rentable et tu dépenses un peu moins.",
  "graphs": [
   "is_curve"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "La consommation résulte d'un **arbitrage opéré par les ménages** dans l'allocation optimale de leur **revenu disponible \\((Y-T)\\)** entre **consommation \\(C\\)** et **épargne privée \\(S^{privée}\\)**, avec un horizon de placement de l'épargne en général dans le long terme : \\((Y-T)=C+S^{privée}\\).\n\n**Hypothèses comportementales :**\n- **(H1)** \\(C(\\cdot)\\) dépend **positivement du revenu disponible** \\((Y-T)\\).\n- **(H2)** **Propension marginale à consommer** \\(0<C'_Y(\\cdot)<1\\). Élément crucial qui engendre un **multiplicateur keynésien** \\(\\frac{1}{1-C'_Y}\\) « stable » (sinon il exploserait).\n- **(H3)** \\(C(\\cdot)\\) dépend **négativement du taux d'intérêt réel de long terme** \\(r_{LT}=i_{LT}-\\pi^a_{LT}\\) (crédit à la consommation, rendement de l'épargne). (\\(i_{LT}\\) = taux d'intérêt nominal à LT et \\(\\pi^a_{LT}\\) = inflation anticipée.) Rappel de BSc1 : **la relation de Fisher** lie taux réel et taux nominal : \\(r=i-\\pi\\). **Pourquoi le taux réel ?** C'est la métrique pertinente pour les préférences matérielles (cf. cours de micro).\n\n**Remarque :** dans les données, \\(C(\\cdot)\\) dépend aussi, mais en général de manière moins forte, d'autres facteurs (effet de richesse, revenus futurs, risque). Pour simplifier, on ne les modélise pas explicitement (sauf mention contraire).",
  "short": "La consommation résulte d'un arbitrage opéré par les ménages dans l'allocation optimale de leur revenu disponible entre consommation et épargne privée , avec un horizon de placement de l'épargne en général dans le long terme :",
  "graph": "is_curve"
 },
 {
  "id": "7.1.3",
  "title": "Propension à consommer dans les données",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Si un pays épargne environ 10 % de son revenu depuis 20 ans, on peut raisonnablement supposer qu'il en consomme toujours environ 90 % : c'est la stabilité qui rend la propension à consommer utilisable dans un modèle.",
  "graphs": [],
  "figs": [
   {
    "src": "img/c7-epargne-menages.jpg",
    "caption": "Épargne des ménages en % du revenu disponible, 1995-2019",
    "note": "Allemagne, France, Japon, Italie, Royaume-Uni : le taux d'épargne 1 − C/(Y−T) est à peu près constant dans le temps."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "Voici la contrepartie empirique de \\(1-\\dfrac{C}{Y-T}\\) (la part du revenu disponible qui est épargnée) pour un échantillon de pays OCDE : le taux d'épargne des ménages (en % du revenu disponible, 1995-2019) est **à peu près constant** dans le temps (≈ constante), ce qui est cohérent avec une propension à consommer stable.",
  "short": "Voici la contrepartie empirique de (la part du revenu disponible qui est épargnée) pour un échantillon de pays OCDE :",
  "graph": null
 },
 {
  "id": "7.1.4",
  "title": "L'investissement agrégé",
  "type": "point",
  "formulas": [
   {
    "title": "Fonction d'investissement",
    "tex": "I=I\\big(\\underset{(+)}{Y^d},\\;\\underset{(-)}{r_{LT}}\\big)\\qquad(I'_{Y}>0,\\;I'_{r}<0)",
    "intuition": "Les entreprises investissent plus quand elles vendent plus, et moins quand l'argent est cher (taux d'intérêt réel élevé).",
    "vars": [
     [
      "I'_Y",
      "sensibilité de l'investissement aux ventes"
     ],
     [
      "I'_r",
      "sensibilité de l'investissement au taux réel (négative)"
     ]
    ],
    "effects": [
     "↑ Y^d ⇒ ↑ I (besoin de capacité).",
     "↑ r_LT ⇒ ↓ I (emprunter coûte plus cher / coût d'opportunité)."
    ],
    "example": "si r_LT passe de 2 % à 4 %, une entreprise qui planifiait 100 d'investissement peut descendre à 80 (I' < 0)."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Un boulanger qui voit ses ventes augmenter achète un deuxième four (effet ventes). Mais si le taux d'intérêt de son prêt double, il peut reporter l'achat (effet du coût du crédit).",
  "graphs": [
   "is_curve"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "**L'investissement** correspond au flux de formation de **capital productif** (par les entreprises) et de **logement** (pour les ménages). Là aussi : comportement qui se déploie sur un horizon de long terme.\n- **(H4)** \\(I\\) dépend **positivement des ventes courantes ou attendues** : besoin en capacité de production.\n- **(H5)** \\(I(\\cdot)\\) dépend **négativement du taux d'intérêt réel de long terme**.\n  1. **Exemple 1 :** une firme qui emprunte pour acheter une machine ; le coût de son emprunt croît au taux \\(r_{LT}\\).\n  2. **Exemple 2 :** une firme achète une machine sur ses fonds propres. Elle se prive de la rémunération du placement de ses fonds propres. Ce coût implicite est un **coût d'opportunité égal à \\(r_{LT}\\)**.",
  "short": "L'investissement correspond au flux de formation de capital productif (par les entreprises) et de logement (pour les ménages).",
  "graph": "is_curve"
 },
 {
  "id": "7.1.5",
  "title": "Relation IS simplifiée",
  "type": "point",
  "formulas": [
   {
    "title": "Relation IS simplifiée",
    "tex": "Y^d_t=C\\big(\\underset{(+)}{Y^d_t-T}\\big)+I\\big(\\underset{(-)}{i_{LT}-\\pi^a_{LT}}\\big)+G",
    "intuition": "On garde l'essentiel : la consommation dépend du revenu disponible, l'investissement dépend du taux d'intérêt réel.",
    "vars": [
     [
      "C(Y^d-T)",
      "consommation (dépend du revenu)"
     ],
     [
      "I(r_{LT})",
      "investissement (dépend du taux réel)"
     ]
    ],
    "effects": [
     "↑ G ⇒ ↑ Y^d ; ↑ T ⇒ ↓ Y^d ; ↑ r_LT ⇒ ↓ I ⇒ ↓ Y^d.",
     "Sur le graphique (i, Y), IS est décroissante : un taux plus bas ⇒ plus d'investissement ⇒ plus de demande."
    ],
    "example": "Avec C' = 0,8 : si r_LT baisse et I augmente de 10, Y augmente de 10/(1−0,8) = 50."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Le revenu agit sur la demande surtout par la consommation (les ménages dépensent ce qu'ils gagnent), tandis que le taux d'intérêt agit surtout sur l'investissement (les entreprises comparent le rendement de leur projet au coût de l'argent).",
  "graphs": [
   "is_curve"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "- Dans les données, l'« élasticité » \\(C'_r\\) est **petite en valeur absolue** par rapport à l'élasticité \\(I'_r\\) ⇒ **\\(r_{LT}\\) influence la demande principalement à travers l'investissement**.\n- De manière symétrique, \\(I'_Y\\ll C'_Y\\). **Le revenu agrégé influence principalement la demande à travers la consommation.** La consommation est plus sensible au revenu que l'investissement.\n- À des fins de simplification algébrique, on **omettra souvent les dépendances \\(C'_r\\) et \\(I'_Y\\)** dans nos équations théoriques → **modèle IS-LM dit « simplifié »**.",
  "short": "Dans les données, l'« élasticité » est petite en valeur absolue par rapport à l'élasticité ⇒ influence la demande principalement à travers l'investissement.",
  "graph": "is_curve"
 },
 {
  "id": "7.1.6",
  "title": "La relation LM",
  "type": "point",
  "formulas": [
   {
    "title": "Théorie quantitative de la monnaie",
    "tex": "M_t\\cdot V_t=P_t\\cdot TR_t",
    "intuition": "La monnaie en circulation multipliée par le nombre de fois qu'un franc change de main est égale à la valeur des transactions.",
    "vars": [
     [
      "M_t",
      "masse monétaire"
     ],
     [
      "V_t",
      "vitesse de circulation de la monnaie"
     ],
     [
      "P_t",
      "niveau des prix"
     ],
     [
      "TR_t",
      "nombre de transactions"
     ]
    ],
    "effects": [
     "↑ M_t (à V et TR donnés) ⇒ ↑ P_t (plus de monnaie pour le même nombre d'échanges).",
     "↑ V_t ⇒ ↑ P_t·TR_t (la même monnaie circule plus vite)."
    ],
    "example": "M = 100 francs, V = 5, TR = 50 transactions ⇒ P = 500/50 = 10."
   },
   {
    "title": "Vitesse de circulation et taux d'intérêt",
    "tex": "V_t=V(\\underset{(+)}{i_t})\\qquad\\text{et}\\qquad r_t-(-\\pi_t)=i_t",
    "intuition": "Quand les taux d'intérêt montent, garder de l'argent liquide coûte plus cher : on le place en titres, donc la même monnaie circule plus vite.",
    "vars": [
     [
      "V(i_t)",
      "vitesse de circulation (croissante en i)"
     ],
     [
      "i_t",
      "taux nominal de court terme = coût d'opportunité de la monnaie"
     ]
    ],
    "effects": [
     "↑ i_t ⇒ ↑ V ⇒ moins de monnaie demandée pour une même valeur de transactions."
    ],
    "example": "i = 4 % : garder 1 000 francs en liquide coûte 40 francs d'intérêts perdus par an."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Si la banque te paye 5 % sur ton épargne, garder 1 000 francs dans ton tiroir te « coûte » 50 francs par an : tu vas garder moins d'argent liquide et mettre le reste sur un compte.",
  "graphs": [
   "lm_curve"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "**Théorie quantitative de la monnaie. Circulation des liquidités :** \\(M_t\\cdot V_t=P_t\\cdot TR_t\\), avec \\(M\\) : masse monétaire (nombre de francs disponibles dans l'économie) ; \\(P\\) : indice des prix (prix moyen d'une transaction) ; \\(TR\\) : nombre de transactions ; \\(V\\) : **vitesse de circulation de la monnaie** (plus elle est grande, plus le même franc est utilisé un grand nombre de fois ; c'est la vitesse à laquelle une unité monétaire circule dans l'économie).\n\n**Arbitrage Loan – Money :** la vitesse de circulation dépend du choix opéré par les ménages d'allocation de leur portefeuille d'épargne entre **liquidité (monnaie)** et **titres financiers**. ↑\\(i_t\\) → achat de titres avec une partie de notre liquidité (qui est donc remise en circulation).\n- **(H6)** **Hypothèse comportementale 6 :** la vitesse de circulation dépend **positivement du taux d'intérêt nominal de court terme** : \\(V(i_t)\\) (+).\n  - **Taux de rendement (réel) des titres :** \\(r_t=i_t-\\pi_t\\) [relation de Fisher].\n  - **Taux de rendement (réel) de la monnaie** = l'opposé de l'inflation : \\(-\\pi_t\\) (détenir de la monnaie = négatif, sauf si déflation).\n  - **Coût d'opportunité de la monnaie :** \\(r_t-(-\\pi_t)=i_t\\) (= le fait de ne pas placer alors que \\(i\\) est élevé : on « perd » ce qu'on aurait pu gagner).\n- \\(TR_t\\) peut être **approximé par \\(Y_t\\)** (on ignore les stocks et ventes d'occasion).",
  "short": "Théorie quantitative de la monnaie. Circulation des liquidités :",
  "graph": "lm_curve"
 },
 {
  "id": "7.1.7",
  "title": "La relation LM",
  "type": "point",
  "formulas": [
   {
    "title": "Relation LM (équilibre monétaire)",
    "tex": "\\frac{M_t}{P_t}=L\\big(\\underset{(+)}{Y^d_t},\\;\\underset{(-)}{i_t}\\big)\\qquad\\text{avec}\\qquad M_t=P_tY^d_t\\cdot\\frac{1}{V(i_t)}",
    "intuition": "La monnaie réelle offerte (M/P) doit être égale à la monnaie réelle que les agents veulent détenir. Plus on achète, plus on veut de monnaie ; plus l'intérêt est haut, moins on veut en garder.",
    "vars": [
     [
      "M_t/P_t",
      "offre réelle de monnaie"
     ],
     [
      "L(Y,i)",
      "demande réelle de monnaie"
     ],
     [
      "L'_Y>0",
      "demande de monnaie pour les transactions"
     ],
     [
      "L'_i<0",
      "coût d'opportunité de la monnaie"
     ]
    ],
    "effects": [
     "↑ M/P (à Y donné) ⇒ ↓ i (il y a trop de monnaie, il faut baisser le taux pour la faire « garder »).",
     "↑ Y (à M/P donné) ⇒ ↑ i (il faut un taux plus haut pour que les gens gardent moins de monnaie).",
     "Sur le graphique (Y, i) : LM croissante si M est la cible ; horizontale si i* est la cible."
    ],
    "example": "Si M/P = 100 et que les ménages demandent L = 0,5 Y − 10 i (en unités fictives) : avec Y = 400, i = 10 ⇒ L = 200 − 100 = 100 ✓ équilibre."
   },
   {
    "title": "Dérivées de la demande de monnaie",
    "tex": "L'_Y\\equiv\\frac{\\partial L}{\\partial Y}>0\\qquad\\qquad L'_i\\equiv\\frac{\\partial L}{\\partial i}<0",
    "intuition": "Si l'activité augmente, on veut plus de monnaie ; si le taux monte, on veut moins de monnaie.",
    "vars": [
     [
      "L'_Y",
      "effet du revenu sur la demande de monnaie"
     ],
     [
      "L'_i",
      "effet du taux sur la demande de monnaie"
     ]
    ],
    "effects": [
     "↑ |L'_i| ⇒ LM plus plate ; ↑ L'_Y ⇒ LM plus pentue."
    ],
    "example": "L'_Y = 0,5 et L'_i = −10 : si Y augmente de 40, i doit augmenter de 2 pour que M/P reste identique (0,5·40 − 10·2 = 0)."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Un jour de grand marché (Y élevé), tu as besoin de plus de liquide dans ton porte-monnaie. Si ton compte épargne devient très rémunérateur (i élevé), tu en gardes le moins possible.",
  "graphs": [
   "lm_curve"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "**Équilibre du marché monétaire.** La circulation de liquidités peut se réécrire en termes nominaux après avoir défini \\(TR_t\\approx Y^D_t\\) : \\(M_t\\cdot V(i_t)=P_t\\cdot TR_t\\) ⇒ \\(M_t=P_tY^d_t\\cdot\\dfrac{1}{V(i_t)}\\).\n\n**L'usage est de la réécrire en termes réels** et de l'interpréter comme : **offre réelle de monnaie = demande réelle de monnaie** : \\(\\dfrac{M_t}{P_t}=L(Y^d_t,i_t)\\) avec \\(L\\) croissante en \\(Y\\) (+) et décroissante en \\(i\\) (−). (\\(i\\) : taux d'intérêt nominal de court terme, \\(Y\\) : demande agrégée, \\(M\\) : offre de monnaie nominale, \\(P\\) : niveau général des prix.)\n- \\(L'_Y\\equiv\\frac{\\partial L}{\\partial Y}>0\\) : **détention de monnaie pour des motifs de transactions** (plus on achète, plus on a besoin de monnaie).\n- \\(L'_i\\equiv\\frac{\\partial L}{\\partial i}<0\\) : **coût d'opportunité de détention de la monnaie**.",
  "short": "Équilibre du marché monétaire. La circulation de liquidités peut se réécrire en termes nominaux après avoir défini :",
  "graph": "lm_curve"
 },
 {
  "id": "7.2",
  "title": "Macroéconomie financière",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "",
  "short": "",
  "graph": null
 },
 {
  "id": "7.2.1",
  "title": "Les marchés financiers",
  "type": "point",
  "formulas": [
   {
    "title": "Rendement et taux d'intérêt",
    "tex": "\\mathcal{R}_t=1+i_t\\qquad\\text{(ex. : }i_t=4\\%\\Rightarrow\\mathcal{R}_t=1{,}04\\text{)}",
    "intuition": "Le rendement brut d'un placement est 1 plus le taux d'intérêt : 1 franc placé devient 1,04 franc.",
    "vars": [
     [
      "\\mathcal R_t",
      "rendement brut (nominal)"
     ],
     [
      "i_t",
      "taux d'intérêt nominal"
     ]
    ],
    "effects": [
     "↑ i_t ⇒ ↑ R_t."
    ],
    "example": "i = 4 % : 1 000 francs → 1 040 francs."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Acheter une action, c'est acheter une petite part d'entreprise ; acheter une obligation, c'est prêter de l'argent à l'État ou à une entreprise ; avoir de la monnaie, c'est garder du liquide : trois façons de placer son argent avec des risques différents.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Le fonctionnement des marchés financiers est essentiel pour analyser et comprendre la DA. En particulier, pour comprendre **la courbe des taux** (= relation entre le taux d'intérêt nominal de court terme \\(i_t\\), manipulé par la banque centrale sur le marché interbancaire, et les taux d'intérêt nominaux de long terme \\(i_{LT}\\) pertinents pour la « sphère réelle » de l'économie).\n\nIl existe une multitude de véhicules financiers classables en **3 catégories** (actions, obligations, produits monétaires) pour assurer **2 fonctions** des marchés financiers :\n1. **Financement de projets** pour des motifs d'investissement/consommation [échange intertemporel des besoins de financement] ;\n2. **Partage et diversification du risque.**\n\nCes actifs sont échangés sur des **marchés primaires** (quand l'actif naît) / **secondaires** à des prix permettant de calculer le **rendement (nominal) de l'actif \\(\\mathcal R_t\\)**, dont la valeur exacte est souvent inconnue au moment de l'achat, et qui est une variable aléatoire plus ou moins volatile. (\\(i_t=4\\%\\Rightarrow\\mathcal R_t=1{,}04\\).) [Point sémantique mineur : le taux de rendement, appelé parfois taux d'intérêt pour les obligations, correspond à \\(\\mathcal R_{t}-1\\).]",
  "short": "Le fonctionnement des marchés financiers est essentiel pour analyser et comprendre la DA.",
  "graph": null
 },
 {
  "id": "7.2.2",
  "title": "Classes d'actifs et rendements",
  "type": "point",
  "formulas": [
   {
    "title": "Rendement d'une action",
    "tex": "\\mathcal{R}(Action,t)=\\frac{dividende_{t+1}+prix_{t+1}}{prix_t}\\qquad prix_t=\\sum_{s=0}^{\\infty}\\frac{dividendes_{t+s}}{\\prod_{s=0}^{\\infty}\\mathcal{R}_{t+s}}",
    "intuition": "Une action rapporte un dividende et peut être revendue plus cher (ou moins cher). Son prix aujourd'hui est la somme de tous les dividendes futurs, actualisés.",
    "vars": [
     [
      "dividende_{t+1}",
      "dividende versé"
     ],
     [
      "prix_{t+1}",
      "prix de revente anticipé"
     ],
     [
      "prix_t",
      "prix d'achat"
     ]
    ],
    "effects": [
     "↑ dividende ou ↑ prix_{t+1} ⇒ ↑ rendement.",
     "↑ prix_t (à gains futurs donnés) ⇒ ↓ rendement."
    ],
    "example": "prix_t = 100, dividende = 3, prix_{t+1} = 105 ⇒ R = 108/100 = 1,08 (+8 %)."
   },
   {
    "title": "Rendement d'une obligation",
    "tex": "\\mathcal{R}(Obligataire,t)=\\frac{coupon_{t+1}+prix_{t+1}}{prix_t}",
    "intuition": "Une obligation rapporte des coupons et sa valeur de revente peut monter ou baisser.",
    "vars": [
     [
      "coupon_{t+1}",
      "versement intérimaire"
     ],
     [
      "prix_{t+1}",
      "prix de l'obligation l'an prochain"
     ]
    ],
    "effects": [
     "↑ prix_{t+1} ⇒ R_t > 1 (gain) ; ↓ prix_{t+1} ⇒ R_t plus faible.",
     "↑ prix_t (aujourd'hui) ⇒ ↓ R_t."
    ],
    "example": "prix_t = 100, coupon = 2, prix_{t+1} = 100 ⇒ R = 1,02. Si prix_{t+1} = 98 ⇒ R = 1,00."
   },
   {
    "title": "Rendement des produits monétaires",
    "tex": "\\mathcal{R}(Monétaire,t)\\approx1",
    "intuition": "La monnaie ne rapporte (presque) rien en intérêts, mais on peut la dépenser tout de suite.",
    "vars": [
     [
      "R(Monétaire,t)",
      "rendement nominal de la monnaie"
     ]
    ],
    "effects": [
     "Rendement réel de la monnaie = −π_t : l'inflation « mange » la valeur de la monnaie."
    ],
    "example": "avec une inflation de 3 % : on perd 3 % de pouvoir d'achat en gardant des billets."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Si tu achètes une action à 100 francs, reçois 3 francs de dividende et la revends 105, tu gagnes 8 %. Si tu gardes 100 francs sous ton matelas, tu ne gagnes rien (et tu perds si les prix montent).",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "**Les rendements nominaux** (retrancher l'inflation pour obtenir le rendement réel – voir relation de Fisher).\n- **Actions : droit de propriété.** Risque attaché aux versements des dividendes et au prix futur (= rendement du capital). \\(\\mathcal R(Action,t)=\\dfrac{dividende_{t+1}+prix_{t+1}}{prix_t}\\) (« anticipation » : le prix auquel je pourrais revendre ; équivalent du taux d'intérêt). Durée de vie d'une action = infinie, sauf si faillite. Le prix est basé sur des anticipations : \\(prix_t=\\sum_{s=0}^{\\infty}\\dfrac{dividendes_{t+s}}{\\prod_{s=0}^{\\infty}\\mathcal R_{t+s}}\\).\n- **Obligataire :** contrats de dette émis par des États/entreprises, contractualisant un **remboursement à maturité** et des **coupons** (versements intérimaires). \\(\\mathcal R(Obligataire,t)=\\dfrac{coupon_{t+1}+prix_{t+1}}{prix_t}\\). Si \\(prix_{t+1}\\) augmente, \\(\\mathcal R_t>1\\) et vice versa.\n  - Deux principaux éléments de différenciation : (1) **maturité** (de « jour le jour » à des prêts de 30 ans) ; (2) **risque de défaut** : probabilité que l'émetteur ne puisse pas rembourser les intérêts ou le capital à l'échéance, plus ou moins élevé suivant le profil de l'émetteur (AAA vs junk bonds, etc.).\n- **Produits monétaires :** ils n'ont pas (ou peu) de rendement nominal mais sont **très liquides** (facilité de transaction et peu de risque) : \\(\\mathcal R(Monétaire,t)\\approx1\\).",
  "short": "Les rendements nominaux (retrancher l'inflation pour obtenir le rendement réel – voir relation de Fisher).",
  "graph": null
 },
 {
  "id": "7.2.3",
  "title": "Arbitrage et marchés « efficients »",
  "type": "point",
  "formulas": [
   {
    "title": "Attractivité d'un actif",
    "tex": "\\mathcal{A}_t(Actif)\\approx\\mathbb{E}[\\mathcal{R}_t]-\\Big(\\gamma\\times Var[\\mathcal{R}_t]+\\beta\\times Cov[\\mathcal{R}_t,Y_t]\\Big)",
    "intuition": "Un actif est d'autant plus attractif qu'il rapporte beaucoup en moyenne, qu'il est peu risqué (variance faible) et qu'il protège contre les mauvaises périodes (covariance négative avec le revenu).",
    "vars": [
     [
      "\\mathbb E[\\mathcal R_t]",
      "rendement espéré"
     ],
     [
      "\\gamma",
      "aversion au risque"
     ],
     [
      "Var[\\mathcal R_t]",
      "variance du rendement (volatilité)"
     ],
     [
      "\\beta",
      "sensibilité au hedge"
     ],
     [
      "Cov[\\mathcal R_t,Y_t]",
      "covariance entre rendement et revenu agrégé"
     ]
    ],
    "effects": [
     "↑ E[R] ⇒ ↑ attractivité.",
     "↑ γ (plus d'aversion au risque) ou ↑ Var[R] ⇒ ↓ attractivité.",
     "↓ Cov[R,Y] (actif « hedge ») ⇒ ↑ attractivité (si β > 0)."
    ],
    "example": "E[R] = 1,06, γ = 0,5, Var = 0,02, β = 0,1, Cov = 0,05 ⇒ A ≈ 1,06 − (0,01 + 0,005) = 1,045."
   },
   {
    "title": "Arbitrage : rendement espéré = taux sans risque + prime de risque",
    "tex": "\\mathbb{E}[\\mathcal{R}_t(Actif)]\\overset{arbitrage}{\\approx}1+i_t+PrimeRisk_t\\qquad PrimeRisk_t=\\gamma\\times Var[\\mathcal{R}_t]+\\beta\\times Cov[\\mathcal{R}_t,Y_t]",
    "intuition": "Sur des marchés efficients, tout actif rapporte le taux sans risque plus une prime qui compense son risque. Si ce n'était pas le cas, des investisseurs achèteraient ou vendraient jusqu'à ce que ça le soit.",
    "vars": [
     [
      "i_t",
      "taux sans risque de court terme (taux interbancaire)"
     ],
     [
      "PrimeRisk_t",
      "prime de risque"
     ]
    ],
    "effects": [
     "↑ i_t ⇒ ↑ rendement attendu de tous les actifs (ancrage).",
     "↑ prime de risque (plus de variance ou de covariance) ⇒ ↑ rendement exigé.",
     "Spread junk/AAA (γ = β = 0) : E[R(junk)] ≈ E[R(AAA)] + P(défaut)."
    ],
    "example": "i = 2 %, prime de risque = 3 % ⇒ rendement espéré ≈ 5 %. Pour une obligation junk avec 4 % de probabilité de défaut : elle doit rapporter ≈ 4 points de plus qu'une AAA."
   }
  ],
  "steps": [],
  "warning": "L'ancrage de tous les rendements sur le taux sans risque est une simplification : dans les données, la relation entre marchés d'actions et marché monétaire est plus complexe.",
  "example": "Si deux boulangeries vendent le même pain mais que la première est moins chère, tout le monde ira à la première, qui montera ses prix, jusqu'à ce que les deux soient équivalentes. Sur les marchés financiers, ce « va-et-vient » est instantané.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "**« L'attractivité »** d'un actif au moment de son achat/vente en \\(t\\) (élevée : je veux acheter ; faible : je veux vendre) **dépend de son rendement espéré net** (inconnu, car on ne connaît pas le prix du futur ; espérance mathématique du rendement) **de la prime de risque** : \\(\\mathcal A_t(Actif)\\approx\\mathbb E[\\mathcal R_t]-\\big(\\gamma\\times Var[\\mathcal R_t]+\\beta\\times Cov[\\mathcal R_t,Y_t]\\big)\\), où \\(\\mathbb E[\\mathcal R_t]\\) est le rendement espéré.\n\nAu niveau macroéconomique, la **prime de risque a 2 principales composantes** :\n1. **Volatilité de l'actif :** \\(Var[\\mathcal R_t]\\) est la variance du rendement et \\(\\gamma\\) caractérise le **degré d'aversion au risque** des opérateurs financiers. Les « gros » opérateurs sont souvent « risque-neutres » (\\(\\gamma\\approx0\\)) ; plus les investisseurs sont averses au risque, plus \\(\\gamma\\) est élevé.\n2. **Exposition aux fluctuations macroéconomiques :** \\(Cov(\\mathcal R_t,Y_t)\\) est la covariance entre rendement de l'actif et revenu agrégé. **« Hedge » si négatif** (couverture contre risque macro) ; **« leverage » si positif.**\n   - **Hedge** (couverture) : technique d'investissement utilisée pour **limiter le risque** de variations de prix défavorables ; elle ne vise pas à générer des bénéfices mais à **réduire les pertes**. Avoir un hedge nous protège des fluctuations, ce que la plupart des investisseurs recherchent.\n   - **Leverage** : l'utilisation de l'endettement pour accroître les gains potentiels d'un investissement.\n\n**Hypothèse des « marchés efficients » :** grand volume de transactions, opérateurs sophistiqués. Tout différentiel d'attractivité entre actifs est **immédiatement exploité** (ex. : « algorithmic trading »). **Conséquence : à l'équilibre de marché, il n'y a plus de possibilités d'arbitrage et le rendement espéré (net de la prime de risque) est égalisé à travers les actifs.**\n\n**Pourquoi ?** Si \\(\\mathcal A(Actif1)<\\mathcal A(Actif2)\\) ⇒ **ventes** de l'actif 1 et **achats** de l'actif 2 ⇒ Prix(Actif1) ↓ et Prix(Actif2) ↑ ⇒ \\(\\mathbb E[\\mathcal R(Actif1)]\\uparrow\\) et \\(\\mathbb E[\\mathcal R(Actif2)]\\downarrow\\) **jusqu'à égalisation des « attractivités ».**\n\n**Exemple : spread de taux sur la dette souveraine** (en supposant \\(\\gamma=\\beta=0\\)) : \\(\\mathbb E[\\mathcal R(junk)]\\approx\\mathbb E[\\mathcal R(AAA)]+\\mathbb P(\\text{« défaut »})\\).\n\n**NB :** \\(\\beta\\) : sensibilité des investisseurs à la notion de hedge ; si \\(\\beta>0\\) → on souhaite avoir un hedge.\n\n**Synthèse et « réduction de la complexité » :** dans OA/DA, on considère **un seul taux d'intérêt nominal \\(i_t\\)**, correspondant au **taux interbancaire**, sans risque de défaut (AAA), à court terme (1 semaine, 2 semaines, etc. ; ex. : Euribor, SARON). **Du fait des marchés efficients, les rendements de tous les autres actifs s'en déduisent implicitement grâce aux primes de risque :** \\(\\mathbb E[\\mathcal R_t(Actif)]\\overset{arbitrage}{\\approx}1+i_t+PrimeRisk_t\\), avec \\(PrimeRisk_t=\\gamma\\times Var[\\mathcal R_t]+\\beta\\times Cov[\\mathcal R_t,Y_t]\\). Cet **ancrage du prix des actifs sur le taux sans risque de court terme est une simplification** : dans les données, la dépendance entre marchés actions et monétaire est complexe.\n\nDans ce « modèle » où l'on regarde la DA et l'OA, on part du principe qu'il y a un taux d'intérêt \\(i_t\\) = le taux principal. Grâce à ce taux (court terme, sans risque), on peut trouver les autres taux en y ajoutant une prime de risque. Cette prime de risque est utilisée pour les taux à LT, car c'est plus risqué de prendre un taux à LT qu'à CT (l'environnement économique peut changer, on peut ne pas être dans un cas sans risque AAA).",
  "short": "« L'attractivité » d'un actif au moment de son achat/vente en (élevée :",
  "graph": null
 },
 {
  "id": "7.2.4",
  "title": "La courbe des taux",
  "type": "point",
  "formulas": [
   {
    "title": "Courbe des taux",
    "tex": "i_{t+m}=i_t+\\Delta(\\text{maturité}=m)\\qquad\\Delta(m)\\equiv\\gamma\\times Var[\\mathcal{R}]+\\beta\\times Cov[\\mathcal{R},Y]",
    "intuition": "Le taux d'un prêt à m années est le taux de court terme plus un supplément (prime) qui dépend de la durée et du risque macro.",
    "vars": [
     [
      "i_{t+m}",
      "taux à maturité m"
     ],
     [
      "i_t",
      "taux de court terme (contrôlé par la banque centrale)"
     ],
     [
      "\\Delta(m)",
      "prime de maturité (spread)"
     ]
    ],
    "effects": [
     "↑ i_t ⇒ ↑ tous les taux (translation de la courbe).",
     "↑ Δ(m) (économie en croissance, Cov ↑) ⇒ courbe plus pentue.",
     "↓ Cov[R,Y] (récession anticipée) ⇒ ↓ Δ ⇒ courbe aplatie, voire inversée."
    ],
    "example": "i_t = 2 % ; Δ(1 an) = 0,3 %, Δ(5 ans) = 0,9 %, Δ(10 ans) = 1,2 % ⇒ taux à 1 an = 2,3 %, 5 ans = 2,9 %, 10 ans = 3,2 %."
   },
   {
    "title": "Taux de long terme dans le modèle",
    "tex": "i_{LT}=i_t+\\Delta",
    "intuition": "Dans la suite du cours, on simplifie : le taux de long terme est égal au taux directeur plus une prime constante Δ.",
    "vars": [
     [
      "i_{LT}",
      "taux nominal de long terme"
     ],
     [
      "\\Delta",
      "prime de risque / maturité"
     ]
    ],
    "effects": [
     "↓ i_t (baisse du taux directeur) ⇒ ↓ i_LT (si Δ inchangé) ⇒ ↑ investissement.",
     "↑ Δ (aversion au risque, crise) ⇒ ↑ i_LT ⇒ ↓ investissement."
    ],
    "example": "i_t = 1 %, Δ = 1,5 % ⇒ i_LT = 2,5 %."
   }
  ],
  "steps": [],
  "warning": "Une courbe des taux qui s'inverse est un signal d'alerte : les marchés anticipent une récession avant qu'elle ne se voie dans l'économie réelle.",
  "example": "Un prêt à 30 ans est plus risqué qu'un prêt à 1 semaine, donc il rapporte plus. Mais quand tout le monde craint une crise, les épargnants se précipitent sur les obligations longues pour « sécuriser » un rendement : leur prix monte, leur rendement baisse, et la courbe se creuse ou s'inverse.",
  "graphs": [
   "yield_curve"
  ],
  "figs": [
   {
    "src": "img/c7-courbe-taux-normale.jpg",
    "caption": "Courbe des taux : régime normal",
    "note": "Croissante : i_LT augmente avec la maturité (1, 2, 5, 10 ans) à partir de i_t."
   },
   {
    "src": "img/c7-courbe-taux-retournement.jpg",
    "caption": "Courbe des taux : retournement",
    "note": "Quand une récession est anticipée, le spread baisse sur les maturités concernées : la courbe peut devenir localement décroissante (inversion)."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "**Régime normal.** Considérons des obligations de long terme (**maturité \\(m\\)**) avec un profil de risque donné (=AAA) : leur rendement moyen (\\(\\mathbb E[\\mathcal R]=1+i_{t+m}\\)) va s'ancrer sur le taux de court terme \\(i_t\\) en fonction de leur maturité : \\(i_{t+m}=i_t+\\Delta(\\text{maturité}=m)\\).\n\n**NB :** ici le **spread de taux \\(\\Delta\\)** correspond à une **prime de maturité = prime de risque** (le spread de taux est la différence entre deux taux d'intérêt ou rendements sur une même échéance ; il mesure l'écart de rendement entre un actif risqué et un actif de référence considéré comme sans risque).\n- La « **courbe des taux** » est la relation entre maturité et \\(i_{LT}\\).\n- Le motif de couverture contre le risque macro explique sa forme. D'après les formules précédentes : \\(\\Delta(m)\\equiv\\gamma\\times Var[\\mathcal R]+\\beta\\times Cov[\\mathcal R,Y]=\\) prime de risque.\n\n**Régime normal de la courbe des taux :** \\(\\Delta(\\text{maturité}=m)\\) (+) et **la courbe des taux est croissante**.\n- Pourquoi ? Parce que **l'économie est en croissance**.\n- Intuition ? **Préférence pour consommer dans un futur proche** ; il faut donc plus compenser les épargnants sur les horizons lointains, et ceci d'autant plus que l'économie croît.\n- Techniquement, \\(Cov[\\mathcal R,Y]\\) augmente avec la maturité (leverage).\n\n**Retournement de conjoncture — crise et retournement :**\n- Lorsque les marchés **anticipent une récession** à un horizon donné, **le spread baisse** sur les maturités concernées.\n- Intuition ? **Préférence pour récupérer ses créances au moment de la crise** : l'attractivité de ces maturités augmente → leur prix d'achat augmente aujourd'hui (et donc leur rendement baisse).\n- Techniquement, ↓\\(Cov[\\mathcal R,Y]\\) (la couverture macro s'améliore).\n- Dans le cas de **crise majeure anticipée**, on peut observer une **inversion** (totale ou partielle) : \\(\\Delta(\\cdot)\\) localement décroissante.\n- **La courbe des taux est un indicateur avancé de la conjoncture future.** On voit arriver la crise dans la courbe des taux avant même qu'elle arrive dans le monde réel.\n- **Conclusion : la prime de maturité est contra-cyclique :** \\(\\Delta(\\text{maturité},Y_t)\\) : (+) en maturité, (−) en \\(Y_t\\).\n- **Propriété non modélisée dans nos équations :** on pose \\(i_{LT}=i_t+\\Delta\\) (l'évolution endogène de la maturité n'est pas prise en compte).",
  "short": "Régime normal. Considérons des obligations de long terme (maturité ) avec un profil de risque donné (=AAA) :",
  "graph": "yield_curve"
 },
 {
  "id": "7.3",
  "title": "Interventions de la banque centrale",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "",
  "short": "",
  "graph": null
 },
 {
  "id": "7.3.1",
  "title": "Les instruments de la politique monétaire",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "La banque centrale peut soit « annoncer le prix » (taux directeur) et laisser la quantité de monnaie s'ajuster, soit « décider de la quantité » (achats d'obligations) et laisser le taux s'ajuster. C'est comme un marchand qui fixe un prix ou qui fixe un stock.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [
   "Taux directeur : la BC contrôle i (exogène) et M est endogène → LM horizontale.",
   "Open-market : la BC contrôle M (exogène) et i est endogène → LM croissante."
  ],
  "explanation": "**Marché interbancaire** = lieu où les opérateurs (banques commerciales) s'échangent des **liquidités** (entre elles et/ou avec la banque centrale) à court terme, au **taux interbancaire d'équilibre \\(i_t\\)**. Il y a **2 principaux types d'interventions** de la banque centrale (BC) pour apporter ou reprendre des liquidités sur ce marché :\n\n1. **Fixation des taux directeurs**\n   - Légalement, la BC est **market-maker** (c'est elle qui fixe les prix) : obligation de fournir un **prix d'achat (taux plancher)** et un **prix de vente (taux plafond)** de la liquidité. (NB : les banques commerciales utilisent le taux plafond pour emprunter des fonds sur le marché monétaire lorsque d'autres sources de liquidité sont indisponibles ; ce taux sert de référence pour le coût maximum du financement à court terme.)\n   - **Taux plancher/plafond encadrent le taux du marché interbancaire.** Lorsque le taux de marché frappe la bande de fluctuations, les opérateurs vont engager des transactions avec la BC.\n   - **Conceptuellement, la BC contrôle \\(i_t\\) (exogène) ; \\(M_t\\) est endogène.**\n2. **Opération d'open-market**\n   - La BC **achète (ou vend) des obligations de maturité \\(m\\)** contre une **injection (un retrait) de liquidités**.\n   - Le taux d'intérêt de maturité \\(m\\) réagit suite aux variations des prix de l'obligataire. Transmission à l'ensemble de la courbe des taux : impact sur la sphère réelle.\n   - Typiquement de la dette souveraine peu risquée, maturité courte (ex. AAA, 1 an). Mais le **Quantitative Easing** (politique non conventionnelle) consiste à acheter de la dette publique **et privée** à des horizons plus longs : c'est risqué mais cela permet d'impacter directement la sphère réelle.\n   - **Conceptuellement, la BC contrôle \\(M_t\\) (exogène) et \\(i_t\\) est endogène !**\n\n**NB :** il y a de plus en plus de politique de taux (1) et de moins en moins de politique de masse (2). Le processus de création monétaire est en fait encore plus complexe car les banques commerciales contribuent aussi à la création de liquidités.",
  "short": "Marché interbancaire = lieu où les opérateurs (banques commerciales) s'échangent des liquidités (entre elles et/ou avec la banque centrale) à court terme, au taux interbancaire d'équilibre .",
  "graph": null
 },
 {
  "id": "7.3.2",
  "title": "Transmission de la politique monétaire",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Quand la banque centrale baisse son taux, c'est comme baisser le niveau d'une piscine : toute la surface (toutes les maturités) descend, mais pas forcément de la même façon. Et quand le niveau est déjà au fond (taux = 0), il faut agir sur la partie profonde (les taux longs).",
  "graphs": [
   "yield_curve"
  ],
  "figs": [
   {
    "src": "img/c7-transmission-taux.jpg",
    "caption": "Transmission d'une baisse des taux directeurs à la courbe des taux",
    "note": "Étape 1 : pression à la baisse sur les taux de court terme. Étape 2 : arbitrage des opérateurs, baisse des taux de long terme (spread inchangé)."
   },
   {
    "src": "img/c7-bc-peut-agir.jpg",
    "caption": "Quand i_t = 0 : la BC agit sur les grandes maturités",
    "note": "Si i_t = 0, la BC ne peut plus baisser les premières maturités : elle peut agir sur les maturités plus longues."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "**Des marchés financiers à la sphère réelle :**\n- Les actions de la BC **impactent directement le marché interbancaire** → impact sur \\(i_t\\) de court terme.\n- Arbitrages et positions des opérateurs financiers contribuent à la **transmission de la politique monétaire à l'ensemble de la courbe des taux**.\n- **C'est l'ajustement des taux de long terme \\(i_{LT}\\) qui est pertinent pour la sphère réelle** (I & C).\n\n**Exemple d'une injection de liquidités par open-market / baisse des taux directeurs :**\n- **Étape 1 :** pression à la baisse sur les taux de court terme (CT).\n- **Étape 2 :** réaction d'arbitrage des opérateurs ; baisse des taux de long terme (LT) (**spread inchangé**).\n\n**Si \\(i_t=0\\)**, les BC ne peuvent pas baisser plus (on ne peut pas vraiment aller en dessous de 0) : la BC ne peut pas agir sur les premières années → **il faut agir sur les grandes maturités** (d'où le Quantitative Easing).",
  "short": "Des marchés financiers à la sphère réelle :",
  "graph": "yield_curve"
 },
 {
  "id": "7.3.3",
  "title": "Conséquences pour la relation LM – I",
  "type": "point",
  "formulas": [
   {
    "title": "LM avec cible de taux",
    "tex": "i_t=i^*\\ (\\text{exogène})\\qquad\\frac{M_t}{P_t}=L(Y^d_t,i^*)\\ (M_t\\text{ endogène})",
    "intuition": "Si la BC fixe le taux, elle fournit toute la monnaie demandée à ce taux : LM est une droite horizontale.",
    "vars": [
     [
      "i^*",
      "taux directeur (cible)"
     ],
     [
      "M_t",
      "masse monétaire (endogène)"
     ]
    ],
    "effects": [
     "↑ i* ⇒ LM horizontale se déplace vers le haut.",
     "↑ Y ⇒ ↑ M (la BC fournit plus de monnaie), i inchangé."
    ],
    "example": "i* = 2 % : quel que soit Y, i = 2 %."
   },
   {
    "title": "LM avec cible de masse",
    "tex": "\\frac{M^*}{P_t}=L(Y^d_t,i_t)\\ (i_t\\text{ endogène})",
    "intuition": "Si la BC fixe la quantité de monnaie, c'est le taux d'intérêt qui s'ajuste : plus l'activité est forte, plus le taux est élevé. LM est croissante.",
    "vars": [
     [
      "M^*",
      "masse monétaire (cible)"
     ],
     [
      "i_t",
      "taux d'intérêt (endogène)"
     ]
    ],
    "effects": [
     "↑ M* ⇒ LM se déplace vers le bas/droite (i baisse pour un Y donné).",
     "↑ Y ⇒ ↑ i (pente positive)."
    ],
    "example": "Même exemple que ci-dessus : M*/P = 100, L = 0,5 Y − 10 i ⇒ i = 0,05 Y − 10."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Un restaurateur peut fixer son prix et servir tous les clients qui viennent (taux directeur), ou fixer le nombre de couverts et laisser le prix monter quand la salle est pleine (masse monétaire).",
  "graphs": [
   "is_lm"
  ],
  "figs": [
   {
    "src": "img/c7-lm-horizontale.jpg",
    "caption": "LM avec taux directeur (LM horizontale)",
    "note": "La BC fixe i* : LM est une droite horizontale dans le plan (Y, i)."
   },
   {
    "src": "img/c7-lm-croissante.jpg",
    "caption": "LM avec masse monétaire (LM croissante)",
    "note": "La BC fixe M* : i est endogène, LM croît avec Y."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "(LM) = 1 équation, **2 instruments possibles** pour la politique monétaire.\n- **Instrument n°1 = taux directeurs :** \\(i_t=i^*\\), une cible de taux exogène, manipulée par la BC. \\(M_t\\) est endogène et réagit aux mouvements du marché interbancaire. **LM est horizontale** dans le graphe IS/LM.\n- **Instrument n°2 = masse monétaire :** \\(M_t=M^*\\), cible de masse monétaire exogène, manipulée par la BC. \\(i_t\\) est endogène et réagit aux mouvements du marché interbancaire. **LM est croissante** dans le graphe IS/LM.\n\n**Taux ou masse ?**\n- **Régime macroéconomique « normal » :** la BC utilise la **politique de taux**, car cela **stabilise davantage la DA**.\n- **Période d'instabilité macro :** la BC peut utiliser une politique de masse monétaire.",
  "short": "(LM) = 1 équation, 2 instruments possibles pour la politique monétaire.",
  "graph": "is_lm"
 },
 {
  "id": "7.4",
  "title": "Politique macroéconomique de la demande",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "",
  "short": "",
  "graph": null
 },
 {
  "id": "7.4.1",
  "title": "Le modèle IS/LM",
  "type": "point",
  "formulas": [
   {
    "title": "Système IS/LM (avec prime Δ)",
    "tex": "\\begin{cases}Y^d_t=C\\big(Y^d_t-T,\\;i_t+\\Delta-\\pi^a_{LT}\\big)+I\\big(Y^d_t,\\;i_t+\\Delta-\\pi^a_{LT}\\big)+G\\\\[2mm]\\dfrac{M_t}{P_t}=L\\big(Y^d_t,\\;i_t\\big)\\end{cases}",
    "intuition": "Deux équations, deux inconnues : la demande Y et le taux i (ou la masse M). Les politiques (G, T, M* ou i*) sont les paramètres que l'État choisit.",
    "vars": [
     [
      "Y^d_t, i_t (ou M_t)",
      "variables endogènes"
     ],
     [
      "G, T, M^* ou i^*",
      "paramètres exogènes de politique"
     ],
     [
      "P_t, \\pi^a_{LT}",
      "pris comme donnés"
     ],
     [
      "\\Delta",
      "prime entre taux court et taux long"
     ]
    ],
    "effects": [
     "Chaque changement d'un paramètre de politique déplace IS ou LM et change l'équilibre (voir 7.4.2)."
    ],
    "example": "Avec cible de taux i* : le taux est fixé ; seule IS détermine Y. Avec cible de masse : Y et i se déterminent ensemble."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "IS est la courbe « combien les gens veulent acheter pour chaque taux » ; LM est la courbe « combien de monnaie est disponible à chaque taux ». Leur croisement dit quel est le niveau d'activité et le taux d'intérêt de l'économie.",
  "graphs": [
   "is_lm"
  ],
  "figs": [
   {
    "src": "img/c7-is-lm-cibles.jpg",
    "caption": "IS/LM : cible de taux directeur vs cible de masse monétaire",
    "note": "À gauche : LM horizontale (i*) ; à droite : LM croissante (M*). L'équilibre est à l'intersection avec IS."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "**Caractérisation algébrique.**\n- **Marché des biens et services (IS)**, revenu agrégé = demande agrégée : \\(Y^d_t=C\\big(Y^d_t-T,\\;i_t+\\Delta-\\pi^a_{LT}\\big)+I\\big(Y^d_t,\\;i_t+\\Delta-\\pi^a_{LT}\\big)+G\\).\n- **Sur le marché interbancaire (LM)**, offre de monnaie = demande de monnaie : \\(\\dfrac{M_t}{P_t}=L(Y^d_t,i_t)\\).\n\n**Équilibre :**\n- \\(\\{G;T;(M^*\\text{ ou }i^*)\\}\\) sont des **paramètres exogènes de politique économique**.\n- On prend le **prix \\(P_t\\)** et les **anticipations des marchés \\(\\pi^a_{LT}\\)** comme donnés (résoudre OA & DA pour trouver leur valeur d'équilibre).\n- **Demande agrégée \\(Y^d_t\\)** et **(\\(i_t\\) ou \\(M_t\\))** sont les **variables endogènes**. Elles s'ajustent pour que les 2 relations soient vérifiées. Sur le marché des biens et services : ajustement par le **niveau de demande \\(Y^d_t\\)**. Sur le marché interbancaire : ajustement par (**\\(i_t\\) ou \\(M_t\\)**).\n\n**Caractérisation graphique :** à gauche, **cible de taux directeur** (LM horizontale à \\(i^*\\), IS décroissante) ; à droite, **cible de masse monétaire** (LM croissante, IS décroissante). L'équilibre est à l'intersection.",
  "short": "Caractérisation algébrique. Marché des biens et services (IS), revenu agrégé = demande agrégée :",
  "graph": "is_lm"
 },
 {
  "id": "7.4.2",
  "title": "Statique comparative",
  "type": "point",
  "formulas": [
   {
    "title": "Système d'équilibre implicite",
    "tex": "\\begin{cases}IS:\\;u(Y^d_t,i_t,Z)=0\\\\ LM:\\;v(Y^d_t,i_t,Z)=0\\end{cases}\\qquad Z\\in\\{G,\\,T,\\,M^*\\text{ ou }i^*\\}",
    "intuition": "L'équilibre est la solution de deux équations qui dépendent d'un paramètre de politique Z. Quand Z change, l'équilibre change.",
    "vars": [
     [
      "u(\\cdot)",
      "équation du marché des biens (IS) mise sous la forme « = 0 »"
     ],
     [
      "v(\\cdot)",
      "équation du marché monétaire (LM) mise sous la forme « = 0 »"
     ],
     [
      "Z",
      "paramètre de politique manipulé"
     ]
    ],
    "effects": [
     "Z → Z + ΔZ ⇒ nouvel équilibre (Y + ΔY, i + Δi)."
    ],
    "example": "Z = G : u(Y, i, G) = Y − C(Y−T) − I(i) − G = 0."
   },
   {
    "title": "Différentiation totale du système",
    "tex": "\\begin{cases}u'_Y\\,\\Delta Y+u'_i\\,\\Delta i+u'_Z\\,\\Delta Z=0\\\\ v'_Y\\,\\Delta Y+v'_i\\,\\Delta i+v'_Z\\,\\Delta Z=0\\end{cases}\\;\\xrightarrow{\\text{résolution}}\\;\\begin{cases}\\Delta Y/\\Delta Z=\\dots\\\\ \\Delta i/\\Delta Z=\\dots\\end{cases}",
    "intuition": "Pour de petites variations, les effets s'additionnent : on a deux équations linéaires en ΔY et Δi, qu'on sait résoudre.",
    "vars": [
     [
      "u'_Y,u'_i,u'_Z,v'_Y,v'_i,v'_Z",
      "dérivées partielles (données)"
     ],
     [
      "\\Delta Y,\\Delta i",
      "variations des variables endogènes"
     ]
    ],
    "effects": [
     "Le signe de ΔY/ΔZ et de Δi/ΔZ s'obtient directement à partir des signes des dérivées."
    ],
    "example": "Voir 7.4.4 : ΔY/ΔG = 1/(1 − C') (cible de taux) ou 1/(1 − C' + I'L'_Y/L'_i) (cible de masse)."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "La statique comparative, c'est comme déplacer un curseur de réglage (ΔZ) et regarder de combien se déplace le point d'équilibre.",
  "graphs": [
   "is_lm"
  ],
  "figs": [],
  "proofs": [
   {
    "title": "Démonstration : de l'équilibre à la différentiation",
    "steps": [
     {
      "text": "Avant la perturbation, l'équilibre vérifie :",
      "tex": "u(Y,i,Z)=0\\quad\\text{et}\\quad v(Y,i,Z)=0"
     },
     {
      "text": "Après la perturbation, il vérifie :",
      "tex": "u(Y+\\Delta Y,i+\\Delta i,Z+\\Delta Z)=0\\quad\\text{et}\\quad v(Y+\\Delta Y,i+\\Delta i,Z+\\Delta Z)=0"
     },
     {
      "text": "On soustrait (après − avant) :",
      "tex": "u(Y+\\Delta Y,i+\\Delta i,Z+\\Delta Z)-u(Y,i,Z)=0\\quad\\text{(idem pour }v)"
     },
     {
      "text": "Développement au premier ordre :",
      "tex": "u'_Y\\Delta Y+u'_i\\Delta i+u'_Z\\Delta Z=0"
     }
    ]
   }
  ],
  "remember": [],
  "explanation": "{G ; T ; (M* ou i*)} sont des **variables de politique économique qui influencent la demande agrégée** caractérisée par IS/LM. Elles peuvent être manipulées par le gouvernement (ou la banque centrale) **dans la mesure où cela reste compatible avec la contrainte budgétaire de l'État.**\n\n**Que devient la demande agrégée lorsque la puissance publique change une des variables exogènes de politique \\(Z\\), avec \\(Z=\\{G;T;(M^*\\text{ ou }i^*)\\}\\) ?**\n- En économie, cette analyse de la perturbation de l'équilibre s'appelle « **faire une statique comparative** ». Cela permet de comprendre l'influence de l'intervention publique.\n- Mathématiquement, c'est simple et toujours traité de la même manière : il faut faire appel à la **différenciation des équations d'équilibre**.\n\n**Résolution faite dans le cas d'une politique de masse monétaire :** \\(M^*\\) exogène et \\(i_t\\) endogène (logique identique dans le cas d'une politique de taux \\(i^*\\)).\n- La valeur d'équilibre des variables endogènes \\((Y^d_t,i_t)\\) est décrite par les 2 relations IS et LM, et dépend d'un paramètre exogène \\(Z\\) avec \\(Z=(G,T,\\text{ ou }M^*)\\). C'est donc un **système d'équations implicites** : IS : \\(u(Y^d_t,i_t,Z)=0\\) ; LM : \\(v(Y^d_t,i_t,Z)=0\\).\n- **Lorsque \\(Z\\) passe de manière exogène** (manipulation par l'État) **à la valeur \\(Z+\\Delta Z\\)**, l'équilibre est perturbé de \\(\\Delta Y^d_t\\) et \\(\\Delta i_t\\) et les nouvelles variables endogènes prennent pour valeur \\(Y^d_t+\\Delta Y^d_t\\) et \\(i_t+\\Delta i_t\\). (NB : \\(Z\\) = vecteur de variables exogènes.)\n- Les valeurs \\(\\Delta(Y^d_t,\\Delta i_t)\\) sont obtenues en **différenciant le système IS et LM** par rapport à \\(Y^d_t\\), \\(i_t\\) et \\(Z\\).\n- Avant et après la perturbation, l'équilibre est déterminé par \\(u(Y,i,Z)=0,\\;v(Y,i,Z)=0\\) (avant) et \\(u(Y+\\Delta Y,i+\\Delta i,Z+\\Delta Z)=0,\\;v(Y+\\Delta Y,i+\\Delta i,Z+\\Delta Z)=0\\) (après). **En soustrayant** (après − avant), on obtient \\(u(Y+\\Delta Y,i+\\Delta i,Z+\\Delta Z)-u(Y,i,Z)=0\\) et \\(v(\\dots)-v(Y,i,Z)=0\\).\n- À l'aide d'un **développement au premier ordre** (raisonnable si \\(\\Delta Z\\sim\\%\\)), on obtient la **différentiation totale du système** d'équations d'équilibre par rapport aux endogènes et à l'exogène manipulée : \\(u'_Y\\Delta Y+u'_i\\Delta i+u'_Z\\Delta Z=0\\) et \\(v'_Y\\Delta Y+v'_i\\Delta i+v'_Z\\Delta Z=0\\) (les dérivées sont **données**). **Résolution du système :** \\(\\Delta Y/\\Delta Z=\\dots\\) et \\(\\Delta i/\\Delta Z=\\dots\\)\n- Cette méthode analytique **se généralise immédiatement** à des situations avec \\(n\\) variables endogènes, \\(n\\) relations d'équilibre et \\(p\\) variables exogènes (\\(X_1,\\dots,X_p\\)). Méthode bien plus puissante que l'analyse graphique !\n\n**Comment savoir quoi différencier :**\n- si \\(X_t\\) = variable **endogène** : on garde \\(X_t\\) → \\(dX_t\\neq0\\) ;\n- si \\(X_t\\) = variable **exogène qui bouge** : on garde \\(X_t\\) → \\(dX_t\\neq0\\) ;\n- si \\(X_t\\) = variable **exogène qui ne bouge pas** : \\(dX_t=0\\).",
  "short": "{G ; T ; (M* ou i*)} sont des variables de politique économique qui influencent la demande agrégée caractérisée par IS/LM.",
  "graph": "is_lm"
 },
 {
  "id": "7.4.3",
  "title": "Contrainte budgétaire",
  "type": "point",
  "formulas": [
   {
    "title": "Contrainte budgétaire de l'État (en niveau)",
    "tex": "G-T=\\frac{M}{P}+\\frac{Dette}{P}",
    "intuition": "Le déficit de l'État (dépenses − impôts) doit être financé : soit en créant de la monnaie, soit en émettant de la dette.",
    "vars": [
     [
      "G-T",
      "déficit public"
     ],
     [
      "M/P",
      "monnaie créée (réelle)"
     ],
     [
      "Dette/P",
      "dette émise (réelle)"
     ]
    ],
    "effects": [
     "↑ G (sans ↑ T) ⇒ ↑ M/P ou ↑ Dette/P.",
     "↑ T ⇒ réduit le besoin de financement."
    ],
    "example": "G = 110, T = 100 ⇒ déficit = 10 ⇒ financé par 10 de dette (ou 6 de dette et 4 de monnaie créée)."
   },
   {
    "title": "Contrainte budgétaire en différences",
    "tex": "\\Delta G-\\Delta T=\\frac{\\Delta M}{P}+\\frac{\\Delta Dette}{P}\\qquad\\text{ou}\\qquad dG-dT=\\frac{dM}{P}+\\frac{dDette}{P}",
    "intuition": "Si l'État change un instrument, il doit en changer au moins un autre pour que le budget reste équilibré.",
    "vars": [
     [
      "\\Delta G,\\Delta T,\\Delta M,\\Delta Dette",
      "variations des instruments"
     ]
    ],
    "effects": [
     "↑ dG de 1 sans ↑ dT : ↑ dette de 1 (ou ↑ monnaie de 1, ou une combinaison).",
     "Seuls 3 instruments sur 4 sont indépendants."
    ],
    "example": "dG = +10 et dT = +4 ⇒ dDette/P + dM/P = +6."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Un ménage qui dépense plus (G ↑) sans gagner plus (T constant) doit emprunter (dette) ou vendre quelque chose : le budget doit toujours « boucler ». L'État aussi, mais il peut aussi créer de la monnaie.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "**La contrainte budgétaire en niveau.** L'État peut jouer sur le niveau des **dépenses publiques** (\\(G\\), politique budgétaire), les **impôts** (\\(T\\), politique fiscale), les **taux directeurs** ou la **masse monétaire** (politique monétaire), la **dette publique** (politique de la dette). En économie fermée, la **contrainte budgétaire (consolidée État-Banque centrale)** est égale à : \\(G-T=\\dfrac{M}{P}+\\dfrac{Dette}{P}\\).\n\n**NB : on ne peut pas utiliser les 4 instruments de manière autonome !**\n- Financement du déficit public par **émission de dette publique** et **seigneuriage / monétisation de la dette**. Illustration : **crise de la dette souveraine en zone Euro (≈ 2010)** → la BCE est autonome des gouvernements et l'achat de dette sur les marchés primaires est interdit (mais OK sur marché secondaire après 2010).\n- En économie ouverte, il faut rajouter les variations de réserve officielle.\n- Enfin, il peut être utile dans certains cas de séparer le bilan de l'État et le bilan de la banque centrale.\n\n**La contrainte budgétaire en différences :** la contrainte budgétaire est aussi vérifiée en **différences premières** : \\(\\Delta G-\\Delta T=\\dfrac{\\Delta M}{P}+\\dfrac{\\Delta Dette}{P}\\). Ainsi, **toute variation d'un des instruments de politique économique doit être compensée par une variation d'un ou de plusieurs autres instruments, de manière à maintenir la contrainte budgétaire.** L'État ne dispose en fait que de **3 instruments indépendants** de politique économique : la contrainte budgétaire pose une limite à l'utilisation des instruments de politique économique.",
  "short": "La contrainte budgétaire en niveau. L'État peut jouer sur le niveau des dépenses publiques (, politique budgétaire), les impôts (, politique fiscale), les taux directeurs ou la masse monétaire (politique monétaire), la dette publique (politique de la dette).",
  "graph": null
 },
 {
  "id": "7.4.4",
  "title": "Impact sur la demande agrégée des politiques macroéconomiques",
  "type": "point",
  "formulas": [
   {
    "title": "Multiplicateur des dépenses publiques (cible de taux directeur)",
    "tex": "\\begin{cases}dY=C'\\,dY+dG\\\\ dM/P=L'_Y\\,dY\\end{cases}\\;\\Longrightarrow\\;\\frac{dY}{dG}=\\frac{1}{1-C'}>0",
    "intuition": "Si la banque centrale maintient le taux fixe, chaque euro de dépense publique en plus génère 1/(1−C') euros de revenu : le revenu supplémentaire est consommé en partie, qui devient un autre revenu, etc.",
    "vars": [
     [
      "C'",
      "propension marginale à consommer"
     ],
     [
      "dY/dG",
      "multiplicateur des dépenses publiques"
     ]
    ],
    "effects": [
     "↑ dG ⇒ ↑ dY (de 1/(1−C') fois plus).",
     "↑ C' ⇒ ↑ multiplicateur.",
     "di = 0 : le taux ne bouge pas, donc pas d'éviction financière.",
     "(même méthode, T) ↑ dT ⇒ dY/dT = −C'/(1−C') < 0 : un impôt de plus fait baisser Y."
    ],
    "example": "C' = 0,9 ⇒ dY/dG = 10 : +1 million de dépense publique → +10 millions de PIB. Avec C' = 0,6 : 2,5. (Ordre de grandeur réel : dG = +1 million € → dY ≈ +1,4 million € en France.)"
   },
   {
    "title": "Multiplicateur des dépenses publiques (cible de masse monétaire)",
    "tex": "\\frac{dY}{dG}=\\frac{1}{1-C'+I'\\,L'_Y/L'_i}>0\\qquad\\text{avec}\\quad di=-\\frac{L'_Y}{L'_i}\\,dY>0",
    "intuition": "Quand la BC fixe la quantité de monnaie, la hausse de la demande fait monter le taux d'intérêt, ce qui décourage l'investissement : c'est l'effet d'éviction, qui réduit le multiplicateur.",
    "vars": [
     [
      "I'L'_Y/L'_i>0",
      "terme d'éviction financière"
     ],
     [
      "di",
      "hausse du taux d'intérêt"
     ]
    ],
    "effects": [
     "↑ dG ⇒ ↑ dY (moins qu'avec cible de taux) et ↑ i (di > 0).",
     "↑ |I'| (investissement très sensible au taux) ⇒ éviction plus forte ⇒ multiplicateur plus faible.",
     "↑ L'_Y ou ↓ |L'_i| (LM plus pentue) ⇒ éviction plus forte."
    ],
    "example": "C' = 0,8 ⇒ cible de taux : 5. Si I'L'_Y/L'_i = 0,3 : cible de masse : 1/(0,2 + 0,3) = 2. L'éviction divise le multiplicateur par 2,5."
   },
   {
    "title": "Chaîne du multiplicateur keynésien",
    "tex": "\\Delta Y^d=\\Delta G+C'\\Delta G+C'^2\\Delta G+\\dots=\\Delta G\\,(1+C'+C'^2+\\dots)=\\Delta G\\cdot\\frac{1}{1-C'}",
    "intuition": "La dépense publique initiale devient revenu, dont une part C' est consommée, ce qui devient revenu, dont une part C' est consommée… C'est une somme géométrique.",
    "vars": [
     [
      "C'^n\\Delta G",
      "effet de la n-ième « vague » de dépenses"
     ]
    ],
    "effects": [
     "↑ C' ⇒ chaque vague est plus grande, la somme est plus grande."
    ],
    "example": "C' = 0,9, ΔG = 1 million : 1 + 0,9 + 0,81 + … = 10 millions."
   }
  ],
  "steps": [],
  "warning": "Éviction financière : avec cible de masse monétaire, la hausse du taux d'intérêt réduit l'effet de la politique budgétaire. Avec cible de taux, il n'y a pas d'éviction car i* est fixé.",
  "example": "Si l'État construit une route (dG), les ouvriers dépensent leur salaire chez les commerçants, qui dépensent chez d'autres... Mais si l'État emprunte beaucoup, les taux d'intérêt montent et les entreprises renoncent à certains investissements : une partie de l'effet est « chassée ».",
  "graphs": [
   "is_lm_fiscal"
  ],
  "figs": [
   {
    "src": "img/c7-eviction.jpg",
    "caption": "IS/LM : éviction financière (ΔG > 0, cible de masse monétaire)",
    "note": "Effet 1 : IS se déplace vers la droite (multiplicateur keynésien) ; effet 2 : le taux monte (de i₀ à i₀ + Δi), ce qui freine l'investissement (éviction financière)."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "À titre d'illustration, nous analysons le cas de la **politique budgétaire, \\(dG\\gtrless0\\)**. En premier lieu, il est crucial de **spécifier les modalités de financement** de la politique publique considérée. Ici nous supposons qu'elle est **financée par la dette** : \\(dG=\\dfrac{dDette}{P}\\) (cette relation sera combinée à la différenciation de l'équilibre). Que devient la demande agrégée lorsque \\(dG>0\\) (\\(\\Rightarrow\\dfrac{dDette}{P}>0\\)) ? On suppose une expansion budgétaire pour cadrer la discussion : chaîne causale (intuitions), résolution analytique (indépendante du signe de \\(dG\\)).\n\n**Résolution analytique : IS/LM avec cible de taux directeur**\n\n**1. Contexte :** IS/LM (simplifié) avec **cible de taux directeur** : \\(Y=C(Y-T)+I(i^*+\\Delta-\\pi^a)+G\\) et \\(M/P=L(Y,i^*)\\). **On agit uniquement sur \\(G\\)**, donc \\(dT=di^*=0\\) car on n'y touche pas.\n- \\(Y\\) endogène → \\(dY\\) ; \\(T\\) exogène **non touché** → pas de différenciation ; \\(i^*\\) exogène (la BC le manipule, ici il ne bouge pas) → pas de différenciation ; \\(G\\) exogène manipulé → différencié → \\(dG\\) ; \\(M\\) endogène (réagit aux manipulations, mais n'est pas directement manipulé) ; \\(P\\) endogène → \\(dM/P\\) ; \\(L\\) → on différencie \\(L\\) que par sa 1ère variable (\\(Y\\)) car ici \\(i^*\\) ne bouge pas → \\(L'_YdY\\).\n- On obtient : \\(dY=C'dY+dG\\) et \\(dM/P=L'_YdY\\). Donc \\(dY(1-C')=dG\\) :\n\n\\(\\dfrac{dY}{dG}=\\dfrac{1}{1-C'}>0\\) → **multiplicateur des dépenses publiques, multiplicateur keynésien**, avec \\(1-C'>0\\). Signifie qu'en augmentant \\(G\\) de 1 unité avec une cible de taux directeur, l'État augmente \\(Y\\) de \\(1/(1-C')\\).\n\n**Chaîne causale :** \\(G\\uparrow\\), \\(Y\\uparrow\\), \\(C\\uparrow\\), \\(Y\\uparrow\\), \\(C\\uparrow\\), … (\\(C'\\) = propension marginale à consommer ≈ 0,9). Exemple : \\(+1\\) million, puis \\(C'\\times1=0{,}9\\), puis \\(C'^2=0{,}81\\), … **= multiplicateur keynésien.** Formellement : \\(\\Delta Y^d=\\Delta G+C'\\Delta G+C'^2\\Delta G+\\dots=\\Delta G(1+C'+C'^2+\\dots)=\\Delta G\\cdot\\dfrac{1}{1-C'}\\), donc \\(\\dfrac{\\Delta Y^d}{\\Delta G}=\\dfrac{1}{1-C'}>0\\).\n\n**Résolution analytique : IS/LM avec cible de masse monétaire**\n\n**2. Contexte :** IS/LM (simplifié) avec **cible de masse monétaire** : \\(Y=C(Y-T)+I(i+\\Delta-\\pi^a)+G\\) et \\(M^*/P=L(Y,i)\\) ; \\(M^*\\) exogène, mais ne bouge pas ici → \\(dM^*=0\\).\n- Différentielles IS et LM : \\(dY=C'dY+I'\\cdot di+dG\\) et \\(0=L'_YdY+L'_idi\\).\n- LM : \\(L'_YdY+L'_idi=0\\Rightarrow di=-\\dfrac{L'_YdY}{L'_i}\\). IS : \\(dY=C'dY+I'\\Big(-\\dfrac{L'_YdY}{L'_i}\\Big)+dG\\Rightarrow dY\\Big(1-C'+I'\\dfrac{L'_Y}{L'_i}\\Big)=dG\\).\n- On obtient le **multiplicateur des dépenses publiques** : \\(\\dfrac{dY}{dG}=\\dfrac{1}{1-C'+I'\\cdot L'_Y/L'_i}>0\\) (« **éviction financière** »).\n- Signes : \\(1-C'>0\\) ; \\(I'<0\\), \\(L'_Y>0\\), \\(L'_i<0\\) → \\(I'L'_Y/L'_i>0\\). **Puisqu'on rajoute le terme positif au dénominateur (éviction financière), le multiplicateur devient plus petit qu'avant** → \\(dY/dG|_{i^*}>dY/dG|_{M^*}\\) : l'effet d'une expansion budgétaire avec **taux directeur est plus fort** qu'avec **cible de masse monétaire**.\n\n**Chaîne causale (cible de masse monétaire) :** \\(G\\uparrow\\), \\(Y^d\\uparrow\\), \\(C\\uparrow\\), \\(Y^d\\uparrow\\), … (même logique du multiplicateur keynésien). **Mais** il y a une **rétroaction sur les marchés financiers** : \\(L(Y\\uparrow,i)\\) : la demande de liquidité augmente → **vente de titres → prix sur les marchés financiers baissent → rendement des actifs financiers augmente (\\(i\\uparrow\\)) → l'investissement diminue beaucoup car très sensible à \\(i\\) → la consommation diminue → la demande \\(Y^d\\) diminue → effets contradictoires !!!** (Il faut que \\(i\\) augmente pour que \\(L\\) reste stable ; effet d'éviction financière.)\n\n**Résolution graphique (\\(\\Delta G>0\\), cible de masse monétaire) :**\n- Effet de \\(\\Delta G>0\\) sur la courbe IS ? Pour un \\(r\\) fixé, \\(Y\\) augmente pour rééquilibrer le marché : déplacement **vers la droite de la courbe IS**.\n- Pas d'effet de \\(\\Delta G\\) sur la courbe LM.\n- **Nouvel équilibre ?** Dynamiquement, les **taux s'ajustent toujours très rapidement**. L'économie est donc en permanence située sur LM ; l'ajustement de \\(Y\\) sur IS prenant plus de temps. **Effet 1 : multiplicateur keynésien. Effet 2 : éviction financière.**",
  "short": "À titre d'illustration, nous analysons le cas de la politique budgétaire, .",
  "graph": "is_lm_fiscal"
 },
 {
  "id": "7.4.5",
  "title": "La politique monétaire",
  "type": "point",
  "formulas": [
   {
    "title": "Multiplicateur monétaire (cible de taux directeur)",
    "tex": "\\begin{cases}dY=C'\\,dY+I'\\,di^*\\\\ dM/P=L'_Y\\,dY+L'_i\\,di^*\\end{cases}\\;\\Longrightarrow\\;(1-C')\\,dY=I'\\,di^*\\;\\Longrightarrow\\;\\frac{dY}{di^*}=\\frac{I'}{1-C'}<0",
    "intuition": "Si la BC baisse son taux directeur, l'investissement augmente, ce qui relance la demande et déclenche l'effet multiplicateur.",
    "vars": [
     [
      "I'",
      "sensibilité de l'investissement au taux (négative)"
     ],
     [
      "di^*",
      "variation du taux directeur"
     ]
    ],
    "effects": [
     "↓ i* (di* < 0) ⇒ ↑ Y (dY > 0).",
     "↑ i* ⇒ ↓ Y (contraction de la demande).",
     "↑ |I'| ⇒ effet plus fort. ↑ C' ⇒ effet plus fort (multiplicateur)."
    ],
    "example": "I' = −20 par point de taux, C' = 0,8. Baisse de i* de 1 point (di* = −1) : dY = (−20)(−1)/(0,2) = 100."
   },
   {
    "title": "Multiplicateur monétaire (cible de masse monétaire)",
    "tex": "\\frac{dY}{dM^*/P}=\\frac{I'/L'_i}{1-C'+I'\\,L'_Y/L'_i}>0",
    "intuition": "En augmentant la quantité de monnaie, la BC fait baisser le taux d'intérêt, ce qui stimule l'investissement et la demande (avec un léger effet d'éviction).",
    "vars": [
     [
      "dM^*/P",
      "variation de la masse monétaire réelle"
     ]
    ],
    "effects": [
     "↑ M* ⇒ ↑ Y (dY > 0) et ↓ i (au total le taux baisse malgré l'éviction).",
     "↑ |I'| ⇒ ↑ effet. ↑ |L'_i| (LM plus plate) ⇒ effet plus fort sur Y."
    ],
    "example": "I' = −20, L'_i = −10, L'_Y = 0,5, C' = 0,8 : dY/(dM/P) = (2)/(0,2 + (−20)(0,5)/(−10)) = 2/(0,2 + 1) ≈ 1,67."
   }
  ],
  "steps": [],
  "warning": "dY/di* < 0 : une hausse du taux directeur contracte la demande. dY/d(M*/P) > 0 : une hausse de la masse monétaire relance l'économie.",
  "example": "Baisser les taux directeurs, c'est comme baisser le prix du crédit : les entreprises empruntent et investissent plus, les ménages consomment plus, ce qui crée des revenus supplémentaires pour d'autres. Quand le taux est déjà à zéro, la banque centrale doit « injecter de la monnaie » autrement.",
  "graphs": [
   "is_lm"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "**IS/LM (simplifié) avec cible de taux directeur**\n\n**Détente monétaire = baisse des taux directeurs : \\(di^*<0\\).**\n- **Chaîne causale :** \\(i^*\\downarrow\\) → \\(i_{LT}\\downarrow\\) (\\(=i^*+\\Delta\\) : l'ensemble des maturités baisse) → \\(I\\uparrow\\) (augmente peu, même si pas modélisé dans IS), \\(Y^d\\uparrow\\), \\(C\\uparrow\\), \\(Y^d\\uparrow\\), … → multiplicateur \\(Y^d\\) ↑↑.\n- **Multiplicateur monétaire** (différenciation de l'équilibre) : \\(dY=C'dY+I'di^*\\) et \\(dM/P=L'_YdY+L'_idi^*\\). Donc \\((1-C')dY=I'di^*\\) → \\(\\dfrac{dY}{di^*}=\\dfrac{I'}{1-C'}<0\\) → **quand on augmente les taux, on contracte la demande.**\n- (\\(Y\\) endogène, \\(T\\) non touché → non différencié, \\(i^*\\) exogène et fixé par la BC → différencié, \\(G\\) exogène non manipulé, \\(M\\) endogène et non manipulé.)\n\n**IS/LM (simplifié) avec cible de masse monétaire**\n\n**Détente monétaire = injection de liquidités** (on augmente \\(M^*\\)) par opération d'open-market : \\(dM^*=-dDette>0\\). Lorsque la BC achète des titres avec la liquidité qu'elle a créée, elle achète des titres à maturité court terme car la BC n'aime pas prendre des risques → achat de type AAA. (Contrainte budgétaire : \\(dM+dDette=0\\), avec \\(dM>0\\) et \\(dDette<0\\).)\n- **Chaîne causale :** \\(I\\) endogène, \\(G\\) non touché, \\(M^*\\) exogène et manipulé. \\(M^*\\uparrow\\), \\(i\\downarrow\\) (\\(i+\\Delta\\downarrow\\) : toute la courbe de taux baisse) → \\(I\\uparrow\\) (devient plus facile pour l'entreprise d'acheter du capital physique) → \\(Y^d\\uparrow\\) (relance l'économie) → \\(L\\uparrow\\) → \\(i\\uparrow\\) (un peu : **effet d'éviction financière**). **Au total \\(i\\downarrow>i\\uparrow\\).**\n- **Multiplicateur monétaire** (différenciation de l'équilibre) : \\(dY=C'dY+I'di\\) et \\(\\dfrac{dM^*}{P}=L'_YdY+L'_idi\\). On isole \\(di=\\Big(\\dfrac{dM^*}{P}-L'_YdY\\Big)\\dfrac{1}{L'_i}\\) et on remplace dans IS, d'où :\n\n\\(\\dfrac{dY}{dM^*/P}=\\dfrac{I'/L'_i}{1-C'+I'\\cdot L'_Y/L'_i}>0\\) → **quand on augmente la masse monétaire, on relance l'économie.**",
  "short": "IS/LM (simplifié) avec cible de taux directeur",
  "graph": "is_lm"
 },
 {
  "id": "7.4.6",
  "title": "Remarques diverses",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Un médicament qui met 5 trimestres à agir peut arriver quand le patient est déjà guéri (ou pire) : c'est le risque d'une politique conjoncturelle qui arrive trop tard.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [
   "Cible de taux : dY/dG = 1/(1−C') ; dY/di* = I'/(1−C') < 0.",
   "Cible de masse : dY/dG = 1/(1−C'+I'L'_Y/L'_i) (éviction) ; dY/d(M*/P) = (I'/L'_i)/(1−C'+I'L'_Y/L'_i) > 0.",
   "Contrainte budgétaire : dG − dT = dM/P + dDette/P."
  ],
  "explanation": "- **Le « policy mix »** = couplage des politiques macro **dans les limites autorisées par la contrainte budgétaire** : \\(dG-dT=\\dfrac{dM}{P}+\\dfrac{dDette}{P}\\). Si par exemple on a une variation de \\(G\\), on devra la compenser par une variation de \\(T\\), de la dette ou de \\(M\\). **En combinant les 2 instruments, on aura 3 différentiels** : \\(dIS\\), \\(dLM\\), \\(dG=\\frac{dM}{P}+\\frac{dDette}{P}\\).\n- **Le chiffrage des multiplicateurs :** la bonne conduite des politiques publiques nécessite des versions augmentées et quantifiables de IS/LM : les **modèles macroéconométriques**. Ils permettent de quantifier l'intensité des effets d'une politique sur les variables macro. **Ordre de grandeur : \\(dG=+1\\) million € du PIB → \\(dY^d=+1{,}4\\) million € en France.**\n- **Temps de latence des interventions :**\n  - Sur le **marché des biens et services**, l'inertie comportementale des entreprises/ménages fait que l'ajustement du revenu national prend du temps (**≈ 6-8 trimestres**).\n  - Sur le **marché de la monnaie**, la grande réactivité des opérateurs financiers fait que l'ajustement est plus rapide (la transmission des taux d'intérêt de long terme à l'investissement étant elle aussi assez rapide) (**≈ 3-4 trimestres**).\n  - En pratique, le **délai de réaction moyen des économies européennes à des mesures de politique conjoncturelle est de 5 trimestres.** Ce temps de latence rend périlleuse la réponse de politique économique à des chocs conjoncturels : la politique peut prendre son plein effet lorsque la conjoncture aura changé…\n- **Le modèle IS/LM explique-t-il bien les données ?** Oui ! (cf. cours de BSc 1).",
  "short": "Le « policy mix » = couplage des politiques macro dans les limites autorisées par la contrainte budgétaire :",
  "graph": null
 },
 {
  "id": "7.5",
  "title": "Stabilisation et politique de taux",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "",
  "short": "",
  "graph": null
 },
 {
  "id": "7.5.1",
  "title": "Modèle IS/LM augmenté",
  "type": "point",
  "formulas": [
   {
    "title": "IS/LM augmenté de chocs",
    "tex": "\\begin{cases}Y^d_t=C\\big(Y^d_t-T,\\;i_t+\\Delta-\\pi^a_{LT}\\big)+I\\big(Y^d_t,\\;i_t+\\Delta-\\pi^a_{LT}\\big)+G+\\tilde u\\\\[2mm]\\dfrac{M_t}{P_t}=L(Y^d_t,\\;i_t)+\\tilde v\\end{cases}",
    "intuition": "On ajoute à IS un choc de demande (ũ) et à LM un choc de demande de liquidité (ṽ), qui peuvent être positifs ou négatifs.",
    "vars": [
     [
      "\\tilde u",
      "choc sur la demande de biens et services (confiance, richesse…)"
     ],
     [
      "\\tilde v",
      "choc sur la demande de liquidité (portefeuilles)"
     ],
     [
      "Var(\\tilde v)>Var(\\tilde u)",
      "LM plus volatile que IS"
     ]
    ],
    "effects": [
     "ũ > 0 ⇒ IS se déplace vers la droite ⇒ ↑ Y^d (et ↑ i si cible de masse).",
     "ũ < 0 ⇒ IS à gauche ⇒ ↓ Y^d.",
     "ṽ > 0 (demande de monnaie ↑) ⇒ LM à gauche ⇒ ↑ i (cible de masse) ⇒ ↓ Y^d.",
     "ṽ < 0 ⇒ LM à droite ⇒ ↓ i ⇒ ↑ Y^d."
    ],
    "example": "une victoire à la Coupe du monde : ũ = +2 (en unités de demande) ; un krach boursier : ṽ > 0 et ũ < 0."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Un grand événement sportif met tout le monde de bonne humeur : les gens dépensent plus (choc positif sur IS). Un krach boursier fait fuir vers le liquide et réduit la richesse : double choc (LM et IS).",
  "graphs": [
   "shock_policy"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "**Modélisation des chocs macroéconomiques.** L'économie est en permanence sujette à des **chocs exogènes** (rajouter un peu de « stochastique »), négatifs ou positifs, plus ou moins gros, affectant les comportements de **consommation**, d'**investissement** ou de **demande de liquidités** ⇒ la demande agrégée va être perturbée et \\(Y^d_t\\) fluctue aléatoirement. Représentation des chocs affectant la DA : \\(\\tilde u\\) : **choc sur la demande de B&S** ; \\(\\tilde v\\) : **choc sur la demande de liquidité**.\n- Les chocs \\((\\tilde u;\\tilde v)\\) peuvent être positifs ou négatifs.\n- **Les chocs sur LM sont plus volatils que ceux sur IS : \\(Var(\\tilde v)>Var(\\tilde u)\\).**\n  - LM est sous-tendue par des **arbitrages financiers** sur la composition des portefeuilles entre titres/liquidités. Et les opérateurs de marché sont sophistiqués et sensibles aux flux d'information et aux anticipations.\n  - IS est composée de **variables réelles qui ont plus d'inertie** : par exemple, la consommation incompressible des ménages et des administrations publiques ; les effets d'addiction ; etc.\n- → Des politiques macroéconomiques peuvent être implémentées pour **amortir l'effet de ces chocs** et **stabiliser la demande**.\n\n**Exemples de chocs** (ces événements affectent-ils IS, LM ou les deux relations ?) :\n1. **Victoire à la coupe du monde de football** : IS : ↑ moral des ménages ; \\(\\tilde u>0\\) → \\(Y^d_t\\uparrow\\).\n2. **Prévision par le FMI d'une sortie de crise précoce :** IS : ↑ moral des ménages et des entreprises ; \\(\\tilde u>0\\). LM : les entreprises feront plus de chiffre d'affaires → perspectives de hausse des dividendes ⇒ les opérateurs financiers rebalancent leur portefeuille vers plus d'actions et moins de liquidités ; \\(\\tilde v<0\\).\n3. **Krach du marché actions ?** LM : les opérateurs financiers rebalancent leur portefeuille vers plus de liquidités pour limiter la prise de risque ; \\(\\tilde v>0\\). IS : richesse financière des ménages diminue ⇒ ↓ consommation ; \\(\\tilde u<0\\) (**effet de richesse**).",
  "short": "Modélisation des chocs macroéconomiques. L'économie est en permanence sujette à des chocs exogènes (rajouter un peu de « stochastique »), négatifs ou positifs, plus ou moins gros, affectant les comportements de consommation, d'investissemen",
  "graph": "shock_policy"
 },
 {
  "id": "7.5.2",
  "title": "Quel instrument ?",
  "type": "point",
  "formulas": [
   {
    "title": "Intervention pour compenser un choc négatif de demande (−u)",
    "tex": "di=\\frac{du}{I'}\\qquad\\text{et}\\qquad\\frac{dM}{P}=L'_i\\,di",
    "intuition": "Pour compenser un choc de demande −u (u > 0 est la taille du choc), il faut modifier le taux de di = du/I' (une baisse, car I' < 0), puis fournir la monnaie correspondante dM/P = L'_i·di. L'intervention demande de connaître précisément I', L'_i et la taille du choc.",
    "vars": [
     [
      "du",
      "taille du choc de demande −u (du > 0)"
     ],
     [
      "I'",
      "sensibilité de l'investissement au taux"
     ],
     [
      "L'_i",
      "sensibilité de la demande de monnaie au taux"
     ]
    ],
    "effects": [
     "Un choc −u plus grand ⇒ une baisse de taux plus grande nécessaire (di = du/I' < 0).",
     "Si on se trompe sur I' ou sur du ⇒ on sur- ou sous-stimule l'économie."
    ],
    "example": "choc −u de taille du = 10 ; I' = −5 par point de taux : di = 10/(−5) = −2, soit une baisse de 2 points (qui ajoute 2 × 5 = 10 d'investissement et compense le choc). Si L'_i = −10 : dM/P = (−10)(−2) = +20 de monnaie à injecter."
   },
   {
    "title": "Choc de liquidité et politique de taux",
    "tex": "\\text{Cible de taux : }\\frac{dM}{P}=dv\\ (\\text{endogène})\\;\\Rightarrow\\;dY=0\\qquad\\qquad\\text{Cible de masse : }\\frac{dM}{P}=dv\\ (\\text{injection})\\;\\Rightarrow\\;LM_2=LM_0",
    "intuition": "Face à un choc de demande de monnaie, la politique de taux n'a rien à faire : la BC fournit automatiquement la monnaie demandée. Avec une cible de masse, il faut injecter exactement dv.",
    "vars": [
     [
      "dv",
      "choc de demande de liquidité"
     ]
    ],
    "effects": [
     "Politique de taux : Y inchangé après un choc +v (neutralisation complète).",
     "Politique de masse : un choc +v contracte Y si la BC n'injecte pas dv."
    ],
    "example": "dv = +5 : avec cible de taux, M s'ajuste automatiquement de +5 ; avec cible de masse, il faut une injection de +5 pour éviter la contraction."
   }
  ],
  "steps": [],
  "warning": "Confondre un choc +u avec un choc −v conduit à une réponse contre-productive. « Ne rien faire » peut être préférable à une politique proactive mal calibrée.",
  "example": "Si une secousse touche la monnaie (ṽ) et que la banque centrale fixe le taux, elle absorbe la secousse sans que l'économie réelle ne la sente. Si c'est un choc de demande (ũ), la politique de taux ne le corrige pas toute seule.",
  "graphs": [
   "shock_policy"
  ],
  "figs": [
   {
    "src": "img/c7-choc-v-taux.jpg",
    "caption": "Scénario 1 : choc +v avec politique de taux",
    "note": "LM₀ ne bouge pas : E₀ = E₁. Pas besoin d'intervenir."
   },
   {
    "src": "img/c7-choc-v-masse.jpg",
    "caption": "Scénario 2 : choc +v avec politique de masse",
    "note": "+v contracte l'économie en E₁ (LM₁) ; une injection de liquidité ramène à E₀ (LM₀ = LM₂)."
   },
   {
    "src": "img/c7-choc-u-taux.jpg",
    "caption": "Scénario 3 : choc −u avec politique de taux",
    "note": "IS₁ à gauche : forte contraction (Y₁) ; intervention pour revenir en E₂ (+dM, i₁)."
   },
   {
    "src": "img/c7-choc-u-masse.jpg",
    "caption": "Scénario 4 : choc −u avec politique de masse",
    "note": "Effet de l'éviction monétaire (i₀ → i₁) ; intervention +dM pour revenir en Y₀."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "À des fins de **stabilisation de DA**, quel choix opère la Banque Centrale entre un instrument de **masse monétaire** vs **taux directeur** ?\n\n**Analyse graphique** du cadre IS/LM augmenté d'un choc exogène sur IS ou sur LM : \\(Y=C+I+G-u\\) ; \\(\\dfrac{M}{P}=L(Y,i)+v\\). **4 scénarios possibles** : choc \\(-u\\) ou \\(+v\\) et intervention avec une politique de taux ou de masse monétaire. \\(E_0\\) = avant le choc, \\(E_1\\) = après le choc sans intervention, \\(E_2\\) = après le choc avec intervention de l'État.\n\n**(1) Choc \\(+v\\) avec politique de taux :**\n- Le choc \\(+v\\) **ne déplace pas LM₀**. Réaction endogène : \\(\\dfrac{dM}{P}=dv\\).\n- **Pas besoin d'intervenir !** La politique de taux **neutralise complètement l'impact des chocs monétaires** sur la sphère réelle. Rien ne change sur la courbe des taux.\n\n**(2) Choc \\(+v\\) avec politique de masse :**\n- \\(+v\\) se traduit par une **contraction en \\(E_1\\)** (LM se déplace vers la gauche : \\(M^*_0/P=L(Y,i)+v\\)).\n- **Injection de liquidité** (création de masse monétaire) permet de revenir en \\(E_0\\) (\\(LM_0=LM_2\\)) : \\(\\dfrac{M^*_1}{P}=L(Y,i)+v\\) avec \\(M^*_1>M^*_0\\). Intervention : injection \\(\\dfrac{dM}{P}=dv\\).\n- **La réponse adaptée suppose de mesurer avec précision \\(+v\\).**\n\n**(3) Choc \\(-u\\) avec politique de taux** et **(4) choc \\(-u\\) avec politique de masse :** IS se déplace vers la gauche. **En l'absence d'intervention, récession + forte sous une politique de taux** (car i* reste fixé, alors qu'avec une cible de masse, i baisse de lui-même et amortit le choc). Dans les 2 cas, **intervention** pour que \\(di=\\dfrac{du}{I'}\\) et \\(\\dfrac{dM}{P}=L'_idi\\) (ce qui ramène \\(Y\\) en \\(E_0\\)). ⇒ **Intervention délicate à calibrer** car elle exige une estimation précise des élasticités et du choc \\(-u\\).\n\n**Conclusions :**\n1. **Réponse contre-productive si les chocs sont mal identifiés.** Confusion entre \\(+u\\) et \\(-v\\) ! Ce danger est réel en présence d'incertitude sur la nature/ampleur des chocs. « **Ne rien faire** » peut être préférable à une politique de stabilisation proactive mal calibrée.\n2. **Quel instrument utilisent les banques centrales (BC) ?**\n   - Si la **volatilité de \\(v\\)** domine, alors la **politique de taux** est préférable.\n   - Si la **volatilité de \\(u\\)** domine, alors la **politique de masse** est préférable.\n   - En pratique, dans un régime macroéconomique normal, **les chocs sur LM sont plus fréquents que les chocs sur IS**. Dans ce cas, la politique de stabilisation du revenu agrégé est plus simple à mener avec une **politique de taux** (qui ne nécessite pas de mesurer avec exactitude l'ampleur du choc) qu'avec une politique de masse monétaire.\n⇒ **Dans la suite du cours, on supposera (sauf mention contraire) que la BC mène une politique de taux en fixant de manière exogène un taux directeur \\(i^*\\).**",
  "short": "À des fins de stabilisation de DA, quel choix opère la Banque Centrale entre un instrument de masse monétaire vs taux directeur ?",
  "graph": "shock_policy"
 },
 {
  "id": "7.5.3",
  "title": "Règle de taux",
  "type": "point",
  "formulas": [
   {
    "title": "Règle de Taylor (simplifiée)",
    "tex": "i^*_t=(r^*+\\pi^a_{LT}-\\Delta)+\\theta\\,(\\pi_t-\\pi^*)\\qquad\\Longleftrightarrow\\qquad i^*_t+\\Delta-\\pi^a_{LT}=r^*+\\theta\\,(\\pi_t-\\pi^*)",
    "intuition": "La BC fixe un taux « neutre » (r* + inflation attendue − prime) et le relève quand l'inflation dépasse la cible (θ mesure sa réactivité). Le taux réel de long terme est alors égal à r* + θ(π − π*).",
    "vars": [
     [
      "i^*_t",
      "taux directeur"
     ],
     [
      "r^*",
      "taux d'intérêt réel naturel (r* ≈ PMK)"
     ],
     [
      "\\pi^a_{LT}",
      "inflation anticipée de long terme"
     ],
     [
      "\\Delta",
      "prime de maturité"
     ],
     [
      "\\theta",
      "réactivité de la BC à l'écart d'inflation"
     ],
     [
      "\\pi_t,\\pi^*",
      "inflation observée et cible (≈ 2 %)"
     ]
    ],
    "effects": [
     "↑ π_t (au-dessus de π*) ⇒ ↑ i* ⇒ ↑ r_LT ⇒ ↓ I, ↓ C ⇒ ↓ Y^d ⇒ ↓ π.",
     "↓ π_t (sous π*) ⇒ ↓ i* ⇒ ↑ Y^d.",
     "↑ θ ⇒ réaction plus forte de la BC.",
     "↑ r* ⇒ ↑ i* (même π).",
     "↑ π* (cible plus élevée) ⇒ ↓ i* (pour un π donné)."
    ],
    "example": "r* = 2 %, π^a = 2 %, Δ = 1 %, θ = 0,5, π* = 2 %. Si π = 4 % : i* = (2 + 2 − 1) + 0,5 (4 − 2) = 3 + 1 = 4 %. Si π = 2 % : i* = 3 %."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Un thermostat : quand il fait trop chaud (inflation trop haute), la BC refroidit (monte les taux) ; quand il fait trop froid (inflation trop basse), elle réchauffe (baisse les taux). θ règle la sensibilité du thermostat.",
  "graphs": [
   "taylor"
  ],
  "figs": [],
  "proofs": [],
  "remember": [
   "Règle de Taylor : i* = (r* + π^a − Δ) + θ(π − π*).",
   "Objectif 1 : inflation ≈ π* ≈ 2 %. Objectif 2 : r_LT proche de r* ≈ PMK.",
   "Si choc dominant sur LM (v) ⇒ politique de taux. Si choc dominant sur IS (u) ⇒ politique de masse."
  ],
  "explanation": "**À quel niveau \\(i^*\\) la BC fixe-t-elle son taux directeur ?**\n- **Objectif 1 : atteindre une cible d'inflation \\(\\pi^*\\)** (typiquement autour de 2 %). Augmenter \\(i^*\\) si \\(\\pi_t>\\pi^*\\) afin de contracter la demande \\(Y^d_t\\) (et donc \\(\\pi_t\\downarrow\\) à l'équilibre OA-DA). Diminuer \\(i^*\\) si \\(\\pi_t<\\pi^*\\) afin de relancer la demande \\(Y^d_t\\) (et donc \\(\\pi_t\\uparrow\\) à l'équilibre OA-DA).\n- **Objectif 2 : politique monétaire « neutre »** qui ne « distord » pas l'économie réelle. Manipuler la courbe des taux afin que le **taux d'intérêt réel de LT soit proche de son « niveau naturel » \\(r^*\\)** (lui-même déterminé par la démographie, la TFP, le stock de capital : \\(r^*\\approx MPK\\)). \\(C\\) et \\(I\\) dépendent de \\(i^*+\\Delta-\\pi^a_{LT}=r^a_{LT}\\) ; but : \\(r^a_{LT}\\) se rapproche de \\(r^*\\).\n\n**La règle de Taylor** (très populaire parmi les BC) définit un taux directeur qui poursuit ces deux objectifs : \\(i^*_t=(r^*+\\pi^a_{LT}-\\Delta)+\\theta(\\pi_t-\\pi^*)\\).\n- Règle dite **simplifiée** ici, car ignorant l'objectif d'output-gap (chômage). Sauf mention contraire, on posera dans le cours que le taux directeur suit cette règle.\n- (Dans les années post-crise de 2008, ce type de règle fut mis provisoirement en suspens et les BC se tournèrent vers le **Quantitative Easing** (politique de masse monétaire).)",
  "short": "À quel niveau la BC fixe-t-elle son taux directeur ?",
  "graph": "taylor"
 },
 {
  "id": "7.6",
  "title": "Courbe de demande agrégée",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "",
  "short": "",
  "graph": null
 },
 {
  "id": "7.6.1",
  "title": "La relation décroissante entre inflation et demande agrégée",
  "type": "point",
  "formulas": [
   {
    "title": "Chaîne causale de la DA",
    "tex": "\\pi_t\\uparrow\\;\\Rightarrow\\;i^*_t\\uparrow\\;\\Rightarrow\\;I\\downarrow,\\,C\\downarrow\\;\\Rightarrow\\;Y^d_t\\downarrow",
    "intuition": "Quand l'inflation monte, la BC relève son taux, ce qui freine investissement et consommation, donc la demande.",
    "vars": [
     [
      "\\pi_t",
      "inflation"
     ],
     [
      "i^*_t",
      "taux directeur"
     ]
    ],
    "effects": [
     "↑ π ⇒ ↓ Y^d : la DA est décroissante dans le plan (Y, π)."
    ],
    "example": "π passe de 2 % à 4 % avec θ = 0,5 : i* monte de 1 point ; r_LT monte de 1 point ; I baisse ; Y^d baisse."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Quand les prix s'emballent, la banque centrale serre la vis : emprunter devient cher, on achète moins, la demande baisse. La demande globale est donc d'autant plus faible que l'inflation est élevée.",
  "graphs": [
   "da_curve"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "- La **courbe DA** représente, **pour chaque niveau possible de l'inflation \\(\\pi_t\\)**, le niveau de demande \\(Y^d_t\\) compatible avec IS et LM.\n- **Attention, inflation « possible » ≠ inflation « observée »** (celle résultant de l'équilibre macro OA/DA) !\n\n**Modèle IS/LM avec règle de Taylor :** \\(Y^d_t=C(Y^d_t-T,i^*_t+\\Delta-\\pi^a_{LT})+I(Y^d_t,i^*_t+\\Delta-\\pi^a_{LT})+G\\) (IS) ; \\(\\dfrac{M_t}{P_t}=L(Y^d_t,i^*_t)\\) (LM, \\(i^*\\) exogène, fixé par la BC) ; \\(i^*_t=(r^*+\\pi^a_{LT}-\\Delta)+\\theta(\\pi_t-\\pi^*)\\) (règle de Taylor).\n\nDans le modèle IS/LM, l'**inflation \\(\\pi_t\\) est « prise comme donnée »**. Comment une augmentation de \\(\\pi_t\\) impacte-t-elle le niveau de la demande agrégée \\(Y^d_t\\) ?\n1. Hausse de \\(\\pi_t\\) ;\n2. Hausse du taux directeur \\(i^*_t\\) (politique monétaire) ;\n3. Baisse de l'investissement et de la consommation (IS) ;\n4. Baisse de la demande agrégée \\(Y^d_t\\) (directement et indirectement via le multiplicateur keynésien).\n\n→ **Conclusion : \\(Y^d_t\\) diminue lorsque \\(\\pi_t\\) augmente. DA est décroissante.** (Courbe négative.)",
  "short": "La courbe DA représente, pour chaque niveau possible de l'inflation , le niveau de demande compatible avec IS et LM.",
  "graph": "da_curve"
 },
 {
  "id": "7.6.2",
  "title": "Construction de la courbe DA",
  "type": "point",
  "formulas": [
   {
    "title": "DA implicite (IS + règle de Taylor)",
    "tex": "Y^d_t=C\\big(Y^d_t-T,\\;r^*+\\theta(\\pi_t-\\pi^*)\\big)+I\\big(Y^d_t,\\;r^*+\\theta(\\pi_t-\\pi^*)\\big)+G",
    "intuition": "On remplace le taux directeur dans IS par la règle de Taylor : la demande dépend maintenant de l'inflation.",
    "vars": [
     [
      "r^*+\\theta(\\pi_t-\\pi^*)",
      "taux réel de long terme fixé par la BC"
     ]
    ],
    "effects": [
     "↑ π_t ⇒ ↑ taux réel ⇒ ↓ C, ↓ I ⇒ ↓ Y^d."
    ],
    "example": "avec r* = 2 %, θ = 0,5, π* = 2 % : π = 2 % ⇒ r = 2 % ; π = 6 % ⇒ r = 4 %."
   },
   {
    "title": "Pente de la DA",
    "tex": "dY=C'_YdY+\\theta C'_\\pi d\\pi+I'_ydY+\\theta I'_\\pi d\\pi\\;\\Longrightarrow\\;\\frac{dY}{d\\pi}=\\theta\\,\\frac{C'_\\pi+I'_\\pi}{1-C'_Y-I'_y}<0",
    "intuition": "Quand l'inflation augmente d'un point, la demande baisse d'autant plus que la BC réagit fortement (θ grand) et que consommation et investissement sont sensibles au taux.",
    "vars": [
     [
      "C'_\\pi, I'_\\pi",
      "sensibilités de C et I au taux réel (négatives)"
     ],
     [
      "1-C'_Y-I'_y",
      "positif (stabilité du multiplicateur)"
     ]
    ],
    "effects": [
     "↑ θ ⇒ DA plus plate/ plus inclinée (réaction plus forte de la demande à π).",
     "↑ |C'_π| ou ↑ |I'_π| ⇒ pente plus forte.",
     "↑ C'_Y ⇒ ↑ multiplicateur ⇒ pente plus forte."
    ],
    "example": "θ = 0,5, C'_π + I'_π = −4 par point de taux réel, 1 − C'_Y − I'_y = 0,2 : dY/dπ = 0,5 × (−4)/0,2 = −10 (en unités de Y par point d'inflation)."
   },
   {
    "title": "Fonction DA à plusieurs variables",
    "tex": "Y^d_t=DA\\big(\\underset{(-)}{\\pi_t};\\;\\underset{(+)}{G},\\;\\underset{(-)}{T},\\;\\underset{(-)}{r^*},\\;\\underset{(+)}{\\pi^*}\\big)",
    "intuition": "La demande agrégée dépend de l'inflation (négativement) et des paramètres de politique : la dépense publique (+), les impôts (−), le taux naturel r* (−), la cible d'inflation π* (+).",
    "vars": [
     [
      "G,T",
      "politique budgétaire"
     ],
     [
      "r^*,\\pi^*",
      "paramètres de la règle de Taylor"
     ]
    ],
    "effects": [
     "↑ G, ↓ T, ↓ r*, ↑ π* ⇒ ↓ i* ⇒ ↑ Y^d pour chaque π : DA se déplace vers la droite."
    ],
    "example": "Hausse de G de 10 ⇒ DA se déplace à droite de 10/(1 − C' …) pour chaque niveau d'inflation."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Pense à la DA comme un menu : pour chaque niveau d'inflation (le « prix »), elle indique combien les gens veulent acheter (la « quantité »). Plus l'inflation est élevée, plus la banque centrale freine, moins on demande.",
  "graphs": [
   "da_curve"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "**Pour obtenir la DA de manière implicite**, il suffit de combiner (IS) et la règle monétaire : \\(Y^d_t=C\\big(Y^d_t-T,\\;r^*+\\theta(\\pi_t-\\pi^*)\\big)+I\\big(Y^d_t,\\;r^*+\\theta(\\pi_t-\\pi^*)\\big)+G\\) (car \\(i^*_t+\\Delta-\\pi^a_{LT}=r^*+\\theta(\\pi_t-\\pi^*)\\)).\n\n**Pour étudier le sens de variation**, il faut différencier l'équation IS-RM par rapport à \\(Y\\) et \\(\\pi\\) : \\(dY=C'_YdY+\\theta C'_\\pi d\\pi+I'_ydY+\\theta I'_\\pi d\\pi\\). En poussant le calcul :\n\n\\(\\dfrac{dY}{d\\pi}=\\theta\\,\\dfrac{C'_\\pi+I'_\\pi}{1-C'_Y-I'_y}<0\\) (avec \\(C'_\\pi<0\\), \\(I'_\\pi<0\\) au numérateur, et \\(1-C'_Y-I'_y>0\\) au dénominateur) → **pente négative.**\n\n**Mathématiquement**, pour obtenir l'expression algébrique de la relation DA, il « suffit » de résoudre l'équation IS-RM. On obtient alors une **fonction \\(DA(\\cdot)\\) à plusieurs variables** : \\(Y^d_t=DA(\\pi_t;\\,G,\\,T,\\,r^*,\\,\\pi^*)\\) avec les signes : \\(\\pi_t\\) (−), \\(G\\) (+), \\(T\\) (−), \\(r^*\\) (−), \\(\\pi^*\\) (+).",
  "short": "Pour obtenir la DA de manière implicite, il suffit de combiner (IS) et la règle monétaire :",
  "graph": "da_curve"
 },
 {
  "id": "7.6.3",
  "title": "Effet des politiques macroéconomiques sur la courbe DA",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Si l'État dépense plus, ou si la banque centrale baisse son taux, les gens veulent acheter plus quel que soit le niveau d'inflation : toute la courbe se décale vers la droite.",
  "graphs": [
   "da_curve"
  ],
  "figs": [
   {
    "src": "img/c7-da-deplacement.jpg",
    "caption": "Déplacement de la courbe DA",
    "note": "Un creusement du déficit public ou un desserrement monétaire déplace toute la courbe DA vers la droite (DA → DA′)."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "- La courbe DA représente la relation entre \\(Y^d\\) et \\(\\pi_t\\) à \\((G,T)\\) donnés.\n- Un **creusement du déficit public** (\\(d(G-T)>0\\)) ou un **desserrement monétaire** (\\(dr^*<0\\)) :\n  1. augmente \\(Y^d\\) pour chaque niveau d'inflation \\(\\pi\\) possible ;\n  2. résulte donc en un **déplacement vers la droite de toute la courbe DA** (DA → DA′).\n- (Griffonnage du cours : si \\(G\\uparrow\\), \\(T\\downarrow\\), \\(r^*\\downarrow\\) ou \\(\\pi^*\\uparrow\\) ⇒ \\(i^*\\downarrow\\) ⇒ \\(Y^d\\uparrow\\).)",
  "short": "La courbe DA représente la relation entre et à donnés.",
  "graph": "da_curve"
 },
 {
  "id": "7.6.4",
  "title": "Conclusion",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [
   "oa_da"
  ],
  "figs": [
   {
    "src": "img/c7-oa-da-schema.jpg",
    "caption": "Schéma OA/DA",
    "note": "OALT verticale, OACT croissante, DA décroissante (et DA′ après un choc de demande) : équilibres de court terme (CT) et de long terme (LT)."
   }
  ],
  "proofs": [],
  "remember": [
   "DA décroissante : ↑ π ⇒ ↑ i* ⇒ ↓ I, C ⇒ ↓ Y^d.",
   "Y^d = DA(π ; G, T, r*, π*) : signes (−)(+)(−)(−)(+).",
   "G ↑, T ↓, r* ↓, π* ↑ ⇒ DA se déplace vers la droite."
  ],
  "explanation": "**Ce qu'il nous reste à faire :**\n- la **construction de OA CT et LT** ;\n- **confronter OA et DA** pour déterminer l'**équilibre macroéconomique** \\((Y,\\pi)\\) de court et de long terme.",
  "short": "Ce qu'il nous reste à faire : la construction de OA CT et LT ; confronter OA et DA pour déterminer l'équilibre macroéconomique de court et de long terme.",
  "graph": "oa_da"
 }
]);
