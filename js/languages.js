// Language Translations
const translations = {
    en: {
        // Navigation
        nav_home: "Home",
        nav_about: "About",
        nav_projects: "Projects",
        nav_services: "Services",
        nav_testimonials: "Testimonials",
        nav_contact: "Contact",
        
        // Hero Section
        hero_title_1: "I Build",
        hero_title_2: "Scalable,",
        hero_title_3: "High-Performance",
        hero_title_4: "Web Applications",
        hero_subtitle: "Full-stack web developer with expertise in React, Node.js, and cloud technologies. I specialize in solving complex problems with elegant, maintainable solutions.",
        hero_btn_work: "View My Work",
        hero_btn_talk: "Let's Talk",
        
        // Quick Stats
        stats_years: "Years Development",
        stats_projects: "Projects Delivered",
        stats_clients: "Satisfied Clients",
        stats_success: "Project Success",
        
        // About Section
        about_title: "About Arcel Ndala",
        about_p1: "I'm a full-stack developer passionate about building web applications that make a real impact. With 5+ years of experience, I've worked with startups and established companies to deliver scalable solutions that drive business growth.",
        about_p2: "My approach combines clean code, thoughtful design, and a deep understanding of user needs. I believe great software is built through collaboration, attention to detail, and a commitment to continuous learning.",
        about_p3: "When I'm not coding, you'll find me contributing to open-source projects or mentoring junior developers. I'm always excited about emerging technologies and how they can solve real-world problems.",
        about_expertise: "Core Expertise",
        
        // Projects Section
        projects_title: "Featured Projects",
        projects_subtitle: "Real-world applications built with modern technology stacks",
        project1_title: "E-Commerce Platform",
        project1_desc: "A full-featured e-commerce solution handling 1000+ daily transactions. Features real-time inventory sync, Stripe payment integration, and an admin dashboard for product management and analytics.",
        project2_title: "Analytics Dashboard",
        project2_desc: "Real-time analytics platform providing actionable insights for SaaS companies. Built with D3.js for advanced visualizations, WebSocket for live updates, and PostgreSQL for high-performance data queries.",
        project3_title: "Team Collaboration Tool",
        project3_desc: "Real-time messaging application with end-to-end encryption. Features include group chats, file sharing, video calls, and typing indicators. Handles 10K+ concurrent users with WebSocket infrastructure and Redis caching.",
        project4_title: "Project Management Suite",
        project4_desc: "Comprehensive project management tool with Kanban boards, Gantt charts, and team collaboration. Includes automated notifications, time tracking, and detailed reporting for better project oversight and resource planning.",
        project5_title: "IoT Parking System",
        project5_desc: "Smart parking management system integrating IoT sensors with a web dashboard. Real-time parking availability tracking, dynamic pricing algorithm, and mobile app integration reduced parking search time by 40% for users.",
        project6_title: "Movie Recommendation Engine",
        project6_desc: "AI-powered movie discovery platform with personalized recommendations using collaborative filtering. Integrates with TMDB API, features user ratings, reviews, and watchlists. ML model achieves 87% accuracy in recommendations.",
        project_btn_case_study: "View Case Study",
        project_btn_code: "Code",
        project_btn_live: "Live",
        
        // Services Section
        services_title: "Services I Offer",
        services_subtitle: "Specialized solutions for modern web applications",
        service1_title: "Full-Stack Development",
        service1_desc: "End-to-end web application development from concept to deployment. I handle everything from frontend UI to backend architecture and database design.",
        service1_benefit1: "Custom application development",
        service1_benefit2: "Responsive design",
        service1_benefit3: "Performance optimization",
        service2_title: "API Development & Integration",
        service2_desc: "Robust REST and GraphQL API design with proper authentication, validation, and error handling. Comprehensive documentation and testing included.",
        service2_benefit1: "RESTful API design",
        service2_benefit2: "GraphQL implementation",
        service2_benefit3: "Third-party integrations",
        service3_title: "Database Architecture",
        service3_desc: "Efficient database design with optimization for performance and scalability. Support for both SQL and NoSQL solutions with proper indexing strategies.",
        service3_benefit1: "Schema design",
        service3_benefit2: "Query optimization",
        service3_benefit3: "Data migration",
        service4_title: "Cloud Deployment & DevOps",
        service4_desc: "Deployment and DevOps expertise with AWS, Azure, and Heroku. CI/CD pipeline setup, Docker containerization, and infrastructure as code.",
        service4_benefit1: "AWS deployment",
        service4_benefit2: "Docker & Kubernetes",
        service4_benefit3: "CI/CD pipelines",
        service5_title: "Security & Performance",
        service5_desc: "Implementation of security best practices including authentication, authorization, encryption, and performance optimization for fast, secure applications.",
        service5_benefit1: "Security audit",
        service5_benefit2: "Performance optimization",
        service5_benefit3: "Compliance support",
        service6_title: "Legacy Code Modernization",
        service6_desc: "Refactor and upgrade existing applications to modern standards. Improve performance, security, and maintainability while preserving functionality.",
        service6_benefit1: "Code refactoring",
        service6_benefit2: "Framework upgrades",
        service6_benefit3: "Technical debt reduction",
        
        // Testimonials Section
        testimonials_title: "What Clients Say",
        testimonials_subtitle: "Real feedback from satisfied partners",
        testimonial1_text: "Arcel delivered our e-commerce platform ahead of schedule and it's been running flawlessly. His attention to detail and understanding of our business needs made the entire process smooth. Highly recommended!",
        testimonial1_author: "Sarah Johnson",
        testimonial1_role: "CEO, TechStart Inc",
        testimonial2_text: "The analytics dashboard Arcel built transformed how we make data-driven decisions. His expertise in both frontend and backend made him a true full-stack developer. Great communication throughout the project!",
        testimonial2_author: "Michael Chen",
        testimonial2_role: "Product Manager, DataFlow",
        testimonial3_text: "Working with Arcel was exceptional. He took time to understand our requirements, provided valuable technical insights, and delivered clean, maintainable code. A true professional.",
        testimonial3_author: "Emma Rodriguez",
        testimonial3_role: "Founder, Creative Labs",
        
        // Experience Section
        experience_title: "Professional Journey",
        experience_subtitle: "Building expertise through diverse projects and experiences",
        exp1_title: "Senior Developer, TechCorp",
        exp1_period: "2023 - Present",
        exp1_desc: "Led development of high-performance web applications serving 100K+ users. Architected microservices, improved system performance by 60%, and mentored 3 junior developers.",
        exp2_title: "Full-Stack Developer, StartupHub",
        exp2_period: "2021 - 2023",
        exp2_desc: "Built and deployed 8+ production applications from scratch. Implemented real-time features using WebSocket, achieved 99.9% uptime, and improved load times by 50%.",
        exp3_title: "Software Developer, Digital Solutions",
        exp3_period: "2019 - 2021",
        exp3_desc: "Developed client-facing web applications using React and Node.js. Implemented payment integration, improved code quality through testing, and optimized database queries.",
        exp4_title: "Junior Developer, Web Innovations",
        exp4_period: "2019",
        exp4_desc: "Started career building responsive websites and web applications. Learned full-stack development, collaborated with cross-functional teams, and shipped 5+ projects.",
        
        // Contact Section
        contact_title: "Let's Work Together",
        contact_subtitle: "Have a project in mind? Let's build something scalable and impactful.",
        contact_email: "Email",
        contact_phone: "Phone",
        contact_location: "Location",
        contact_location_value: "Available Worldwide (Remote)",
        contact_name: "Full Name",
        contact_email_label: "Email Address",
        contact_project_type: "Project Type",
        contact_project_select: "Select a project type",
        contact_web_app: "Web Application",
        contact_api: "API Development",
        contact_consulting: "Consulting",
        contact_other: "Other",
        contact_message: "Tell Me About Your Project",
        contact_message_placeholder: "Describe your project, goals, and timeline...",
        contact_btn_send: "Send Message",
        
        // Footer
        footer_copyright: "© 2024 Arcel Ndala. All rights reserved.",
        footer_tagline: "Building scalable web solutions with passion and precision."
    },
    
    es: {
        // Navegación
        nav_home: "Inicio",
        nav_about: "Sobre Mí",
        nav_projects: "Proyectos",
        nav_services: "Servicios",
        nav_testimonials: "Testimonios",
        nav_contact: "Contacto",
        
        // Sección Hero
        hero_title_1: "Construyo",
        hero_title_2: "Aplicaciones",
        hero_title_3: "Web Escalables",
        hero_title_4: "y de Alto Rendimiento",
        hero_subtitle: "Desarrollador full-stack con experiencia en React, Node.js y tecnologías en la nube. Me especializo en resolver problemas complejos con soluciones elegantes y mantenibles.",
        hero_btn_work: "Ver Mi Trabajo",
        hero_btn_talk: "Hablemos",
        
        // Estadísticas Rápidas
        stats_years: "Años de Desarrollo",
        stats_projects: "Proyectos Entregados",
        stats_clients: "Clientes Satisfechos",
        stats_success: "Éxito en Proyectos",
        
        // Sección Sobre Mí
        about_title: "Sobre Arcel Ndala",
        about_p1: "Soy un desarrollador full-stack apasionado por crear aplicaciones web que generen un impacto real. Con más de 5 años de experiencia, he trabajado con startups y empresas establecidas para entregar soluciones escalables que impulsen el crecimiento empresarial.",
        about_p2: "Mi enfoque combina código limpio, diseño reflexivo y una comprensión profunda de las necesidades del usuario. Creo que el software excelente se construye a través de la colaboración, la atención al detalle y el compromiso con el aprendizaje continuo.",
        about_p3: "Cuando no estoy codificando, me encontrarás contribuyendo a proyectos de código abierto o mencionando a desarrolladores júnior. Siempre estoy entusiasmado con las tecnologías emergentes y cómo pueden resolver problemas del mundo real.",
        about_expertise: "Experiencia Principal",
        
        // Sección Proyectos
        projects_title: "Proyectos Destacados",
        projects_subtitle: "Aplicaciones del mundo real construidas con pilas tecnológicas modernas",
        project1_title: "Plataforma de Comercio Electrónico",
        project1_desc: "Una solución de comercio electrónico completa que maneja 1000+ transacciones diarias. Incluye sincronización de inventario en tiempo real, integración de pago con Stripe y un panel de administración para gestión de productos y análisis.",
        project2_title: "Panel de Análisis",
        project2_desc: "Plataforma de análisis en tiempo real que proporciona información útil para empresas SaaS. Construida con D3.js para visualizaciones avanzadas, WebSocket para actualizaciones en vivo y PostgreSQL para consultas de datos de alto rendimiento.",
        project3_title: "Herramienta de Colaboración de Equipo",
        project3_desc: "Aplicación de mensajería en tiempo real con cifrado de extremo a extremo. Las características incluyen chats grupales, intercambio de archivos, videollamadas e indicadores de escritura. Maneja 10K+ usuarios concurrentes con infraestructura WebSocket y almacenamiento en caché de Redis.",
        project4_title: "Suite de Gestión de Proyectos",
        project4_desc: "Herramienta de gestión de proyectos completa con tableros Kanban, gráficos de Gantt y colaboración en equipo. Incluye notificaciones automatizadas, seguimiento de tiempo e informes detallados para una mejor supervisión de proyectos y planificación de recursos.",
        project5_title: "Sistema de Estacionamiento IoT",
        project5_desc: "Sistema inteligente de gestión de estacionamiento que integra sensores IoT con un panel web. Seguimiento de disponibilidad de estacionamiento en tiempo real, algoritmo de precios dinámicos e integración de aplicaciones móviles redujo el tiempo de búsqueda de estacionamiento en un 40%.",
        project6_title: "Motor de Recomendación de Películas",
        project6_desc: "Plataforma de descubrimiento de películas impulsada por IA con recomendaciones personalizadas utilizando filtrado colaborativo. Se integra con la API de TMDB, incluye calificaciones de usuarios, críticas y listas de deseos. El modelo ML logra una precisión del 87% en recomendaciones.",
        project_btn_case_study: "Ver Caso de Estudio",
        project_btn_code: "Código",
        project_btn_live: "En Vivo",
        
        // Sección Servicios
        services_title: "Servicios Que Ofrezco",
        services_subtitle: "Soluciones especializadas para aplicaciones web modernas",
        service1_title: "Desarrollo Full-Stack",
        service1_desc: "Desarrollo de aplicaciones web de extremo a extremo desde el concepto hasta el despliegue. Me encargo de todo, desde la interfaz de usuario frontend hasta la arquitectura backend y el diseño de bases de datos.",
        service1_benefit1: "Desarrollo de aplicaciones personalizadas",
        service1_benefit2: "Diseño responsivo",
        service1_benefit3: "Optimización del rendimiento",
        service2_title: "Desarrollo e Integración de API",
        service2_desc: "Diseño robusto de API REST y GraphQL con autenticación, validación y manejo de errores adecuados. Documentación y pruebas completas incluidas.",
        service2_benefit1: "Diseño de API RESTful",
        service2_benefit2: "Implementación de GraphQL",
        service2_benefit3: "Integraciones de terceros",
        service3_title: "Arquitectura de Bases de Datos",
        service3_desc: "Diseño eficiente de bases de datos con optimización para rendimiento y escalabilidad. Soporte para soluciones SQL y NoSQL con estrategias de indexación adecuadas.",
        service3_benefit1: "Diseño de esquema",
        service3_benefit2: "Optimización de consultas",
        service3_benefit3: "Migración de datos",
        service4_title: "Despliegue en la Nube y DevOps",
        service4_desc: "Experiencia en despliegue y DevOps con AWS, Azure y Heroku. Configuración de canalizaciones CI/CD, contenedorización con Docker e infraestructura como código.",
        service4_benefit1: "Despliegue en AWS",
        service4_benefit2: "Docker y Kubernetes",
        service4_benefit3: "Canalizaciones CI/CD",
        service5_title: "Seguridad y Rendimiento",
        service5_desc: "Implementación de prácticas de seguridad recomendadas incluyendo autenticación, autorización, encriptación y optimización del rendimiento para aplicaciones rápidas y seguras.",
        service5_benefit1: "Auditoría de seguridad",
        service5_benefit2: "Optimización del rendimiento",
        service5_benefit3: "Soporte de cumplimiento",
        service6_title: "Modernización de Código Heredado",
        service6_desc: "Refactorización y actualización de aplicaciones existentes a estándares modernos. Mejorar rendimiento, seguridad y mantenibilidad manteniendo la funcionalidad.",
        service6_benefit1: "Refactorización de código",
        service6_benefit2: "Actualizaciones de framework",
        service6_benefit3: "Reducción de deuda técnica",
        
        // Sección Testimonios
        testimonials_title: "Lo Que Dicen Los Clientes",
        testimonials_subtitle: "Retroalimentación real de socios satisfechos",
        testimonial1_text: "Arcel entregó nuestra plataforma de comercio electrónico antes de lo previsto y ha funcionado sin problemas. Su atención al detalle y comprensión de nuestras necesidades comerciales hizo que todo el proceso fuera fluido. ¡Altamente recomendado!",
        testimonial1_author: "Sarah Johnson",
        testimonial1_role: "CEO, TechStart Inc",
        testimonial2_text: "El panel de análisis que construyó Arcel transformó cómo tomamos decisiones basadas en datos. Su experiencia tanto en frontend como en backend lo convierte en un verdadero desarrollador full-stack. ¡Excelente comunicación durante todo el proyecto!",
        testimonial2_author: "Michael Chen",
        testimonial2_role: "Gerente de Producto, DataFlow",
        testimonial3_text: "Trabajar con Arcel fue excepcional. Se tomó el tiempo para comprender nuestros requisitos, proporcionó información técnica valiosa y entregó código limpio y mantenible. Un verdadero profesional.",
        testimonial3_author: "Emma Rodriguez",
        testimonial3_role: "Fundadora, Creative Labs",
        
        // Sección Experiencia
        experience_title: "Mi Trayecto Profesional",
        experience_subtitle: "Construyendo experiencia a través de proyectos y experiencias diversas",
        exp1_title: "Desarrollador Senior, TechCorp",
        exp1_period: "2023 - Presente",
        exp1_desc: "Lideré el desarrollo de aplicaciones web de alto rendimiento que atienden a 100K+ usuarios. Arquitectué microservicios, mejoré el rendimiento del sistema en un 60% y mentoricé a 3 desarrolladores júnior.",
        exp2_title: "Desarrollador Full-Stack, StartupHub",
        exp2_period: "2021 - 2023",
        exp2_desc: "Construí e implementé 8+ aplicaciones de producción desde cero. Implementé características en tiempo real usando WebSocket, logré un tiempo de actividad del 99.9% y mejoré los tiempos de carga en un 50%.",
        exp3_title: "Desarrollador de Software, Digital Solutions",
        exp3_period: "2019 - 2021",
        exp3_desc: "Desarrollé aplicaciones web orientadas al cliente usando React y Node.js. Implementé integración de pago, mejoré la calidad del código mediante pruebas y optimicé consultas de bases de datos.",
        exp4_title: "Desarrollador Júnior, Web Innovations",
        exp4_period: "2019",
        exp4_desc: "Comencé mi carrera construyendo sitios web responsivos y aplicaciones web. Aprendí desarrollo full-stack, colaboré con equipos multifuncionales e implementé 5+ proyectos.",
        
        // Sección Contacto
        contact_title: "Trabajemos Juntos",
        contact_subtitle: "¿Tienes un proyecto en mente? Construyamos algo escalable e impactante.",
        contact_email: "Email",
        contact_phone: "Teléfono",
        contact_location: "Ubicación",
        contact_location_value: "Disponible Mundialmente (Remoto)",
        contact_name: "Nombre Completo",
        contact_email_label: "Dirección de Email",
        contact_project_type: "Tipo de Proyecto",
        contact_project_select: "Selecciona un tipo de proyecto",
        contact_web_app: "Aplicación Web",
        contact_api: "Desarrollo de API",
        contact_consulting: "Consultoría",
        contact_other: "Otro",
        contact_message: "Cuéntame Sobre Tu Proyecto",
        contact_message_placeholder: "Describe tu proyecto, objetivos y cronograma...",
        contact_btn_send: "Enviar Mensaje",
        
        // Pie de Página
        footer_copyright: "© 2024 Arcel Ndala. Todos los derechos reservados.",
        footer_tagline: "Construyendo soluciones web escalables con pasión y precisión."
    },
    
    fr: {
        // Navigation
        nav_home: "Accueil",
        nav_about: "À Propos",
        nav_projects: "Projets",
        nav_services: "Services",
        nav_testimonials: "Témoignages",
        nav_contact: "Contact",
        
        // Section Héro
        hero_title_1: "Je Construis",
        hero_title_2: "Des Applications",
        hero_title_3: "Web Scalables",
        hero_title_4: "et Haute Performance",
        hero_subtitle: "Développeur full-stack avec expertise en React, Node.js et technologies cloud. Je me spécialise dans la résolution de problèmes complexes avec des solutions élégantes et maintenables.",
        hero_btn_work: "Voir Mon Travail",
        hero_btn_talk: "Parlons",
        
        // Statistiques Rapides
        stats_years: "Années de Développement",
        stats_projects: "Projets Livrés",
        stats_clients: "Clients Satisfaits",
        stats_success: "Succès du Projet",
        
        // Section À Propos
        about_title: "À Propos d'Arcel Ndala",
        about_p1: "Je suis un développeur full-stack passionné par la création d'applications web qui ont un véritable impact. Avec plus de 5 ans d'expérience, j'ai travaillé avec des startups et des entreprises établies pour livrer des solutions scalables qui stimulent la croissance commerciale.",
        about_p2: "Mon approche combine le code propre, une conception réfléchie et une compréhension profonde des besoins des utilisateurs. Je crois que le logiciel excellent est construit par la collaboration, l'attention aux détails et l'engagement envers l'apprentissage continu.",
        about_p3: "Quand je ne code pas, vous me trouverez en train de contribuer à des projets open-source ou de mentorer des développeurs juniors. Je suis toujours enthousiaste à propos des technologies émergentes et de la façon dont elles peuvent résoudre les problèmes du monde réel.",
        about_expertise: "Expertise Principale",
        
        // Section Projets
        projects_title: "Projets en Vedette",
        projects_subtitle: "Applications du monde réel construites avec des piles technologiques modernes",
        project1_title: "Plateforme de Commerce Électronique",
        project1_desc: "Une solution de commerce électronique complète gérant 1000+ transactions quotidiennes. Comprend la synchronisation des stocks en temps réel, l'intégration des paiements Stripe et un tableau de bord administrateur pour la gestion des produits et l'analyse.",
        project2_title: "Tableau de Bord Analytique",
        project2_desc: "Plateforme d'analyse en temps réel fournissant des informations exploitables pour les entreprises SaaS. Construite avec D3.js pour les visualisations avancées, WebSocket pour les mises à jour en direct et PostgreSQL pour les requêtes de données haute performance.",
        project3_title: "Outil de Collaboration d'Équipe",
        project3_desc: "Application de messagerie en temps réel avec chiffrement de bout en bout. Les fonctionnalités incluent les chats de groupe, le partage de fichiers, les appels vidéo et les indicateurs de saisie. Gère 10K+ utilisateurs simultanés avec infrastructure WebSocket et mise en cache Redis.",
        project4_title: "Suite de Gestion de Projet",
        project4_desc: "Outil de gestion de projet complet avec des tableaux Kanban, des diagrammes de Gantt et une collaboration en équipe. Inclut les notifications automatisées, le suivi du temps et les rapports détaillés pour une meilleure supervision des projets et la planification des ressources.",
        project5_title: "Système de Stationnement IoT",
        project5_desc: "Système intelligent de gestion du stationnement intégrant des capteurs IoT avec un tableau de bord web. Le suivi de la disponibilité du stationnement en temps réel, l'algorithme de tarification dynamique et l'intégration des applications mobiles ont réduit le temps de recherche de stationnement de 40%.",
        project6_title: "Moteur de Recommandation de Films",
        project6_desc: "Plateforme de découverte de films alimentée par l'IA avec des recommandations personnalisées utilisant le filtrage collaboratif. S'intègre à l'API TMDB, dispose des évaluations des utilisateurs, des avis et des listes de visionnage. Le modèle ML atteint une précision de 87% dans les recommandations.",
        project_btn_case_study: "Voir l'Étude de Cas",
        project_btn_code: "Code",
        project_btn_live: "En Direct",
        
        // Section Services
        services_title: "Services Que Je Propose",
        services_subtitle: "Solutions spécialisées pour les applications web modernes",
        service1_title: "Développement Full-Stack",
        service1_desc: "Développement d'application web de bout en bout du concept au déploiement. Je gère tout, de l'interface utilisateur frontend à l'architecture backend et à la conception de bases de données.",
        service1_benefit1: "Développement d'applications personnalisées",
        service1_benefit2: "Conception réactive",
        service1_benefit3: "Optimisation des performances",
        service2_title: "Développement et Intégration d'API",
        service2_desc: "Conception robuste des API REST et GraphQL avec authentification, validation et gestion des erreurs appropriées. Documentation et tests complets inclus.",
        service2_benefit1: "Conception de l'API RESTful",
        service2_benefit2: "Implémentation GraphQL",
        service2_benefit3: "Intégrations tierces",
        service3_title: "Architecture de Base de Données",
        service3_desc: "Conception efficace de base de données avec optimisation pour les performances et la scalabilité. Support pour les solutions SQL et NoSQL avec des stratégies d'indexation appropriées.",
        service3_benefit1: "Conception du schéma",
        service3_benefit2: "Optimisation des requêtes",
        service3_benefit3: "Migration des données",
        service4_title: "Déploiement Cloud et DevOps",
        service4_desc: "Expertise en déploiement et DevOps avec AWS, Azure et Heroku. Configuration des pipelines CI/CD, conteneurisation Docker et infrastructure as code.",
        service4_benefit1: "Déploiement AWS",
        service4_benefit2: "Docker & Kubernetes",
        service4_benefit3: "Pipelines CI/CD",
        service5_title: "Sécurité et Performance",
        service5_desc: "Implémentation des meilleures pratiques de sécurité incluant l'authentification, l'autorisation, le chiffrement et l'optimisation des performances pour des applications rapides et sécurisées.",
        service5_benefit1: "Audit de sécurité",
        service5_benefit2: "Optimisation des performances",
        service5_benefit3: "Support de conformité",
        service6_title: "Modernisation du Code Hérité",
        service6_desc: "Refactorisation et mise à niveau des applications existantes selon les normes modernes. Améliorer les performances, la sécurité et la maintenabilité tout en préservant les fonctionnalités.",
        service6_benefit1: "Refactorisation du code",
        service6_benefit2: "Mises à niveau du framework",
        service6_benefit3: "Réduction de la dette technique",
        
        // Section Témoignages
        testimonials_title: "Ce Que Disent Les Clients",
        testimonials_subtitle: "Retours authentiques de partenaires satisfaits",
        testimonial1_text: "Arcel a livré notre plateforme de commerce électronique avant la date prévue et elle fonctionne sans faille. Son attention aux détails et sa compréhension de nos besoins commerciaux ont rendu l'ensemble du processus fluide. Hautement recommandé!",
        testimonial1_author: "Sarah Johnson",
        testimonial1_role: "PDG, TechStart Inc",
        testimonial2_text: "Le tableau de bord d'analyse qu'Arcel a construit a transformé la façon dont nous prenons des décisions basées sur les données. Son expertise en frontend et backend en fait un véritable développeur full-stack. Excellente communication tout au long du projet!",
        testimonial2_author: "Michael Chen",
        testimonial2_role: "Gestionnaire de Produit, DataFlow",
        testimonial3_text: "Travailler avec Arcel a été exceptionnel. Il a pris le temps de comprendre nos exigences, fourni des informations techniques précieuses et livré un code propre et maintenable. Un vrai professionnel.",
        testimonial3_author: "Emma Rodriguez",
        testimonial3_role: "Fondatrice, Creative Labs",
        
        // Section Expérience
        experience_title: "Mon Parcours Professionnel",
        experience_subtitle: "Construire l'expertise à travers des projets et expériences diversifiés",
        exp1_title: "Développeur Senior, TechCorp",
        exp1_period: "2023 - Présent",
        exp1_desc: "Dirigé le développement d'applications web haute performance servant 100K+ utilisateurs. Architecturé microservices, amélioré les performances système de 60% et mentorisé 3 développeurs juniors.",
        exp2_title: "Développeur Full-Stack, StartupHub",
        exp2_period: "2021 - 2023",
        exp2_desc: "Construit et déployé 8+ applications de production à partir de zéro. Implémenté des fonctionnalités en temps réel utilisant WebSocket, atteint 99.9% de disponibilité et amélioré les temps de chargement de 50%.",
        exp3_title: "Développeur Logiciel, Digital Solutions",
        exp3_period: "2019 - 2021",
        exp3_desc: "Développé des applications web orientées client utilisant React et Node.js. Implémenté l'intégration des paiements, amélioré la qualité du code par les tests et optimisé les requêtes de base de données.",
        exp4_title: "Développeur Junior, Web Innovations",
        exp4_period: "2019",
        exp4_desc: "Commencé la carrière en construisant des sites web réactifs et des applications web. Appris le développement full-stack, collaboré avec des équipes pluridisciplinaires et livré 5+ projets.",
        
        // Section Contact
        contact_title: "Travaillons Ensemble",
        contact_subtitle: "Vous avez un projet en tête? Construisons quelque chose de scalable et d'impactant.",
        contact_email: "Email",
        contact_phone: "Téléphone",
        contact_location: "Localisation",
        contact_location_value: "Disponible Mondialement (Distant)",
        contact_name: "Nom Complet",
        contact_email_label: "Adresse Email",
        contact_project_type: "Type de Projet",
        contact_project_select: "Sélectionner un type de projet",
        contact_web_app: "Application Web",
        contact_api: "Développement d'API",
        contact_consulting: "Conseil",
        contact_other: "Autre",
        contact_message: "Parlez-moi de Votre Projet",
        contact_message_placeholder: "Décrivez votre projet, objectifs et timeline...",
        contact_btn_send: "Envoyer le Message",
        
        // Pied de Page
        footer_copyright: "© 2024 Arcel Ndala. Tous les droits réservés.",
        footer_tagline: "Construire des solutions web évolutives avec passion et précision."
    }
};

// Function to get current language
function getCurrentLanguage() {
    return localStorage.getItem('language') || 'en';
}

// Function to set language
function setLanguage(lang) {
    localStorage.setItem('language', lang);
    updatePageLanguage(lang);
}

// Function to update page language
function updatePageLanguage(lang) {
    const elements = document.querySelectorAll('[data-i18n]');
    
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
    
    // Update language selector
    const langSelector = document.getElementById('languageSelector');
    if (langSelector) {
        langSelector.value = lang;
    }
}

// Function to translate text (for use in JavaScript)
function translate(key, lang = getCurrentLanguage()) {
    return translations[lang]?.[key] || key;
}
