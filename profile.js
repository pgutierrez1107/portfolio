const copy = {
  en: {
    title: 'Pedro Gutierrez | Senior Software Developer', nav: 'Main navigation', language: 'Language',
    role: 'Senior Software Developer', location: 'Barrie, Ontario, Canada', viewProjects: 'View projects',
    about: 'About', experience: 'Experience', projects: 'Projects', skills: 'Technical skills', education: 'Education and training',
    summary: 'I build .NET applications, APIs and integrations for business systems. My work spans 3D product configurators, material handling, telecom, and payroll and HR systems. I’ve led the development of CET Designer extensions, helped shape architecture decisions and mentored other developers.',
    previous: 'Previous', next: 'Next', category: '3D stand configurator',
    projectDescription: 'Design a trade show stand with canopies, furniture and accessories. Arrange the layout in 3D and download a PDF quote.',
    openProject: 'Open Stand Studio', imageAlt: '3D preview of a canopy and furniture in Stand Studio',
  },
  es: {
    title: 'Pedro Gutierrez | Desarrollador sénior de software', nav: 'Navegación principal', language: 'Idioma',
    role: 'Desarrollador sénior de software', location: 'Barrie, Ontario, Canadá', viewProjects: 'Ver proyectos',
    about: 'Sobre mí', experience: 'Experiencia', projects: 'Proyectos', skills: 'Habilidades técnicas', education: 'Educación y formación',
    summary: 'Desarrollo aplicaciones .NET, APIs e integraciones para sistemas empresariales. He trabajado en configuradores 3D, manejo de materiales, telecomunicaciones y sistemas de nómina y recursos humanos. Además, he liderado el desarrollo de extensiones de CET Designer, participado en decisiones de arquitectura y acompañado a otros desarrolladores.',
    previous: 'Anterior', next: 'Siguiente', category: 'Configurador 3D de stands',
    projectDescription: 'Diseñá un stand de feria con carpas, mobiliario y accesorios. Organizá la distribución en 3D y descargá una cotización en PDF.',
    openProject: 'Abrir Stand Studio', imageAlt: 'Vista 3D de una carpa y mobiliario en Stand Studio',
  },
};

const roles = [
  ['Riverstone Tech',
    ['Senior Software Developer (CET Designer)', 'Barrie, ON · Remote contractor · Jul 2024 – Jan 2026', 'Led CET Designer extension development, including XML integrations, .NET services and data transformations. Guided technical design and mentored junior developers.'],
    ['Desarrollador sénior de software (CET Designer)', 'Barrie, ON · Contratista remoto · jul. 2024 – ene. 2026', 'Lideré el desarrollo de extensiones de CET Designer, incluidas integraciones XML, servicios .NET y transformaciones de datos. Guié decisiones técnicas y acompañé a desarrolladores junior.']],
  ['Expogain',
    ['Senior Software Developer', 'Barrie, ON · Feb 2022 – Jan 2024', 'Built material handling modules backed by relational databases. Reviewed code, mentored developers and contributed to architecture decisions.'],
    ['Desarrollador sénior de software', 'Barrie, ON · feb. 2022 – ene. 2024', 'Desarrollé módulos de manejo de materiales con bases de datos relacionales. Revisé código, acompañé a desarrolladores y participé en decisiones de arquitectura.']],
  ['Servex US',
    ['Senior Software Developer (CET Designer)', 'Bogotá, Colombia · Sep 2018 – Feb 2022', 'Led CET Designer extensions for product configuration. Built .NET Core tools for XML catalogues and external APIs, plus a web configurator with interactive 3D visualization.'],
    ['Desarrollador sénior de software (CET Designer)', 'Bogotá, Colombia · sept. 2018 – feb. 2022', 'Lideré el desarrollo de extensiones de CET Designer para configurar productos. Creé herramientas en .NET Core para catálogos XML y APIs externas, además de un configurador web con visualización 3D interactiva.']],
  ['Pevaar Software Factory',
    ['Senior Software Developer', 'Bogotá, Colombia · Dec 2017 – Aug 2018', 'Developed backend services and enterprise integrations in C#, VB.NET and .NET Core with SQL Server. Built frontend components in Angular 2.'],
    ['Desarrollador sénior de software', 'Bogotá, Colombia · dic. 2017 – ago. 2018', 'Desarrollé servicios e integraciones empresariales en C#, VB.NET y .NET Core con SQL Server. Creé componentes de interfaz en Angular 2.']],
  ['Digitel',
    ['Senior Software Developer / Systems Analyst', 'Caracas, Venezuela · Apr 2017 – Nov 2017', 'Maintained telecommunications services in Java and Oracle and developed SharePoint modules and workflow improvements.'],
    ['Desarrollador sénior de software y analista de sistemas', 'Caracas, Venezuela · abr. 2017 – nov. 2017', 'Mantuve servicios de telecomunicaciones en Java y Oracle y desarrollé módulos y mejoras de flujos de trabajo en SharePoint.']],
  ['Smartmatic',
    ['Software Developer', 'Caracas, Venezuela · Feb 2016 – Feb 2017', 'Built services to validate and process bank statements into MySQL and integrate with Microsoft Dynamics AX. Developed an AngularJS component for temporary accounts.'],
    ['Desarrollador de software', 'Caracas, Venezuela · feb. 2016 – feb. 2017', 'Desarrollé servicios para validar y procesar extractos bancarios en MySQL e integrarlos con Microsoft Dynamics AX. Creé un componente AngularJS para cuentas temporales.']],
  ['IOCA Group',
    ['Software Developer', 'Caracas, Venezuela · Feb 2015 – Jan 2016', 'Developed payroll and HR integrations in VB.NET and Windows Forms and maintained reporting in C# and SQL Server.'],
    ['Desarrollador de software', 'Caracas, Venezuela · feb. 2015 – ene. 2016', 'Desarrollé aplicaciones de nómina e integraciones con recursos humanos en VB.NET y Windows Forms. Mantuve informes en C# y SQL Server.']],
  ['Adecco',
    ['Software Developer / Systems Analyst', 'Caracas, Venezuela · Dec 2007 – Apr 2014', 'Developed payroll and HR applications in C# and .NET. Built client-specific modules and improved stored procedures and reports using SQL Server, Crystal Reports and SSRS.'],
    ['Desarrollador de software y analista de sistemas', 'Caracas, Venezuela · dic. 2007 – abr. 2014', 'Desarrollé aplicaciones de nómina y recursos humanos en C# y .NET. Construí módulos para clientes y mejoré procedimientos almacenados e informes con SQL Server, Crystal Reports y SSRS.']],
  [['Various clients', 'Varios clientes'],
    ['Freelance Software Developer', 'Venezuela · Dec 2006 – Nov 2017', 'Delivered web and desktop applications with C#, ASP.NET and SQL Server and provided technical training and consulting.'],
    ['Desarrollador de software independiente', 'Venezuela · dic. 2006 – nov. 2017', 'Desarrollé aplicaciones web y de escritorio con C#, ASP.NET y SQL Server, y brindé capacitación y consultoría técnica.']],
];

const skills = [
  ['Development', 'Desarrollo', 'C#, VB.NET, .NET Core, .NET Framework, ASP.NET MVC, Windows Forms, Java'],
  ['Frontend', 'Frontend', 'Angular, AngularJS, React, JavaScript, jQuery, HTML, CSS, SharePoint'],
  ['APIs and data', 'APIs y datos', 'REST, XML, SQL Server, MySQL, Oracle, Microsoft Dynamics AX'],
  ['Tools and practices', 'Herramientas y prácticas', 'CET Designer, Git, Agile/Scrum, Crystal Reports, SSRS'],
];

const education = [
  [['Bachelor of Systems Engineering', 'Ingeniería de Sistemas'], 'National Experimental Polytechnic University · Venezuela · 2006'],
  [['CET Designer Basic Developer Training', 'Formación básica de desarrollo en CET Designer'], ['Configura · Malaysia · 2018 · 40 hours', 'Configura · Malasia · 2018 · 40 horas']],
  [['SQL Server 2008: Analysis, Integration & Reporting Services', 'SQL Server 2008: servicios de análisis, integración e informes'], ['Kapacita · Venezuela · 2008 · 60 hours', 'Kapacita · Venezuela · 2008 · 60 horas']],
  [['Advanced Career Education in E-Business', 'Formación profesional avanzada en negocios electrónicos'], 'IBM · Venezuela · 2006'],
];

const element = (tag, value, className) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.textContent = value;
  return node;
};

function setLanguage(lang) {
  const words = copy[lang];
  const index = lang === 'es' ? 1 : 0;
  const local = value => Array.isArray(value) ? value[index] : value;
  document.documentElement.lang = lang;
  document.title = words.title;
  document.querySelector('.main-nav').setAttribute('aria-label', words.nav);
  document.querySelector('.languages').setAttribute('aria-label', words.language);
  for (const node of document.querySelectorAll('[data-copy]')) node.textContent = words[node.dataset.copy];
  for (const control of document.querySelectorAll('[data-language]')) {
    control.setAttribute('aria-pressed', control.dataset.language === lang);
  }
  document.querySelector('.project-image').setAttribute('aria-label', words.openProject);
  document.querySelector('[data-image-alt]').alt = words.imageAlt;

  document.getElementById('roles').replaceChildren(...roles.map(([company, en, es]) => {
    const [job, dates, summary] = lang === 'es' ? es : en;
    const article = document.createElement('article');
    article.append(element('h3', job), element('p', local(company)), element('p', dates, 'meta'), element('p', summary));
    return article;
  }));
  document.getElementById('skills').replaceChildren(...skills.flatMap(([en, es, value]) =>
    [element('dt', lang === 'es' ? es : en), element('dd', value)]));
  document.getElementById('education').replaceChildren(...education.map(([qualification, institution]) => {
    const article = document.createElement('article');
    article.append(element('h3', local(qualification)), element('p', local(institution), 'meta'));
    return article;
  }));
}

for (const button of document.querySelectorAll('[data-language]')) {
  button.addEventListener('click', () => {
    const language = button.dataset.language;
    setLanguage(language);
    try { localStorage.setItem('profile-language', language); } catch {}
  });
}
let savedLanguage;
try { savedLanguage = localStorage.getItem('profile-language'); } catch {}
setLanguage(savedLanguage === 'es' ? 'es' : 'en');

const carousel = document.getElementById('project-carousel');
if (carousel.children.length > 1) {
  const previous = document.getElementById('previous');
  const next = document.getElementById('next');
  const update = () => {
    previous.disabled = carousel.scrollLeft < 2;
    next.disabled = carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 2;
  };
  const scroll = direction => {
    const gap = parseFloat(getComputedStyle(carousel).columnGap);
    carousel.scrollBy({ left: direction * (carousel.clientWidth + gap), behavior: 'smooth' });
  };
  document.querySelector('.carousel-controls').hidden = false;
  previous.addEventListener('click', () => scroll(-1));
  next.addEventListener('click', () => scroll(1));
  carousel.addEventListener('scroll', update, { passive: true });
  new ResizeObserver(update).observe(carousel);
}
