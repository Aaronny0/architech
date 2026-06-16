import { Language, Project, Service, TimelineItem } from './types';
import { Ruler, Box, HardHat, Home, FileText, PenTool, Users, CheckCircle } from 'lucide-react';

export const TRANSLATIONS = {
  [Language.FR]: {
    nav: {
      home: "Accueil",
      about: "À Propos",
      portfolio: "Portfolio",
      services: "Services",
      contact: "Contact"
    },
    hero: {
      title: "Architecture & Génie Civil",
      subtitle: "Conception durable et expertise technique pour vos projets d'envergure.",
      cta_projects: "Voir mes projets",
      cta_cv: "Télécharger CV"
    },
    home: {
      expertise_title: "Expertise",
      featured_projects: "Projets Mis en Avant",
      view_all_projects: "Voir tous les projets"
    },
    about: {
      title: "Mon Parcours",
      subtitle: "Technicien supérieur en génie civil et conception 3D",
      years: "Années d'expérience",
      stat_years_val: "1 an",
      projects: "Projets réalisés",
      stat_projects_val: "5",
      clients: "Clients satisfaits",
      stat_clients_val: "5+",
      download_cv: "Télécharger mon CV complet",
      bio_1: "Passionné par la convergence entre l'esthétique architecturale et la rigueur de l'ingénierie, j'accompagne mes clients de la phase d'esquisse jusqu'à la réception du chantier.",
      bio_2: "Mon approche se base sur une écoute active et une maîtrise des outils BIM de dernière génération pour garantir précision et créativité."
    },
    skills: {
      title: "Compétences Techniques"
    },
    values: {
      title: "Mes Valeurs",
      v1_title: "Ponctualité",
      v1_desc: "Respect strict des délais de livraison.",
      v2_title: "Excellence",
      v2_desc: "Finitions soignées et souci du détail.",
      v3_title: "Collaboration",
      v3_desc: "Travail d'équipe transparent.",
      v4_title: "Innovation",
      v4_desc: "Veille technologique constante."
    },
    portfolio: {
      filter_all: "Tous",
      filter_interior: "Architecture d'Intérieur",
      filter_3d: "Conception 3D",
      filter_civil: "Génie Civil",
      filter_concept: "Projets Personnels"
    },
    services: {
      main_title: "Mes Services",
      services_intro: "Solutions techniques complètes pour vos projets de construction.",
      timeline_title: "Processus de Travail",
      s1_title: "Conception Architecturale",
      s1_desc: "De l'esquisse à la conception finale, je donne vie à vos idées.",
      s1_list: ["Étude de faisabilité", "Aménagement intérieur", "Choix des matériaux", "Visualisation 3D"],
      s2_title: "Modélisation BIM & 3D",
      s2_desc: "Visualisation réaliste et plans techniques précis sous Revit/3ds Max.",
      s2_list: ["Modélisation BIM (Revit)", "Analyse structurelle", "Rendu photo-réaliste", "Visites virtuelles", "Détection de conflits"],
      s3_title: "Suivi de Chantier",
      s3_desc: "Coordination des activités et contrôles qualité sur le terrain.",
      s3_list: ["Suivi de chantier", "Gestion d'équipe", "Gestion budgétaire", "Contrôle du planning", "Réception des travaux"],
      complementary_title: "Services Complémentaires",
      complementary_services: ['Plans d\'Architecte', 'Consultation Expertise', 'Gestion BIM', 'Maquettes Num.'],
      timeline_items: [
        { step: "01", title: "Prise de Contact", description: "Premier échange pour définir vos besoins et le périmètre du projet." },
        { step: "02", title: "Esquisse & Concept", description: "Propositions créatives et études de faisabilité technique." },
        { step: "03", title: "Développement", description: "Plans détaillés et modélisation 3D." },
        { step: "04", title: "Consultation", description: "Sélection des entreprises et analyse des devis." },
        { step: "05", title: "Suivi & Livraison", description: "Coordination du chantier jusqu'à la remise des clés." }
      ]
    },
    contact: {
      title: "Contactez-moi",
      intro: "Discutons de votre projet. Je suis disponible pour de nouvelles opportunités.",
      form_name: "Nom complet",
      form_name_placeholder: "Votre nom",
      form_email: "Email",
      form_email_placeholder: "votre@email.com",
      form_subject: "Objet",
      form_subjects: ["Projet Architecture", "Étude Génie Civil", "Rendu 3D", "Autre"],
      form_message: "Message",
      form_btn: "Envoyer",
      form_sending: "Envoi en cours...",
      form_success: "Message envoyé avec succès !",
      info_title: "Coordonnées",
      info_email: "Email",
      info_phone: "Téléphone",
      info_location: "Localisation",
      info_location_val: "Bénin, Cotonou",
      info_avail: "Disponibilité",
      info_avail_val: "24h/24 et 7j/7",
      socials: "Réseaux Sociaux",
      faq: "Questions Fréquentes",
      faq_items: [
        { q: "Travaillez-vous avec des particuliers ?", a: "Oui, j'accompagne particuliers et professionnels sur tous types de projets." },
        { q: "Quels logiciels utilisez-vous ?", a: "Autodesk (AutoCAD, 3ds Max), ArchiCAD et SketchUp." },
        { q: "Comment obtenir un devis ?", a: "Chaque projet est unique. Un devis précis est établi après une première consultation d'analyse." },
        { q: "Quelle est votre zone d'intervention ?", a: "Basé à Cotonou (Bénin), j'interviens sur tout le territoire national, dans la sous-région et à l'international." }
      ]
    },
    footer: {
      socials: "Réseaux Sociaux",
      rights: "Tous droits réservés",
      legal: "Mentions Légales"
    }
  },
  [Language.EN]: {
    nav: {
      home: "Home",
      about: "About",
      portfolio: "Portfolio",
      services: "Services",
      contact: "Contact"
    },
    hero: {
      title: "Architecture & Civil Engineering",
      subtitle: "Sustainable design and technical expertise for your major projects.",
      cta_projects: "View My Projects",
      cta_cv: "Download CV"
    },
    home: {
      expertise_title: "Expertise",
      featured_projects: "Featured Projects",
      view_all_projects: "View all projects"
    },
    about: {
      title: "My Background",
      subtitle: "Senior Civil Engineering & 3D Design Technician",
      years: "Years of Experience",
      stat_years_val: "1 year",
      projects: "Projects Completed",
      stat_projects_val: "5",
      clients: "Satisfied Clients",
      stat_clients_val: "5+",
      download_cv: "Download Full CV",
      bio_1: "Passionate about the convergence of architectural aesthetics and engineering rigor, I accompany my clients from the sketch phase to the reception of the construction site.",
      bio_2: "My approach is based on active listening and mastery of the latest generation BIM tools to guarantee precision and creativity."
    },
    skills: {
      title: "Technical Skills"
    },
    values: {
      title: "My Values",
      v1_title: "Punctuality",
      v1_desc: "Strict adherence to delivery deadlines.",
      v2_title: "Excellence",
      v2_desc: "Neat finishes and attention to detail.",
      v3_title: "Collaboration",
      v3_desc: "Transparent teamwork.",
      v4_title: "Innovation",
      v4_desc: "Constant technological watch."
    },
    portfolio: {
      filter_all: "All",
      filter_interior: "Interior Design",
      filter_3d: "3D Concept",
      filter_civil: "Civil Eng.",
      filter_concept: "Personal Projects"
    },
    services: {
      main_title: "My Services",
      services_intro: "Complete technical solutions for your construction projects.",
      timeline_title: "Work Process",
      s1_title: "Architectural Design",
      s1_desc: "From sketch to final design, I bring your ideas to life.",
      s1_list: ["Feasibility Study", "Interior Layout", "Material Selection", "3D Visualization"],
      s2_title: "BIM & 3D Modeling",
      s2_desc: "Realistic visualization and precise technical plans using Revit/3ds Max.",
      s2_list: ["BIM Modeling (Revit)", "Structural Analysis", "Photo-realistic Rendering", "Virtual Tours", "Conflict Detection"],
      s3_title: "Site Supervision",
      s3_desc: "Activity coordination and quality control on site.",
      s3_list: ["Site Supervision", "Team Management", "Budget Management", "Schedule Control", "Final Delivery"],
      complementary_title: "Complementary Services",
      complementary_services: ['Architectural Plans', 'Expert Consultation', 'BIM Management', 'Digital Models'],
      timeline_items: [
        { step: "01", title: "Initial Contact", description: "First meeting to define your needs and project scope." },
        { step: "02", title: "Sketch & Concept", description: "Creative proposals and technical feasibility studies." },
        { step: "03", title: "Development", description: "Detailed plans and 3D modeling." },
        { step: "04", title: "Consultation", description: "Contractor selection and quote analysis." },
        { step: "05", title: "Supervision & Delivery", description: "Site coordination until handover." }
      ]
    },
    contact: {
      title: "Contact Me",
      intro: "Let's discuss your project. I am available for new opportunities.",
      form_name: "Full Name",
      form_name_placeholder: "Your Name",
      form_email: "Email",
      form_email_placeholder: "your@email.com",
      form_subject: "Subject",
      form_subjects: ["Architecture Project", "Civil Engineering Study", "3D Rendering", "Other"],
      form_message: "Message",
      form_btn: "Send",
      form_sending: "Sending...",
      form_success: "Message sent successfully!",
      info_title: "Contact Info",
      info_email: "Email",
      info_phone: "Phone",
      info_location: "Location",
      info_location_val: "Benin, Cotonou",
      info_avail: "Availability",
      info_avail_val: "24/7",
      socials: "Social Networks",
      faq: "Frequently Asked Questions",
      faq_items: [
        { q: "Do you work with individuals?", a: "Yes, I support both individuals and professionals on all types of projects." },
        { q: "What software do you use?", a: "Autodesk (AutoCAD, 3ds Max), ArchiCAD and SketchUp." },
        { q: "How to get a quote?", a: "Every project is unique. A precise quote is provided after an initial consultation." },
        { q: "What is your operating area?", a: "Based in Cotonou (Benin), I work nationally, regionally, and internationally." }
      ]
    },
    footer: {
      socials: "Social Networks",
      rights: "All rights reserved",
      legal: "Legal Mentions"
    }
  }
};

export const SKILLS = [
  { name: 'AutoCAD', level: 95 },
  { name: 'Revit BIM', level: 40 },
  { name: '3ds Max', level: 85 },
  { name: 'Robot Structural', level: 50 },
  { name: 'SketchUp', level: 90 },
  { name: 'Photoshop', level: 75 },
];

/*
 * GUIDE POUR AJOUTER VOS PROPRES IMAGES :
 * 1. Créez un dossier nommé "public" à la racine du projet (si inexistant).
 * 2. Dans "public", créez un dossier "projects".
 * 3. Placez-y vos images (ex: mon-projet.jpg).
 * 4. Dans la liste ci-dessous, remplacez l'URL par : "/projects/mon-projet.jpg"
 */
export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Villa Savoye Moderne",
    category: "interior",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
    location: "Paris, France",
    typeBadge: "PHOTO"
  },
  {
    id: 2,
    title: "Complexe Sportif",
    category: "civil",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=2070&auto=format&fit=crop",
    location: "Lyon, France",
    typeBadge: "CONCEPT"
  },
  {
    id: 3,
    title: "Loft Industriel",
    category: "3d",
    image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop",
    location: "Bordeaux, France",
    typeBadge: "RENDU 3D"
  },
  {
    id: 4,
    title: "Pont Suspendu",
    category: "civil",
    image: "https://images.unsplash.com/photo-1513828583688-c52646db42da?q=80&w=2070&auto=format&fit=crop",
    location: "Nantes, France",
    typeBadge: "ETUDE"
  },
   {
    id: 5,
    title: "Résidence Écologique",
    category: "concept",
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=1965&auto=format&fit=crop",
    location: "Nice, France",
    typeBadge: "PROJET"
  },
  {
    id: 6,
    title: "Bureau Open Space",
    category: "interior",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
    location: "Lille, France",
    typeBadge: "PHOTO"
  }
];

