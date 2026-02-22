export const profile = {
  name: 'Andres Camilo Pinto Montes',
  location: 'Medellin, Colombia',
  email: '4c9mon7e5@gmail.com',
  phone: '+57 311 354 5936',
  linkedin: 'https://www.linkedin.com/in/andres-camilo-pinto-montes-7/',
  github: 'https://github.com/Andres-PINTOmontes',
  title: {
    es: 'Analista de datos | Estadistica (UNAL Medellin)',
    en: 'Data Analyst | Statistics (UNAL Medellin)'
  },
  focus: {
    es: 'SQL, AWS y certificacion Databricks Data Analyst en paralelo a proyectos reales.',
    en: 'SQL, AWS, and Databricks Data Analyst certification while shipping real projects.'
  }
} as const;

export type SiteDictionary = {
  localeLabel: string;
  direction: string;
  nav: {
    home: string;
    projects: string;
    about: string;
    contact: string;
  };
  common: {
    skipToContent: string;
    selected: string;
    viewAll: string;
    readCaseStudy: string;
    backToProjects: string;
    copy: string;
    copied: string;
    external: string;
  };
  seo: {
    siteName: string;
    defaultDescription: string;
  };
  home: {
    kicker: string;
    title: string;
    intro: string;
    subIntro: string;
    ctaProjects: string;
    ctaContact: string;
    ctaCv: string;
    nowTitle: string;
    nowBody: string;
    nowItems: string[];
    featuredTitle: string;
  };
  projects: {
    title: string;
    intro: string;
    filterLabel: string;
    emptyState: string;
    detailHeadings: {
      stack: string;
      results: string;
      learnings: string;
      links: string;
    };
  };
  about: {
    title: string;
    intro: string;
    valuesTitle: string;
    values: string[];
    milestonesTitle: string;
    skillsTitle: string;
    skills: string[];
  };
  contact: {
    title: string;
    intro: string;
    emailLabel: string;
    phoneLabel: string;
    linkedinLabel: string;
    githubLabel: string;
    availability: string;
  };
  footer: {
    note: string;
  };
};

export const dictionaries: Record<'es' | 'en', SiteDictionary> = {
  es: {
    localeLabel: 'Espanol',
    direction: 'LTR',
    nav: {
      home: 'Inicio',
      projects: 'Proyectos',
      about: 'Sobre mi',
      contact: 'Contacto'
    },
    common: {
      skipToContent: 'Saltar al contenido',
      selected: 'Seleccionado',
      viewAll: 'Ver todo',
      readCaseStudy: 'Leer caso',
      backToProjects: 'Volver a proyectos',
      copy: 'Copiar',
      copied: 'Copiado',
      external: 'Abrir enlace externo'
    },
    seo: {
      siteName: 'Andres Camilo Pinto Montes - Portafolio',
      defaultDescription: 'Portafolio editorial de analitica de datos, proyectos de ML aplicado y sistemas de calidad para datos.'
    },
    home: {
      kicker: 'Portafolio',
      title: 'Analitica aplicada con rigor estadistico.',
      intro: 'Construyo soluciones de datos de extremo a extremo: desde limpieza y QA hasta modelos que responden preguntas de negocio.',
      subIntro: 'Trabajo con SQL, Python y pipelines reproducibles. Hoy estoy enfocado en AWS y certificacion Databricks Data Analyst.',
      ctaProjects: 'Ver proyectos',
      ctaContact: 'Hablemos',
      ctaCv: 'Descargar CV',
      nowTitle: 'Now',
      nowBody: 'Tres frentes en paralelo para 2026:',
      nowItems: [
        'Diseño de consultas SQL orientadas a performance y validacion de resultados.',
        'Practica de arquitectura cloud en AWS para flujos analiticos.',
        'Ruta de certificacion Databricks Data Analyst con casos del mundo real.'
      ],
      featuredTitle: 'Casos seleccionados'
    },
    projects: {
      title: 'Case studies',
      intro: 'Cada proyecto documenta contexto, decisiones, tradeoffs y resultados medibles.',
      filterLabel: 'Filtrar por categoria',
      emptyState: 'No hay proyectos para ese filtro. Prueba otra etiqueta.',
      detailHeadings: {
        stack: 'Stack',
        results: 'Resultados',
        learnings: 'Aprendizajes',
        links: 'Enlaces'
      }
    },
    about: {
      title: 'Sobre mi',
      intro: 'Estudiante de Estadistica en la Universidad Nacional de Colombia (Medellin). Trabajo en problemas donde calidad de datos, interpretabilidad y ejecucion operativa importan.',
      valuesTitle: 'Principios de trabajo',
      values: [
        'Rigor: cada conclusion necesita trazabilidad.',
        'Claridad: reportes directos, sin ruido.',
        'Entrega: prefiero soluciones utiles y iterables frente a demos friles.'
      ],
      milestonesTitle: 'Selected milestones',
      skillsTitle: 'Skills con contexto',
      skills: [
        'Python, R y SQL para analitica, limpieza, modelado y validacion.',
        'Git, Jupyter y VS Code para trabajo reproducible.',
        'QGIS y Excel para analisis espacial y exploratorio.',
        'Roboflow para anotacion, QA y curacion de datasets de vision por computador.',
        'Comunicacion tecnica para traducir hallazgos en decisiones.'
      ]
    },
    contact: {
      title: 'Contacto',
      intro: 'Disponible para colaborar en analitica de datos, validacion de datasets y proyectos de ML aplicado.',
      emailLabel: 'Correo',
      phoneLabel: 'Telefono',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      availability: 'Zona horaria: Colombia (UTC-5). Respondo en 24-48h.'
    },
    footer: {
      note: 'Diseñado y desarrollado con Astro, TypeScript y una grilla editorial propia.'
    }
  },
  en: {
    localeLabel: 'English',
    direction: 'LTR',
    nav: {
      home: 'Home',
      projects: 'Projects',
      about: 'About',
      contact: 'Contact'
    },
    common: {
      skipToContent: 'Skip to content',
      selected: 'Selected',
      viewAll: 'View all',
      readCaseStudy: 'Read case study',
      backToProjects: 'Back to projects',
      copy: 'Copy',
      copied: 'Copied',
      external: 'Open external link'
    },
    seo: {
      siteName: 'Andres Camilo Pinto Montes - Portfolio',
      defaultDescription: 'Editorial portfolio focused on data analytics, applied ML projects, and dataset quality systems.'
    },
    home: {
      kicker: 'Portfolio',
      title: 'Applied analytics with statistical rigor.',
      intro: 'I build end-to-end data solutions: from cleaning and QA to models that answer concrete business questions.',
      subIntro: 'My toolkit is SQL, Python, and reproducible workflows. Right now I am focused on AWS and Databricks Data Analyst certification.',
      ctaProjects: 'View projects',
      ctaContact: 'Contact',
      ctaCv: 'Download CV',
      nowTitle: 'Now',
      nowBody: 'Three current tracks for 2026:',
      nowItems: [
        'Designing high-performance SQL queries with strict result validation.',
        'Practicing AWS architecture patterns for analytics workloads.',
        'Preparing Databricks Data Analyst certification with real project scenarios.'
      ],
      featuredTitle: 'Selected case studies'
    },
    projects: {
      title: 'Case studies',
      intro: 'Each project documents context, decisions, tradeoffs, and measurable outcomes.',
      filterLabel: 'Filter by category',
      emptyState: 'No projects found for this filter. Try another tag.',
      detailHeadings: {
        stack: 'Stack',
        results: 'Results',
        learnings: 'Learnings',
        links: 'Links'
      }
    },
    about: {
      title: 'About',
      intro: 'Statistics BSc student at Universidad Nacional de Colombia (Medellin). I work on problems where data quality, interpretability, and operational execution matter.',
      valuesTitle: 'Working principles',
      values: [
        'Rigor: every conclusion needs traceability.',
        'Clarity: concise reporting, no filler.',
        'Delivery: useful iterative systems over fragile demos.'
      ],
      milestonesTitle: 'Selected milestones',
      skillsTitle: 'Skills in context',
      skills: [
        'Python, R, and SQL for analytics, cleaning, modeling, and validation.',
        'Git, Jupyter, and VS Code for reproducible work.',
        'QGIS and Excel for spatial and exploratory analysis.',
        'Roboflow for labeling QA and computer vision dataset curation.',
        'Technical communication to turn findings into decisions.'
      ]
    },
    contact: {
      title: 'Contact',
      intro: 'Open to collaborations in analytics, dataset validation, and applied ML projects.',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      availability: 'Time zone: Colombia (UTC-5). Typical response in 24-48h.'
    },
    footer: {
      note: 'Designed and developed with Astro, TypeScript, and a custom editorial grid.'
    }
  }
};
