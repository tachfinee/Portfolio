export type Language = 'fr' | 'en';

export interface SkillCategory {
  id: 'backend' | 'frontend' | 'database' | 'tools';
  label: string;
  description: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  status: 'completed' | 'in-progress';
  statusLabel: string;
  summary: string;
  details: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  githubUrl: string;
  demoUrl?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  school: string;
  location: string;
  status?: string;
}

export interface LanguageItem {
  language: string;
  level: string;
}

export interface LocalizedContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    ariaMain: string;
    ariaMobile: string;
    ariaLangSwitcher: string;
    openMenuAria: string;
    closeMenuAria: string;
    links: {
      about: string;
      skills: string;
      projects: string;
      experiences: string;
      education: string;
    };
    contactCta: string;
  };
  profile: {
    title: string;
    location: string;
    cityShort: string;
    cvUrl: string;
    cvFileName: string;
    portraitAlt: string;
    heroHeadline: string;
    heroLead: string;
    aboutParagraphs: string[];
  };
  hero: {
    ctaProjects: string;
    ctaCv: string;
    highlights: { label: string; value: string; detail: string }[];
  };
  about: {
    kicker: string;
    title: string;
    downloadCv: string;
    viewPdf: string;
    languagesTitle: string;
    languages: LanguageItem[];
    softSkillsTitle: string;
    softSkills: string[];
  };
  skills: {
    kicker: string;
    title: string;
    subtitle: (count: number) => string;
    filterAria: string;
    filters: { id: 'all' | SkillCategory['id']; label: string }[];
    categories: SkillCategory[];
  };
  projects: {
    kicker: string;
    title: string;
    subtitle: string;
    filterAria: string;
    filters: { id: 'all' | 'completed' | 'in-progress'; label: string }[];
    previewLabel: string;
    previewAria: (title: string) => string;
    githubLabel: string;
    githubLightboxLabel: string;
    demoLabel: string;
    demoLightboxLabel: string;
    demoUnavailable: string;
    demoUnavailableLightbox: string;
    inProgressBanner: string;
    lightboxCloseAria: string;
    lightboxTechTitle: string;
    items: ProjectItem[];
  };
  timeline: {
    expKicker: string;
    expTitle: string;
    expSubtitle: string;
    experiences: ExperienceItem[];
    eduKicker: string;
    eduTitle: string;
    eduSubtitle: string;
    education: EducationItem[];
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    copy: string;
    copied: string;
    copyAria: string;
    copyFallbackPrefix: string;
    downloadCv: string;
  };
  footer: {
    backToTop: string;
  };
}

export const SHARED_PROFILE = {
  fullName: 'Tachfine Rachglou',
  email: 'tachfine.rachglou@gmail.com',
  phoneDisplay: '+212674676150',
  phoneHref: 'tel:+212674676150',
  linkedinUrl: 'https://linkedin.com/in/tachfine-rachglou/',
  githubUrl: 'https://github.com/tachfinee',
  portraitUrl: `${import.meta.env.BASE_URL}assets/aistudio/tachfine_e4ba78d5.png`,
  year: '2026',
} as const;

const SHARED_PROJECT_ASSETS = {
  floradesk: {
    image: `${import.meta.env.BASE_URL}assets/aistudio/floradesk_75976c20.png`,
    githubUrl: 'https://github.com/tachfinee/FloraDesk',
    demoUrl: 'https://tachfinee.github.io/FloraDesk/',
  },
  youshop: {
    image: `${import.meta.env.BASE_URL}assets/aistudio/youshop_6b12963f.png`,
    githubUrl: 'https://github.com/tachfinee/YouShop',
  },
  plombexpress: {
    image: `${import.meta.env.BASE_URL}assets/aistudio/plombexpress_0e8a76ed.png`,
    githubUrl: 'https://github.com/tachfinee/PlombExpress',
    demoUrl: 'https://tachfinee.github.io/PlombExpress/',
  },
} as const;

export const PORTFOLIO_CONTENT: Record<Language, LocalizedContent> = {
  fr: {
    meta: {
      title: 'Tachfine Rachglou — Développeur Web Full Stack',
      description:
        "Portfolio professionnel de Tachfine Rachglou, développeur Web Full Stack junior basé à Agadir, Maroc. Projets (FloraDesk, YouShop, Plomb'Express), compétences et parcours.",
    },
    nav: {
      ariaMain: 'Navigation principale',
      ariaMobile: 'Navigation mobile',
      ariaLangSwitcher: 'Changer de langue',
      openMenuAria: 'Ouvrir le menu',
      closeMenuAria: 'Fermer le menu',
      links: {
        about: 'À propos',
        skills: 'Compétences',
        projects: 'Projets',
        experiences: 'Expériences',
        education: 'Formation',
      },
      contactCta: 'Contact',
    },
    profile: {
      title: 'Développeur Web Full Stack',
      location: 'Agadir, Maroc – Mobilité internationale',
      cityShort: 'Agadir, Maroc',
      cvUrl: `${import.meta.env.BASE_URL}assets/aistudio/Tachfine-Rachglou-CV-Developpeur_30024191.pdf`,
      cvFileName: 'Tachfine-Rachglou-CV-Developpeur.pdf',
      portraitAlt: 'Portrait de Tachfine Rachglou, développeur Web Full Stack',
      heroHeadline:
        'Construire des applications web claires, fiables et bien pensées.',
      heroLead:
        'Diplômé en Génie Logiciel et actuellement en formation Full Stack à YouCode, je conçois des applications web structurées avec Java, Spring Boot, Angular, PHP et JavaScript.',
      aboutParagraphs: [
        "Ingénieur en Génie Logiciel diplômé de l'École Polytechnique d'Agadir, je renforce actuellement mes compétences Full Stack à YouCode (UM6P) autour de JavaScript et PHP.",
        "Mes deux stages chez Infosat à Agadir m'ont permis de travailler sur des applications web concrètes : un système de réservation d'hôtel avec Java, Spring Boot et API REST, ainsi qu'une plateforme de gestion de rendez-vous avec Spring Boot et Angular.",
        'Curieux, rigoureux et motivé, je suis ouvert aux opportunités au Maroc et à l’international pour contribuer à des projets web fiables et maintenables.',
      ],
    },
    hero: {
      ctaProjects: 'Voir mes projets',
      ctaCv: 'Télécharger mon CV',
      highlights: [
        {
          label: 'Diplôme',
          value: 'Ingénieur Génie Logiciel',
          detail: 'École Polytechnique, 2025',
        },
        {
          label: 'Formation actuelle',
          value: 'Full Stack YouCode',
          detail: '2026 – En cours',
        },
        {
          label: 'Expérience',
          value: '2 stages chez Infosat',
          detail: 'Agadir, 2024 – 2025',
        },
        {
          label: 'Disponibilité',
          value: 'Mobilité internationale',
          detail: 'Basé à Agadir, Maroc',
        },
      ],
    },
    about: {
      kicker: '01. À propos',
      title: 'Profil orienté génie logiciel et développement web',
      downloadCv: 'Télécharger mon CV',
      viewPdf: 'Consulter le PDF',
      languagesTitle: 'Langues',
      languages: [
        { language: 'Arabe', level: 'Langue maternelle' },
        { language: 'Français', level: 'Courant (C1)' },
        { language: 'Anglais', level: 'Intermédiaire (B1)' },
      ],
      softSkillsTitle: 'Compétences transversales',
      softSkills: [
        'Travail en équipe',
        'Communication',
        'Organisation',
        "Esprit d'analyse",
        'Résolution de problèmes',
        'Responsabilité',
        'Collaboration agile',
      ],
    },
    skills: {
      kicker: '02. Compétences',
      title: 'Stack technique',
      subtitle: (count) =>
        `${count} technologies et outils utilisés au fil de ma formation en génie logiciel, de mes stages chez Infosat et de mes projets web.`,
      filterAria: 'Filtrer les compétences par domaine',
      filters: [
        { id: 'all', label: 'Toutes' },
        { id: 'backend', label: 'Backend' },
        { id: 'frontend', label: 'Frontend' },
        { id: 'database', label: 'Bases de données' },
        { id: 'tools', label: 'Outils' },
      ],
      categories: [
        {
          id: 'backend',
          label: 'Backend',
          description:
            'Développement serveur, logique métier et persistance de données.',
          skills: ['Java', 'Spring Boot', 'Spring Data JPA', 'PHP'],
        },
        {
          id: 'frontend',
          label: 'Frontend',
          description:
            'Interfaces web responsives, structurées et interactives.',
          skills: ['JavaScript', 'Angular', 'TypeScript', 'HTML', 'CSS'],
        },
        {
          id: 'database',
          label: 'Bases de données',
          description:
            'Modélisation relationnelle, requêtes et gestion des données.',
          skills: ['MySQL', 'SQL'],
        },
        {
          id: 'tools',
          label: 'Outils & environnement',
          description:
            'Versionnage, build, tests d’API et environnement Linux.',
          skills: ['Git', 'GitHub', 'Maven', 'Linux', 'Postman'],
        },
      ],
    },
    projects: {
      kicker: '03. Projets',
      title: 'Réalisations sélectionnées',
      subtitle:
        'Captures réelles de mes projets web personnels et académiques. Cliquez sur un aperçu pour l’afficher en grand format.',
      filterAria: 'Filtrer les projets',
      filters: [
        { id: 'all', label: 'Tous' },
        { id: 'completed', label: 'Terminés' },
        { id: 'in-progress', label: 'En cours' },
      ],
      previewLabel: 'Aperçu',
      previewAria: (title) => `Agrandir la capture d'écran de ${title}`,
      githubLabel: 'GitHub',
      githubLightboxLabel: 'Code GitHub',
      demoLabel: 'Démo en ligne',
      demoLightboxLabel: 'Voir la démo',
      demoUnavailable: 'Démo non disponible',
      demoUnavailableLightbox: 'Démo non disponible (projet en cours)',
      inProgressBanner: 'EN COURS DE DÉVELOPPEMENT',
      lightboxCloseAria: "Fermer l'aperçu du projet",
      lightboxTechTitle: 'Technologies & périmètre',
      items: [
        {
          id: 'floradesk',
          title: 'FloraDesk',
          category: 'Application Web',
          status: 'completed',
          statusLabel: 'Terminé',
          summary:
            "Application de gestion d'inventaire de pépinière avec tableau de bord, CRUD des plantes, alertes de stock critique et météo en direct via Open-Meteo.",
          details: [
            'CRUD complet des plantes et gestion du stock.',
            'Alertes automatiques de stock critique et indicateurs sur tableau de bord.',
            'Recherche dynamique, filtres par catégorie et tri des entrées.',
            "Intégration de l'API météo Open-Meteo via Fetch API.",
          ],
          technologies: [
            'JavaScript Vanilla',
            'HTML5',
            'Tailwind CSS',
            'JSON',
            'Fetch API',
          ],
          image: SHARED_PROJECT_ASSETS.floradesk.image,
          imageAlt:
            "Capture d'écran de l'application FloraDesk pour la gestion d'inventaire de pépinière",
          githubUrl: SHARED_PROJECT_ASSETS.floradesk.githubUrl,
          demoUrl: SHARED_PROJECT_ASSETS.floradesk.demoUrl,
          featured: true,
        },
        {
          id: 'youshop',
          title: 'YouShop',
          category: 'E-commerce · Full Stack',
          status: 'in-progress',
          statusLabel: 'En cours de développement',
          summary:
            'Application e-commerce en cours de développement comprenant un frontoffice (catalogue, recherche, filtres, panier en sessions PHP) et un backoffice pour produits, catégories et tags.',
          details: [
            'Frontoffice avec catalogue, recherche, filtres et panier basé sur les sessions PHP.',
            'Backoffice d’administration pour gérer produits, catégories et tags.',
            'Persistance des données avec base relationnelle MySQL.',
            'Projet actuellement en cours de développement (aucune démo publique pour le moment).',
          ],
          technologies: ['PHP procédural', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
          image: SHARED_PROJECT_ASSETS.youshop.image,
          imageAlt:
            "Capture d'écran du backoffice YouShop affichant la gestion des produits, catégories et tags",
          githubUrl: SHARED_PROJECT_ASSETS.youshop.githubUrl,
        },
        {
          id: 'plombexpress',
          title: "Plomb'Express",
          category: 'Site vitrine',
          status: 'completed',
          statusLabel: 'Terminé',
          summary:
            "Site vitrine pour une entreprise de plomberie. Intégration de la page d'accueil depuis des maquettes Desktop et Mobile, conception des autres pages et adaptation responsive.",
          details: [
            "Intégration fidèle de la page d'accueil à partir des maquettes Desktop et Mobile.",
            'Conception des pages secondaires du site vitrine.',
            'Adaptation responsive pour une lecture fluide sur ordinateur, tablette et mobile.',
          ],
          technologies: [
            'Intégration Desktop & Mobile',
            'Responsive Design',
            'Pages vitrine',
          ],
          image: SHARED_PROJECT_ASSETS.plombexpress.image,
          imageAlt:
            "Capture d'écran de la page d'accueil du site vitrine Plomb'Express",
          githubUrl: SHARED_PROJECT_ASSETS.plombexpress.githubUrl,
          demoUrl: SHARED_PROJECT_ASSETS.plombexpress.demoUrl,
        },
      ],
    },
    timeline: {
      expKicker: '04. Expériences',
      expTitle: 'Expériences professionnelles',
      expSubtitle:
        'Stages en développement web réalisés chez Infosat à Agadir sur des applications métier Spring Boot et Angular.',
      experiences: [
        {
          id: 'infosat-pfe',
          period: 'Février 2025 – Juin 2025',
          role: 'Stage PFE — Développement Web',
          company: 'Infosat',
          location: 'Agadir',
          summary:
            "Conception et développement d'un système de réservation d'hôtel avec Java, Spring Boot et API REST.",
          highlights: [
            "Mise en place d'une architecture en couches côté backend.",
            'Développement des endpoints API REST et gestion des échanges de données au format JSON.',
          ],
          stack: ['Java', 'Spring Boot', 'API REST'],
        },
        {
          id: 'infosat-2024',
          period: 'Août 2024 – Octobre 2024',
          role: 'Stage — Développement Web',
          company: 'Infosat',
          location: 'Agadir',
          summary:
            "Développement d'une application de gestion de rendez-vous avec Spring Boot et Angular.",
          highlights: [
            'Implémentation des fonctionnalités frontend et backend.',
            "Intégration de l'authentification et d'un workflow d'approbation administrateur.",
          ],
          stack: ['Spring Boot', 'Angular'],
        },
      ],
      eduKicker: '05. Formation',
      eduTitle: 'Parcours académique',
      eduSubtitle:
        'Un parcours construit entre la France et le Maroc, consolidé aujourd’hui par la formation Full Stack à YouCode.',
      education: [
        {
          id: 'youcode',
          period: '2026 – En cours',
          degree: 'Formation Full Stack',
          school: 'YouCode (UM6P)',
          location: 'Youssoufia, Maroc',
          status: 'En cours',
        },
        {
          id: 'polytechnique-agadir',
          period: '2022 – 2025',
          degree: "Diplôme d'ingénieur en Génie Logiciel",
          school: "École Polytechnique d'Agadir (Universiapolis)",
          location: 'Agadir, Maroc',
        },
        {
          id: 'ubo-brest',
          period: '2017 – 2020',
          degree: 'DEUG Informatique',
          school: 'Université de Bretagne Occidentale',
          location: 'Brest, France',
        },
      ],
    },
    contact: {
      kicker: '06. Contact',
      title: 'Discutons de votre prochain projet ou poste',
      subtitle:
        'Basé à Agadir et ouvert à une mobilité internationale. N’hésitez pas à me contacter par e-mail, téléphone ou LinkedIn.',
      copy: 'Copier',
      copied: 'Copié',
      copyAria: "Copier l'adresse e-mail",
      copyFallbackPrefix: 'Adresse e-mail :',
      downloadCv: 'Télécharger mon CV',
    },
    footer: {
      backToTop: 'Haut de page',
    },
  },

  en: {
    meta: {
      title: 'Tachfine Rachglou — Full-Stack Web Developer',
      description:
        "Professional portfolio of Tachfine Rachglou, junior Full-Stack Web Developer based in Agadir, Morocco. Projects (FloraDesk, YouShop, Plomb'Express), technical skills and background.",
    },
    nav: {
      ariaMain: 'Main navigation',
      ariaMobile: 'Mobile navigation',
      ariaLangSwitcher: 'Switch language',
      openMenuAria: 'Open menu',
      closeMenuAria: 'Close menu',
      links: {
        about: 'About',
        skills: 'Skills',
        projects: 'Projects',
        experiences: 'Experience',
        education: 'Education',
      },
      contactCta: 'Contact',
    },
    profile: {
      title: 'Full-Stack Web Developer',
      location: 'Agadir, Morocco – Open to international relocation',
      cityShort: 'Agadir, Morocco',
      cvUrl:
        `${import.meta.env.BASE_URL}assets/aistudio/Tachfine-Rachglou-CV-Full-Stack-Developer_8d92cff8.pdf`,
      cvFileName: 'Tachfine-Rachglou-CV-Full-Stack-Developer.pdf',
      portraitAlt: 'Portrait of Tachfine Rachglou, Full-Stack Web Developer',
      heroHeadline:
        'Building clear, reliable, and thoughtfully engineered web applications.',
      heroLead:
        'Software Engineering graduate currently enrolled in the full-stack program at YouCode. I build structured web applications with Java, Spring Boot, Angular, PHP, and JavaScript.',
      aboutParagraphs: [
        "Software Engineering graduate from École Polytechnique d'Agadir, currently strengthening my full-stack development skills at YouCode (UM6P) with JavaScript and PHP.",
        'Through two internships at Infosat in Agadir, I worked on real-world web applications: a hotel booking system built with Java, Spring Boot, and REST APIs, and an appointment management application with Spring Boot and Angular.',
        'Curious, detail-oriented, and motivated, I am open to opportunities in Morocco and internationally to contribute to reliable, maintainable web projects.',
      ],
    },
    hero: {
      ctaProjects: 'View my projects',
      ctaCv: 'Download my CV',
      highlights: [
        {
          label: 'Degree',
          value: 'Software Engineering',
          detail: 'École Polytechnique, 2025',
        },
        {
          label: 'Current program',
          value: 'Full Stack at YouCode',
          detail: '2026 – Present',
        },
        {
          label: 'Experience',
          value: '2 internships at Infosat',
          detail: 'Agadir, 2024 – 2025',
        },
        {
          label: 'Availability',
          value: 'International mobility',
          detail: 'Based in Agadir, Morocco',
        },
      ],
    },
    about: {
      kicker: '01. About Me',
      title: 'Software engineering mindset focused on web development',
      downloadCv: 'Download my CV',
      viewPdf: 'View PDF',
      languagesTitle: 'Languages',
      languages: [
        { language: 'Arabic', level: 'Native' },
        { language: 'French', level: 'Fluent (C1)' },
        { language: 'English', level: 'Intermediate (B1)' },
      ],
      softSkillsTitle: 'Soft Skills',
      softSkills: [
        'Teamwork',
        'Communication',
        'Organization',
        'Analytical thinking',
        'Problem-solving',
        'Accountability',
        'Agile collaboration',
      ],
    },
    skills: {
      kicker: '02. Skills',
      title: 'Technical Stack',
      subtitle: (count) =>
        `${count} technologies and tools used across my Software Engineering degree, Infosat internships, and web projects.`,
      filterAria: 'Filter skills by category',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'backend', label: 'Backend' },
        { id: 'frontend', label: 'Frontend' },
        { id: 'database', label: 'Databases' },
        { id: 'tools', label: 'Tools' },
      ],
      categories: [
        {
          id: 'backend',
          label: 'Backend',
          description: 'Server-side development, business logic, and data persistence.',
          skills: ['Java', 'Spring Boot', 'Spring Data JPA', 'PHP'],
        },
        {
          id: 'frontend',
          label: 'Frontend',
          description: 'Responsive, structured, and interactive web interfaces.',
          skills: ['JavaScript', 'Angular', 'TypeScript', 'HTML', 'CSS'],
        },
        {
          id: 'database',
          label: 'Databases',
          description: 'Relational data modeling, querying, and data management.',
          skills: ['MySQL', 'SQL'],
        },
        {
          id: 'tools',
          label: 'Tools & Environment',
          description: 'Version control, builds, API testing, and Linux environments.',
          skills: ['Git', 'GitHub', 'Maven', 'Linux', 'Postman'],
        },
      ],
    },
    projects: {
      kicker: '03. Projects',
      title: 'Selected Work',
      subtitle:
        'Real screenshots from my personal and academic web projects. Click any preview to open it in full view.',
      filterAria: 'Filter projects',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'completed', label: 'Completed' },
        { id: 'in-progress', label: 'In progress' },
      ],
      previewLabel: 'Preview',
      previewAria: (title) => `Enlarge screenshot of ${title}`,
      githubLabel: 'GitHub',
      githubLightboxLabel: 'GitHub Code',
      demoLabel: 'Live Demo',
      demoLightboxLabel: 'Open Live Demo',
      demoUnavailable: 'Demo not available',
      demoUnavailableLightbox: 'Demo not available (in development)',
      inProgressBanner: 'IN DEVELOPMENT',
      lightboxCloseAria: 'Close project preview',
      lightboxTechTitle: 'Technologies & Scope',
      items: [
        {
          id: 'floradesk',
          title: 'FloraDesk',
          category: 'Web Application',
          status: 'completed',
          statusLabel: 'Completed',
          summary:
            'Nursery inventory management application featuring a dashboard, plant CRUD operations, low-stock alerts, and live weather data via Open-Meteo.',
          details: [
            'Full plant CRUD operations and stock tracking.',
            'Automatic low-stock alerts and dashboard indicators.',
            'Live search, category filtering, and sorting.',
            'Open-Meteo weather API integration via Fetch API.',
          ],
          technologies: [
            'Vanilla JavaScript',
            'HTML5',
            'Tailwind CSS',
            'JSON',
            'Fetch API',
          ],
          image: SHARED_PROJECT_ASSETS.floradesk.image,
          imageAlt:
            'Screenshot of the FloraDesk nursery inventory management application',
          githubUrl: SHARED_PROJECT_ASSETS.floradesk.githubUrl,
          demoUrl: SHARED_PROJECT_ASSETS.floradesk.demoUrl,
          featured: true,
        },
        {
          id: 'youshop',
          title: 'YouShop',
          category: 'E-commerce · Full Stack',
          status: 'in-progress',
          statusLabel: 'In development',
          summary:
            'E-commerce web application currently in development, featuring a frontoffice (catalog, search, filters, PHP session cart) and a backoffice to manage products, categories, and tags.',
          details: [
            'Frontoffice with product catalog, search, filters, and PHP session-based cart.',
            'Admin backoffice for managing products, categories, and tags.',
            'Relational data persistence powered by MySQL.',
            'Currently in active development (no public live demo yet).',
          ],
          technologies: ['Procedural PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
          image: SHARED_PROJECT_ASSETS.youshop.image,
          imageAlt:
            'Screenshot of the YouShop backoffice managing products, categories, and tags',
          githubUrl: SHARED_PROJECT_ASSETS.youshop.githubUrl,
        },
        {
          id: 'plombexpress',
          title: "Plomb'Express",
          category: 'Showcase Website',
          status: 'completed',
          statusLabel: 'Completed',
          summary:
            'Showcase website for a plumbing company. Implemented the homepage from Desktop and Mobile mockups, designed secondary pages, and adapted the layout responsively.',
          details: [
            'Pixel-faithful homepage implementation from Desktop and Mobile mockups.',
            'Design and build of the secondary showcase pages.',
            'Responsive adaptation for desktop, tablet, and mobile viewports.',
          ],
          technologies: [
            'Desktop & Mobile Integration',
            'Responsive Design',
            'Showcase Pages',
          ],
          image: SHARED_PROJECT_ASSETS.plombexpress.image,
          imageAlt: "Screenshot of the Plomb'Express showcase website homepage",
          githubUrl: SHARED_PROJECT_ASSETS.plombexpress.githubUrl,
          demoUrl: SHARED_PROJECT_ASSETS.plombexpress.demoUrl,
        },
      ],
    },
    timeline: {
      expKicker: '04. Experience',
      expTitle: 'Professional Experience',
      expSubtitle:
        'Web development internships completed at Infosat in Agadir building Spring Boot and Angular business applications.',
      experiences: [
        {
          id: 'infosat-pfe',
          period: 'February 2025 – June 2025',
          role: 'Web Development Intern (Final-Year Project)',
          company: 'Infosat',
          location: 'Agadir',
          summary:
            'Designed and developed a hotel booking system using Java, Spring Boot, and REST APIs.',
          highlights: [
            'Implemented a layered backend architecture.',
            'Developed REST API endpoints and handled JSON data exchange.',
          ],
          stack: ['Java', 'Spring Boot', 'REST API'],
        },
        {
          id: 'infosat-2024',
          period: 'August 2024 – October 2024',
          role: 'Web Development Intern',
          company: 'Infosat',
          location: 'Agadir',
          summary:
            'Developed an appointment management application with Spring Boot and Angular.',
          highlights: [
            'Built both frontend and backend features.',
            'Integrated authentication and an administrator approval workflow.',
          ],
          stack: ['Spring Boot', 'Angular'],
        },
      ],
      eduKicker: '05. Education',
      eduTitle: 'Academic Background',
      eduSubtitle:
        'An academic path built between France and Morocco, currently strengthened by the Full-Stack program at YouCode.',
      education: [
        {
          id: 'youcode',
          period: '2026 – Present',
          degree: 'Full-Stack Web Development Program',
          school: 'YouCode (UM6P)',
          location: 'Youssoufia, Morocco',
          status: 'In progress',
        },
        {
          id: 'polytechnique-agadir',
          period: '2022 – 2025',
          degree: "State Engineering Degree in Software Engineering (Master's level)",
          school: "École Polytechnique d'Agadir (Universiapolis)",
          location: 'Agadir, Morocco',
        },
        {
          id: 'ubo-brest',
          period: '2017 – 2020',
          degree: 'DEUG in Computer Science',
          school:
            'University of Western Brittany (Université de Bretagne Occidentale)',
          location: 'Brest, France',
        },
      ],
    },
    contact: {
      kicker: '06. Contact',
      title: "Let's discuss your next project or role",
      subtitle:
        'Based in Agadir and open to international relocation. Feel free to reach out via email, phone, or LinkedIn.',
      copy: 'Copy',
      copied: 'Copied',
      copyAria: 'Copy email address',
      copyFallbackPrefix: 'Email address:',
      downloadCv: 'Download my CV',
    },
    footer: {
      backToTop: 'Back to top',
    },
  },
};
