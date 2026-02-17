# Q1 : Donner la tailles des fichiers générer par la commande.
Réponse: Initial total | 108.48 kB

# Q2 : Donner la tailles des fichiers générer par la commande.
Réponse: Initial total | 243.00 kB | 68.21 kB

# Q3 : Est-ce que le fichier est lisible ? Quel est l'intêret de minifier les fichiers d'un point de vue éco-responsable ? Pourquoi on ne minifie pas les fichiers générer en mode dev ?
Réponse:Le fichier est très difficilement lisible soir illisible. Minifier supprime tout les espaces et caratères inutiles qui prennent de l'espace, on gagne quelques ko sur des petits fichiers mais on peut facilement gagner plus gros sur des gros fichiers.
On ne minifie pas en mode dev pour des soucis de lisibilité pour debug. sachant qu'on modifie le fichier en continue

# Q4 : Donner la tailles des fichiers générer par la commande.
Réponse:
dist/index.html                   0.46 kB │ gzip:  0.30 kB
dist/assets/react-CHdo91hT.svg    4.13 kB │ gzip:  2.05 kB
dist/assets/index-Ck_6z9u0.css    5.65 kB │ gzip:  1.40 kB
dist/assets/index-DjOYzNxq.js   144.35 kB │ gzip: 46.39 kB

# Q5: Quel est l'intérêt du HMR ?
Réponse: Mise à jour des modules sans recharger l'app. Rapide et Efficace (a chaud)

# Q6: Donner la tailles des fichiers générer par la commande. Pourquoi il faut être vigilant sur les libraires et autre composant qu'on ajoute dans nos applications d'un point de vue éco-responsable ?
Réponse:
dist/index.html                   0.46 kB │ gzip:  0.30 kB
dist/assets/react-CHdo91hT.svg    4.13 kB │ gzip:  2.05 kB
dist/assets/index-Ck_6z9u0.css    5.65 kB │ gzip:  1.40 kB
dist/assets/index-CXkX2fal.js   157.22 kB │ gzip: 51.92 kB

Les lib ajoutés augmentent la taille finale du bundle, on consomme plus

# Q7: Noter les nom des différents fichiers qui ont été générés par la commande.
Réponse: 
dist/about/index.html           0.53 kB │ gzip: 0.32 kB
dist/index.html                 0.65 kB │ gzip: 0.37 kB
dist/assets/style-b4SyXn9O.css  2.18 kB │ gzip: 0.79 kB
dist/assets/about-D08RWGIN.js   0.15 kB │ gzip: 0.16 kB
dist/assets/style-Dgd37vtf.js   0.71 kB │ gzip: 0.40 kB
dist/assets/main-QCVwn2m0.js    3.19 kB │ gzip: 1.13 kB

# Q8 : Noter les nom des différents fichiers .js qui sont chargés au moment du chargement de la page.
Réponse:
main-QCVwn2m0.js
style-Dgd37vtf.js

# Q9 : Noter les nom des différents fichiers .js qui sont chargés au moment du changement de page.
Réponse:
about-D08RWGIN.js
style-Dgd37vtf.js


# Q10: Quel est l'intérêt de lu Code Splitting d'un point de vue éco-responsable ?
Réponse: Le Code Splitting permet de charger uniquement le code nécessaire au moment où l’utilisateur en a besoin


# Q11: Ajouter le screen de votre score :
Screen:
![alt text](image.png)


# Q12:  Proposition 1
Description: Optimisation des appels API avec Promise.all. Le code original effectuait des requêtes séquentielles pour récupérer les proposals de chaque question (problème N+1). En utilisant Promise.all(), toutes les requêtes de proposals sont maintenant exécutées en parallèle, réduisant significativement le temps d'attente total. Suppression également de l'import CSS dupliqué dans quizz.js.
Nb de requête total du parcours de l'utilisateur: Inchangé (1 + N requêtes), mais exécutées en parallèle au lieu de séquentiellement
Taille total des requêtes du parcours de l'utilisateur: Inchangée
Taille total des fichiers généré : 6.08 KB (main.js: 2.81 KB, style.css: 1.23 KB, about.js: 0.15 KB, autres: ~1.89 KB)

# Q13:  Proposition 2
Description: Suppression de la dépendance Font Awesome CDN (font-awesome.min.css ~30KB gzipped). La bibliothèque complète était chargée depuis un CDN externe uniquement pour afficher 20 icônes décoratives de réseaux sociaux. Remplacement par 5 liens texte simples avec un style CSS minimal. Économie d'une requête externe + ~30KB de téléchargement.
Nb de requête total du parcours de l'utilisateur: -1 requête externe (suppression du CDN cdnjs.cloudflare.com)
Taille total des requêtes du parcours de l'utilisateur: -30 KB (font-awesome.min.css supprimé)
Taille total des fichiers généré : CSS réduit de 2.18 KB à 1.23 KB (-44%), main.js réduit de 3.21 KB à 2.68 KB (-16%)

# Q14:  Proposition 3
Description: Remplacement du GIF animé (question.gif: 710 KB) par un SVG léger (question.svg: 478 bytes) + ajout de l'attribut loading="lazy" pour le chargement différé de l'image. Le SVG créé est 1500x plus léger que le GIF original tout en conservant une représentation visuelle thématique du quiz.
Nb de requête total du parcours de l'utilisateur: Inchangé (1 requête pour l'image)
Taille total des requêtes du parcours de l'utilisateur: -709 KB (710 KB → 478 bytes)
Taille total des fichiers générés : Total dist: ~6.5 KB + 478 bytes SVG (au lieu de ~6.5 KB + 710 KB GIF) = Économie de 709 KB

# Q15: Proposition Bonus
Description: Refonte de l'UX/UI car pas assez accèssible + très mal design, un div footer dans le div row du body ? un left colum et right colum inutile (sachant que right va aussi a left). Suppreession de plusieurs champs inutiles dans le CSS +  les background sur chaque éléments...