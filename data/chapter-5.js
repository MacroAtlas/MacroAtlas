window.COURS_DATA = window.COURS_DATA || [];
window.COURS_DATA.push(...[
 {
  "id": "5",
  "title": "Croissance, environnement et climat",
  "type": "chapter",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Une entreprise de pêche peut très bien « croître » en pêchant toujours plus de poissons… jusqu'au jour où il n'y a plus de poissons. Ce chapitre étudie ce type de situation pour toute l'économie.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "Jusqu'ici, la croissance ne dépendait que du capital, du travail et de la technologie. Ce chapitre ajoute **l'environnement** : peut-on continuer à croître si les ressources naturelles s'épuisent ou si le climat se dégrade ? On y répond avec des outils que l'on connaît déjà : une fonction de production (Cobb-Douglas), de l'actualisation, des taux de croissance et le modèle de Solow.",
  "short": "Jusqu'ici, la croissance ne dépendait que du capital, du travail et de la technologie.",
  "graph": null
 },
 {
  "id": "5.1",
  "title": "Questions",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Une canicule peut abîmer des routes et des usines (le capital s'use plus vite) et pousser les gens à travailler moins efficacement (la productivité baisse) : le climat touche l'économie par plusieurs chemins.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "- Comment tenir compte de **l'environnement et du climat** sur la capacité à croître ?\n- Peut-on définir, à partir d'outils (taxe carbone, lois, quotas, etc.) **déjà vus dans ce cours**, la notion de **développement durable** ?\n- Ces questions se posent formellement depuis longtemps mais ont reçu **trop peu d'écho avant les années 2000**.\n- **Environnement :** beaucoup d'approches possibles. Une des plus intuitives : le considérer comme un **facteur de production**.\n- **Climat :** il affecte les facteurs de production via différents canaux (**progrès technique** et **dépréciation du capital**).",
  "short": "Comment tenir compte de l'environnement et du climat sur la capacité à croître ?",
  "graph": null
 },
 {
  "id": "5.1.1",
  "title": "Une prise de conscience progressive",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Une famille qui vit sur son capital sans jamais rien rembourser ni réparer laisse une maison en ruine à ses enfants : ce n'est pas soutenable. C'est la même idée à l'échelle d'un pays.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [
   "Meadows (1972) : les limites de la croissance. Brundtland (1987) : développement soutenable.",
   "3 piliers : économique, environnemental, social.",
   "Soutenable = satisfaire les besoins présents sans empêcher les générations futures de satisfaire les leurs."
  ],
  "explanation": "**1972 : rapport Meadows** (demandé par le Club de Rome à des chercheurs), intitulé « **Les limites de la croissance** ».\n- Enchaînement : ↑ Croissance → ↑ Développement → ↑ Pollution → ↓ Croissance → ↓ Démographie.\n- **Surexploitation** des ressources naturelles et leur dégradation. Pas ou peu de mentions du climat. Pas encore de définition du développement durable.\n\n**1987 : rapport Brundtland** (aussi demandé par le Club de Rome), intitulé « **Notre avenir à tous** ».\n- Introduit la notion de **développement durable**, puis de **développement soutenable**.\n- **3 piliers :** **économique** (croissance), **environnemental** (préservation des ressources, de la biodiversité et du climat) et **social** (répartition harmonieuse des richesses) → on doit pouvoir **arbitrer entre ces 3 intérêts**.\n\n**Concept de développement soutenable :**\n- « Développement qui **permet de satisfaire les besoins présents sans compromettre la capacité des générations futures à satisfaire les leurs** ».\n- Vague, mais l'idée fait intervenir la **notion de temporalité** et d'**équité entre générations**.\n- La notion de **besoin** reste cependant à préciser : consommation ? bien-être ? longévité ? capacité à profiter d'un environnement préservé ? Tout cela à la fois ?",
  "short": "1972 : rapport Meadows (demandé par le Club de Rome à des chercheurs), intitulé « Les limites de la croissance ».",
  "graph": null
 },
 {
  "id": "5.2",
  "title": "Préférences et environnement",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "**Environnement :** bien / attributs qui impactent les préférences des agents. Deux « choix sociaux » à clarifier : (1) combien vaut l'environnement par rapport à la consommation matérielle ? (2) combien pèsent les générations futures par rapport à la nôtre ?",
  "short": "Environnement : bien / attributs qui impactent les préférences des agents.",
  "graph": null
 },
 {
  "id": "5.2.1",
  "title": "Choix social 1 : consommation matérielle et environnement",
  "type": "point",
  "formulas": [
   {
    "title": "Fonction de bien-être collectif CES",
    "tex": "U(C_t,E_t)=\\left(C_t^{\\frac{\\sigma-1}{\\sigma}}+E_t^{\\frac{\\sigma-1}{\\sigma}}\\right)^{\\frac{\\sigma}{\\sigma-1}}",
    "intuition": "Le bien-être dépend de ce qu'on consomme (C) et de la qualité de l'environnement (E). Le paramètre σ dit si l'on peut remplacer l'un par l'autre (σ grand) ou si l'on a besoin des deux (σ petit).",
    "vars": [
     [
      "U(C_t,E_t)",
      "bien-être collectif"
     ],
     [
      "C_t",
      "consommation matérielle"
     ],
     [
      "E_t",
      "qualité de l'environnement"
     ],
     [
      "\\sigma",
      "élasticité de substitution entre C_t et E_t"
     ]
    ],
    "effects": [
     "↑ C_t ou ↑ E_t ⇒ ↑ U.",
     "σ > 1 (substituts) : E_t → 0 ⇒ U ≈ C_t > 0. Un environnement détruit peut être compensé par la consommation.",
     "σ < 1 (compléments) : E_t → 0 ⇒ U ≈ E_t → 0. Aucune consommation ne compense : le bien-être s'effondre.",
     "σ = 1 : cas limite = Cobb-Douglas."
    ],
    "example": "σ = 2 : U = (√C + √E)². Avec C = 4 et E = 0 : U = 4 = C. σ = 0,5 : U = (1/C + 1/E)^(−1). Avec C = 4 : E = 1 ⇒ U = 0,8 ; E = 0,01 ⇒ U ≈ 0,01 ≈ E, même si C = 4."
   }
  ],
  "steps": [],
  "warning": "Ne pas confondre : σ < 1 = compléments (« j'ai besoin des deux »), σ > 1 = substituts (« l'un peut remplacer l'autre »).",
  "example": "Imagine une maison très luxueuse (C élevé) au milieu d'un air irrespirable (E ≈ 0). Si on ne peut pas remplacer l'air par du luxe (σ < 1), le bien-être est quasi nul. Si on le pouvait (σ > 1), le luxe suffirait.",
  "graphs": [
   "ces"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "**Fonction de bien-être collectif** (Constant Elasticity of Substitution, **C.E.S.**) : \\(C_t\\) : consommation matérielle ; \\(E_t\\) : qualité de l'environnement ; \\(\\sigma\\) : **élasticité de substitution** entre les deux arguments.\n\n→ **Question cruciale : \\(\\sigma<1\\) ou \\(\\sigma>1\\) ?**\n- **\\(\\sigma>1\\) : consommation matérielle et environnement sont substituts.** Lorsque \\(E_t\\to0\\), le bien-être collectif \\(U(C_t,E_t)\\approx C_t>0\\). → La dégradation de l'environnement est compensée par la consommation matérielle et **ne limite pas la croissance du bien-être**. Si l'environnement se dégrade, on peut consommer plus pour compenser.\n- **\\(\\sigma<1\\) : consommation matérielle et environnement sont complémentaires.** Lorsque \\(E_t\\to0\\), le bien-être collectif \\(U_t\\approx E_t\\to0\\) (car \\(E_t\\) à une puissance négative tend vers l'infini et domine la consommation matérielle : \\(U_t\\approx E_t\\)). La dégradation de l'environnement dégrade le bien-être collectif et \\(U_t\\) **tend vers zéro**. **La préservation de l'environnement est essentielle.** On a besoin des 2 pour notre bien-être : plus consommer ne compensera pas.\n\n**Consensus social dominant :** quand un pays devient plus riche ou lorsque l'environnement s'y dégrade, la **part (dans les dépenses du pays) des mesures de préservation de l'environnement tend à augmenter.** → Cela suggère que \\(C_t\\) et \\(E_t\\) sont **complémentaires** : \\(\\sigma<1\\) → la dégradation de l'environnement va dégrader notre bien-être !\n\n**NB :** si \\(\\sigma=1\\) : **cas limite spécial**, la fonction devient une **Cobb-Douglas**. C'est le point limite entre attributs complémentaires et attributs substituables.",
  "short": "Fonction de bien-être collectif (Constant Elasticity of Substitution, C.E.S.) :",
  "graph": "ces"
 },
 {
  "id": "5.2.2",
  "title": "Choix social 2 : générations présentes et futures",
  "type": "point",
  "formulas": [
   {
    "title": "Bien-être intertemporel",
    "tex": "\\max W_t=U(C_t,E_t)+\\frac{1}{1+\\rho}\\,U(C_{t+1},E_{t+1})+\\left(\\frac{1}{1+\\rho}\\right)^{2}U(C_{t+2},E_{t+2})+\\dots",
    "intuition": "On additionne le bien-être de chaque période, mais ce qui arrive plus tard compte un peu moins (on « actualise »). Plus ρ est grand, plus on se préoccupe du présent.",
    "vars": [
     [
      "W_t",
      "bien-être intertemporel"
     ],
     [
      "\\rho",
      "taux d'actualisation social (préférence pour le présent)"
     ],
     [
      "1/(1+\\rho)",
      "poids d'une génération de plus tard"
     ]
    ],
    "effects": [
     "↑ ρ ⇒ ↓ poids des générations futures ⇒ politiques moins protectrices de l'environnement, extraction plus rapide.",
     "ρ = 0 ⇒ toutes les générations pèsent pareil.",
     "↓ ρ ⇒ ↑ importance accordée au futur."
    ],
    "example": "ρ = 0,04 : poids à t+1 = 0,96 ; à t+10 = 0,68 ; à t+50 = 0,14 ; à t+100 = 0,02. Avec ρ = 0 : tous les poids valent 1."
   },
   {
    "title": "Lien entre taux d'actualisation et taux d'intérêt réel",
    "tex": "\\rho\\approx r=i-\\pi\\qquad\\text{(Fisher)}\\qquad\\text{et}\\qquad r=PMK-\\delta",
    "intuition": "On ne peut pas observer directement la patience d'une société, mais on l'estime avec le taux d'intérêt réel observé sur les marchés financiers.",
    "vars": [
     [
      "r",
      "taux d'intérêt réel"
     ],
     [
      "i",
      "taux d'intérêt nominal"
     ],
     [
      "\\pi",
      "inflation"
     ]
    ],
    "effects": [
     "↑ i (à inflation donnée) ⇒ ↑ r ⇒ ρ perçu plus grand ⇒ politiques plus modérées."
    ],
    "example": "i = 6 % et π = 2 % ⇒ r = 4 % ⇒ ρ ≈ 0,04."
   }
  ],
  "steps": [],
  "warning": "Un ρ perçu trop grand conduit à des politiques pro-environnementales trop modérées.",
  "example": "Recevoir 100 francs dans 50 ans « vaut » aujourd'hui environ 14 francs si ρ = 4 %. Un gros ρ rend donc très difficile de justifier un effort coûteux aujourd'hui pour protéger le climat dans 50 ans.",
  "graphs": [
   "discount"
  ],
  "figs": [],
  "proofs": [],
  "remember": [
   "ρ = taux d'actualisation social ≈ r = i − π ≈ 4 %. Poids du futur = 1/(1+ρ) ≈ 0,96.",
   "Gros ρ ⇒ on se fiche des générations futures."
  ],
  "explanation": "**Comment réfléchir à l'équité intergénérationnelle ?** Objectif collectif :\n- \\(\\rho\\ge0\\) = **taux d'actualisation social** (= taux de préférence pour le présent) ; \\(W_t\\) = fonction de bien-être intertemporel. (Même formule que pour la valeur actualisée des flux de profits, mais ici ce sont des **flux de préférence**.)\n- \\(\\dfrac{1}{1+\\rho}\\) = **poids attribué par la société aux générations futures** (on pondère l'équation).\n- **si \\(\\rho=0\\)**, \\(\\frac{1}{1+\\rho}=1\\) → **poids identique placé sur chaque génération**.\n- **si \\(\\rho>0\\)**, \\(\\frac{1}{1+\\rho}<1\\) → **poids plus fort sur les générations présentes** (appétence pour le présent).\n\n**Arbitrage entre :** sacrifice maintenant et bénéfice dans le futur, ou bénéfice maintenant mais ignorer le futur ?\n\n**Que vaut le taux d'actualisation social dans les données ?**\n- Sa valeur est **cruciale pour le dosage des politiques pro-environnementales** ! Elle détermine par exemple **l'extraction optimale des ressources épuisables**. (Un \\(\\rho\\) perçu \\(>\\rho\\) conduit à des politiques trop modérées.)\n- Les **marchés financiers permettent de l'observer indirectement** car \\(\\rho\\) est proche du **taux d'intérêt réel \\(r=i-\\pi\\)** (rapport au temps d'une société ; \\(r\\) représente l'**impatience** de notre économie). (Cf. Fisher pour trouver \\(r\\) ; cf. \\(r=PMK\\).)\n- Parfois, \\(\\rho\\) est appelé **taux d'intérêt subjectif/implicite**. Si \\(\\rho\\to0\\), \\(\\frac{1}{1+\\rho}\\) est élevé → on accorde **beaucoup d'importance aux générations futures**. Une société qui a un **gros \\(r\\)** se fiche des générations futures.\n- **Typiquement \\(\\rho\\approx0{,}04\\).** Cela implique \\(\\frac{1}{1+\\rho}\\approx1-\\rho\\approx0{,}96\\).",
  "short": "Comment réfléchir à l'équité intergénérationnelle ?",
  "graph": "discount"
 },
 {
  "id": "5.3",
  "title": "L'environnement comme ressource ou facteur de production",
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
  "id": "5.3.1",
  "title": "Interaction entre ressource environnementale et intrants",
  "type": "point",
  "formulas": [
   {
    "title": "Production avec ressource naturelle",
    "tex": "Y_t=K_t^{\\alpha}\\,(A_tL_t)^{\\beta}\\,R_t^{\\phi}\\qquad\\text{avec}\\qquad\\alpha+\\beta+\\phi=1",
    "intuition": "On ajoute à la production un troisième facteur : la ressource naturelle extraite (pétrole, minerai, bois…). Sans elle, plus de production.",
    "vars": [
     [
      "K_t",
      "capital physique"
     ],
     [
      "A_tL_t",
      "travail efficace"
     ],
     [
      "R_t",
      "ressource extraite (ou utilisée)"
     ],
     [
      "\\alpha,\\beta,\\phi",
      "parts du capital, du travail et de la ressource (somme = 1)"
     ]
    ],
    "effects": [
     "↑ R_t ⇒ ↑ Y_t. R_t → 0 ⇒ Y_t → 0.",
     "↑ φ ⇒ production plus dépendante de la ressource.",
     "φ = 0 et β = 1 − α ⇒ on retrouve exactement Solow."
    ],
    "example": "α = 0,25, β = 0,6, φ = 0,15 (valeurs « réalistes » utilisées plus bas) : si R est divisé par 2 (et le reste inchangé), Y est multiplié par (1/2)^{0,15} ≈ 0,90, soit −10 %."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Une usine de plastique ne peut rien produire sans pétrole, même avec beaucoup de machines et d'ouvriers. Si le pétrole manque, tout s'arrête.",
  "graphs": [
   "resource_prod"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "**Fonction de production Cobb-Douglas augmentée d'une ressource :** \\(Y_t=K_t^{\\alpha}(A_tL_t)^{\\beta}R_t^{\\phi}\\), où \\(R_t\\) est la **ressource physique extraite**, avec \\(\\alpha,\\beta,\\phi>0\\) et \\(\\alpha+\\beta+\\phi=1\\) : **rendements constants**.\n\n**Si \\(R_t\\to0\\), alors \\(Y_t\\to0\\) : la préservation de la ressource est essentielle pour maintenir la production.**\n\n**Inquiétant ?** Oui, car certaines ressources sont **renouvelables** (forêts, énergie solaire) mais d'autres **ne le sont pas** (énergies fossiles, minerais, …) → il faut savoir **à quel niveau optimal il faut les extraire** ! (ressources rares). **Vitesse d'extraction optimale d'une ressource épuisable ?** (voir ci-dessous).\n\n**Notre analyse ignore :**\n- la **substituabilité entre ressources** (transition fossile → renouvelable) ;\n- le **progrès technique** \\(A_t\\) qui peut compenser l'épuisement de \\(R_t\\) (dans les calculs plus bas, \\(A_t\\) intervient quand même via \\(g_A\\)) ;\n- les **rendements d'échelle** potentiellement croissants.\n\n→ On prend : **une seule ressource non renouvelable**.",
  "short": "Fonction de production Cobb-Douglas augmentée d'une ressource :",
  "graph": "resource_prod"
 },
 {
  "id": "5.3.2",
  "title": "Ressource épuisable et croissance : règle d'Hotelling",
  "type": "point",
  "formulas": [
   {
    "title": "Programme de l'entreprise (deux périodes)",
    "tex": "\\max_{q_1,q_2}\\;v_1(q_1)+\\left(\\frac{1}{1+\\rho}\\right)v_2(q_2)\\qquad\\text{s.c.}\\qquad q_1+q_2=R_0",
    "intuition": "On répartit un stock limité R₀ entre aujourd'hui (q₁) et demain (q₂) pour maximiser la valeur totale, en comptant ce qui est reçu demain un peu moins.",
    "vars": [
     [
      "v_t(q_t)",
      "valeur de la ressource extraite en t (v' > 0)"
     ],
     [
      "q_1,q_2",
      "extractions des périodes 1 et 2"
     ],
     [
      "R_0",
      "stock initial (contrainte de ressource)"
     ],
     [
      "\\rho",
      "taux d'actualisation social"
     ]
    ],
    "effects": [
     "↑ R_0 ⇒ ↑ valeur totale possible.",
     "↑ ρ ⇒ la valeur future compte moins ⇒ on extrait davantage en période 1."
    ],
    "example": ""
   },
   {
    "title": "Lagrangien et conditions du premier ordre",
    "tex": "\\mathcal{L}=v_1(q_1)+\\frac{1}{1+\\rho}v_2(q_2)+\\lambda\\,(R_0-q_1-q_2)\\qquad\\frac{\\partial\\mathcal L}{\\partial q_1}=v_1'(q_1^*)-\\lambda=0\\qquad\\frac{\\partial\\mathcal L}{\\partial q_2}=\\frac{1}{1+\\rho}v_2'(q_2^*)-\\lambda=0",
    "intuition": "On « paie » la contrainte de ressource avec un multiplicateur λ (le prix d'une unité de ressource) et on cherche où les deux dérivées sont nulles.",
    "vars": [
     [
      "\\lambda",
      "multiplicateur de Lagrange (valeur d'une unité de ressource supplémentaire)"
     ]
    ],
    "effects": [
     "Les deux CPO impliquent v₁′(q₁*) = λ = v₂′(q₂*)/(1+ρ) : à l'optimum, une tonne extraite aujourd'hui ou demain (actualisée) vaut pareil."
    ],
    "example": ""
   },
   {
    "title": "Règle d'Hotelling",
    "tex": "v_1'(q_1^*)=\\frac{1}{1+\\rho}\\,v_2'(q_2^*)\\quad\\Longrightarrow\\quad\\frac{v_2'(q_2^*)}{v_1'(q_1^*)}=1+\\rho",
    "intuition": "La valeur d'une unité de ressource doit croître au taux ρ, comme un placement financier. Sinon il vaudrait mieux extraire tout de suite (ou tout garder).",
    "vars": [
     [
      "v_t'",
      "valeur marginale de la ressource en t"
     ],
     [
      "\\rho",
      "taux d'actualisation social"
     ]
    ],
    "effects": [
     "↑ ρ ⇒ le ratio v₂′/v₁′ doit être plus élevé : on extrait plus aujourd'hui (q₁ ↑, ce qui fait baisser v₁′) et moins demain (q₂ ↓, ce qui fait monter v₂′) : le chemin d'extraction est plus rapide.",
     "Si v₁′ > v₂′/(1+ρ) ⇒ on extrait plus aujourd'hui ; si v₁′ < v₂′/(1+ρ) ⇒ on garde pour demain."
    ],
    "example": "ρ = 4 % : si v₁′ = 100, il faut v₂′ = 104. Si v₂′ n'est que de 102, on extrait tout de suite."
   },
   {
    "title": "Règle d'Hotelling en termes de prix",
    "tex": "v_t(q_t)=p_tq_t\\;\\Rightarrow\\;v_t'(q_t)=p_t\\qquad\\Longrightarrow\\qquad\\frac{p_2}{p_1}=1+\\rho\\iff\\frac{p_2-p_1}{p_1}=\\rho",
    "intuition": "Le prix de la ressource (net des coûts d'extraction) monte chaque période au taux ρ.",
    "vars": [
     [
      "p_t",
      "prix de la ressource en t"
     ]
    ],
    "effects": [
     "↑ ρ ⇒ ↑ croissance du prix attendue.",
     "Si p₂/p₁ < 1+ρ ⇒ mieux vaut extraire et vendre aujourd'hui ; si > 1+ρ ⇒ on reporte l'extraction."
    ],
    "example": "p₁ = 50 et ρ = 4 % ⇒ p₂ = 52. En 10 périodes : 50 × 1,04¹⁰ ≈ 74."
   },
   {
    "title": "Chemin d'épuisement de la ressource",
    "tex": "R_{t+1}=R_t-q_t\\qquad\\text{avec}\\qquad q_t=p\\times R_t\\quad\\Longrightarrow\\quad R_{t+1}=(1-p)\\,R_t",
    "intuition": "Chaque année on extrait une fraction p du stock restant : le stock diminue au taux p.",
    "vars": [
     [
      "R_t",
      "stock de ressource"
     ],
     [
      "q_t",
      "extraction de la période"
     ],
     [
      "p",
      "taux de prélèvement (part du stock extraite par an)"
     ]
    ],
    "effects": [
     "↑ p ⇒ ↓ R_{t+1} (le stock s'épuise plus vite)."
    ],
    "example": "p = 1 % : R passe de 1 000 à 990 puis 980,1… En 70 ans, il reste 1 000 × 0,99⁷⁰ ≈ 495 : la moitié du stock a été utilisée (règle des 70 !)."
   }
  ],
  "steps": [],
  "warning": "La règle d'Hotelling donne le chemin optimal du PRIX et de l'extraction. Plus ρ est élevé, plus on extrait vite (poids relatif des générations présentes plus élevé).",
  "example": "Un propriétaire de mine d'or a deux choix : vendre l'or tout de suite et placer l'argent à 4 %, ou le garder. Il ne gardera l'or que si son prix monte d'au moins 4 % par an ; sinon, il vend maintenant. À l'équilibre, le prix de l'or monte donc exactement de 4 % par an.",
  "graphs": [
   "hotelling"
  ],
  "figs": [],
  "proofs": [],
  "remember": [
   "Hotelling : valeur marginale (donc prix net) de la ressource croît au taux ρ.",
   "p_{t+1}/p_t = 1+ρ.",
   "Détenir une ressource épuisable doit rapporter autant qu'un actif financier."
  ],
  "explanation": "**Cadre :** stock initial de ressource non renouvelable \\(R_0\\) à répartir **en deux périodes**. Extraction en \\(t=1,2\\) : \\(q_t\\), avec la contrainte \\(q_1+q_2=R_0\\). Valeur de la ressource extraite en \\(t\\) : \\(v_t(q_t)\\).\n\n**Programme de l'entreprise :** maximiser la valeur qu'elle va tirer de la ressource en \\(t_1\\) et \\(t_2\\) (valeur actuelle + valeur future actualisée, avec la contrainte de ressource).\n\n**Lagrangien et CPO** (conditions du premier ordre) : on dérive par rapport à \\(q_1\\) et \\(q_2\\), puis on **élimine \\(\\lambda\\)**.\n\n**Règle de Hotelling :** à l'optimum, **la valeur marginale de la ressource (\\(=v'_t(q_t)\\)) croît au taux \\(\\rho\\)**. C'est intuitif !\n\n**Prix :** si \\(v_t(q_t)=p_tq_t\\), alors \\(v'_t(q_t)=p_t\\). On peut réécrire la CPO : \\(\\dfrac{p_2}{p_1}=1+\\rho\\iff\\dfrac{p_2-p_1}{p_1}=\\rho\\). → **le ratio des prix de marché vient égaliser le taux d'actualisation sociale.**\n\n**Intuition :** détenir une unité de ressource épuisable doit rapporter **le même rendement qu'un actif financier**.\n\n**Lien avec la notation du cours :**\n- \\(R_t\\) : stock de ressource au temps \\(t\\) ; \\(q_t\\) : extraction de ressource à la période \\(t\\).\n- La règle de Hotelling décrit le chemin optimal d'épuisement de \\(R_t\\) : \\(R_{t+1}=R_t-q_t\\), avec \\(q_t=p\\times R_t\\), où **\\(p\\) représente le taux de prélèvement de la ressource** (exemple : \\(p=1\\%\\) → 1 % du charbon mondial est extrait chaque année).\n\n**Intuition de la comparaison (griffonnée sur le cours) :** si \\(v_1'>\\frac{1}{1+\\rho}v_2'\\) (≈ 0,96 \\(v_2'\\)) → **on extrait plus aujourd'hui** : si j'extrais **une tonne de plus** maintenant, je « gagne » \\(v'_1\\) et je perds \\(\\frac{1}{1+\\rho}v'_2\\).",
  "short": "Cadre : stock initial de ressource non renouvelable à répartir en deux périodes.",
  "graph": "hotelling"
 },
 {
  "id": "5.3.3",
  "title": "Ressource épuisable et croissance",
  "type": "point",
  "formulas": [
   {
    "title": "Production par tête avec ressource",
    "tex": "y_t=\\frac{Y_t}{L_t}=\\left(\\frac{K_t}{L_t}\\right)^{\\alpha}(A_t)^{\\beta}\\left(\\frac{R_t}{L_t}\\right)^{\\phi}=k_t^{\\alpha}\\,A_t^{\\beta}\\,e_t^{\\phi}\\qquad\\text{avec}\\qquad e_t\\equiv\\frac{R_t}{L_t}",
    "intuition": "Le revenu par habitant dépend du capital par tête, de la technologie et de la quantité de ressource disponible par habitant.",
    "vars": [
     [
      "k_t=K_t/L_t",
      "capital par tête"
     ],
     [
      "e_t=R_t/L_t",
      "ressource par tête"
     ]
    ],
    "effects": [
     "↑ k_t ⇒ ↑ y_t. ↑ A_t ⇒ ↑ y_t.",
     "↑ e_t ⇒ ↑ y_t ; ↑ L_t (à R_t donné) ⇒ ↓ e_t ⇒ ↓ y_t."
    ],
    "example": "φ = 0,15 : si la ressource par tête baisse de 20 % (e×0,8), y baisse d'environ 3 % (0,8^{0,15} ≈ 0,967)."
   },
   {
    "title": "Taux de croissance du revenu par tête",
    "tex": "\\Delta\\log y_t=\\alpha\\Delta\\log k_t+\\beta\\Delta\\log A_t+\\phi\\Delta\\log e_t\\quad\\Longrightarrow\\quad g_y=\\alpha g_k+\\beta g_A+\\phi\\big(\\underbrace{\\Delta\\log R_t-\\Delta\\log L_t}_{=-p-n}\\big)",
    "intuition": "Le revenu par tête croît avec le capital et la technologie, mais la ressource par tête qui diminue (prélèvement p, population n) tire la croissance vers le bas.",
    "vars": [
     [
      "\\Delta\\log R_t=-p",
      "taux de variation de la ressource"
     ],
     [
      "\\Delta\\log L_t=n",
      "croissance de la population"
     ],
     [
      "\\log e_t=\\log R_t-\\log L_t",
      "logarithme de la ressource par tête"
     ]
    ],
    "effects": [
     "↑ p ⇒ ↓ g_y (on épuise plus vite).",
     "↑ n ⇒ ↓ g_y (la ressource est partagée entre plus de personnes).",
     "↑ g_A ⇒ ↑ g_y."
    ],
    "example": "α = 0,25, g_k = 1 %, β = 0,6, g_A = 2 %, φ = 0,15, p = 5 %, n = 1,12 % : g_y = 0,25 + 1,2 − 0,15 × 6,12 = 0,53 % (en points de %)."
   },
   {
    "title": "Croissance du revenu par tête sur le SCE avec ressource épuisable",
    "tex": "g_y=\\frac{\\beta g_A-\\phi\\,(p+n)}{1-\\alpha}\\qquad\\text{et}\\qquad g_y>0\\iff g_A>\\frac{\\phi\\,(p+n)}{\\beta}",
    "intuition": "La croissance de long terme est positive seulement si le progrès technique est assez fort pour compenser le fait que la ressource par habitant diminue.",
    "vars": [
     [
      "g_y",
      "croissance du revenu par tête sur le SCE"
     ],
     [
      "g_A",
      "croissance du progrès technique"
     ],
     [
      "p",
      "taux de prélèvement de la ressource"
     ],
     [
      "n",
      "croissance de la population"
     ],
     [
      "\\phi",
      "poids de la ressource dans la production"
     ]
    ],
    "effects": [
     "↑ g_A ⇒ ↑ g_y (le progrès technique compense l'épuisement). Effet de l'innovation : plus A est élevé, moins on a besoin de ressources.",
     "↑ p ⇒ ↓ g_y. ↑ n ⇒ ↓ g_y. ↑ φ ⇒ ↓ g_y.",
     "↑ β ⇒ ↑ g_y (on dépend davantage du travail que de la ressource).",
     "Si p et φ élevés : g_y < 0 : croissance non soutenable au bout de 30-50 ans."
    ],
    "example": "α = 0,25, β = 0,6, φ = 0,15, n = 1,12 %, g_A = 1 %. Seuil : p* = βg_A/φ − n = 4 % − 1,12 % ≈ 2,9 %. Avec p = 1 % : g_y = 0,8 × 1 % − 0,2 × 1 % − 0,224 % ≈ 0,38 %. Avec p = 5 % : g_y = 0,8 % − 1 % − 0,224 % ≈ −0,42 %."
   },
   {
    "title": "Version numérique (α=0,25, φ=0,15, β=0,6, n=0,0112)",
    "tex": "g_y=\\frac{0{,}6\\,g_A-0{,}15\\,(p+0{,}0112)}{0{,}75}=0{,}8\\,g_A-0{,}2\\,p-0{,}00224\\qquad p^*=4\\,g_A-0{,}0112",
    "intuition": "Avec les valeurs réalistes du cours, chaque point de prélèvement en plus coûte 0,2 point de croissance ; chaque point de progrès technique en plus rapporte 0,8 point de croissance.",
    "vars": [
     [
      "p^*",
      "taux de prélèvement maximal pour que g_y ≥ 0"
     ]
    ],
    "effects": [
     "↑ g_A de 1 point ⇒ p* de +4 points.",
     "↑ p de 1 point ⇒ ↓ g_y de 0,2 point."
    ],
    "example": "g_A = 1 % ⇒ p* ≈ 2,9 % ; 2 % ⇒ 6,9 % ; 3 % ⇒ 10,9 % ; 4 % ⇒ 14,9 %."
   },
   {
    "title": "Cas sans ressource (retour à Solow)",
    "tex": "\\phi=0,\\;\\beta=1-\\alpha\\;\\Longrightarrow\\;g_y=\\frac{\\beta g_A}{1-\\alpha}=\\frac{(1-\\alpha)g_A}{1-\\alpha}=g_A",
    "intuition": "Si l'économie n'a pas besoin de ressource, on retrouve la conclusion de Solow : le revenu par tête croît au rythme du progrès technique.",
    "vars": [
     [
      "g_A",
      "croissance du PT"
     ]
    ],
    "effects": [
     "Le terme −φ(p+n) disparaît : la population et le prélèvement ne freinent plus la croissance."
    ],
    "example": ""
   }
  ],
  "steps": [],
  "warning": "Prélever beaucoup de ressources augmente les profits à court terme mais fait baisser la croissance à long terme : sur le SCE le revenu par tête peut même se contracter malgré le progrès technique.",
  "example": "Un pays dont l'économie dépend d'un gisement de pétrole qui diminue de 5 % par an doit innover assez vite pour que sa production par habitant ne diminue pas : il faut produire autant avec de moins en moins de pétrole.",
  "graphs": [
   "resource_growth"
  ],
  "figs": [
   {
    "src": "img/c5-croissance-p-gy.jpg",
    "caption": "Croissance équilibrée, progrès technique et taux de prélèvement",
    "note": "g_y en ordonnée, p en abscisse, couleurs = g_A (0,01 / 0,02 / 0,03 / 0,04) ; α = 0,25, φ = 0,15, β = 0,6, n = 0,0112. Plus A est élevé, moins on a besoin de ressources. Repères du cours : p ≈ 0,03 (équilibre pour g_A = 1 %), ≈ 0,05 et ≈ 0,11."
   }
  ],
  "proofs": [
   {
    "title": "Démonstration de la production par tête",
    "steps": [
     {
      "text": "On divise la production par L_t :",
      "tex": "y_t=\\frac{K_t^{\\alpha}(A_tL_t)^{\\beta}R_t^{\\phi}}{L_t}"
     },
     {
      "text": "On sépare les puissances de L_t :",
      "tex": "y_t=K_t^{\\alpha}A_t^{\\beta}R_t^{\\phi}\\,L_t^{\\beta-1}"
     },
     {
      "text": "On écrit \\(L_t^{\\beta-1} = L_t^{-\\alpha}L_t^{-\\phi}\\) car α+β+φ=1 :",
      "tex": "y_t=\\frac{K_t^{\\alpha}}{L_t^{\\alpha}}\\,A_t^{\\beta}\\,\\frac{R_t^{\\phi}}{L_t^{\\phi}}"
     },
     {
      "text": "Conclusion :",
      "tex": "y_t=k_t^{\\alpha}A_t^{\\beta}e_t^{\\phi}"
     }
    ]
   }
  ],
  "remember": [
   "g_y = [βg_A − φ(p+n)] / (1−α) ; g_y > 0 ⇔ g_A > φ(p+n)/β.",
   "↑ p, ↑ n, ↑ φ ⇒ ↓ g_y ; ↑ g_A ⇒ ↑ g_y.",
   "Si φ = 0 : on retrouve Solow (g_y = g_A)."
  ],
  "explanation": "**Peut-on avoir une croissance équilibrée lorsque la ressource est épuisable ?** On considère une production Cobb-Douglas \\(Y_t=K_t^{\\alpha}(A_tL_t)^{\\beta}R_t^{\\phi}\\). Soit \\(n\\) le taux de croissance de la population, \\(g_A\\) le taux de croissance du progrès technique. On suppose que la ressource épuisable est **prélevée à un taux \\(p\\)** : \\(\\Delta\\log R_t=\\frac{R_{t+1}-R_t}{R_t}=-p<0\\).\n\n**Sentier de croissance équilibrée (SCE) :** \\(c_t=C_t/L_t\\), \\(y_t=Y_t/L_t\\) et \\(k_t=K_t/L_t\\) croissent au même taux.\n\nOn écrit \\(y_t\\) par tête : \\(y_t=Y_t/L_t=\\dots=k_t^{\\alpha}A_t^{\\beta}e_t^{\\phi}\\) avec \\(e_t\\equiv R_t/L_t\\) (ressource par tête). En taux de croissance : \\(g_y=\\alpha g_k+\\beta g_A+\\phi(\\Delta\\log R_t-\\Delta\\log L_t)\\), où \\(\\Delta\\log R_t-\\Delta\\log L_t=-p-n\\). Sur le SCE, \\(g_y=g_k\\), donc \\(g_y=\\alpha g_y+\\beta g_A-\\phi(p+n)\\), ce qui donne :\n\n\\(g_y=\\dfrac{\\beta g_A-\\phi(p+n)}{1-\\alpha}\\), et donc \\(g_y>0\\) si et seulement si \\(g_A>\\dfrac{\\phi(p+n)}{\\beta}\\) (**condition d'un développement durable**).\n\n**Monde sans contrainte de ressources** (on n'en a pas besoin pour produire) : \\(\\phi=0\\) et \\(\\alpha+\\beta=1\\) donc \\(\\beta=1-\\alpha\\) : \\(g_y=\\dfrac{\\beta g_A}{1-\\alpha}=\\dfrac{(1-\\alpha)g_A}{1-\\alpha}=g_A\\) → **on retrouve Solow**.\n\n**Interprétation :** plus \\(p\\) et \\(\\phi\\) sont élevés, plus \\(y_t\\) va descendre : on sera sur un SCE avec \\(y_t\\) qui **se contracte**, et **ce, malgré le progrès technique**. → **Croissance non soutenable au bout de 30-50 ans.** Le fait que \\(y_t\\) se contracte arrive si on fait un prélèvement de ressources trop élevé !\n→ **\\(p\\) ne doit pas être trop grand et/ou \\(A\\) doit être suffisamment grand.** Si \\(p\\) augmente, on extrait plus aujourd'hui → profit augmente à court terme, mais cela viendra **péjorer notre société à long terme**.\n\n**Plausible ? Valeurs empiriquement réalistes :** \\(\\alpha=0{,}25\\), \\(\\phi=0{,}15\\), \\(\\beta=0{,}6\\), \\(n=0{,}0112\\). Alors \\(1-\\alpha=0{,}75\\) et \\(g_y=\\dfrac{0{,}6\\,g_A-0{,}15\\,(p+0{,}0112)}{0{,}75}=0{,}8\\,g_A-0{,}2\\,p-0{,}00224\\).\n\n**Lecture de la figure du cours** (taux de croissance équilibrée en ordonnée, progrès technique en couleurs, taux de prélèvement en abscisse) : plus \\(g_A\\) est élevé (courbes plus hautes), moins on a besoin de ressources. Chaque droite descend avec \\(p\\) et coupe l'axe \\(g_y=0\\) en \\(p^*=\\dfrac{\\beta g_A}{\\phi}-n\\) : pour \\(g_A=1\\%\\), \\(p^*\\approx0{,}03\\) ; pour \\(g_A=2\\%\\), \\(p^*\\approx0{,}07\\) ; pour \\(g_A=3\\%\\), \\(p^*\\approx0{,}11\\) ; pour \\(g_A=4\\%\\), \\(p^*\\approx0{,}15\\).",
  "short": "Peut-on avoir une croissance équilibrée lorsque la ressource est épuisable ?",
  "graph": "resource_growth"
 },
 {
  "id": "5.3.4",
  "title": "Ressource renouvelable",
  "type": "point",
  "formulas": [
   {
    "title": "Ressource renouvelable",
    "tex": "R_{t+1}=(1-p)R_t+rR_t\\qquad\\Longrightarrow\\qquad\\frac{R_{t+1}-R_t}{R_t}=-(p-r)",
    "intuition": "Une ressource qui se reconstitue (forêt, poissons) ne diminue que si on prélève plus (p) qu'elle ne se renouvelle (r).",
    "vars": [
     [
      "r",
      "taux de renouvellement de la ressource"
     ],
     [
      "p",
      "taux de prélèvement"
     ]
    ],
    "effects": [
     "↑ r ⇒ ↑ R_{t+1}. ↑ p ⇒ ↓ R_{t+1}.",
     "p = r ⇒ le stock est stable (extraction soutenable).",
     "p < r ⇒ le stock augmente."
    ],
    "example": "p = 3 % et r = 2 % : le stock diminue de 1 % par an. Avec r = 3 %, il reste stable."
   },
   {
    "title": "Croissance avec ressource renouvelable",
    "tex": "g_y=\\frac{\\beta g_A-\\phi\\,(p-r+n)}{1-\\alpha}",
    "intuition": "C'est la même formule que pour une ressource épuisable, avec le prélèvement net p − r à la place de p.",
    "vars": [
     [
      "p-r",
      "prélèvement net du renouvellement"
     ]
    ],
    "effects": [
     "↑ r ⇒ ↑ g_y (autant que ↓ p).",
     "Passage de p à p − r : revient à décaler toute la droite g_y(p) de r vers la droite."
    ],
    "example": "Mêmes paramètres qu'avant, g_A = 1 %, p = 5 %. Sans renouvellement : g_y ≈ −0,42 %. Avec r = 3 % (p − r = 2 %) : g_y = 0,8 % − 0,4 % − 0,224 % ≈ +0,18 %."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Un forestier qui coupe 3 % de sa forêt par an alors que les arbres repoussent de 3 % par an peut continuer indéfiniment. S'il coupe 6 %, la forêt disparaît peu à peu.",
  "graphs": [
   "renewable"
  ],
  "figs": [],
  "proofs": [],
  "remember": [
   "Ressource renouvelable : on remplace p par p − r.",
   "Trois leviers : ↑ r, ↓ φ, ↓ p."
  ],
  "explanation": "**Lorsque la ressource est renouvelable,** on a \\(R_{t+1}=(1-p)R_t+rR_t\\), où **\\(r\\) est le taux de renouvellement**. Cela s'analyse à partir du modèle précédent avec un **taux de prélèvement corrigé du renouvellement des ressources** : \\(\\dfrac{R_{t+1}-R_t}{R_t}=-(p-r)\\), donc \\(g_y=\\dfrac{\\beta g_A-\\phi(p-r+n)}{1-\\alpha}\\).\n\n**Objectifs :** **augmenter \\(r\\)**, **réduire la part des ressources nécessaires dans la fonction de production (\\(\\phi\\))**, **réduire le prélèvement (\\(p\\))**.",
  "short": "Lorsque la ressource est renouvelable, on a , où est le taux de renouvellement.",
  "graph": "renewable"
 },
 {
  "id": "5.3.5",
  "title": "Dans les données : des raisons d'espérer ?",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Une ampoule LED fournit la même lumière qu'une ancienne ampoule avec bien moins d'électricité : on produit la même « richesse » avec moins de ressource (φ baisse).",
  "graphs": [],
  "figs": [
   {
    "src": "img/c5-intensite-energetique.jpg",
    "caption": "Intensité énergétique dans les données",
    "note": "Quantité d'énergie nécessaire pour produire une quantité donnée de richesse ; elle baisse dans le temps (baisse de φ). En pointillés : évolution des maxima."
   },
   {
    "src": "img/c5-prix-solaire.jpg",
    "caption": "Prix d'un watt solaire depuis 1977",
    "note": "Incitation à passer aux énergies renouvelables (passer de p à p − r)."
   },
   {
    "src": "img/c5-decouplage.jpg",
    "caption": "Pays qui ont atteint une croissance économique en réduisant les émissions de CO₂ (2005-2019)",
    "note": "Certains pays ont réussi le découplage ; ceux encadrés en rouge n'y sont pas encore parvenus."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "L'analyse précédente montre que **les 3 grandes pistes d'action pour maintenir une croissance du PIB/tête** sont :\n1. **(i) le PT** en augmentant \\(g_A\\) (mais au détriment de \\(R_t\\)) ;\n2. **(ii) le découplage** en diminuant \\(\\phi\\) (rendre le processus de production de moins en moins énergivore → augmentera \\(y_t\\)) ;\n3. **(iii) le passage au renouvelable** en passant de \\(p\\) à \\(p-r\\) (si \\(p\\to p-r\\) alors \\(g_y\\uparrow\\)).\n\n**Dans les données :**\n- **Intensité énergétique** (quantité d'énergie qu'il faut utiliser pour produire une quantité de richesse donnée) : elle a **baissé** dans les pays avancés (Royaume-Uni, États-Unis, RFA, France, Japon) après un pic, et les pays en développement suivent la même tendance avec un décalage (Corée du Sud, Brésil, Algérie). C'est la baisse de \\(\\phi\\) : \\(Y_t=K_t^{\\alpha}(A_tL_t)^{\\beta}R_t^{\\phi}\\downarrow\\) → rendre le processus de production moins énergivore.\n- **Prix d'un watt solaire depuis 1977** : il a énormément baissé → **incitation à passer aux énergies renouvelables** (passer de \\(p\\) à \\(p-r\\)).\n- **Découplage :** pays qui ont réussi à avoir de la croissance économique tout en réduisant leurs émissions de CO₂ (2005-2019) ; d'autres **n'ont pas encore réussi le découplage**.",
  "short": "L'analyse précédente montre que les 3 grandes pistes d'action pour maintenir une croissance du PIB/tête sont :",
  "graph": null
 },
 {
  "id": "5.4",
  "title": "Croissance et climat",
  "type": "section",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Quand une usine émet du CO₂, tout le monde subit un peu de réchauffement, mais l'usine ne paie pas pour ce dommage : c'est une externalité.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "- Le consensus scientifique actuel estime que **le réchauffement climatique est lié aux activités humaines**, notamment aux émissions de gaz à effet de serre (CO₂).\n- **La question des externalités est omniprésente** en économie de l'environnement (le pollueur ne paie pas pour le dommage qu'il cause aux autres). Vrai également pour les aspects macroéconomiques.\n\n**Cadre de modélisation :**\n1. il y a une **rétroaction du climat sur l'économie** (fonction de dommage) ;\n2. il y a une **rétroaction de l'économie sur le climat** (émissions) ;\n3. le reste du modèle est **identique à Solow**. Un des objectifs est de le **simuler numériquement**.",
  "short": "Le consensus scientifique actuel estime que le réchauffement climatique est lié aux activités humaines, notamment aux émissions de gaz à effet de serre (CO₂).",
  "graph": null
 },
 {
  "id": "5.4.1",
  "title": "Fonction de dommage",
  "type": "point",
  "formulas": [
   {
    "title": "Production avec fonction de dommage",
    "tex": "y_t=D_t\\times A_t^{1-\\alpha}k_t^{\\alpha}\\qquad\\Longleftrightarrow\\qquad Y_t=D_t\\,(K_t)^{\\alpha}(A_tL_t)^{1-\\alpha}",
    "intuition": "C'est la production de Solow multipliée par un facteur D_t (entre 0 et 1) qui représente la part de production qui « survit » aux dommages du climat.",
    "vars": [
     [
      "D_t",
      "fonction de dommage (D_t = 1 : pas de dommage ; D_t < 1 : dommages)"
     ],
     [
      "A_t^{1-\\alpha}k_t^{\\alpha}",
      "production par tête de Solow sans dommage"
     ]
    ],
    "effects": [
     "↓ D_t (plus de réchauffement) ⇒ ↓ y_t, proportionnellement.",
     "D_t = 1 ⇒ on retrouve exactement Solow."
    ],
    "example": "D_t = 0,9 : le revenu par tête est 10 % plus bas que dans le monde sans réchauffement."
   },
   {
    "title": "Fonction de dommage (Nordhaus 2008)",
    "tex": "D_t=\\frac{1}{\\theta_1\\,T_t^{\\theta_2}}",
    "intuition": "Plus la température mondiale s'écarte de la normale (T_t grand), plus D_t est petit, donc plus le revenu est réduit.",
    "vars": [
     [
      "T_t",
      "anomalie de température mondiale"
     ],
     [
      "\\theta_1,\\theta_2",
      "paramètres estimés (dans la simulation : θ₁ = 0,002384 et θ₂ = 2)"
     ]
    ],
    "effects": [
     "↑ T_t ⇒ ↓ D_t ⇒ ↓ y_t.",
     "↑ θ₁ ⇒ ↓ D_t à T donné ⇒ dommages plus forts.",
     "↑ θ₂ ⇒ dommages de plus en plus convexes (non linéaires) pour de fortes températures."
    ],
    "example": "avec θ₂ = 2, doubler l'anomalie T quadruple le terme T^θ₂ (effet non linéaire)."
   }
  ],
  "steps": [],
  "warning": "Dans les simulations, c'est le produit réel y_t qui est calculé avec D_t < 1. La formule est reprise telle qu'écrite dans le cours. Remarque (hors cours) : avec θ₁ ≈ 0,0024 elle ne donne D = 1 que pour une anomalie T ≈ 20 ; dans la littérature (Nordhaus), on écrit souvent D = 1/(1+θ₁T^θ₂), qui vaut 1 sans anomalie. Le graphique ci-dessus utilise cette seconde forme pour illustrer l'idée. À retenir dans tous les cas : D_t baisse quand T_t monte.",
  "example": "Un petit réchauffement fait un peu de dégâts ; un réchauffement deux fois plus grand fait quatre fois plus de dégâts (θ₂ = 2). C'est pourquoi on dit que les effets sont non linéaires.",
  "graphs": [
   "damage"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "On **introduit dans un modèle de Solow la fonction de dommage** inspirée de **Nordhaus (2008)** : \\(y_t=D_t\\times A_t^{1-\\alpha}k_t^{\\alpha}\\), c'est-à-dire \\(Y_t=D_t(K_t)^{\\alpha}(A_tL_t)^{1-\\alpha}\\). Le taux de croissance du PT \\(g_{A,t}\\) s'amortit au cours du temps. \\(\\theta_1\\) et \\(\\theta_2\\) sont des paramètres estimés dans les données préindustrielles.\n\nOn paramétrise la **fonction de dommage** : \\(D_t=\\dfrac{1}{\\theta_1T_t^{\\theta_2}}\\), où **\\(T_t\\) représente l'excès de température mondiale par rapport à la moyenne**, autrement dit **l'anomalie de température**. \\(T_t\\) sera liée aux émissions de carbone.\n- (i) Si les températures sont normales (\\(T_t=1\\)), \\(D_t=1\\) (aucun dommage).\n- (ii) Avec le réchauffement climatique (\\(T_t>1\\)), \\(D_t<1\\), d'autant plus que les températures sont « anormales » → \\(y_t\\) baisse.\n- **\\(T_t\\) a un effet négatif sur le produit par tête \\(y_t\\)** (plus l'anomalie est élevée, plus \\(y_t\\) est faible).",
  "short": "On introduit dans un modèle de Solow la fonction de dommage inspirée de Nordhaus (2008) :",
  "graph": "damage"
 },
 {
  "id": "5.4.2",
  "title": "Activités économiques et émissions de carbone",
  "type": "point",
  "formulas": [
   {
    "title": "Émissions totales de carbone",
    "tex": "\\mathcal{E}_t=\\sigma_t\\,Y_t",
    "intuition": "Les émissions sont égales à la production multipliée par la quantité de carbone émise pour produire une unité de richesse.",
    "vars": [
     [
      "\\mathcal{E}_t",
      "émissions totales de carbone"
     ],
     [
      "\\sigma_t",
      "intensité en carbone de la production (tend à baisser)"
     ],
     [
      "Y_t",
      "production totale (endogène)"
     ]
    ],
    "effects": [
     "↑ Y_t ⇒ ↑ émissions (effet d'échelle).",
     "↓ σ_t (décarbonation) ⇒ ↓ émissions (effet technologie).",
     "Les deux effets s'opposent : les émissions montent d'abord puis redescendent si σ_t baisse assez vite par rapport à la croissance de Y_t."
    ],
    "example": "Y double et σ est divisé par 2 ⇒ émissions inchangées. Y double et σ baisse de 20 % ⇒ émissions × 1,6."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Une usine qui produit deux fois plus de voitures mais deux fois plus « propres » émet autant qu'avant. Pour réduire les émissions, il faut que la propreté progresse plus vite que la production.",
  "graphs": [
   "emissions"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "- On a vu précédemment que **l'intensité énergétique** (\\(\\sigma_t\\) : consommation d'énergie pour produire une valeur donnée de production) a **décliné de manière exogène** et **continuera à le faire**.\n- Les changements de composition du PIB (+ de services par ex.), la sobriété énergétique (− de consommation), les changements du mix énergétique (éolien, hydro-électricité, nucléaire) peuvent l'expliquer.\n- Les **émissions totales** sont définies par \\(\\mathcal E_t=\\sigma_tY_t\\), où **\\(\\sigma_t\\) capte la technologie de « décarbonation »/découplage** et \\(Y_t\\) est la production totale. \\(1/\\sigma_t\\) capte le découplage : **plus \\(\\sigma_t\\) est petit, plus on arrive à décarboniser notre économie.**\n- **Deux dynamiques à l'œuvre** pour les émissions dans les simulations : (i) l'**intensité \\(\\sigma_t\\) baisse** (de manière exogène) mais (ii) le **produit augmente** \\(Y_t\\) (de manière endogène).",
  "short": "On a vu précédemment que l'intensité énergétique ( :",
  "graph": "emissions"
 },
 {
  "id": "5.4.3",
  "title": "Rétroaction sur la damage function",
  "type": "point",
  "formulas": [
   {
    "title": "Température et carbone cumulé",
    "tex": "T_t=\\beta\\left(C_0+\\sum_{i=0}^{t}\\mathcal{E}_i\\right)",
    "intuition": "La température monte proportionnellement à tout le carbone émis depuis le début de l'ère industrielle : ce qui est émis aujourd'hui s'ajoute à ce qui a été émis avant.",
    "vars": [
     [
      "T_t",
      "anomalie de température"
     ],
     [
      "\\beta",
      "coefficient de conversion carbone → température (β = 0,0018)"
     ],
     [
      "C_0",
      "stock de carbone accumulé de l'ère préindustrielle à 2010"
     ],
     [
      "\\sum\\mathcal{E}_i",
      "émissions cumulées depuis le début des simulations"
     ]
    ],
    "effects": [
     "↑ émissions à une date ⇒ ↑ T pour toutes les dates suivantes (le carbone reste).",
     "↑ β ⇒ ↑ T (le climat est plus sensible au carbone).",
     "↑ C_0 ⇒ ↑ T de départ."
    ],
    "example": "Si C₀ + Σ𝓔 passe de 1 000 à 1 500 (unités de carbone), T passe de 1,8 à 2,7 (avec β = 0,0018)."
   },
   {
    "title": "Fonction de dommage avec rétroaction",
    "tex": "D_t=\\frac{1}{\\theta_1\\,\\beta^{\\theta_2}\\left(C_0+\\sum_{i=0}^{t}\\sigma_iY_i\\right)^{\\theta_2}}\\qquad\\text{et}\\qquad y_t=A_t^{1-\\alpha}k_t^{\\alpha}D_t",
    "intuition": "En remplaçant T_t par son expression, on voit que la production passée (qui émet du carbone) réduit la production future : c'est la rétroaction de l'économie sur elle-même via le climat.",
    "vars": [
     [
      "\\sigma_iY_i",
      "émissions de l'année i"
     ],
     [
      "C_0+\\sum\\sigma_iY_i",
      "carbone total accumulé"
     ]
    ],
    "effects": [
     "↑ production passée Y_i (ou ↑ σ_i) ⇒ ↑ carbone cumulé ⇒ ↓ D_t ⇒ ↓ y_t futur.",
     "↓ σ_i (décarbonation) ⇒ ↑ D_t : la décarbonation protège la production future."
    ],
    "example": "Si le carbone accumulé est multiplié par 1,2 avec θ₂ = 2, alors le terme au dénominateur est multiplié par 1,44 : D_t est divisé par 1,44."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "C'est comme une dette : chaque année, on ajoute un peu de carbone dans l'atmosphère (la dette), et la facture (la baisse de production) augmente avec le total accumulé, pas seulement avec ce qu'on a émis cette année.",
  "graphs": [
   "damage"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "**Matthews et al. (2012)** montrent qu'il existe une **relation linéaire stable sur très longue période entre concentrations cumulatives de carbone et températures** : \\(T_t=\\beta\\left(C_0+\\sum_{i=0}^{t}\\mathcal E_i\\right)\\), où \\(\\mathcal E_t=\\sigma_tY_t\\), \\(\\sigma_t\\) est tendanciellement décroissant, et \\(Y_t\\) est endogène au modèle.\n- La somme représente l'**accumulation d'émissions depuis l'ère préindustrielle**.\n- **\\(C_0\\)** représente le **stock de carbone accumulé** entre le début de l'ère industrielle et 2010 (début des simulations proposées).\n- Dans les données, \\(\\beta=0{,}0018\\).\n- **En combinant**, on obtient une **rétroaction négative de l'activité passée sur \\(D_t\\)** (et donc sur \\(y_t\\)) : \\(D_t=\\dfrac{1}{\\theta_1\\beta^{\\theta_2}\\left(C_0+\\sum_{i=0}^{t}\\sigma_iY_i\\right)^{\\theta_2}}\\) et \\(y_t=A_t^{1-\\alpha}k_t^{\\alpha}D_t\\).",
  "short": "Matthews et al. (2012) montrent qu'il existe une relation linéaire stable sur très longue période entre concentrations cumulatives de carbone et températures :",
  "graph": "damage"
 },
 {
  "id": "5.4.4",
  "title": "Simulation d'un modèle de Solow environnemental",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Pendant un temps, la hausse de production l'emporte sur la propreté croissante : les émissions montent. Plus tard, la propreté devient telle que les émissions baissent même si la production augmente encore.",
  "graphs": [
   "climate_sim"
  ],
  "figs": [
   {
    "src": "img/c5-revenu-2200.jpg",
    "caption": "Revenu par tête à l'horizon 2200",
    "note": "Sans dommages (vert) vs scénario de base avec dommages (rouge) : les dommages climatiques réduisent le niveau mais le revenu continue de croître."
   },
   {
    "src": "img/c5-emissions-2200.jpg",
    "caption": "Émissions de carbone à l'horizon 2200",
    "note": "Simulation : les émissions montent puis baissent car l'intensité σ_t baisse."
   },
   {
    "src": "img/c5-emissions-revenu.jpg",
    "caption": "Émissions de carbone vs produit par tête à l'horizon 2200",
    "note": "De y₂₀₁₀ à y₂₂₀₀, σ_t va baisser : courbe en cloche."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "**« Calibration » des paramètres :** \\(\\alpha=0{,}3\\), \\(s=0{,}25\\), \\(\\delta=0{,}1\\), \\(n=2{,}3\\%\\), \\(g_A=1{,}5\\%\\), \\((\\theta_1=0{,}002384,\\;\\theta_2=2)\\).\n\nLes figures du cours montrent trois choses :\n1. **Revenu par tête à l'horizon 2200 :** sans dommages, le revenu par tête continue de monter nettement (≈ 58 000 $ en 2200) ; avec les dommages du scénario de base, il monte moins vite (≈ 49 000 $ en 2200).\n2. **Émissions de carbone à l'horizon 2200 :** elles **montent d'abord** (la production croît), atteignent un **maximum vers 2075-2080** (≈ 22 milliards de tonnes) puis **redescendent** (≈ 11 milliards en 2200) car l'intensité \\(\\sigma_t\\) baisse (consommation d'énergie pour produire une valeur donnée de production a décliné et continuera à le faire).\n3. **Émissions vs produit par tête :** la courbe en cloche de \\(y_{2010}\\) à \\(y_{2200}\\) : les émissions augmentent avec le revenu, puis baissent quand \\(\\sigma_t\\) devient assez petit.",
  "short": "« Calibration » des paramètres : , , , , , .",
  "graph": "climate_sim"
 },
 {
  "id": "5.4.5",
  "title": "Synthèse",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Avec un dommage de 5,5 % en 2100, le revenu par tête est 94,5 % de ce qu'il aurait été sans réchauffement. En 2200 il n'en vaut plus que 83 %.",
  "graphs": [
   "climate_sim"
  ],
  "figs": [],
  "proofs": [],
  "remember": [
   "Dommages en 2100 : 5,5 % ; en 2200 : 17 % du produit par tête sans dommages.",
   "T = β(C₀ + Σ σ_iY_i), D_t baisse quand T monte, y_t = A^{1−α}k^α D_t."
  ],
  "explanation": "- Les **dommages climatiques font baisser le taux de croissance mais pas le niveau** (autrement dit : le revenu par tête continue d'augmenter, mais moins vite, comme le montre la figure).\n- **Les générations futures sont quand même plus riches que les précédentes** (dans ce scénario).\n- Les dommages représentent **5,5 % du produit par tête contrefactuel (sans dommages) en 2100, 17 % en 2200** (effet **non linéaire**).\n- **Effet non linéaire de l'augmentation des températures.**",
  "short": "Les dommages climatiques font baisser le taux de croissance mais pas le niveau (autrement dit :",
  "graph": "climate_sim"
 },
 {
  "id": "5.5",
  "title": "Dépréciation du capital et progrès technique",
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
  "id": "5.5.1",
  "title": "Deux autres externalités",
  "type": "point",
  "formulas": [
   {
    "title": "Dépréciation du capital et climat",
    "tex": "\\delta_t=\\delta_0+\\delta_1\\,T_t\\qquad(\\delta_1=0{,}01)",
    "intuition": "Plus il fait chaud (T élevé), plus les machines, routes et bâtiments s'usent vite (tempêtes, inondations, sécheresses).",
    "vars": [
     [
      "\\delta_t",
      "taux de dépréciation du capital à la date t"
     ],
     [
      "\\delta_0",
      "dépréciation « normale »"
     ],
     [
      "\\delta_1",
      "sensibilité de la dépréciation à la température (0,01)"
     ]
    ],
    "effects": [
     "↑ T_t ⇒ ↑ δ_t ⇒ ↓ k̃* = (s/(n+δ+g))^{1/(1−α)} (plus de capital détruit) ⇒ ↓ y."
    ],
    "example": "δ₀ = 0,10 et T = 3 ⇒ δ = 0,10 + 0,03 = 0,13 : le capital s'use 30 % plus vite."
   },
   {
    "title": "Productivité et climat",
    "tex": "g_{A,t}=g_A-\\gamma\\,T_t\\qquad(\\gamma=0{,}001)",
    "intuition": "Plus le réchauffement est fort, plus la croissance de la technologie ralentit.",
    "vars": [
     [
      "g_{A,t}",
      "croissance du PT à la date t"
     ],
     [
      "\\gamma",
      "sensibilité de la croissance du PT à l'anomalie de température (0,001)"
     ]
    ],
    "effects": [
     "↑ T_t ⇒ ↓ g_{A,t} ⇒ ↓ croissance de y.",
     "Si γT_t > g_A : la croissance du PT devient négative."
    ],
    "example": "g_A = 1,5 % = 0,015 et γ = 0,001 : si T = 5, g_A,t = 0,015 − 0,005 = 1 % ; si T = 15, g_A,t = 0."
   }
  ],
  "steps": [],
  "warning": "",
  "example": "Si des conflits liés à l'eau détournent des chercheurs vers l'adaptation, il y a moins d'inventions et la productivité progresse moins vite.",
  "graphs": [
   "climate_sim"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "On **rajoute 2 externalités** dans le modèle simulé.\n1. Le changement climatique (plus d'**événements extrêmes** : ouragans, tsunamis, sécheresses) **accroît la dépréciation du capital** : \\(\\delta_t=\\delta_0+\\delta_1T_t\\), avec \\(\\delta_1=0{,}01\\).\n2. Le changement climatique **réduit la productivité du travail** (\\(A_t\\) PT exogène ici) : accroissement des conflits humains (eau, ressources), détournement des ressources allouées à la R&D au profit de l'adaptation : \\(g_{A,t}=g_A-\\gamma T_t\\), avec \\(\\gamma=0{,}001\\) (effet d'une anomalie de température sur la croissance du PT).",
  "short": "On rajoute 2 externalités dans le modèle simulé.",
  "graph": "climate_sim"
 },
 {
  "id": "5.5.2",
  "title": "Résultats des simulations",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Chaque externalité ajoutée est un frein de plus : il ne s'agit plus d'une simple baisse de niveau mais d'un ralentissement de la croissance elle-même.",
  "graphs": [
   "climate_sim"
  ],
  "figs": [
   {
    "src": "img/c5-revenu-externalites.jpg",
    "caption": "Revenu par tête à l'horizon 2200 : les différents scénarios",
    "note": "Sans dommages (≈ 60 k) ; dommages de base ; + dépréciation ; + PT ; avec PT et dépréciation (≈ 20 k, la courbe stoppe puis décroît). g_A,t = g_A − γT_t."
   }
  ],
  "proofs": [],
  "remember": [],
  "explanation": "**Figure du cours : revenu par tête à l'horizon 2200** pour plusieurs scénarios : sans dommages (vert) ; dommages de base ; dommages de base et impact sur la dépréciation ; dommages de base et impact sur le PT ; **avec les dommages sur le PT et la dépréciation** (noir). Le revenu par tête va de ≈ 60 000 $ (sans dommages) à ≈ 20 000 $ (tous les effets) en 2200. **Rétroaction tellement forte que \\(y_t\\) va arrêter de croître, voire décroître.**",
  "short": "Figure du cours : revenu par tête à l'horizon 2200 pour plusieurs scénarios :",
  "graph": "climate_sim"
 },
 {
  "id": "5.5.3",
  "title": "Simulations",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "La baisse du taux de croissance après 2120 vient surtout de l'externalité sur le progrès technique.",
  "example": "Perdre 60 % de son revenu en 2200 signifie qu'un habitant gagnerait à peine 40 % de ce qu'il aurait gagné sans réchauffement : l'écart est énorme.",
  "graphs": [
   "climate_sim"
  ],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "- **Externalité de dépréciation :** réduit le produit/tête de **50 k$ à 42 k$** à l'horizon 2200 relativement à la fonction de dommages simple, soit **−16 %**. Le taux de croissance du PIB/tête reste positif cependant.\n- **Externalité de PT :** effet bien plus fort, induit un **taux de croissance du produit/tête négatif après 2120 !**\n- Les **trois effets combinés** (dommages, dépréciation et PT) **réduisent le niveau du PIB/tête de 27 % (2100) et de plus de 60 % (2200)** par rapport aux simulations sans dommages.\n- Ces scénarios impliquent une **montée des températures moyennes de 5,5 °C**, loin d'être conservateur.",
  "short": "Externalité de dépréciation : réduit le produit/tête de 50 k$ à 42 k$ à l'horizon 2200 relativement à la fonction de dommages simple, soit −16 %.",
  "graph": "climate_sim"
 },
 {
  "id": "5.5.4",
  "title": "Quelles solutions",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Imagine un pays qui veut réduire ses émissions : il peut innover (énergie solaire), taxer le carbone, imposer des quotas ou changer de comportements. Chaque piste a des avantages et des limites (sections suivantes).",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "- On a déjà vu que **l'innovation (énergies vertes notamment) joue un rôle crucial**.\n- Les **politiques environnementales** ? On va rapidement évoquer plusieurs pistes.\n- **Les outils et les contraintes.**",
  "short": "On a déjà vu que l'innovation (énergies vertes notamment) joue un rôle crucial.",
  "graph": null
 },
 {
  "id": "5.5.5",
  "title": "La décroissance",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "Le cours pose cette question sans y répondre : il faut imaginer une baisse de consommation très importante.",
  "example": "Pendant les confinements de 2020, l'activité économique a chuté de 30-40 % sur un trimestre, mais les émissions de CO₂ n'ont baissé que d'environ 20 % : même un énorme choc sur l'activité ne suffit pas à faire disparaître les émissions.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "- **Idée :** accepter que la préservation de l'environnement implique **plus de sobriété** (moins de PIB, moins de consommation).\n- **Risque de s'imposer d'elle-même** via les phénomènes naturels.\n- **Contrainte 1 : acceptabilité politique** (équité avec les pays en développement) (certaines personnes ne sont pas encore prêtes à l'accessibilité politique) (pour rendre l'accessibilité de la décroissance plus forte, **il faudrait que les préférences des gens changent** vers un arbitrage entre consommation et environnement → \\(1/\\sigma_t\\) devient de plus en plus petit).\n- **Contrainte 2 : efficacité ?** Covid-19 : activité −30/40 % (trimestriel), émissions CO₂ −≈ 20 %.\n- **Contrainte 3 : comment faire ?** avec quels outils ?\n\n**Si l'on veut revenir aux niveaux des années 60, les émissions doivent baisser de 80 %. À quelle baisse de la consommation cela correspond-il ?** (question posée dans le cours)",
  "short": "Idée : accepter que la préservation de l'environnement implique plus de sobriété (moins de PIB, moins de consommation).",
  "graph": null
 },
 {
  "id": "5.5.6",
  "title": "Les outils de politique environnementale",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "Sans CBAM (taxe carbone aux frontières), les produits fabriqués dans des pays sans taxe sont moins chers : avantage compétitif pour les pays qui polluent davantage.",
  "example": "Une taxe carbone, c'est comme faire payer un sac plastique : le prix rappelle à chacun le coût collectif de son choix. Un quota, c'est comme limiter le nombre de sacs distribués et laisser les magasins se les échanger.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "- **Taxes** sur secteur polluant / **subventions** sur énergie verte (à la Pigou).\n- **Idée :** décourager/encourager les comportements qui nuisent/bénéficient à l'environnement.\n- **Taxe carbone**, subventions au développement des énergies renouvelables.\n- **Objectif : internaliser les externalités.**\n- **Contraintes :** quels secteurs, quel niveau de taxes ? Le « bon » prix des ressources (ex. : carbone et **CBAM**) ? Si pas de CBAM pour tout le monde : ceux qui ne sont pas taxés pourront produire avec plus de carbone → **avantage compétitif** ☹. **CBAM** = tout ce qui est produit en UE / importé en UE doit respecter un certain taux de carbone sous peine de taxe.\n- **Quotas d'émissions polluantes** (marché du carbone) (enchère entre les entreprises pour acheter les méga-tonnes de carbone disponibles). **Contrôle des quantités (quotas)** plutôt que des prix (taxes) → incitation puissante pour réduire les émissions.\n- **UE :** inefficace jusqu'en 2017 (exemptions, quotas trop élevés), mieux depuis ajustements. Maintenant, semble efficace.\n- **Même objectif que la taxe :** internaliser les externalités et favoriser la transition.\n- **Contraintes :** périmètre, niveau de quotas, mesure du « bon » niveau d'émissions.\n- **Outils réglementaires** (normes techniques, performance énergétique, etc.).\n- **Problème d'application :** contrôles (coûteux), sanctions (il faut d'abord savoir qui pollue, mettre en place des contrôles pour vérifier les scores carbone, comment sanctionner, quelles normes utiliser, etc. ?). **Arbitrage fréquence des contrôles / sévérité des sanctions.**",
  "short": "Taxes sur secteur polluant / subventions sur énergie verte (à la Pigou).",
  "graph": null
 },
 {
  "id": "5.5.7",
  "title": "Contraintes globales",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "Dans un immeuble, si chaque locataire espère que les autres paieront les travaux d'isolation, personne ne paie. C'est le passager clandestin, version planète.",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [],
  "explanation": "- **Politiques nationales efficaces pour des externalités locales** alors que les émissions impactent au niveau mondial → il faudrait des **normes mondiales**.\n- **Pour le climat (global) : passager clandestin** — chacun préfère que les autres fassent l'effort (il faut harmoniser au niveau global pour éviter les comportements de passager clandestin).\n- Effets sur **compétitivité et emploi** : contraintes politiques.\n- Problème de **coordination/coopération internationaux** (COP 30).\n- Question d'**équité** : qui doit faire le plus d'effort ? (faut-il laisser les pays en développement faire leur croissance comme les autres l'ont fait avant et ensuite leur imposer aussi les taxes ?)",
  "short": "Politiques nationales efficaces pour des externalités locales alors que les émissions impactent au niveau mondial → il faudrait des normes mondiales.",
  "graph": null
 },
 {
  "id": "5.6",
  "title": "Conclusion",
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
  "id": "5.6.1",
  "title": "Conclusion sur environnement et climat",
  "type": "point",
  "formulas": [],
  "steps": [],
  "warning": "",
  "example": "",
  "graphs": [],
  "figs": [],
  "proofs": [],
  "remember": [
   "Préférences (σ, ρ) + ressource (Hotelling, g_y = [βg_A − φ(p+n)]/(1−α)) + climat (D_t, T_t, δ_t, g_{A,t}).",
   "Leviers : innovation, découplage (↓φ), renouvelable (p → p − r), taxes, quotas, coopération internationale."
  ],
  "explanation": "- Importance du **poids des générations futures** et des **préférences** (consommation vs environnement).\n- **Environnement comme facteur de production :** si faible substituabilité, ressource essentielle.\n- **Risque macroéconomique majeur** si la ressource disparaît ou si l'environnement est très dégradé.\n- **Progrès technique et sobriété énergétique** compatibles avec des trajectoires non-décroissantes du PIB/tête.\n- Les **risques climatiques (via externalités)** sont plus inquiétants que la simple gestion de ressources.\n- **Potentiel de limitation forte de la croissance** (voire du niveau) à 100-200 ans.\n- **Outils de politique disponibles mais contraints** (acceptabilité, coordination).",
  "short": "Importance du poids des générations futures et des préférences (consommation vs environnement).",
  "graph": null
 }
]);
