# 📚 Devoir : Personnalisation et Optimisation du Portfolio

**Objectif :** Vous devez prendre le code du portfolio que nous avons développé et l'adapter pour créer votre propre identité visuelle et structurelle, tout en optimisant le code pour la performance.

**Consignes :**
1.  **Personnalisation Totale :** Changez l'apparence (couleurs, police), le contenu (texte, photos, liens) et l'ambiance générale pour que le site vous ressemble.
2.  **Optisation du Code (20 points) :** Vous devez séparer le code en trois fichiers distincts :
    *   `index.html` (Structure)
    *   `style.css` (Design)
    *   `script.js` (Logique)
    *   *Bonus :* Minimifiez le CSS ou le JS si possible.

**Livraison :**
1.  Un dossier compréssé de votre portfolio ayant les 3 fichiers optimisés (`.html`, `.css`, `.js`) et un fichier `Readme.md`.
    - Il est impératif d'avoir une description de chaque aspect du travail que vous avez fait dans le fichier `Readme.md`. 
    - Insérer dans le fichier une image `portefolio.gif` qui donne un aperçu de l'affichage du site web.
    - Insérez également le lien de la vidéo dans le fichier. 
    - Lien d'une vidéo explicative de **10 minutes maximum** dans un fichier Markdown.

---

# 🎥 Script de la Vidéo (Max 10 min)

Ce script est conçu pour couvrir tous les aspects techniques tout en restant dynamique et clair. L'accent est mis sur l'optimisation et la structure, qui représentent la majeure partie de la note.

### 00:00 – 00:45 | Introduction
*   **Présentation :** "Bonjour, dans cette vidéo, je vais vous expliquer comment j'ai pris le portfolio de Jean-Kénel Dessources pour le personnaliser complètement et l'optimiser."
*   **Plan :** "Nous verrons d'abord la structure HTML sémantique, puis nous plonger dans le CSS avec les variables pour faciliter le changement de couleurs, et enfin nous aborderons la personnalisation du contenu et l'optimisation des fichiers."
*   **Outils :** "J'utiliserai VS Code comme éditeur."

### 00:45 – 02:15 | Structure HTML
*   **Sémantique :** "Le code est propre. Nous avons des balises sémantiques comme `<header>`, `<nav>`, `<section>`, `<footer>`. C'est essentiel pour le SEO et l'accessibilité."
*   **Composants :** "Notez l'utilisation de `div class="container"` pour centrer le contenu. Dans le Hero, nous avons un `canvas` pour l'arrière-plan animé et des `div` pour le contenu avec un `z-index` pour gérer la superposition."
*   **Attributs de données :** "C'est crucial. Pour la traduction, nous utilisons `data-i18n="cle"` sur les balises `p`, `h1`, `h2`. Le JavaScript cible ces attributs sans toucher au HTML, ce qui rend le site dynamique."

### 02:15 – 05:45 | CSS et Variables (Focus Optimisation)
*   **Les Variables (`:root`) :** "C'est ici que la magie opère pour la personnalisation. Regardez le bloc `:root`. On définit `--primary-color: #0ea5e9`. Si vous voulez un thème vert, vous changez juste ce code hexadécimal, et tout le site change instantanément !"
*   **Typographie et Layout :** "Nous utilisons `Inter` pour le corps et `Poppins` pour les titres. Pour la mise en page, on mélange Bootstrap (`container`, `row`, `col`) avec du CSS Grid personnalisé (`grid-template-columns: 1fr 1fr`) pour la section À Propos. Cela permet un design hybride robuste."
*   **Glassmorphism :** "L'effet verre dans la barre de navigation et les cartes vient de `backdrop-filter: blur(10px)` et un fond semi-transparent `rgba(15, 23, 42, 0.9)`. C'est moderne et léger."

### 05:45 – 07:15 | Responsive Design (Mobile)
*   **Media Queries :** "Regardez le bloc `@media (max-width: 768px)`. Ici, nous changeons la disposition de la timeline pour passer de deux colonnes à une seule colonne centrale."
*   **Navigation Mobile :** "Sur mobile, on cache le menu (`display: none`) et on ajoute une classe `.active` au clic du bouton burger pour l'afficher en colonne avec `position: absolute`."
*   **Adaptation Taille Police :** "Notez le réglage de la taille du titre du Hero (`font-size: 2.5rem`) sur mobile pour éviter que le texte dépasse de l'écran."

### 07:15 – 09:00 | JavaScript et Interaction
*   **Canvas Animation :** "Dans le script, nous avons une classe `Particle`. Elle dessine des points et les connecte si ils sont proches. Cela crée le réseau de neurones en arrière-plan."
*   **Observateur d'Intersection :** "Pour l'animation au défilement (Scroll Animation), on utilise `IntersectionObserver`. Dès qu'un élément `.timeline-item` entre dans l'écran, on ajoute la classe `.visible` pour le faire apparaître (`opacity: 1`). C'est beaucoup plus performant que d'écouter l'événement `scroll`."

### 09:00 – 09:45 | Personnalisation (Le "Comment Faire")
*   **Changer les Couleurs :** "Pour personnaliser, ouvrez `style.css`. Allez dans `:root` et changez `--primary-color` et `--secondary-color`. Vous pouvez aussi changer le `--bg-dark` pour un fond blanc ou gris clair."
*   **Changer le Contenu :** "Pour le texte, ouvrez `index.html`. Modifiez simplement le texte entre les balises. Pour l'image du Hero, remplacez l'icône `<i class="fas fa-user-astronaut"></i>` par une balise image `<img src="ma-photo.jpg">`."

### 09:45 – 10:00 | Optimisation (Focus Grading)
*   **Séparation des Fichiers :** "Voici la partie critique pour l'optimisation. Nous allons séparer le code."
    1.  **Couper le CSS :** Sélectionnez tout entre `<style>` et `</style>`, collez-le dans un fichier `style.css`. Dans le HTML, remplacez le bloc CSS par `<link rel="stylesheet" href="style.css">`.
    2.  **Couper le JS :** Sélectionnez tout entre `<script>` et `</script>`, collez-le dans `script.js`. Dans le HTML, remplacez par `<script src="script.js"></script>`.
*   **Pourquoi ?** "Le navigateur peut mettre en cache le fichier CSS. Si vous visitez plusieurs pages, le CSS ne sera pas téléchargé à chaque fois. De plus, garder 500 lignes de code dans un seul fichier HTML est illisible et difficile à maintenir. La séparation améliore la maintenance et la vitesse de chargement."

---

### Checklist pour l'étudiant :
*   [ ] Avez-vous changé au moins 3 variables de couleur ?
*   [ ] Avez-vous modifié le texte pour le rendre personnel ?
*   [ ] Avez-vous séparé correctement les fichiers HTML, CSS et JS ?
*   [ ] Le site reste-t-il responsive sur mobile après vos changements ?
*   [ ] La vidéo fait-elle moins de 10 minutes ?