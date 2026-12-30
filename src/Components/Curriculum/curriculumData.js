const EducationData = [
  {
    id: 1,
    title: {
      en: 'Degree in Computer Engineering',
      es: 'Profesional en Ingeniería Informática',
    },
    school: 'Institución Universitaria de Envigado (IUE)',
    link: 'https://www.iue.edu.co/',
    date: {
      en: '02/2021 - 08/2025',
      es: '02/2021 - 08/2025',
    },
    description: {
      en: 'I acquired a solid education in computer engineering, covering areas such as software development, databases, networks, and cybersecurity. I participated in practical projects that allowed me to apply my knowledge to real-world situations, developing technical and teamwork skills. Additionally, I stayed updated with the latest technological trends and industry best practices.',
      es: 'Adquirí una sólida formación en ingeniería informática, abarcando áreas como desarrollo de software, bases de datos, redes y seguridad informática. Participé en proyectos prácticos que me permitieron aplicar mis conocimientos en situaciones del mundo real, desarrollando habilidades técnicas y de trabajo en equipo. Además, me mantuve actualizado con las últimas tendencias tecnológicas y mejores prácticas de la industria.',
    },
    professionalCard:
      'https://tramites.copnia.gov.co/Copnia_Microsite/CertificateOfGoodStanding/WaterMarkmethod?CertificateNumber=011246-0790641%20ANT',
  },
  {
    id: 2,
    title: {
      en: 'English Course',
      es: 'Curso de Inglés',
    },
    school: 'Language Centers Network (LCN Idiomas)',
    link: 'https://lcnidiomas.edu.co/',
    date: {
      en: '08/2020 - 05/2024',
      es: '08/2020 - 05/2024',
    },
    description: {
      en: 'I completed an English course at LCN Idiomas, achieving a C1 level according to the Common European Framework of Reference for Languages (CEFR). This level demonstrates my ability to understand and communicate effectively in English, both in written and spoken forms, in various contexts including academic and professional settings.',
      es: 'Completé un curso de inglés en LCN Idiomas, alcanzando un nivel C1 según el Marco Común Europeo de Referencia para las Lenguas (MCER). Este nivel demuestra mi capacidad para comprender y comunicarme eficazmente en inglés, tanto en formas escritas como habladas, en diversos contextos, incluyendo entornos académicos y profesionales.',
    },
  },
  {
    id: 3,
    title: {
      en: 'Software Development Technician',
      es: 'Técnico en Desarrollo de Software',
    },
    school: 'Servicio Nacional de Aprendizaje (SENA)',
    link: 'https://www.sena.edu.co/',
    date: {
      en: '02/2019 - 11/2020',
      es: '02/2019 - 11/2020',
    },
    description: {
      en: 'I completed the Software Development Technician program at SENA, where I acquired fundamental knowledge in programming, databases, web development, and agile methodologies. During the course, I participated in practical projects that allowed me to apply my technical skills and work in teams, preparing me to face challenges in the field of software development.',
      es: 'Finalicé el programa de Técnico en Desarrollo de Software en el SENA, donde adquirí conocimientos fundamentales en programación, bases de datos, desarrollo web y metodologías ágiles. Durante el curso, participé en proyectos prácticos que me permitieron aplicar mis habilidades técnicas y trabajar en equipo, preparándome para enfrentar desafíos en el campo del desarrollo de software.',
    },
  },
];

const ExperienceData = [
  {
    id: 1,
    title: {
      en: 'IT Architecture Intern',
      es: 'Practicante TI Arquitectura',
    },
    company: 'Postobón S.A.',
    link: 'https://www.postobon.com/',
    date: {
      en: '02/2025 - 08/2025',
      es: '02/2025 - 08/2025',
    },
    place: 'Medellín, Antioquia, Colombia',
    modality: {
      en: 'On-site',
      es: 'Presencial',
    },
    description: {
      en: 'Helped build the internal IT Requirements Management application with Angular, .NET Core, SQL Server, and Azure DevOps. Implemented features, supported deployments, and trained users.\nBuilt frontend and backend components for DSD Master Data, integrating Azure AD B2C authentication, SQL Server, and SAP HANA.\nSupported the migration of the physical inventory application from Angular 14 to 19.\nContributed features and integrations to the first phase of A Tu Servicio using Angular 19, .NET 8, SQL Server, and Azure AD B2C in a Scrum team.\nSupported RFI and RFP processes for evaluating technology vendors.',
      es: 'Participé en el desarrollo de Gestión de Necesidades TI con Angular, .NET Core, SQL Server y Azure DevOps. Apoyé la implementación de funcionalidades, los despliegues y la capacitación a usuarios.\nDesarrollé componentes frontend y backend para Maestras DSD, con autenticación mediante Azure AD B2C e integración con SQL Server y SAP HANA.\nApoyé la migración de Angular 14 a 19 en Optimización de Toma de Inventario Físico.\nParticipé en la primera fase de A Tu Servicio, desarrollando funcionalidades e integraciones con Angular 19, .NET 8, SQL Server y Azure AD B2C en un equipo Scrum.\nApoyé los procesos de RFI y RFP para evaluar proveedores tecnológicos.',
    },
    skills: {
      en: ['Angular', '.NET Core', 'Microsoft SQL Server', 'Azure DevOps', 'Time Management', 'SQL', 'Scrum'],
      es: ['Angular', '.NET Core', 'Microsoft SQL Server', 'Azure DevOps', 'Gestión del Tiempo', 'SQL', 'Scrum'],
    },
  },
  {
    id: 2,
    title: {
      en: 'Software Analyst',
      es: 'Analista de Software',
    },
    company: 'Compuhora S.A.S.',
    date: {
      en: '08/2025 - 10/2025',
      es: '08/2025 - 10/2025',
    },
    place: 'Medellín, Antioquia, Colombia',
    modality: {
      en: 'Remote',
      es: 'Remoto',
    },
    description: {
      en: 'Built a Python API to process text embeddings for semantic representation.\nPrototyped a remote desktop application with Node.js and React.\nBuilt an AI chatbot prototype that used files as context for its answers.\nIntegrated frontend and backend components with React, JavaScript, .NET Core, HTML, and CSS, and used Swagger to document and test APIs.',
      es: 'Desarrollé una API en Python para procesar embeddings de texto y explorar la representación semántica de información.\nCreé un prototipo de escritorio remoto con Node.js y React.\nImplementé un prototipo de chatbot con IA que usaba archivos como contexto para generar respuestas.\nIntegré componentes frontend y backend con React, JavaScript, .NET Core, HTML y CSS. Usé Swagger para documentar y probar las APIs.',
    },
    skills: {
      en: [
        'Python',
        'Node.js',
        'React.js',
        '.NET Core',
        'JavaScript',
        'HTML',
        'CSS',
        'Swagger',
        'APIs',
        'Artificial Intelligence',
      ],
      es: [
        'Python',
        'Node.js',
        'React.js',
        '.NET Core',
        'JavaScript',
        'HTML',
        'CSS',
        'Swagger',
        'APIs',
        'Inteligencia Artificial',
      ],
    },
  },
  {
    id: 3,
    title: {
      en: 'Systems Analyst',
      es: 'Analista de Sistemas',
    },
    company: 'Postobón S.A.',
    link: 'https://www.postobon.com/',
    date: {
      en: '10/2025 - Present',
      es: '10/2025 - Presente',
    },
    place: 'Medellín, Antioquia, Colombia',
    modality: {
      en: 'On-site',
      es: 'Presencial',
    },
    description: {
      en: 'Develop and maintain internal full-stack applications with Angular, .NET (C#), and SQL Server. Build new features and improve performance in A Tu Servicio, the company’s IT service management platform.\nDesign and optimize SQL queries, stored procedures, and database structures. Build reports and dashboards for operational metrics, case tracking, and service-level agreements (SLAs).\nBuild and consume REST APIs, integrate services and Azure AD B2C authentication and authorization, and support deployments across development, testing, and production.\nWork with business users and technology teams to clarify requirements and resolve incidents. Explore generative AI solutions using agents, RAG, and Azure and AWS services.',
      es: 'Desarrollo y mantengo aplicaciones internas Full Stack con Angular, .NET (C#) y SQL Server. Implemento funcionalidades y mejoras de rendimiento en A Tu Servicio, la plataforma de gestión de servicios TI.\nDiseño y optimizo consultas, procedimientos almacenados y estructuras de bases de datos. Desarrollo reportes y tableros para seguir indicadores operativos, casos y acuerdos de nivel de servicio (ANS).\nImplemento y consumo APIs REST, integro servicios y mecanismos de autenticación y autorización con Azure AD B2C, y apoyo despliegues en desarrollo, pruebas y producción.\nTrabajo con usuarios del negocio y equipos de tecnología para aclarar requerimientos y resolver incidentes. También exploro soluciones de IA generativa con agentes, RAG y servicios de Azure y AWS.',
    },
    skills: {
      en: ['Angular', '.NET Core', 'Microsoft SQL Server', 'Team Collaboration', 'Code Reviews', 'Troubleshooting'],
      es: [
        'Angular',
        '.NET Core',
        'Microsoft SQL Server',
        'Colaboración en Equipo',
        'Revisiones de Código',
        'Resolución de Problemas',
      ],
    },
  },
];

const CoursesData = [
  {
    title: {
      es: 'Curso de n8n Self-Hosted para Empresas',
      en: 'Self-Hosted n8n for Businesses Course',
    },
    provider: 'Platzi',
    image: '/assets/courses/platzi-full.svg',
    date: {
      es: 'Oct. 2026',
      en: 'Oct. 2026',
    },
    url: 'https://platzi.com/p/fhquintero/curso/12255-course/diploma/detalle/',
  },
  {
    title: {
      es: 'Curso de Gestión Efectiva del Tiempo',
      en: 'Effective Time Management Course',
    },
    provider: 'Platzi',
    image: '/assets/courses/platzi-full.svg',
    date: {
      es: 'Sept. 2026',
      en: 'Sep. 2026',
    },
    url: 'https://platzi.com/p/fhquintero/curso/12069-course/diploma/detalle/',
  },
  {
    title: {
      es: 'Curso de Workflows Profesionales con n8n',
      en: 'Professional Workflows with n8n Course',
    },
    provider: 'Platzi',
    image: '/assets/courses/platzi-full.svg',
    date: {
      es: 'Sept. 2026',
      en: 'Sep. 2026',
    },
    url: 'https://platzi.com/p/fhquintero/curso/12250-course/diploma/detalle/',
  },
  {
    title: {
      es: 'Curso de Transformación Digital para Empresas',
      en: 'Digital Transformation for Businesses Course',
    },
    provider: 'Platzi',
    image: '/assets/courses/platzi-full.svg',
    date: {
      es: 'Sept. 2026',
      en: 'Sep. 2026',
    },
    url: 'https://platzi.com/p/fhquintero/curso/12991-course/diploma/detalle/',
  },
  {
    title: {
      es: 'Curso de Unit Testing con C# y .NET',
      en: 'Unit Testing Course with C# and .NET',
    },
    provider: 'Platzi',
    image: '/assets/courses/platzi-full.svg',
    date: {
      es: 'Mar. 2026',
      en: 'Mar. 2026',
    },
    url: 'https://platzi.com/p/fhquintero/curso/7995-unit-testing-csharp/diploma/detalle/',
    featured: true,
  },
  {
    title: {
      es: 'Curso de Principios SOLID en C# y .NET',
      en: 'SOLID Principles Course in C# and .NET',
    },
    provider: 'Platzi',
    image: '/assets/courses/platzi-full.svg',
    date: {
      es: 'Feb. 2026',
      en: 'Feb. 2026',
    },
    url: 'https://platzi.com/p/fhquintero/curso/4761-solid-csharp-net/diploma/detalle/',
    featured: true,
  },
  {
    title: {
      es: 'Curso de Creación de Agentes Avanzados con Microsoft Copilot Studio',
      en: 'Advanced Agents Creation Course with Microsoft Copilot Studio',
    },
    provider: 'Platzi',
    image: '/assets/courses/platzi-full.svg',
    date: {
      es: 'Feb. 2026',
      en: 'Feb. 2026',
    },
    url: 'https://platzi.com/p/fhquintero/curso/12498-agentes-avanzados-microsoft-copilot/diploma/detalle/',
  },
  {
    title: {
      es: 'Curso de OWASP Top 10: Riesgos en Aplicaciones',
      en: 'OWASP Top 10 Course: Application Risks',
    },
    provider: 'Platzi',
    image: '/assets/courses/platzi-full.svg',
    date: {
      es: 'Feb. 2026',
      en: 'Feb. 2026',
    },
    url: 'https://platzi.com/p/fhquintero/curso/9342-owasp-top-10/diploma/detalle/',
    featured: true,
  },
  {
    title: {
      es: 'Curso de Inglés para Programadores',
      en: 'English for Programmers Course',
    },
    provider: 'Platzi',
    image: '/assets/courses/platzi-full.svg',
    date: {
      es: 'Ene. 2026',
      en: 'Jan. 2026',
    },
    url: 'https://platzi.com/p/fhquintero/curso/3092-ingles-developers/diploma/detalle/',
  },
  {
    title: {
      es: 'Curso de Prompt Engineering',
      en: 'Prompt Engineering Course',
    },
    provider: 'Platzi',
    image: '/assets/courses/platzi-full.svg',
    date: {
      es: 'Ene. 2026',
      en: 'Jan. 2026',
    },
    url: 'https://platzi.com/p/fhquintero/curso/12323-prompt-engineering/diploma/detalle/',
  },
  {
    title: {
      es: 'Curso de GitHub Copilot',
      en: 'GitHub Copilot Course',
    },
    provider: 'Platzi',
    image: '/assets/courses/platzi-full.svg',
    date: {
      es: 'Ene. 2026',
      en: 'Jan. 2026',
    },
    url: 'https://platzi.com/p/fhquintero/curso/11818-github-copilot/diploma/detalle/',
  },
  {
    title: {
      es: 'Desarrollando Aplicaciones en Angular 19 y ASP.NET Core 9',
      en: 'Developing Applications in Angular 19 and ASP.NET Core 9',
    },
    provider: 'Udemy',
    image: '/assets/courses/Udemy_dark.svg',
    date: {
      es: 'Jul. 2025',
      en: 'Jul. 2025',
    },
    url: 'https://www.udemy.com/certificate/UC-1b5ff103-997c-454d-b868-0e14d8c4a664/',
    featured: true,
  },
  {
    title: {
      es: 'Curso Práctico de SQL',
      en: 'Practical SQL Course',
    },
    provider: 'Platzi',
    image: '/assets/courses/platzi-full.svg',
    date: {
      es: 'Abr. 2025',
      en: 'Apr. 2025',
    },
    url: 'https://platzi.com/p/Fredy034/curso/2059-course/diploma/detalle/',
  },
  {
    title: {
      es: 'Curso de Responsive Design: Maquetación Mobile First',
      en: 'Responsive Design Course: Mobile First Layout',
    },
    provider: 'Platzi',
    image: '/assets/courses/platzi-full.svg',
    date: {
      es: 'Abr. 2025',
      en: 'Apr. 2025',
    },
    url: 'https://platzi.com/p/Fredy034/curso/2030-course/diploma/detalle/',
  },
  {
    title: {
      es: 'Angular 14 - La Guia Completa + 15 Proyectos',
      en: 'Angular 14 - The Complete Guide + 15 Projects',
    },
    provider: 'Udemy',
    image: '/assets/courses/Udemy_dark.svg',
    date: {
      es: 'Mar. 2025',
      en: 'Mar. 2025',
    },
    url: 'https://www.udemy.com/certificate/UC-ed649eae-3c30-4337-b0e6-2dd368b3ba80/',
  },
  {
    title: {
      es: 'Introduction to Cybersecurity',
      en: 'Introduction to Cybersecurity',
    },
    provider: 'Cisco',
    image: '/assets/courses/Cisco_dark.svg',
    date: {
      es: 'Ago. 2024',
      en: 'Aug. 2024',
    },
    url: 'https://www.credly.com/badges/d75bd61b-07e4-4ca8-8085-78e613fdb589/linked_in_profile',
  },
  {
    title: {
      es: 'Curso Definitivo de HTML y CSS',
      en: 'HTML and CSS Master Course',
    },
    provider: 'Platzi',
    image: '/assets/courses/platzi-full.svg',
    date: {
      es: 'Jul. 2023',
      en: 'Jul. 2023',
    },
    url: 'https://platzi.com/p/Fredy034/curso/2008-html-css/diploma/detalle/',
  },
  {
    title: {
      es: 'Curso Profesional de Git y GitHub',
      en: 'Professional Git and GitHub Course',
    },
    provider: 'Platzi',
    image: '/assets/courses/platzi-full.svg',
    date: {
      es: 'May. 2023',
      en: 'May. 2023',
    },
    url: 'https://platzi.com/p/Fredy034/curso/1557-git-github/diploma/detalle/',
  },
  {
    title: {
      es: 'CCNA: Introducción a Redes',
      en: 'CCNA: Introduction to Networks',
    },
    provider: 'Cisco',
    image: '/assets/courses/Cisco_dark.svg',
    date: {
      es: 'Ene. 2023',
      en: 'Jan. 2023',
    },
    url: 'https://www.credly.com/badges/20064c77-0ed4-4260-bfba-f391c6d6e9e0/linked_in_profile',
  },
];

export { CoursesData, EducationData, ExperienceData };
