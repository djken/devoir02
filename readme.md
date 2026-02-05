***
**Django et la Grande Panique du Migrate**

Il était une fois, dans un royaume lointain appelé *Serveur de Développement*, un framework web nommé Django. Django était un type très organisé. Il aimait que tout soit à sa place : les modèles dans `models.py`, les vues dans `views.py` et, surtout, il avait une obsession : la base de données.

Ce matin-là, Django se réveilla en s’étirant (ce qui, pour un framework, ressemble à un chargement de module). Il se sentait puissant. Il avait la "Batterie Included" (la pile incluse), comme on dit chez lui.

— Bonjour, monde ! lança Django. Aujourd'hui, je vais coder une application de gestion de nains de jardin. Ça va être propre. Admin, ORM, tout ce qu'il faut de sérieux.

Django se mit au travail. Il créa son modèle `NainDeJardin` avec des champs rigoureux : `nom` (CharField), `taille` (IntegerField) et `tache_chapeau` (BooleanField). C'était magnifique. C'était élégant. C'était PEP 8 compliant.

— Il ne manque plus que la base de données, dit Django d'un air satisfait. Et pour ça, j'ai mon armée secrète.

Il siffla. Deux petits lutins en combinaison de codeur apparurent. Ils s'appelaient **Makemigrations** et **Migrate**.

— Allez, les gars, cria Django. Makemigrations, regarde ce que j'ai fait et note-le sur un petit papier !

Makemigrations regarda le code, hocha la tête et sortit un petit fichier python tout neuf : `0001_initial.py`.
— C'est noté, patron ! Tu as ajouté une table. C'est propre.

— Excellent ! hurla Django. Migrate, applique les changements ! Fais-moi ces tables !

Migrate s'approcha de la porte du grenier où vivait la Base de Données (un vieux monstre nommé SQLite qui ronflait). Migrate poussa la porte.
— Euh, patron ? C'est un peu sombre ici-dedans...

— Applique les changements, bon sang !

Migrate jeta le fichier `0001_initial.py` dans le noir. Il y eut un bruit de `CREATE TABLE`, puis le silence.

— Fait ! dit Migrate en s'essuyant le front. Tout s'est bien passé. Les nains de jardin ont une maison.

Django sourit de toutes ses librairies. Il lança le serveur :
`python manage.py runserver`

Le serveur tourna. Django était heureux. Mais alors, survint un événement inattendu. Le Développeur (l'entité suprême, celle qui boit beaucoup de café) décida soudainement de changer d'avis.

— Attends, dit le Développeur depuis le ciel. En fait, "NainDeJardin", c'est trop restrictif. Je veux "GnomeDeJardin". Et je veux ajouter un champ "couleur_barbe". Supprime tout et recommence.

Django pâlit.
— Quoi ? Mais... mais j'ai déjà migré ! La base de données a déjà digéré `0001` !

— Fais ce que je dis, grogna le Développeur.

Django, terrifié, appela Makemigrations.
— Vite ! Change le nom du modèle ! Ajoute un champ !

Makemigrations travailla furieusement et généra un fichier `0002_alter_gnome...`.

— Maintenant, Migrate ! Applique !

Migrate courut vers la porte du grenier et jeta le nouveau fichier. Soudain, un rugissement terrible en sortit. La Base de Données n'était pas contente.
*« TU VEUX CHANGER LE NOM D'UNE TABLE QUI CONTIENT DÉJÀ DES DONNÉES ? ET CE CHAMP "couleur_barbe" NE PEUT PAS ÊTRE NUL ! TU ES FOU ? »*

La porte du grenier s'ouvrit violemment et une erreur géante en sortit : **`IntegrityError`**. Elle flottait au-dessus de Django, menaçante.

— `NOT NULL constraint failed: gnome_de_jardin.couleur_barbe` ! hurla l'erreur.

Django paniqua. Il regarda Migrate.
— Tu n'as pas mis de valeur par défaut ?!

— Tu ne me l'as pas demandé ! pleura Migrate. Je suis un exécuteur, pas un devin !

Le Développeur, depuis le ciel, soupira.
— Bon, ok. Fais un `fake`. Ment-lui. Dis-lui que tout va bien.

— Un fake ? Mais c'est immoral ! s'é