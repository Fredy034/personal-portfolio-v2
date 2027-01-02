const SkillsData = [
  {
    id: 'angular',
    title: 'Angular',
    logoLight: '/assets/skills/angular.svg',
    logoDark: '/assets/skills/angular.svg',
    description: {
      es: 'Lo uso en Postobón para desarrollar y mantener aplicaciones internas. También apoyé la migración de una aplicación de Angular 14 a 19.',
      en: 'I use it at Postobón to build and maintain internal applications. I also supported moving one application from Angular 14 to 19.',
    },
  },
  {
    id: 'react',
    title: 'React & React Native',
    logoLight: '/assets/skills/React_light.svg',
    logoDark: '/assets/skills/React_dark.svg',
    description: {
      es: 'React está en Monity y en prototipos que hice en Compuhora. Con React Native trabajé en la app de Code Journey.',
      en: 'React is behind Monity and prototypes I built at Compuhora. With React Native I worked on the Code Journey app.',
    },
  },
  {
    id: 'dotnet-core',
    title: '.NET Core',
    logoLight: '/assets/skills/visual-studio.svg',
    logoDark: '/assets/skills/visual-studio.svg',
    description: {
      es: 'Con C# y .NET desarrollo el backend de aplicaciones internas en Postobón, incluidas APIs REST y su autenticación.',
      en: 'I use C# and .NET for the backend of internal applications at Postobón, including REST APIs and their authentication.',
    },
  },
  {
    id: 'python',
    title: 'Python',
    logoLight: '/assets/skills/python.svg',
    logoDark: '/assets/skills/python.svg',
    description: {
      es: 'En Compuhora desarrollé una API para procesar embeddings de texto.',
      en: 'At Compuhora I built an API to process text embeddings.',
    },
  },
  {
    id: 'sql-server',
    title: 'Microsoft SQL Server',
    logoLight: '/assets/skills/sql-server.svg',
    logoDark: '/assets/skills/sql-server.svg',
    description: {
      es: 'Diseño y optimizo consultas, procedimientos almacenados y estructuras de bases de datos en Postobón.',
      en: 'I design and optimize queries, stored procedures, and database structures at Postobón.',
    },
  },
  {
    id: 'mongodb',
    title: 'MongoDB',
    logoLight: '/assets/skills/mongodb.svg',
    logoDark: '/assets/skills/mongodb.svg',
    description: {
      es: 'Es la base de datos de la app móvil de Code Journey.',
      en: 'It is the database behind the Code Journey mobile app.',
    },
  },
  {
    id: 'figma',
    title: 'Figma',
    logoLight: '/assets/skills/figma.svg',
    logoDark: '/assets/skills/figma.svg',
    description: {
      es: 'Diseñé en Figma la primera versión de este portafolio antes de construirla.',
      en: 'I designed the first version of this portfolio in Figma before building it.',
    },
  },
  {
    id: 'azure-devops',
    title: 'Azure DevOps',
    logoLight: '/assets/skills/azure-devops.svg',
    logoDark: '/assets/skills/azure-devops.svg',
    description: {
      es: 'Lo usé en Postobón durante el desarrollo de una aplicación interna para gestionar solicitudes de TI.',
      en: 'I used it at Postobón while building an internal application for managing IT requests.',
    },
  },
];

const OtherTechnologiesData = [
  {
    id: 'html5',
    title: 'HTML5',
    logoLight: '/assets/skills/html5.svg',
    logoDark: '/assets/skills/html5.svg',
  },
  {
    id: 'css3',
    title: 'CSS3',
    logoLight: '/assets/skills/css_old.svg',
    logoDark: '/assets/skills/css_old.svg',
  },
  {
    id: 'javascript',
    title: 'JavaScript',
    logoLight: '/assets/skills/javascript.svg',
    logoDark: '/assets/skills/javascript.svg',
  },
  {
    id: 'typescript',
    title: 'TypeScript',
    logoLight: '/assets/skills/typescript.svg',
    logoDark: '/assets/skills/typescript.svg',
  },
  {
    id: 'csharp',
    title: 'C#',
    logoLight: '/assets/skills/csharp.svg',
    logoDark: '/assets/skills/csharp.svg',
  },
  {
    id: 'java',
    title: 'Java',
    logoLight: '/assets/skills/java.svg',
    logoDark: '/assets/skills/java.svg',
  },
  {
    id: 'nodejs',
    title: 'Node.js',
    logoLight: '/assets/skills/nodejs.svg',
    logoDark: '/assets/skills/nodejs.svg',
  },
  {
    id: 'expressjs',
    title: 'Express.js',
    logoLight: '/assets/skills/Express.js_light.svg',
    logoDark: '/assets/skills/Express.js_dark.svg',
  },
  {
    id: 'tailwindcss',
    title: 'Tailwind CSS',
    logoLight: '/assets/skills/tailwindcss.svg',
    logoDark: '/assets/skills/tailwindcss.svg',
  },
  {
    id: 'git',
    title: 'Git',
    logoLight: '/assets/skills/git.svg',
    logoDark: '/assets/skills/git.svg',
  },
  {
    id: 'postman',
    title: 'Postman',
    logoLight: '/assets/skills/postman.svg',
    logoDark: '/assets/skills/postman.svg',
  },
  {
    id: 'npm',
    title: 'npm',
    logoLight: '/assets/skills/npm.svg',
    logoDark: '/assets/skills/npm.svg',
  },
  {
    id: 'notion',
    title: 'Notion',
    logoLight: '/assets/skills/notion.svg',
    logoDark: '/assets/skills/notion.svg',
  },
  {
    id: 'vscode',
    title: 'Visual Studio Code',
    logoLight: '/assets/skills/vscode.svg',
    logoDark: '/assets/skills/vscode.svg',
  },
  {
    id: 'visual-studio',
    title: 'Visual Studio',
    logoLight: '/assets/skills/visual-studio.svg',
    logoDark: '/assets/skills/visual-studio.svg',
  },
  {
    id: 'netlify',
    title: 'Netlify',
    logoLight: '/assets/skills/netlify.svg',
    logoDark: '/assets/skills/netlify.svg',
  },
  {
    id: 'jwt',
    title: 'JSON Web Tokens (JWT)',
    logoLight: '/assets/skills/jwt.svg',
    logoDark: '/assets/skills/jwt.svg',
  },
  {
    id: 'canva',
    title: 'Canva',
    logoLight: '/assets/skills/canva.svg',
    logoDark: '/assets/skills/canva.svg',
  },
  {
    id: 'google-colab',
    title: 'Google Colaboratory',
    logoLight: '/assets/skills/Google_Colaboratory.svg',
    logoDark: '/assets/skills/Google_Colaboratory.svg',
  },
  {
    id: 'powerbi',
    title: 'Power BI',
    logoLight: '/assets/skills/power-bi.svg',
    logoDark: '/assets/skills/power-bi.svg',
  },
  {
    id: 'github',
    title: 'GitHub',
    logoLight: '/assets/skills/GitHub_light.svg',
    logoDark: '/assets/skills/GitHub_dark.svg',
  },
];

export { OtherTechnologiesData, SkillsData };
