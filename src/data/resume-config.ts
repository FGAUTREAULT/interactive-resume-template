import type { ResumeConfig } from './types'

/**
 * Fabien Gautreault — interactive resume.
 * Content source: CV_Designed_filled.docx
 * See docs/CUSTOMIZATION.md for every available field.
 */
export const resumeConfig: ResumeConfig = {
  // ===== PERSONAL INFO =====
  personal: {
    name: 'Fabien Gautreault',
    photo: '/images/fabien-gautreault.jpg',
    photoBackEmoji: '🧭',
    photoBackImage: '/images/photo-back.jpg',
    title: {
      en: 'Technical Product Owner (PSPO II) • AI & UX Strategy',
      fr: 'Technical Product Owner (PSPO II) • Stratégie IA & UX',
    },
    mantra: {
      en: 'Learn, Share, Evolve, then do it all over again.',
      fr: 'Apprendre, partager, évoluer… puis tout recommencer.',
    },
    summary: {
      en: 'Technical Product Owner and lifelong "User Defender", passionate about making complex technology feel invisible and intuitive to people. With a Master\'s degree in Human-Machine Interaction (HMI) and 15+ years across software engineering, UX design and Agile leadership, I bridge deep technical concepts with human empathy. My engineering background lets me speak the language of developers, discuss architectural trade-offs and constructively challenge teams to deliver high-value outcomes, turning high-volume real-time telemetry and AI models into trustworthy workflows that balance user experience, explainability and resource efficiency.',
      fr: 'Technical Product Owner et « défenseur des utilisateurs » depuis toujours, passionné par l\'idée de rendre la technologie complexe invisible et intuitive. Titulaire d\'un Master en Interaction Homme-Machine (IHM) et fort de plus de 15 ans entre ingénierie logicielle, design UX et leadership Agile, je fais le lien entre concepts techniques pointus et empathie utilisateur. Mon parcours d\'ingénieur me permet de parler le langage des développeurs, de discuter des compromis d\'architecture et de challenger les équipes de façon constructive pour livrer des résultats à forte valeur, en transformant la télémétrie temps réel à haut volume et les modèles d\'IA en workflows fiables, qui équilibrent expérience utilisateur, explicabilité et efficacité des ressources.',
    },
    highlights: [
      { value: '15+', label: { en: 'years in tech', fr: 'ans dans la tech' } },
      { value: '10', label: { en: 'people team led', fr: 'personnes encadrées' } },
      { value: '50+', label: { en: 'discovery sessions', fr: 'sessions de discovery' } },
      { value: 'PSPO II', label: { en: 'Scrum.org certified', fr: 'certifié Scrum.org' } },
    ],
    location: 'Geneva, Switzerland',
  },

  // ===== SEO =====
  seo: {
    title: 'Fabien Gautreault | Technical Product Owner, AI & UX Strategy',
    description:
      'Interactive resume of Fabien Gautreault, Technical Product Owner (PSPO II) in Geneva: AI product strategy, UX for observability, Agile leadership.',
  },

  // ===== LANGUAGES =====
  languages: {
    default: 'en',
    available: ['en', 'fr'],
    labels: { en: 'EN', fr: 'FR' },
  },

  // ===== CONTACT =====
  // Email and phone number are left out on purpose: this page is public.
  contact: [
    { type: 'location', label: 'Geneva, Switzerland' },
    { type: 'linkedin', label: 'linkedin.com/in/fabiengautreault', href: 'https://www.linkedin.com/in/fabiengautreault' },
    { type: 'github', label: 'github.com/FGAUTREAULT', href: 'https://github.com/FGAUTREAULT' },
  ],

  // ===== SKILLS =====
  skills: [
    {
      title: { en: 'Product & AI Strategy', fr: 'Stratégie Produit & IA' },
      type: 'badges',
      items: [
        { name: { en: 'Technical Product Management', fr: 'Management Technique Produit' } },
        { name: { en: 'Product Discovery', fr: 'Product Discovery' } },
        { name: { en: 'End-to-End Roadmaps', fr: 'Roadmaps' } },
        { name: { en: 'Agentic AI Workflows', fr: 'Workflows d\'IA agentique' } },
        { name: { en: 'Predictive AI & Anomaly Detection', fr: 'IA prédictive & détection d\'anomalies' } },
        { name: { en: 'Explainability (XAI)', fr: 'Explicabilité (XAI)' } },
        { name: 'AIOps' },
      ],
    },
    {
      title: { en: 'UX & Creative Design', fr: 'UX & Design créatif' },
      type: 'badges',
      items: [
        { name: { en: 'UX Strategy', fr: 'Stratégie UX' } },
        { name: 'Human-in-the-Loop (HITL)' },
        { name: 'Personas' },
        { name: { en: 'Rapid Prototyping', fr: 'Prototypage rapide' } },
        { name: 'Design Thinking' },
        { name: 'Storyboarding' },
      ],
    },
    {
      title: { en: 'Technical & Agile Leadership', fr: 'Leadership technique & Agile' },
      type: 'badges',
      items: [
        { name: { en: 'Architectural Discussions', fr: 'Discussions d\'architecture' } },
        { name: { en: 'Full-Stack Engineering Background', fr: 'Background ingénieur full-stack' } },
        { name: 'Servant Leadership' },
        { name: 'Scrum (PSPO II, PSPO I, PSM I)' },
        { name: 'CI/CD' },
        { name: 'APIs' },
        { name: { en: 'Data Streaming (Elasticsearch, Kafka)', fr: 'Data streaming (Elasticsearch, Kafka)' } },
        { name: { en: 'Containers', fr: 'Conteneurs' } },
      ],
    },
    {
      title: { en: 'Languages', fr: 'Langues' },
      type: 'languages',
      items: [
        { name: { en: 'French', fr: 'Français' }, level: { en: 'Native', fr: 'Langue maternelle' } },
        { name: { en: 'English', fr: 'Anglais' }, level: { en: 'Bilingual', fr: 'Bilingue' } },
        { name: { en: 'Italian', fr: 'Italien' }, level: { en: 'Limited working', fr: 'Notions professionnelles' } },
        { name: { en: 'Chinese', fr: 'Chinois' }, level: { en: 'Elementary', fr: 'Notions' } },
      ],
    },
  ],

  // ===== PROFESSIONAL EXPERIENCES =====
  experiences: [
    {
      id: 'rocket-tpo',
      company: { en: 'Rocket Software • Geneva', fr: 'Rocket Software • Genève' },
      role: {
        en: 'Team Leader, UX, Technical AI Product Owner • Observability & Analytics',
        fr: 'Team Leader, UX, Technical AI Product Owner • Observabilité & Analytique',
      },
      period: { en: 'Sep 2023 – Present', fr: 'Sept. 2023 – Auj.' },
      description: {
        en: 'Driving product strategy and user-centric innovation for enterprise observability and predictive analytics platforms, keeping AI inference within strict low-CPU overhead thresholds.',
        fr: 'Pilotage de la stratégie produit et de l\'innovation centrée utilisateur pour des plateformes d\'observabilité et d\'analytique prédictive, en maintenant l\'inférence IA sous des seuils stricts de consommation CPU.',
      },
      techs: ['Agentic AI', 'Machine Learning', 'Observability', 'UX Design', 'Scrum'],
      isHighlighted: true,
      details: {
        context: {
          en: 'Enterprise AI product for observability and APM, delivered in 2-week sprints with continuous delivery and a 2–6 month release cadence under strict SLAs.',
          fr: 'Produit IA d\'entreprise pour l\'observabilité et l\'APM, livré en sprints de 2 semaines avec livraison continue et un rythme de release de 2 à 6 mois sous SLA stricts.',
        },
        tasks: {
          en: [
            'Product Strategy: own the end-to-end roadmap for an enterprise AI product, aligning architecture with customer value.',
            'Agentic & Predictive AI: lead a 10-person multidisciplinary team building ML anomaly detection and "detect, decide, and act" capabilities that forecast dynamic baselines in near real time.',
            'UX-Driven Observability: design the next-generation APM experience, reducing cognitive load so operators reach root causes in fewer steps and resolve incidents faster.',
            'Human-in-the-Loop Design: partner with SMEs and customers through 50+ discovery and rapid-prototyping sessions so AI alerts stay transparent and actionable.',
            'Tech Advocacy: recognized as IBM Rising Champion, Influencer (2025, 2026), sharing insights through conferences, community blogs and videos.',
          ],
          fr: [
            'Stratégie produit : responsable de la roadmap de bout en bout d\'un produit IA d\'entreprise, en alignant l\'architecture sur la valeur client.',
            'IA agentique & prédictive : pilotage d\'une équipe pluridisciplinaire de 10 personnes pour concevoir des solutions de détection d\'anomalies par Machine Learning et des systèmes autonomes (« détecter, décider, agir ») basés sur des références dynamiques en quasi temps réel.',
            'Observabilité pilotée par UX : conception d\'une expérience APM nouvelle génération axée sur la réduction de la charge cognitive, accélérant l\'identification des causes racines (root causes) et la résolution des incidents en un minimum d\'étapes.',
            'Design Human-in-the-Loop : plus de 50 sessions de discovery et de prototypage rapide avec experts et clients pour garder des alertes IA transparentes et actionnables.',
            'Tech advocacy : reconnu IBM Rising Champion, Influencer (2025, 2026), partage d\'expertise via conférences, blogs communautaires et vidéos.',
          ],
        },
        env: {
          en: 'Predictive AI / Anomaly detection / APM / Real-time telemetry / Agile (Scrum)',
          fr: 'IA prédictive / Détection d\'anomalies / APM / Télémétrie temps réel / Agile (Scrum)',
        },
      },
    },
    {
      id: 'rocket-em',
      company: { en: 'Rocket Software • Geneva', fr: 'Rocket Software • Genève' },
      role: {
        en: 'Team Leader, UX, Engineering Manager • Observability & Analytics',
        fr: 'Team Leader, UX, Engineering Manager • Observabilité & Analytique',
      },
      period: { en: 'Mar 2021 – Sep 2023', fr: 'Mars 2021 – Sept. 2023' },
      description: {
        en: 'Led engineering and UX execution for scalable Application Performance Monitoring (APM) and cost-optimization platforms, bridging customer-centric design with real-time data analytics.',
        fr: 'Direction de l\'ingénierie et de l\'UX pour des plateformes d\'APM et d\'optimisation des coûts à grande échelle, entre design centré client et analytique de données temps réel.',
      },
      techs: ['Elasticsearch', 'Kafka', 'Docker', 'Ansible', 'Terraform'],
      details: {
        context: {
          en: 'Initially led a 9-person cross-functional Scrum team, then from April 2022 also oversaw an additional team manager, across Switzerland, Lithuania, India, Australia and the US.',
          fr: 'Direction d\'une équipe Scrum pluridisciplinaire de 9 personnes, puis à partir d\'avril 2022 supervision d\'un manager d\'équipe supplémentaire, entre la Suisse, la Lituanie, l\'Inde, l\'Australie et les États-Unis.',
        },
        tasks: {
          en: [
            'Multi-Team Product Delivery: directed two engineering teams building SMF-based and real-time telemetry analytics that help customers optimize infrastructure consumption and reduce computing costs.',
            'Cross-Product UX Alignment: unified UI/UX standards across monitoring products, turning raw streaming data into customizable dashboards through design thinking, storyboarding, rapid prototyping and usability sessions.',
            'Technical & Architectural Guidance: oversaw frontend architecture, API integrations, Elasticsearch data pipelines and cloud CI/CD workflows (Kafka, Docker, Ansible, Terraform).',
            'Global Engineering & People Management: challenged engineering estimates, aligned OKRs, led career development and reported to executive steering committees.',
          ],
          fr: [
            'Livraison produit multi-équipes : direction de deux équipes d\'ingénierie développant des analyses SMF et de télémétrie temps réel pour aider les clients à optimiser leur consommation d\'infrastructure et réduire leurs coûts.',
            'Alignement UX inter-produits : harmonisation des standards UI/UX entre produits de monitoring, transformant les flux de données bruts en tableaux de bord personnalisables (design thinking, storyboarding, prototypage, tests d\'utilisabilité).',
            'Pilotage technique & architecture : supervision de l\'architecture frontend, des intégrations API, des pipelines Elasticsearch et des workflows CI/CD cloud (Kafka, Docker, Ansible, Terraform).',
            'Management international : challenge des estimations, alignement des OKR, développement de carrière et reporting aux comités de pilotage exécutifs.',
          ],
        },
        env: {
          en: 'Elasticsearch / Kafka / Docker / Ansible / Terraform / CI/CD / REST APIs',
          fr: 'Elasticsearch / Kafka / Docker / Ansible / Terraform / CI/CD / APIs REST',
        },
      },
    },
    {
      id: 'rocket-rsd',
      company: { en: 'Rocket Software (formerly RSD) • Geneva', fr: 'Rocket Software (ex-RSD) • Genève' },
      role: {
        en: 'Front End Lead & UX Designer, Scrum Master',
        fr: 'Lead Front End & UX Designer, Scrum Master',
      },
      period: { en: 'Apr 2018 – Mar 2021', fr: 'Avr. 2018 – Mars 2021' },
      description: {
        en: 'Drove user research, UX prototyping, frontend architecture and Scrum facilitation through a major organizational transition, from a Swiss startup-style team to a global US enterprise after the 2019 acquisition.',
        fr: 'Recherche utilisateur, prototypage UX, architecture frontend et animation Scrum pendant une transition majeure : d\'une équipe suisse type startup à une entreprise américaine mondiale après le rachat de 2019.',
      },
      techs: ['Angular', 'TypeScript', 'Figma', 'Scrum'],
      details: {
        context: {
          en: 'Scaled from a fast-paced 5-developer Swiss product team at RSD to an 8-developer team inside a large US enterprise with globally distributed colleagues.',
          fr: 'Passage d\'une équipe produit suisse de 5 développeurs chez RSD à une équipe de 8 développeurs au sein d\'une grande entreprise américaine aux équipes réparties dans le monde.',
        },
        tasks: {
          en: [
            'Startup-to-Enterprise Transition: smoothly navigated the October 2019 integration into a global US corporate structure, adapting workflows to collaborate with worldwide engineering teams.',
            'UX & Frontend Architecture: translated complex business workflows into responsive, intuitive web interfaces through user research, storyboarding, wireframing and rapid prototyping.',
            'Agile Leadership & Quality: served as Scrum Master to boost sprint velocity, foster psychological safety and embed automated frontend quality standards.',
          ],
          fr: [
            'Transition startup vers grand groupe : intégration réussie en octobre 2019 dans une structure américaine mondiale, en adaptant les méthodes de travail aux équipes internationales.',
            'UX & architecture frontend : traduction de workflows métier complexes en interfaces web responsives et intuitives (recherche utilisateur, storyboarding, wireframes, prototypage rapide).',
            'Leadership Agile & qualité : Scrum Master pour accroître la vélocité, favoriser la sécurité psychologique et intégrer des standards qualité frontend automatisés.',
          ],
        },
        env: {
          en: 'Web frontend / UX research / Wireframing / Prototyping / Scrum',
          fr: 'Frontend web / Recherche UX / Wireframes / Prototypage / Scrum',
        },
      },
    },
    {
      id: 'consulting',
      company: { en: 'SII, CELAD, Safran Engineering Services • France', fr: 'SII, CELAD, Safran Engineering Services • France' },
      role: { en: 'UX Designer & Software Engineer', fr: 'UX Designer & Ingénieur logiciel' },
      type: { en: 'Consulting', fr: 'Conseil' },
      period: { en: 'Mar 2010 – Apr 2018', fr: 'Mars 2010 – Avr. 2018' },
      description: {
        en: 'Delivered ergonomic web and mobile UIs across diverse enterprise domains, rapidly adapting to complex client ecosystems.',
        fr: 'Conception d\'interfaces web et mobiles ergonomiques dans des secteurs variés, avec une adaptation rapide à des écosystèmes clients complexes.',
      },
      techs: ['UX Design', 'Java', 'JavaScript'],
      details: {
        context: {
          en: 'Retail and agri-food at Groupe SII (Maisons du Monde, Sodebo); aeronautics, energy and digital media at CELAD (Airbus, Total, 123 Multimedia); and Safran Engineering Services.',
          fr: 'Retail et agroalimentaire chez Groupe SII (Maisons du Monde, Sodebo) ; aéronautique, énergie et médias numériques chez CELAD (Airbus, Total, 123 Multimédia) ; et Safran Engineering Services.',
        },
        env: {
          en: 'Web & mobile UI / Ergonomics / Software engineering',
          fr: 'UI web & mobile / Ergonomie / Ingénierie logicielle',
        },
      },
    },
  ],

  // ===== CERTIFICATIONS & RECOGNITION =====
  certifications: [
    {
      title: { en: 'Agile & Product Ownership', fr: 'Agilité & Product Ownership' },
      items: [
        { en: 'Advanced Professional Scrum Product Owner™ (PSPO I + PSPO II)', fr: 'Advanced Professional Scrum Product Owner™ (PSPO I + PSPO II)' },
        { en: 'Professional Scrum Master™ I (PSM I)', fr: 'Professional Scrum Master™ I (PSM I)' },
      ],
    },
    {
      title: { en: 'AI & Industry Advocacy', fr: 'IA & Tech advocacy' },
      items: [
        { en: 'AI Productivity (Reforge, 2026)', fr: 'AI Productivity (Reforge, 2026)' },
        { en: 'IBM Rising Champion, Advocate (2026)', fr: 'IBM Rising Champion, Advocate (2026)' },
        { en: 'IBM Rising Champion, Influencer (2025)', fr: 'IBM Rising Champion, Influencer (2025)' },
      ],
    },
  ],

  // ===== EDUCATION =====
  education: [
    {
      school: { en: 'Reforge', fr: 'Reforge' },
      degree: { en: 'AI & Product Leadership', fr: 'AI & Product Leadership' },
      specialty: { en: 'AI Evals, Prototyping, Strategy', fr: 'AI Evals, prototypage, stratégie' },
      period: { en: 'In progress, 2026', fr: 'En cours, 2026' },
    },
    {
      school: { en: 'École Nationale de l\'Aviation Civile (ENAC)', fr: 'École Nationale de l\'Aviation Civile (ENAC)' },
      degree: { en: 'Master 2, Human-Computer Interaction (IHM)', fr: 'Master 2 IHM' },
      period: '2009 – 2010',
    },
    {
      school: { en: 'Université Paul Sabatier Toulouse III', fr: 'Université Paul Sabatier Toulouse III' },
      degree: { en: 'Master 2, Human-Machine Interface', fr: 'Master 2 Interface Homme-Machine' },
      period: '2009 – 2010',
    },
    {
      school: { en: 'Université Paul Sabatier Toulouse III', fr: 'Université Paul Sabatier Toulouse III' },
      degree: { en: 'Master 1, IUP Interactive Systems', fr: 'Master 1 IUP Systèmes Interactifs' },
      period: '2006 – 2009',
    },
  ],

  // ===== INTERESTS =====
  hobbies: [
    { title: { en: 'Handcrafts & creative DIY with kids', fr: 'Bricolage créatif avec les enfants' } },
    { title: { en: 'Tech advocacy & content creation', fr: 'Tech advocacy & création de contenu' } },
    { title: { en: 'Outdoor & alpine exploration', fr: 'Montagne & plein air' } },
    { title: { en: 'Board games', fr: 'Jeux de société' } },
    { title: { en: 'World travel', fr: 'Voyages' } },
  ],

  // ===== PDF =====
  // Auto-detected from public/cv/<lang>/ — no config needed.

  // ===== THEME =====
  theme: {
    preset: 'navy',
    defaultMode: 'light',
  },

  // ===== UI LABELS =====
  labels: {
    sections: {
      contact: { en: 'CONTACT', fr: 'CONTACT' },
      skills: { en: 'CORE SKILLS', fr: 'COMPÉTENCES CLÉS' },
      experience: { en: 'WORK EXPERIENCE', fr: 'EXPÉRIENCE PROFESSIONNELLE' },
      education: { en: 'EDUCATION', fr: 'FORMATION' },
      hobbies: { en: 'INTERESTS', fr: 'CENTRES D\'INTÉRÊT' },
      summary: { en: 'PROFILE', fr: 'PROFIL' },
      languages: { en: 'LANGUAGES', fr: 'LANGUES' },
      mantra: { en: 'Passion mantra:', fr: 'Mantra :' },
      certifications: { en: 'CERTIFICATIONS & RECOGNITION', fr: 'CERTIFICATIONS & DISTINCTIONS' },
    },
    experience: {
      mainTasks: { en: 'Key contributions:', fr: 'Contributions clés :' },
      moreTasks: { en: 'more...', fr: 'autres...' },
      techEnv: { en: 'Environment:', fr: 'Environnement :' },
      technologies: { en: 'Focus areas', fr: 'Domaines' },
    },
    actions: {
      clickHint: { en: 'Click an experience to see the details', fr: 'Cliquez sur une expérience pour voir le détail' },
      switchTheme: { en: 'Toggle dark mode', fr: 'Changer le thème' },
      downloadPdf: { en: 'Download PDF', fr: 'Télécharger le PDF' },
    },
  },
}
