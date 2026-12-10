// Datos de cada tarjeta de proyecto. Para agregar uno, copia un bloque y cambia los textos.
const GH = "https://github.com/StevensCambranes/";

window.PROJECTS = [
  {
    name: "Apref-facs",
    tag: { es: "Sistema web · En uso en una farmacia", en: "Web system · Used by a pharmacy" },
    desc: {
      es: "Sistema para una farmacia: ventas, ventas a crédito, cuentas por cobrar e inventario. La farmacia ya lo usa todos los días. El código es privado porque es de un cliente real.",
      en: "System for a pharmacy: sales, credit sales, accounts receivable and inventory. The pharmacy uses it every day. The code is private because it belongs to a real client.",
    },
    role: {
      es: "Lo desarrollé como mi proyecto de graduación: la parte visual, el servidor, la base de datos y el inicio de sesión con roles.",
      en: "I built it as my graduation project: the interface, the server, the database and the login with user roles.",
    },
    tech: ["React", "Vite", "TypeScript", "Node.js", "Express", "Supabase", "PostgreSQL", "Clerk", "GitHub"],
  },
  {
    name: "ERP de Hotel",
    nameEn: "Hotel ERP",
    tag: { es: "Aplicación de escritorio · Curso Análisis de Sistemas 2", en: "Desktop app · Systems Analysis 2 course" },
    desc: {
      es: "Sistema de escritorio para administrar un hotel, hecho en equipo para la universidad.",
      en: "Desktop system to manage a hotel, built as a team for a university course.",
    },
    role: {
      es: "El sistema tenía dos áreas. Yo estuve en pruebas (QA), revisando que cada parte funcionara bien antes de entregarla, y con mi grupo hicimos los módulos de ventas, inventario, compras, cuentas por cobrar y cuentas por pagar. La base de datos la manejaba con DBeaver, corriendo en Docker.",
      en: "The system had two areas. I worked on testing (QA), checking that each part worked before it was delivered, and my team built the sales, inventory, purchasing, accounts receivable and accounts payable modules. I managed the database with DBeaver, running on Docker.",
    },
    tech: ["C#", ".NET", "MVC", "Docker", "DBeaver", "GitHub"],
  },
  {
    name: "Sistema para Bros",
    nameEn: "System for Bros",
    tag: { es: "ERP pequeño · Restaurante de comida mexicana", en: "Small ERP · Mexican food restaurant" },
    desc: {
      es: "Un ERP pequeño para el restaurante de mi hermano, con ventas, inventario y compras a proveedores.",
      en: "A small ERP for my brother's restaurant, with sales, inventory and supplier purchases.",
    },
    role: {
      es: "Lo hice para el negocio familiar mientras trabajaba ahí. Lo publicamos en el servidor de un compañero, con un dominio comprado en GoDaddy. Hoy ya no está en línea porque el restaurante cerró.",
      en: "I built it for the family business while I worked there. We published it on a friend's server, with a domain bought on GoDaddy. It's no longer online because the restaurant closed.",
    },
    tech: ["Node.js", "HTML", "CSS", "JavaScript", "GoDaddy"],
  },
  {
    name: "IA de Lenguaje de Señas",
    nameEn: "Sign Language AI",
    tag: { es: "Aplicación web · Proyecto en equipo", en: "Web app · Team project" },
    desc: {
      es: "Catálogo web del lenguaje de señas guatemalteco, con los archivos guardados en la nube.",
      en: "Web catalog of Guatemalan Sign Language, with its media stored in the cloud.",
    },
    role: {
      es: "Con mi equipo empezamos el proyecto, armamos su estructura, conectamos Cloudinary para guardar los archivos y lo publicamos en Railway.",
      en: "My team and I started the project, set up its structure, connected Cloudinary to store the media and published it on Railway.",
    },
    tech: ["Python", "Django", "Prolog", "Cloudinary", "Railway", "GitHub"],
    repo: GH + "Proyecto_ia",
  },
  {
    name: "Home Lab",
    tag: { es: "Servidor en casa · Raspberry Pi 4", en: "Home server · Raspberry Pi 4" },
    desc: {
      es: "Mi propio servidor en casa, donde corro servicios en contenedores. No está en GitHub por seguridad.",
      en: "My own home server, where I run services in containers. It's not on GitHub for security reasons.",
    },
    role: {
      es: "Lo he instalado y configurado desde cero 3 o 4 veces: sistema operativo, Docker, Portainer y los servicios.",
      en: "I've installed and set it up from scratch 3 or 4 times: operating system, Docker, Portainer and the services.",
    },
    tech: ["Raspberry Pi", "Raspberry Pi OS", "Linux", "Docker", "Portainer", "Bash"],
  },
  {
    name: "Software de Auditoría",
    nameEn: "Audit Software",
    tag: { es: "Aplicación de escritorio · Curso Seguridad y Auditoría de Sistemas", en: "Desktop app · Systems Security and Audit course" },
    desc: {
      es: "Programa para planificar y calificar auditorías de sistemas, hecho entre 4 grupos del curso. A mi grupo le tocó la planificación y evaluación: escalas, rúbricas, criterios, cronograma y ponderación.",
      en: "A program to plan and grade systems audits, built by 4 teams in the course. My team handled planning and evaluation: scales, rubrics, criteria, schedule and weighting.",
    },
    role: {
      es: "Hice la ventana principal de mi grupo, desde donde se abren todos sus módulos. También ayudé a programar el navegador que usan todos los grupos (la barra para agregar, modificar y moverse entre registros) y aparezco en su manual de usuario. La base de datos la manejaba con DBeaver, corriendo en Docker.",
      en: "I built my team's main window, which opens all of its modules. I also helped code the navigator every team uses (the bar to add, edit and move between records) and I'm listed in its user manual. I managed the database with DBeaver, running on Docker.",
    },
    tech: ["C#", ".NET", "WinForms", "MVC", "ODBC", "Docker", "DBeaver", "GitHub"],
    repo: GH + "swsau2k26_Grupo3",
  },
  {
    name: "Login con Clerk",
    nameEn: "Login with Clerk",
    tag: { es: "Práctica", en: "Practice project" },
    desc: {
      es: "Ejemplo de inicio de sesión usando Clerk.",
      en: "A login example using Clerk.",
    },
    role: { es: "Lo hice para aprender a usar Clerk.", en: "I made it to learn how to use Clerk." },
    tech: ["JavaScript", "Clerk", "GitHub"],
    repo: GH + "LogIn_Clerk",
  },
];
