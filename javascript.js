// --- 1. GESTION DE LA TRADUCTION ---
document.addEventListener("DOMContentLoaded", function() {

// Dictionnaire de traduction
const translations = {
    fr: {
        'nav-about': 'À Propos', 'nav-skills': 'Compétences', 'nav-exp': 'Expérience', 'nav-edu': 'Formation', 'nav-contact': 'Contact',
        'hero-title': 'Ingénieur TI & Développeur', 'hero-subtitle': 'Spécialiste Données, Web & IA',
        'hero-desc': 'Plus de 5 ans d\'expérience en enseignement TI, développement web et gestion de données. Passionné par l\'IA Générative et l\'innovation technologique.',
        'btn-exp': 'Voir mon parcours', 'btn-contact': 'Me contacter',
        'section-about': 'À propos de moi',
        'about-title': 'Profil Professionnel',
        'about-p1': 'Basé à Montréal, je suis un professionnel de la tech trilingue avec plus de 5 ans d\'expérience. Je combine une solide expertise technique en développement et analyse de données avec une forte capacité pédagogique, ayant formé plus de 500 étudiants.',
        'about-p2': 'Mon parcours hybride couvre l\'administration de parcs informatiques, le développement d\'applications et l\'intelligence artificielle. Actuellement, je me spécialise en Machine Learning et IA Générative.',
        'card-teach': 'Enseignement', 'card-teach-desc': '+5 Ans d\'expérience',
        'card-dev': 'Développement', 'card-dev-desc': 'Full Stack Web & Desktop',
        'card-data': 'Data & IA', 'card-data-desc': 'Python, SQL, Machine Learning',
        'card-sys': 'Système IT', 'card-sys-desc': 'Admin Réseau & Support',
        'section-skills': 'Compétences Techniques',
        'skill-lang': 'Langages', 'skill-fw': 'Frameworks & Web', 'skill-ai': 'Data & IA', 'skill-tools': 'Outils & Systèmes', 'skill-soft': 'Soft Skills',
        'section-exp': 'Expériences Professionnelles',
        'job1-role': 'Chargé de cours', 'job1-desc': 'J\'enseigne la programmation web et les systèmes d\'exploitation à plus de 60 étudiants. Je conçois des cours pratiques en Python/Django et Windows/Linux, et j\'ai structuré plus de 35 heures de contenu interactif sur Moodle.',
        'job2-role': 'Stagiaire Recherche (LLMs)', 'job2-desc': 'Benchmarking avancé de 10+ modèles (Google Colab, Kaggle). J\'ai exploité des datasets spécialisés pour évaluer la robustesse comportementale des LLMs et généré 500+ tâches complexes.',
        'job3-role': 'Enseignant Programmation & Anglais', 'job3-desc': 'Accompagnement de 500+ apprenants en programmation (HTML, JS, Java, Python). Conception de cours d\'anglais et supports interactifs sur Blackboard/Moodle. Évaluation et suivi personnalisé.',
        'job4-role': 'Assistant Base de Données', 'job4-desc': 'Gestion de BDD MS SQL Server et production de rapports académiques. J\'ai géré les données pour 50+ étudiants/session, assuré l\'intégrité des données lors des migrations et intégré les BDD aux applications web.',
        'job5-role': 'Technicien Informatique', 'job5-desc': 'Gestion de 150+ postes et 300+ comptes Active Directory. Administration de BDD (20Go+), optimisation de requêtes et sauvegardes automatisées. Mise en place de procédures de sécurité et formation du personnel.',
        'job6-role': 'Développeur App Web & Desktop', 'job6-desc': 'Surveillance réseau et support N1. Diagnostic matériel/logiciel et escalade des incidents critiques. Contribution à la stabilité et la continuité des services IT.',
        'section-edu': 'Formation & Certifications', 'edu-diplomas': 'Diplômes',
        'cert-title': 'Certifications',
        'cert-azure-desc': "Certification validant la maîtrise des fondamentaux de l'IA, du Machine Learning et du Deep Learning. Elle couvre l'utilisation des services Azure Cognitive Services, Azure Machine Learning et Azure Bot Services.",
        'cert-ibm-desc': "Certificat attestant de la maîtrise du cycle de vie des données. Expertise en analyse statistique, Python, SQL et visualisation interactive (Cognos, Excel) pour transformer la donnée en insights exploitables.",
        'cert-npower-desc': "Formation en ligne réalisant des projets complets de science des données pour développer des compétences en manipulation, analyse, modélisation et communication des données.",
        'cert-npower2-desc': "Formation intensive 14 semaines : Analyse de données (Excel, Python), SQL, Cognos et gestion de projet Agile.",
        'section-contact': 'Contactez-moi', 'contact-desc': "Je suis à la recherche d'opportunités en développement web, analyse de données ou enseignement IT."
    },
    en: {
        'nav-about': 'About', 'nav-skills': 'Skills', 'nav-exp': 'Experience', 'nav-edu': 'Education', 'nav-contact': 'Contact',
        'hero-title': 'IT Engineer & Developer', 'hero-subtitle': 'Data, Web & AI Specialist',
        'hero-desc': 'Over 5 years of experience in IT teaching, web development, and data management. Passionate about Generative AI and tech innovation.',
        'btn-exp': 'View My Path', 'btn-contact': 'Contact Me',
        'section-about': 'About Me',
        'about-title': 'Professional Profile',
        'about-p1': "Based in Montreal, I am a trilingual tech professional with over 5 years of teaching experience. I combine solid technical expertise in development and data analysis with strong pedagogical skills, having taught over 500 students.",
        'about-p2': "My hybrid background covers IT park management, web application development, and artificial intelligence. Currently, I specialize in Machine Learning, Deep Learning, and Generative AI.",
        'card-teach': 'Teaching', 'card-teach-desc': '5+ Years Experience',
        'card-dev': 'Development', 'card-dev-desc': 'Full Stack Web & Desktop',
        'card-data': 'Data & AI', 'card-data-desc': 'Python, SQL, Machine Learning',
        'card-sys': 'IT System', 'card-sys-desc': 'Network Admin & Support',
        'section-skills': 'Technical Skills',
        'skill-lang': 'Languages', 'skill-fw': 'Frameworks & Web', 'skill-ai': 'Data & AI', 'skill-tools': 'Tools & Systems', 'skill-soft': 'Soft Skills',
        'section-exp': 'Professional Experience',
        'job1-role': 'Lecturer', 'job1-desc': 'I teach web programming and operating systems to 60+ students. I design practical courses in Python/Django and Windows/Linux, structuring 35+ hours of interactive content on Moodle.',
        'job2-role': 'Research Intern (LLMs)', 'job2-desc': 'Advanced benchmarking of 10+ models (Google Colab, Kaggle). I utilized specialized datasets to evaluate LLM robustness and generated 500+ complex tasks.',
        'job3-role': 'Programming & English Instructor', 'job3-desc': 'Supporting 500+ learners in programming (HTML, JS, Java, Python). Designing English courses and interactive materials on Blackboard/Moodle. Evaluation and personalized follow-up.',
        'job4-role': 'Database Assistant', 'job4-desc': 'Managing MS SQL Server DBs and academic reports. I managed data for 50+ students/session, ensured integrity during migrations, and integrated DBs into web apps.',
        'job5-role': 'IT Technician', 'job5-desc': 'Managing 150+ workstations and 300+ Active Directory accounts. Administering DBs (20GB+), query optimization, and backups. Implementing security procedures and staff training.',
        'job6-role': 'Web & Desktop App Developer', 'job6-desc': 'Network monitoring and Tier 1 support. Hardware/software diagnosis and critical incident escalation. Contributing to IT service stability.',
        'section-edu': 'Education & Certifications', 'edu-diplomas': 'Degrees',
        'cert-title': 'Certifications',
        'cert-azure-desc': "Validates a deep understanding of AI fundamentals, Machine Learning, and Deep Learning. It covers the use of Azure Cognitive Services, Azure Machine Learning, and Azure Bot Services.",
        'cert-ibm-desc': "Demonstrates mastery of the data lifecycle. Expertise in statistical analysis, Python, SQL, and interactive visualization (Cognos, Excel) to transform data into actionable insights.",
        'cert-npower-desc': "Online program completing full data science projects to develop skills in data manipulation, analysis, modeling, and communication.",
        'cert-npower2-desc': "Intensive 14-week training: Data analysis (Excel, Python), SQL, Cognos, and Agile project management.",
        'section-contact': "Contact Me", 'contact-desc': "Looking for opportunities in web development, data analysis, or IT teaching."
    }
};

let currentLang = 'fr';

// Sélection du bouton
const langBtn = document.querySelector('.lang-btn');

// Fonction principale
function changeLanguage() {
    // Inverser la langue
    currentLang = currentLang === 'fr' ? 'en' : 'fr';
    
    // Mettre à jour le texte du bouton
    if(langBtn) {
        langBtn.innerText = currentLang === 'fr' ? 'EN' : 'FR';
    }

    // Mettre à jour tout le texte avec l'attribut data-i18n
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang] && translations[currentLang][key]) {
            el.innerText = translations[currentLang][key];
        }
    });
}

// Attacher l'événement au clic
if(langBtn) {
    langBtn.addEventListener('click', changeLanguage);
}
});

// --- 2. ANIMATION AU DÉFILEMENT (Timeline) ---
const observerOptions = { threshold: 0.15 };
const observer = new IntersectionObserver((entries) => {
entries.forEach(entry => {
    if (entry.isIntersecting) {
        entry.target.classList.add('visible');
    }
});
}, observerOptions);

document.querySelectorAll('.timeline-item').forEach(el => observer.observe(el));