# MACRO ATLAS

Site de révision en français pour **Analyse économique : Macroéconomie** (HEC Lausanne), construit à partir du résumé de cours d'Eve Beauverd.

## Démarrer

1. **Décompresser entièrement le fichier ZIP** (ne pas ouvrir `index.html` depuis l'archive).
2. Double-cliquer sur **`index.html`**.
3. Choisir un chapitre, une section ou un sous-point dans le menu de gauche.

Aucune connexion Internet ni serveur n'est nécessaire : MathJax est fourni localement (`lib/tex-svg.js`), les graphiques utilisent le canvas du navigateur, et la progression est enregistrée dans le navigateur.

## Nouveautés de la version 8.1 (animations)

- **Changement de page** : la nouvelle page arrive en fondu, avec un léger glissement vers le haut.
- **Défilement** : les cartes (formules, schémas, graphiques, sections du sommaire, QCM, fiches du lexique) apparaissent une à une quand tu les atteins.
- **Surligneur** : l'idée clé se surligne au moment où tu l'atteins, et le point où tu te trouves se surligne dans le sommaire.
- **Menu** : les chapitres et les sections s'ouvrent et se ferment en glissant (sans redessiner tout le menu) ; le tiroir du téléphone glisse plus souplement.
- **Démonstrations, corrigés, loupe des schémas, cartes de révision** : le contenu s'ouvre en glissant ; la loupe s'ouvre et se ferme en fondu.
- **Entraînement** : la bonne réponse « pulse », la mauvaise tremble légèrement, puis l'explication glisse sous la question ; changer d'onglet se fait en fondu.
- **Mode sombre** : passage en fondu enchaîné (navigateurs récents).
- **Optimisation** : seules l'opacité et la position sont animées (travail fait par la carte graphique) ; un seul observateur pour tout le site ; les très grands blocs ne sont pas animés ; mesuré sans saccade supplémentaire sur un téléphone simulé 4 fois plus lent. Si ton appareil est réglé sur « réduire les animations », tout reste immobile.

## Nouveautés de la version 8 (nouvelle interface)

- **Nouvelle mise en page, inspirée d'un cours imprimé et annoté** : papier blanc, encre bleu-noir, bleu stylo pour la structure (numéros de chapitres et de points, liens), surligneur jaune pour l'idée clé et pour l'endroit où tu te trouves dans le sommaire, rouge pour « À ne pas confondre ».
- **Deux polices embarquées** (fonctionnent sans internet) : Literata pour lire le cours, Atkinson Hyperlegible (conçue pour être lisible) pour les menus, boutons et graphiques. Licences dans `fonts/`.
- **Accueil** : une page de garde et un vrai sommaire, en deux parties (long terme, court terme), puis les outils d'étude.
- **En-têtes de chapitre** : le titre, puis une phrase qui compte les points, formules, graphiques et schémas. L'ancien paragraphe d'introduction, qui répétait le texte de la page, est retiré.
- **Pages de points** : le numéro (3.1.4) est écrit en grand dans la marge ; plus d'icônes décoratives, plus de dégradés ni d'ombres ; les formules sont encadrées comme sur une feuille de formules.
- Le mode sombre, la barre latérale réductible et le menu mobile (y compris en mode paysage) fonctionnent comme avant.

## Nouveautés de la version 7 (explications très simples + mobile)

- **Toutes les explications du cours (209 entrées) ont été réécrites en langage très simple**, sans retirer d'information : chaque formule, chaque chiffre, chaque terme en gras, chaque schéma et chaque graphique de la version 6 est toujours là (vérifié par un programme qui compare l'ancienne et la nouvelle version, point par point).
- Chaque point commence par **« En une phrase »**, puis avance par petits blocs avec des sous-titres, des listes d'étapes numérotées, une **idée clé** encadrée (★) et souvent une **image de la vie courante** (encadré « Imagine… »).
- Chaque formule a une nouvelle ligne **« Comment la lire »** (la formule dite en mots), avant « En clair ».
- Les **79 graphiques interactifs** ont une description simple : l'idée en une phrase, puis les détails un par un.
- Les **83 explications de QCM** ont été réécrites de la même façon (l'idée, puis les étapes, puis les pièges).
- **Mobile** : textes plus grands et plus espacés, cartes aérées, tableaux lisibles ; les longues formules se coupent automatiquement sur plusieurs lignes pour tenir dans l'écran (sinon elles se réduisent légèrement ou défilent avec l'indication « ← fais glisser → ») ; curseurs des graphiques plus faciles à attraper au doigt.

- **Menu latéral** : chapitres et outils d'étude sont dans une seule liste qui défile (même sur téléphone en mode paysage). Les outils (Entraînement type examen, Laboratoire de graphiques, Lexique, Cartes de révision) sont affichés comme les chapitres, juste en dessous, dans des cartes vertes pour bien les distinguer. Le bloc « Progression » a été retiré du menu.

## Contenu (version 8)

- **9 chapitres, 209 entrées** (chapitres, sections, sous-points), dont **165 sous-points numérotés**.
- **208 formules** : chacune avec (1) la formule, (2) « Comment la lire » et « En clair » (l'intuition), (3) « Que veut dire chaque lettre ? », (4) « Si une variable exogène change, que se passe-t-il ? » (effet sur les variables endogènes) et (5) un exemple chiffré.
- **21 démonstrations** reprises du PDF, pas à pas (une ligne = une étape).
- **128 schémas du cours** (les graphiques du PDF, agrandissables au clic), avec une lecture simple.
- **79 graphiques interactifs** à **axes fixes** : les axes ne bougent jamais, seuls les courbes et les points se déplacent. Chaque point du cours affiche tous ses graphiques ; le **Laboratoire** les regroupe par chapitre.
- Rubrique « À retenir » pour chaque point, exemples concrets, mises en garde « À ne pas confondre ».
- **Lexique** de 434 notations, généré à partir des formules du cours (même notations que le PDF).
- Recherche, mode sombre, révision par cartes, suivi des points maîtrisés.
- **Entraînement type examen** (page `#entrainement`, bouton « Entraînement type examen » du menu) :
  - **83 QCM** au format des examens AEM (« laquelle est VRAIE / FAUSSE », 4 propositions), classés par chapitre et par difficulté, avec correction immédiate, explication et liens vers les points du cours ;
  - **31 exercices et questions de cours** (long terme et court terme) avec **corrigé question par question**, barème et **graphiques interactifs** intégrés au corrigé ; tu t'auto-évalues (juste / partielle / à revoir) et un score est calculé ;
  - **simulation d'examen** : 8 QCM au barème réel (+5 / −1 / 0), ou examen blanc (QCM + un exercice de long terme + un exercice de court terme) ;
  - résultats enregistrés uniquement dans le navigateur (bouton de réinitialisation en bas de page).

## Organisation des fichiers

- `index.html` : structure et chargement des scripts.
- `style.css` : mise en page, thèmes clair/sombre, mobile.
- `fonts.css` et `fonts/` : polices embarquées (Literata, Atkinson Hyperlegible) et leurs licences SIL OFL.
- `script.js` : navigation, mise en forme du texte et des formules, lexique, révisions.
- `exam.js` : page « Entraînement type examen » ; `data/exam-bank.js` : la banque de questions (QCM et exercices avec corrigés).
- `motion.js` : les animations de transition (v8.1).
- `graphs.js` : moteur de graphiques (axes fixes, curseurs, animation, info-bulles).
- `graphs-ch12.js`, `graphs-ch3.js`, `graphs-ch45.js`, `graphs-ch67.js`, `graphs-ch89.js` : définitions des graphiques par chapitre ; `graphs-easy.js` : leurs descriptions en langage simple.
- `data/chapter-1.js` … `data/chapter-9.js` : contenu du cours ; `data/glossary.js` : lexique.
- `img/` : schémas extraits du PDF.

## À savoir (honnêteté sur les graphiques)

- Les **schémas du cours** (images) reproduisent le PDF. Les **graphiques interactifs** sont des simulations pédagogiques : leurs valeurs numériques sont **illustratives** (pas des données historiques). Ils servent à voir le **sens** des effets.
- Le modèle de Malthus, par exemple, utilise des fonctions simples choisies pour que les courbes aient la forme du cours (naissances croissantes et décès décroissants en fonction du revenu).
- Dans le chapitre 5, la fonction de dommage s'écrit dans le PDF D = 1/(θ₁ T^θ₂) ; la simulation utilise D = 1/(1 + θ₁ T²) (valeur 1 sans réchauffement), forme standard de Nordhaus — remarque indiquée dans le texte du chapitre.
- Quelques compléments pédagogiques ne figurent pas tels quels dans le PDF : le ratio de sacrifice sous la forme SR = 1/λ dans le modèle linéaire, les versions linéaires d'OA-DA et d'IS-LM utilisées pour dessiner les courbes.
- Une coquille du PDF (output gap « moins » …, point 8.3.3) est signalée dans le texte.

- **Entraînement type examen** : les questions sont **originales** (aucune question d'annale ou de série n'est recopiée) ; elles reprennent la forme, la démarche attendue et le niveau des annales (surtout AEM Hiver 2023, 2025 et 2026) et des séries d'exercices. Les corrigés ont été rédigés puis **recalculés par programme** pour les valeurs numériques, mais ils ne sont pas des corrigés officiels : compare toujours avec le cours. Quelques exercices utilisent des extensions simples du cours, signalées dans leur énoncé (par exemple une règle de taux qui réagit aussi à l'écart de production, ou le paramètre B du modèle de Lucas).

## Adapter le contenu

Les données sont dans `data/chapter-N.js` (champs `id`, `title`, `type`, `explanation` (avec `####` sous-titre, `>` encadré « Imagine », `!>` idée clé), `example`, `warning`, `steps`, `formulas`, `proofs`, `figs`, `graphs`, `remember`). La banque de questions est dans `data/exam-bank.js` (`window.EXAM_BANK = {qcm:[…], open:[…]}`). Les graphiques sont des objets `GraphLab.register({...})` dans les fichiers `graphs-*.js`.
