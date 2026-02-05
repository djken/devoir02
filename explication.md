

Voici une description détaillée et technique de chaque bloc de code constituant votre site portfolio, expliqué du début jusqu'à la fin.

### 1. Structure de base (`<!DOCTYPE html>` et `<head>`)
```html
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <!-- ... -->
</head>
```
*   **Description :** C'est l'en-tête standard du document. Il définit le type de document (HTML5) et la langue par défaut (Français). La balise `<head>` contient toutes les métadonnées nécessaires pour le SEO et le chargement des ressources externes (librairies).
*   **Fonctionnalité :** Charge la police **Inter** (pour le texte) et **Poppins** (pour les titres), **Bootstrap 5** pour la mise en page responsive, et **Font Awesome** pour les icônes.

---

### 2. Le CSS (`<style>`)
```css
:root { ... }
body { ... }
/* ... styles ... */
```
*   **Description :** Cette section définit toute la logique visuelle et l'interactivité du site.
*   **Variables (`:root`) :** Définit la palette de couleurs (thème sombre : `#0f172a`, accents bleu `#0ea5e9` et indigo `#6366f1`) et les dégradés. Cela permet de changer le thème entier en modifiant ces variables.
*   **Classes utilitaires :** Définit les boutons personnalisés (`.btn-custom`), les cartes (`.custom-card`) et les animations (`.timeline-item` avec effet de fondu).
*   **Responsive (`@media`) :** Assure que la grille passe d'une structure à 2 colonnes (desktop) à 1 colonne (mobile) et adapte la taille du texte pour les petits écrans.

---

### 3. Navigation (`<header>` et `<nav>`)
```html
<header>
    <nav class="navbar navbar-expand-lg fixed-top">
        <!-- ... Logo, Liens, Bouton Langue ... -->
    </nav>
</header>
```
*   **Description :** La barre de navigation principale.
*   **Fonctionnalités Clés :**
    *   `fixed-top` : La barre reste collée en haut de l'écran lors du défilement.
    *   `backdrop-filter: blur(10px)` : Crée l'effet "Glassmorphism" (verre dépoli) sur l'arrière-plan pour un look moderne.
    *   `navbar-expand-lg` : Utilise le système de menu "Burger" de Bootstrap pour les écrans mobiles (`< 992px`).
    *   Bouton **FR/EN** : C'est le déclencheur pour le script de traduction.

---

### 4. Section Hero (`<header class="hero-section">`)
```html
<header class="hero-section">
    <canvas id="canvas-bg"></canvas>
    <div class="hero-content">
        <h1 class="hero-title" data-i18n="hero-title">...</h1>
        <p class="hero-desc">...</p>
        <!-- Boutons -->
    </div>
</header>
```
*   **Description :** La section d'accroche (première chose que l'utilisateur voit).
*   **Éléments visuels :**
    *   `canvas-bg` : Un élément HTML5 Canvas vide en arrière-plan qui sera rempli par l'animation JS (les points connectés).
    *   `hero-title` : Utilise un dégradé de texte (`-webkit-background-clip: text`) pour un effet moderne.
    *   `radial-gradient` : Crée des halos de lumière bleue en fond pour donner de la profondeur.

---

### 5. Section À Propos (`<section id="about">`)
```html
<section id="about">
    <div class="row align-items-center">
        <div class="col-lg-6"> <!-- Texte --> </div>
        <div class="col-lg-6"> <!-- Cartes Highlights --> </div>
    </div>
</section>
```
*   **Description :** Présentation du profil professionnel.
*   **Layout :** Utilise la grille Bootstrap (`row` et `col`).
    *   **Gauche :** Deux paragraphes narratifs (`about-p1`, `about-p2`) décrivant votre profil.
    *   **Droite :** Une grille de 4 cartes (`.highlight-item`) représentant vos piliers : Enseignement, Développement, Data, Système IT.

---

### 6. Section Compétences (`<section id="skills">`)
```html
<section id="skills">
    <div class="row g-4">
        <!-- Carte Langages -->
        <!-- Carte Frameworks -->
        <!-- Carte Data -->
        <!-- Carte Outils -->
    </div>
</section>
```
*   **Description :** Affichage technique de vos savoir-faire.
*   **Structure :** Découpage en 4 cartes distinctes.
*   **Contenu :** Utilisation de "Badges" (`.skill-badge`) avec des couleurs de survol pour lister les technologies (Python, Django, SQL, etc.). C'est très "User Friendly" car cela permet de scanner rapidement les compétences.

---

### 7. Section Expérience (`<section id="experience">` - Timeline)
```html
<section id="experience">
    <div class="timeline">
        <div class="timeline-item left">
            <div class="timeline-content">
                <p data-i18n="job1-desc">...</p>
            </div>
        </div>
        <!-- ... autres items ... -->
    </div>
</section>
```
*   **Description :** Chronologie de votre carrière.
*   **Design :** Une ligne verticale centrale (`.timeline::after`) avec des points (`.timeline-dot`).
*   **Alternance :** Les items alternent entre gauche (`.left`) et droite (`.right`) pour créer une dynamique visuelle "serpent".
*   **Contenu :** Utilisation stricte de paragraphes (`<p>`) comme demandé, sans puces, pour raconter votre histoire dans chaque job.

---

### 8. Section Formation & Certifications (`<section id="education">`)
```html
<section id="education">
    <div class="row">
        <!-- Colonne Gauche : Diplômes -->
        <!-- Colonne Droite : Certifications détaillées -->
    </div>
</section>
```
*   **Description :** Vos qualifications académiques et professionnelles.
*   **Diplômes :** Liste simple et épurée.
*   **Certifications (Azure, IBM) :** Utilise la classe `.cert-desc` pour afficher les paragraphes synthétisés que nous avons créés précédemment. Cela prouve que vous ne savez pas seulement utiliser l'outil, mais que vous comprenez les concepts (IA, Data, Azure).

---

### 9. Section Contact (`<section id="contact">`)
```html
<section id="contact">
    <div class="contact-container">
        <!-- Cartes Email, LinkedIn, GitHub -->
    </div>
</section>
```
*   **Description :** Point final pour la conversion (Call to Action).
*   **UX (Expérience Utilisateur) :** Les grandes cartes pour Email, LinkedIn et GitHub sont faciles à cliquer sur mobile.
*   **Footer :** Copyright simple en bas de page.

---

### 10. JavaScript (Logique & Interactivité)
```javascript
<script>
    // 1. Données de Traduction
    const translations = { fr: { ... }, en: { ... } };

    // 2. Fonction toggleLanguage()
    function toggleLanguage() { ... }

    // 3. Event Listener
    document.addEventListener("DOMContentLoaded", ...);

    // 4. Intersection Observer (Animation)
    const observer = new IntersectionObserver(...);
</script>
```
*   **Description :** Le cerveau du site.
*   **Traduction (`translations`) :** Un objet JavaScript géant contenant deux clés (`fr` et `en`). Chaque clé correspond à un attribut HTML `data-i18n="..."`.
*   **Logique de basculement :**
    1.  La fonction détecte la langue actuelle.
    2.  Elle inverse la langue (si FR -> devient EN).
    3.  Elle change le texte du bouton.
    4.  Elle parcourt tout le DOM pour trouver les éléments `[data-i18n]` et remplace leur `innerText` par la valeur correspondante dans le dictionnaire.
*   **Animations (`IntersectionObserver`) :** Détecte quand un élément (comme un bloc de la timeline) entre dans l'écran pour lui ajouter la classe `.visible`, ce qui déclenche l'animation CSS `opacity: 0` vers `opacity: 1` et `transform: translateY(0)`.

### Conclusion
Ce code est structuré de manière **modulaire** (HTML sémantique) et **maintenable** (CSS variable-based). La séparation du contenu (HTML), du style (CSS) et de la logique (JS) rend le site professionnel, rapide et facile à mettre à jour pour un recruteur.