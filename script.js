/* ==========================================================================
   James Argüello — Portfolio Interactivity (Vanilla JS, ES/EN, Galleries)
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- Media Datasets (Real Screenshots) ---------- */
  const habitatSlides = [
    {
      src: 'assets/habitat/01-hero-buscador.jpg',
      url: 'habitat-ec.vercel.app',
      title: { es: '1. Hero & Buscador', en: '1. Hero & Search' },
      desc: {
        es: 'Portada principal con buscador por destino, fechas de check-in/check-out y número de huéspedes.',
        en: 'Main landing page with destination search, check-in/check-out dates, and guest counter.'
      }
    },
    {
      src: 'assets/habitat/02-catalogo-alojamientos.jpg',
      url: 'habitat-ec.vercel.app/#catalogo',
      title: { es: '2. Catálogo Verificado', en: '2. Verified Catalog' },
      desc: {
        es: 'Listado de eco-lodges, cabañas y hosterías con filtro por tipología, etiquetas Eco-Verificado y stock controlado.',
        en: 'Eco-lodge, cabin, and inn listings with typology filter, Eco-Verified badges, and controlled inventory.'
      }
    },
    {
      src: 'assets/habitat/03-detalle-galeria.jpg',
      url: 'habitat-ec.vercel.app/alojamientos/21',
      title: { es: '3. Detalle & Galería', en: '3. Listing Detail & Gallery' },
      desc: {
        es: 'Página de detalle de Killa Andes Glamping con galería multimedia, ubicación y reseñas.',
        en: 'Killa Andes Glamping detail page featuring multimedia gallery, location, and guest reviews.'
      }
    },
    {
      src: 'assets/habitat/04-reserva-hold-15min.png',
      url: 'habitat-ec.vercel.app/alojamientos/21?hold=15m',
      title: { es: '4. Hold 15 min & Cotización', en: '4. 15-min Hold & Pricing' },
      desc: {
        es: 'Selección de habitación, política de cancelación, bloqueo temporal (Hold 15 min) y cálculo automático de IVA 15%.',
        en: 'Room selection, cancellation policy, 15-minute inventory hold, and automatic 15% VAT breakdown.'
      }
    }
  ];

  const bocadooSlides = [
    {
      src: 'assets/bocadoo/01-planes-almuerzo.jpg',
      role: 'cliente',
      roleLabel: { es: 'Vista Comensal', en: 'Diner View' },
      title: { es: 'Planes de almuerzo', en: 'Lunch Plans' },
      desc: {
        es: 'Plan activo con barra de progreso (15/15 restantes), botón a pase QR, buscador y distancia geolocalizada (569 m).',
        en: 'Active subscription progress bar (15/15 left), QR pass shortcut, search, and distance-based discovery (569 m).'
      }
    },
    {
      src: 'assets/bocadoo/03-mi-pase-qr.jpg',
      role: 'cliente',
      roleLabel: { es: 'Vista Comensal', en: 'Diner View' },
      title: { es: 'Mi Pase · Billetera QR', en: 'My Pass · QR Wallet' },
      desc: {
        es: 'Billetera digital con almuerzos disponibles; el código QR se activa reactivamente cuando el local publica el menú del día.',
        en: 'Digital lunch wallet; the QR code activates reactively once the restaurant publishes the daily menu.'
      }
    },
    {
      src: 'assets/bocadoo/02-mi-cuenta.jpg',
      role: 'cliente',
      roleLabel: { es: 'Vista Comensal', en: 'Diner View' },
      title: { es: 'Mi cuenta & Apariencia', en: 'Account & Theme' },
      desc: {
        es: 'Perfil del usuario, plan habitual (Sopa, Segundo, Jugo), selector de tema Sistema / Claro / Oscuro y soporte.',
        en: 'User profile, regular meal plan (Soup, Main, Juice), System / Light / Dark theme picker, and support.'
      }
    },
    {
      src: 'assets/bocadoo/04-menu-del-dia.jpg',
      role: 'dueno',
      roleLabel: { es: 'Vista Restaurante', en: 'Restaurant View' },
      title: { es: 'Menú del día', en: 'Daily Menu Manager' },
      desc: {
        es: 'Edición del menú diario por categorías (Sopas, Segundos, Bebidas), precios configurables y flujo Borrador → Publicar.',
        en: 'Daily menu builder by category (Soups, Mains, Drinks), configurable pricing, and Draft → Publish workflow.'
      }
    },
    {
      src: 'assets/bocadoo/05-mis-planes-dueno.jpg',
      role: 'dueno',
      roleLabel: { es: 'Vista Restaurante', en: 'Restaurant View' },
      title: { es: 'Mis planes & Clientes', en: 'Plans & Subscribers' },
      desc: {
        es: 'Administración de planes semanales y mensuales con interruptores de activación, vigencia y conteo de clientes.',
        en: 'Weekly and monthly subscription plan management with active toggles, validity windows, and subscriber counts.'
      }
    },
    {
      src: 'assets/bocadoo/07-caja-pos.jpg',
      role: 'dueno',
      roleLabel: { es: 'Vista Restaurante / POS', en: 'Restaurant / POS View' },
      title: { es: 'Caja & Punto de Venta', en: 'Cashier & POS' },
      desc: {
        es: 'Escáner QR condicionado a menú publicado, cobro suelto (POS), venta de plan, oferta flash y cuadre de caja diario.',
        en: 'QR scanner gated by menu publication, walk-in POS checkout, plan sales, flash deals, and daily cash close.'
      }
    },
    {
      src: 'assets/bocadoo/06-ajustes-equipo.jpg',
      role: 'dueno',
      roleLabel: { es: 'Modo Dueño', en: 'Owner Mode' },
      title: { es: 'Ajustes & Equipo / Cajeros', en: 'Settings & Staff RBAC' },
      desc: {
        es: 'Coordenadas GPS del local, creación de cuentas de cajero con permisos restringidos (RBAC), reportes y migración de cartulinas.',
        en: 'Venue GPS settings, role-restricted cashier accounts (RBAC), sales reports, and physical punch-card migration.'
      }
    }
  ];

  /* ---------- Bilingual Text Dictionary ---------- */
  const i18n = {
    es: {
      'nav.projects': 'Proyectos',
      'nav.repos': 'GitHub',
      'nav.stack': 'Stack',
      'nav.experience': 'Trayectoria',
      'nav.contact': 'Contacto',
      'nav.hire': 'Hablemos',
      'hero.badge': 'Disponible para pasantías y proyectos · Quito, Ecuador',
      'hero.subtitle': 'Estudiante de <strong>Ingeniería en Sistemas de la Información (PUCE Quito)</strong>, ganador del <strong>SONDA Tech Challenge 2026</strong> y desarrollador enfocado en arquitecturas distribuidas, APIs/microservicios (NestJS, gRPC, GraphQL), apps móviles y gestión de infraestructura TI.',
      'hero.ctaProjects': 'Explorar proyectos',
      'hero.edu': 'PUCE Sede Quito · 6.º semestre concluido',
      'hero.badgeSonda': 'Tech Challenge 2026',
      'hero.badgeRepos': '16 repositorios públicos',
      'metrics.repos': 'Repositorios públicos en GitHub',
      'metrics.ms': 'Microservicios en Hábitat EC',
      'metrics.qa': "QA Cohen's Kappa (N=32) en Hábitat EC",
      'metrics.eval': 'Evaluación institucional COSEDE',
      'featured.eyebrow': 'Casos de Estudio · Evidencia Visual',
      'featured.title': 'Proyectos Principales',
      'featured.desc': 'Plataformas completas con capturas reales de producción y prototipos funcionales que evidencian arquitectura de software, diseño de interfaces y rigor técnico.',
      'habitat.type': 'Ecosistema Distribuido · Full-Stack',
      'habitat.lead': 'Marketplace de eco-lodges y alojamientos sostenibles en Ecuador con arquitectura multiparadigma (REST, GraphQL BFF, gRPC/Protobuf y SOA), control de concurrencia mediante Holds de 15 min, liquidación automática 85%/15% y mensajería asíncrona con RabbitMQ.',
      'habitat.cap1': '1. Hero & Buscador',
      'habitat.cap2': '2. Catálogo Verificado',
      'habitat.cap3': '3. Detalle & Galería',
      'habitat.cap4': '4. Hold 15 min & Cotización',
      'habitat.archTitle': 'Arquitectura de Microservicios & Repositorios',
      'habitat.gw': 'Enrutamiento /api/v1, /api/v2 B2B (OAuth2/JWT + API Key), /graphql y X-Correlation-ID.',
      'habitat.cat': 'Catálogo, búsqueda georreferenciada PostGIS, esquema BFF y matriz 5FN.',
      'habitat.ord': 'Holds (15 min B2C / 30 min B2B), bloqueo pesimista FOR UPDATE y Sagas.',
      'habitat.pay': 'Liquidación 85%/15%, clientes idempotentes y Transactional Outbox (CloudAMQP).',
      'bocadoo.type': 'App Móvil · Dual-Role',
      'bocadoo.repo': 'Producto propio · Repo privado',
      'bocadoo.lead': 'Aplicación móvil que digitaliza los planes de almuerzo recurrentes en restaurantes locales: combina una experiencia ágil de billetera QR para comensales con un sistema completo de gestión de menú diario, suscripciones, equipo de cajeros y Caja/POS para dueños.',
      'bocadoo.f1Title': 'Billetera QR reactiva',
      'bocadoo.f1Desc': 'El pase QR se activa automáticamente cuando el restaurante publica el menú del día y muestra almuerzos restantes.',
      'bocadoo.f2Title': 'Planes cercanos & pedido grupal',
      'bocadoo.f2Desc': 'Búsqueda geolocalizada por distancia, planes semanales/quincenales/mensuales y modo oscuro/claro/sistema.',
      'bocadoo.f3Title': 'Caja, POS y cuadre diario',
      'bocadoo.f3Desc': 'Escáner QR, cobro suelto (POS), venta de planes, ofertas flash y resumen de movimientos del turno.',
      'bocadoo.f4Title': 'Roles Equipo / Cajeros (RBAC)',
      'bocadoo.f4Desc': 'El dueño administra menú, reportes, opiniones, migración de cartulinas físicas y cuentas de cajero restringidas.',
      'bocadoo.note': 'Usa los controles del dispositivo para recorrer las 7 capturas reales (3 de Comensal y 4 de Restaurante / POS). Haz clic en la pantalla para ampliar.',
      'bocadoo.tabAll': 'Todas (7)',
      'bocadoo.tabClient': 'Comensal (3)',
      'bocadoo.tabOwner': 'Restaurante (4)',
      'btn.liveDemo': 'Demo en vivo',
      'btn.mainRepo': 'Repo principal',
      'btn.zoom': 'Ampliar',
      'btn.viewCode': 'Ver código',
      'repos.eyebrow': 'GitHub · @JArguelloC',
      'repos.title': 'Más Proyectos y Repositorios',
      'repos.desc': 'Selección curada de microservicios, aplicaciones móviles en Kotlin, sitios web desplegados y logros en competencias tecnológicas.',
      'repos.seeAll': 'Ver los 16 repositorios públicos en GitHub',
      'filter.all': 'Todos',
      'filter.backend': 'Backend & APIs',
      'filter.mobile': 'Mobile (Kotlin)',
      'filter.web': 'Web & UI',
      'filter.awards': 'Logros & Python',
      'proj.secutag': 'Proyecto ganador del primer lugar en el SONDA Tech Challenge (SafeCity) junto al Equipo Colmena Azul, orientado a soluciones tecnológicas urbanas y de seguridad ciudadana.',
      'proj.awardLabel': 'Reconocimiento oficial',
      'proj.grpc': 'Microservicio gRPC en NestJS con cliente de prueba en Node.js puro. Implementa llamadas unarias, manejo de excepciones RPC y server streaming con filtros mediante Protocol Buffers.',
      'proj.api': 'API REST modular desarrollada con NestJS y TypeScript para la gestión de productos, aplicando arquitectura limpia por módulos, controladores y servicios.',
      'proj.groove': 'Sitio web editorial de música y noticias construido en TypeScript y desplegado en producción en Vercel.',
      'proj.safepass': 'Aplicación Android desarrollada en Kotlin como parte del ciclo de desarrollo móvil nativo (6.º semestre, Ingeniería en Sistemas — PUCE).',
      'proj.mobileLabs': 'Persistencia de estado ante rotación y cierre de app usando APIs recomendadas por Google 2026, junto con prácticas y exámenes de Programación Móvil (Laboratorio-2.3, Examen RdA2 Grupo 4).',
      'proj.inspo': 'Exploración y prototipado web moderno en TypeScript enfocado en sistemas de color, identidad visual y diseño de interfaces.',
      'proj.python': 'Colección organizada por semanas de ejercicios y algoritmos en Python desarrollados en Jupyter Notebook y Google Colab (PUCE, 2.º semestre).',
      'stack.eyebrow': 'Capacidades Técnicas',
      'stack.title': 'Stack & Herramientas',
      'stack.desc': 'Combinación de desarrollo de software distribuido, construcción de apps móviles y experiencia real en infraestructura y soporte de TI.',
      'stack.c1Title': 'Backend & Arquitectura',
      'stack.c1Desc': 'Microservicios multiparadigma, contratos estrictos e interoperabilidad B2B.',
      'stack.c2Title': 'Datos, Mensajería & Cloud',
      'stack.c2Desc': 'Persistencia normalizada, eventos asíncronos y despliegues automatizados.',
      'stack.c3Title': 'Mobile & Frontend',
      'stack.c3Desc': 'Experiencias responsivas web y móviles enfocadas en claridad y rendimiento.',
      'stack.c4Title': 'Infraestructura & TI',
      'stack.c4Desc': 'Experiencia real en instituciones públicas con foco en orden operativo y trazabilidad.',
      'exp.eyebrow': 'Experiencia & Formación',
      'exp.title': 'Trayectoria',
      'exp.awardPill': 'Premio · 1.er Lugar',
      'exp.sondaTitle': 'Ganador — SONDA Tech Challenge (SafeCity)',
      'exp.sondaDesc': 'Primer lugar en el reto tecnológico organizado por SONDA, orientado a soluciones urbanas y de seguridad mediante tecnología aplicada.',
      'exp.cosedeTitle': 'Pasante Preprofesional de TI (UTIC)',
      'exp.cosede1': 'Soporte a funcionarios mediante mesa de servicios, asegurando registro claro, trazabilidad y cierre oportuno de solicitudes.',
      'exp.cosede2': 'Apoyo en la construcción del Informe de Cumplimiento de Controles CIS y elaboración de memorias técnicas de procesos de la UTIC.',
      'exp.cosede3': 'Mantenimientos preventivos a bienes tecnológicos y preparación de equipos institucionales.',
      'exp.cosede4': 'Evaluación institucional destacada <strong>(4/4)</strong> en Responsabilidad, Iniciativa, Eficiencia, Dedicación y Trabajo en Equipo.',
      'exp.pgnTitle': 'Prácticas de Soporte Técnico',
      'exp.pgn1': 'Resolución y seguimiento de tickets de soporte técnico para personal administrativo y operativo.',
      'exp.pgn2': 'Mantenimiento preventivo y correctivo de computadores de escritorio, laptops y periféricos.',
      'exp.pgn3': 'Redacción de memorias técnicas y reportes de intervención.',
      'exp.eduPill': 'Educación',
      'exp.eduTitle': 'Ingeniería en Sistemas de la Información',
      'exp.eduDate': '2023 – Actualidad',
      'exp.eduDesc': '6.º semestre concluido. Formación sólida en ingeniería de software, arquitecturas distribuidas, bases de datos relacionales (5FN), desarrollo móvil y gestión de TI. Idiomas: <strong>Español (Nativo)</strong> · <strong>Inglés (Técnico / Intermedio)</strong>.',
      'refs.label': 'Referencias',
      'refs.r1': 'Tutora de Prácticas — COSEDE',
      'refs.r2': 'Tutor Académico — PUCE',
      'contact.eyebrow': 'Contacto Directo',
      'contact.title': '¿Trabajamos juntos en tu próximo proyecto?',
      'contact.desc': 'Abierto a oportunidades de pasantías, roles junior en desarrollo backend/móvil, soporte e infraestructura TI, o colaboraciones técnicas.',
      'contact.emailBtn': 'Enviar correo',
      'contact.emailLabel': 'Correo electrónico',
      'contact.phoneLabel': 'Teléfono',
      'contact.locLabel': 'Ubicación',
      'footer.built': 'Portafolio informativo · Hecho con HTML, CSS y JS puro',
      'toast.copied': 'Copiado al portapapeles'
    },
    en: {
      'nav.projects': 'Projects',
      'nav.repos': 'GitHub',
      'nav.stack': 'Stack',
      'nav.experience': 'Experience',
      'nav.contact': 'Contact',
      'nav.hire': "Let's talk",
      'hero.badge': 'Open to internships & projects · Quito, Ecuador',
      'hero.subtitle': '<strong>Information Systems Engineering student (PUCE Quito)</strong>, winner of the <strong>SONDA Tech Challenge 2026</strong>, focused on distributed architectures, APIs & microservices (NestJS, gRPC, GraphQL), mobile apps, and IT infrastructure.',
      'hero.ctaProjects': 'Explore projects',
      'hero.edu': 'PUCE Quito · 6th semester completed',
      'hero.badgeSonda': 'Tech Challenge 2026',
      'hero.badgeRepos': '16 public repositories',
      'metrics.repos': 'Public repositories on GitHub',
      'metrics.ms': 'Microservices in Hábitat EC',
      'metrics.qa': "QA Cohen's Kappa (N=32) in Hábitat EC",
      'metrics.eval': 'COSEDE institutional evaluation',
      'featured.eyebrow': 'Case Studies · Visual Evidence',
      'featured.title': 'Featured Projects',
      'featured.desc': 'End-to-end platforms showcased with real production screenshots and working prototypes demonstrating architecture, UI craft, and engineering rigor.',
      'habitat.type': 'Distributed Ecosystem · Full-Stack',
      'habitat.lead': 'Sustainable eco-lodge marketplace in Ecuador featuring a multi-paradigm architecture (REST, GraphQL BFF, gRPC/Protobuf, SOA), 15-min pessimistic inventory holds, automated 85%/15% settlements, and async messaging via RabbitMQ.',
      'habitat.cap1': '1. Hero & Search',
      'habitat.cap2': '2. Verified Catalog',
      'habitat.cap3': '3. Detail & Gallery',
      'habitat.cap4': '4. 15-min Hold & Pricing',
      'habitat.archTitle': 'Microservices Architecture & Repositories',
      'habitat.gw': 'Routing for /api/v1, /api/v2 B2B (OAuth2/JWT + API Key), /graphql, and X-Correlation-ID.',
      'habitat.cat': 'Catalog, PostGIS geo-search, GraphQL BFF schema, and 5NF relational matrix.',
      'habitat.ord': 'Temporary holds (15m B2C / 30m B2B), FOR UPDATE pessimistic locking, and Sagas.',
      'habitat.pay': '85%/15% settlements, idempotent customers, and Transactional Outbox (CloudAMQP).',
      'bocadoo.type': 'Mobile App · Dual-Role',
      'bocadoo.repo': 'Own product · Private repo',
      'bocadoo.lead': 'Mobile app digitizing recurring lunch plans at local restaurants: combines a fast QR pass wallet for diners with a full daily menu manager, subscriptions, cashier staff accounts, and POS console for owners.',
      'bocadoo.f1Title': 'Reactive QR Wallet',
      'bocadoo.f1Desc': 'The QR pass activates automatically once the restaurant publishes the daily menu and tracks remaining meals.',
      'bocadoo.f2Title': 'Nearby Plans & Group Orders',
      'bocadoo.f2Desc': 'Distance-based discovery, weekly/biweekly/monthly plans, and System / Light / Dark themes.',
      'bocadoo.f3Title': 'Cashier, POS & Daily Close',
      'bocadoo.f3Desc': 'QR scanner, walk-in POS billing, plan sales, flash offers, and shift movement summary.',
      'bocadoo.f4Title': 'Staff / Cashier Roles (RBAC)',
      'bocadoo.f4Desc': 'Owners manage menus, reports, reviews, physical punch-card migration, and restricted cashier accounts.',
      'bocadoo.note': 'Use the device controls to browse all 7 real screenshots (3 Diner + 4 Restaurant / POS). Click the screen to zoom in.',
      'bocadoo.tabAll': 'All (7)',
      'bocadoo.tabClient': 'Diner (3)',
      'bocadoo.tabOwner': 'Restaurant (4)',
      'btn.liveDemo': 'Live demo',
      'btn.mainRepo': 'Main repo',
      'btn.zoom': 'Zoom',
      'btn.viewCode': 'View code',
      'repos.eyebrow': 'GitHub · @JArguelloC',
      'repos.title': 'More Projects & Repositories',
      'repos.desc': 'Curated selection of microservices, native Kotlin mobile apps, live web deployments, and competition awards.',
      'repos.seeAll': 'Browse all 16 public repos on GitHub',
      'filter.all': 'All',
      'filter.backend': 'Backend & APIs',
      'filter.mobile': 'Mobile (Kotlin)',
      'filter.web': 'Web & UI',
      'filter.awards': 'Awards & Python',
      'proj.secutag': 'First-place winning project at the SONDA Tech Challenge (SafeCity) with Team Colmena Azul, focused on urban innovation and public safety.',
      'proj.awardLabel': 'Official recognition',
      'proj.grpc': 'gRPC microservice in NestJS with a pure Node.js test client. Implements unary calls, RPC exception handling, and filtered server streaming using Protocol Buffers.',
      'proj.api': 'Modular REST API built with NestJS and TypeScript for product management, structured with clean modules, controllers, and services.',
      'proj.groove': 'Editorial music and news website built with TypeScript and deployed to production on Vercel.',
      'proj.safepass': 'Android application developed in Kotlin during the 6th-semester Mobile Programming course at PUCE.',
      'proj.mobileLabs': 'State persistence across rotation and process death following Google 2026 recommended APIs, plus Mobile Programming labs & exams.',
      'proj.inspo': 'Modern web prototyping in TypeScript focused on color systems, visual identity, and UI craftsmanship.',
      'proj.python': 'Weekly collection of Python algorithms and labs built in Jupyter Notebook and Google Colab (PUCE, 2nd semester).',
      'stack.eyebrow': 'Technical Capabilities',
      'stack.title': 'Stack & Tools',
      'stack.desc': 'A blend of distributed software engineering, mobile app delivery, and hands-on public-sector IT operations.',
      'stack.c1Title': 'Backend & Architecture',
      'stack.c1Desc': 'Multi-paradigm microservices, strict contracts, and B2B interoperability.',
      'stack.c2Title': 'Data, Messaging & Cloud',
      'stack.c2Desc': 'Normalized persistence, async events, and automated CI/CD deployments.',
      'stack.c3Title': 'Mobile & Frontend',
      'stack.c3Desc': 'Responsive web and mobile interfaces focused on clarity and speed.',
      'stack.c4Title': 'IT Infrastructure & Support',
      'stack.c4Desc': 'Public-sector experience grounded in operational order and traceability.',
      'exp.eyebrow': 'Experience & Education',
      'exp.title': 'Background',
      'exp.awardPill': 'Award · 1st Place',
      'exp.sondaTitle': 'Winner — SONDA Tech Challenge (SafeCity)',
      'exp.sondaDesc': 'First place in SONDA’s technology challenge targeting urban and public-safety solutions.',
      'exp.cosedeTitle': 'IT Pre-professional Intern (UTIC)',
      'exp.cosede1': 'Service desk support ensuring clear ticketing, traceability, and timely resolution.',
      'exp.cosede2': 'Supported the CIS Controls Compliance Report and authored UTIC technical process documentation.',
      'exp.cosede3': 'Preventive hardware maintenance and institutional device provisioning.',
      'exp.cosede4': 'Top institutional evaluation <strong>(4/4)</strong> in Responsibility, Initiative, Efficiency, Dedication, and Teamwork.',
      'exp.pgnTitle': 'Technical Support Internship',
      'exp.pgn1': 'Resolution and tracking of technical support tickets for administrative and operational staff.',
      'exp.pgn2': 'Preventive and corrective maintenance of desktops, laptops, and peripherals.',
      'exp.pgn3': 'Technical documentation and intervention reports.',
      'exp.eduPill': 'Education',
      'exp.eduTitle': 'B.S. in Information Systems Engineering',
      'exp.eduDate': '2023 – Present',
      'exp.eduDesc': '6th semester completed. Strong foundation in software engineering, distributed systems, 5NF relational databases, mobile development, and IT management. Languages: <strong>Spanish (Native)</strong> · <strong>English (Technical / Intermediate)</strong>.',
      'refs.label': 'References',
      'refs.r1': 'Internship Supervisor — COSEDE',
      'refs.r2': 'Academic Advisor — PUCE',
      'contact.eyebrow': 'Direct Contact',
      'contact.title': "Let's build something solid together",
      'contact.desc': 'Open to internships, junior backend/mobile engineering roles, IT support & infrastructure, or technical collaborations.',
      'contact.emailBtn': 'Send email',
      'contact.emailLabel': 'Email',
      'contact.phoneLabel': 'Phone',
      'contact.locLabel': 'Location',
      'footer.built': 'Informational portfolio · Built with pure HTML, CSS & JS',
      'toast.copied': 'Copied to clipboard'
    }
  };

  let currentLang = localStorage.getItem('portfolio_lang') || 'es';
  let habitatIdx = 0;
  let bocadooFilter = 'all';
  let bocadooIdx = 0;

  /* ---------- Theme Toggle ---------- */
  const htmlEl = document.documentElement;
  const savedTheme = localStorage.getItem('portfolio_theme') || 'dark';
  htmlEl.setAttribute('data-theme', savedTheme);

  const themeToggle = document.getElementById('themeToggle');
  themeToggle?.addEventListener('click', () => {
    const next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', next);
    localStorage.setItem('portfolio_theme', next);
  });

  /* ---------- Mobile Menu ---------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  menuToggle?.addEventListener('click', () => {
    const open = mobileMenu.hasAttribute('hidden');
    if (open) {
      mobileMenu.removeAttribute('hidden');
      menuToggle.setAttribute('aria-expanded', 'true');
    } else {
      mobileMenu.setAttribute('hidden', '');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });
  mobileMenu?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileMenu.setAttribute('hidden', '');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Navbar Scroll State & Active Link ---------- */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = Array.from(navLinks).map((l) => document.querySelector(l.getAttribute('href'))).filter(Boolean);

  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('is-scrolled', window.scrollY > 12);
    const y = window.scrollY + 130;
    let activeId = '';
    for (const s of sections) {
      if (s.offsetTop <= y) activeId = s.id;
    }
    navLinks.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === `#${activeId}`));
  }, { passive: true });

  /* ---------- Scroll Reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Hábitat EC Interactive Gallery ---------- */
  const habitatMainImg = document.getElementById('habitatMainImg');
  const habitatUrlBar = document.getElementById('habitatUrlBar');
  const habitatCaption = document.getElementById('habitatCaption');
  const habitatThumbs = document.querySelectorAll('[data-habitat-idx]');

  function renderHabitat(idx) {
    habitatIdx = (idx + habitatSlides.length) % habitatSlides.length;
    const s = habitatSlides[habitatIdx];
    habitatMainImg.style.opacity = '0.25';
    setTimeout(() => {
      habitatMainImg.src = s.src;
      habitatMainImg.alt = `Hábitat EC — ${s.title[currentLang]}`;
      habitatMainImg.style.opacity = '1';
    }, 100);
    habitatUrlBar.textContent = s.url;
    habitatCaption.textContent = s.desc[currentLang];
    habitatThumbs.forEach((btn, i) => {
      btn.classList.toggle('is-active', i === habitatIdx);
      btn.setAttribute('aria-selected', String(i === habitatIdx));
    });
  }

  habitatThumbs.forEach((btn) => {
    btn.addEventListener('click', () => renderHabitat(Number(btn.dataset.habitatIdx)));
  });

  /* ---------- Bocadoo Interactive Smartphone Carousel ---------- */
  const bocadooMainImg = document.getElementById('bocadooMainImg');
  const bocadooRoleBadge = document.getElementById('bocadooRoleBadge');
  const bocadooScreenTitle = document.getElementById('bocadooScreenTitle');
  const bocadooScreenDesc = document.getElementById('bocadooScreenDesc');
  const bocadooDots = document.getElementById('bocadooDots');
  const roleTabs = document.querySelectorAll('[data-bocadoo-filter]');

  function getBocadooList() {
    if (bocadooFilter === 'all') return bocadooSlides;
    return bocadooSlides.filter((s) => s.role === bocadooFilter);
  }

  function renderBocadoo(idx) {
    const list = getBocadooList();
    bocadooIdx = (idx + list.length) % list.length;
    const s = list[bocadooIdx];
    bocadooMainImg.style.opacity = '0.2';
    setTimeout(() => {
      bocadooMainImg.src = s.src;
      bocadooMainImg.alt = `Bocadoo — ${s.title[currentLang]}`;
      bocadooMainImg.style.opacity = '1';
    }, 100);
    bocadooRoleBadge.textContent = s.roleLabel[currentLang];
    bocadooScreenTitle.textContent = s.title[currentLang];
    bocadooScreenDesc.textContent = s.desc[currentLang];

    bocadooDots.innerHTML = '';
    list.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `phone-dot${i === bocadooIdx ? ' is-active' : ''}`;
      dot.setAttribute('aria-label', `${i + 1} / ${list.length}`);
      dot.addEventListener('click', () => renderBocadoo(i));
      bocadooDots.appendChild(dot);
    });
  }

  roleTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      bocadooFilter = tab.dataset.bocadooFilter;
      roleTabs.forEach((t) => t.classList.toggle('is-active', t === tab));
      renderBocadoo(0);
    });
  });

  document.getElementById('bocadooPrev')?.addEventListener('click', () => renderBocadoo(bocadooIdx - 1));
  document.getElementById('bocadooNext')?.addEventListener('click', () => renderBocadoo(bocadooIdx + 1));

  /* ---------- Fullscreen Lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxProject = document.getElementById('lightboxProject');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxCounter = document.getElementById('lightboxCounter');
  let lbItems = [];
  let lbIdx = 0;

  function openLightbox(projectName, items, startIdx) {
    lbItems = items;
    lbIdx = startIdx;
    lightboxProject.textContent = projectName;
    updateLightbox();
    lightbox.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  }

  function updateLightbox() {
    const item = lbItems[lbIdx];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title[currentLang];
    lightboxTitle.textContent = item.title[currentLang];
    lightboxDesc.textContent = item.desc[currentLang];
    lightboxCounter.textContent = `${lbIdx + 1} / ${lbItems.length}`;
  }

  function closeLightbox() {
    lightbox.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  const openHabitatLb = () => openLightbox('Hábitat EC', habitatSlides, habitatIdx);
  const openBocadooLb = () => openLightbox('Bocadoo', getBocadooList(), bocadooIdx);

  document.getElementById('habitatStage')?.addEventListener('click', openHabitatLb);
  document.getElementById('habitatZoomBtn')?.addEventListener('click', openHabitatLb);
  document.getElementById('habitatStage')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openHabitatLb(); }
  });

  document.getElementById('bocadooStage')?.addEventListener('click', openBocadooLb);
  document.getElementById('bocadooStage')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openBocadooLb(); }
  });

  lightbox?.querySelectorAll('[data-close-lightbox]').forEach((el) => el.addEventListener('click', closeLightbox));
  document.getElementById('lightboxPrev')?.addEventListener('click', () => {
    lbIdx = (lbIdx - 1 + lbItems.length) % lbItems.length;
    updateLightbox();
  });
  document.getElementById('lightboxNext')?.addEventListener('click', () => {
    lbIdx = (lbIdx + 1) % lbItems.length;
    updateLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.hasAttribute('hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') { lbIdx = (lbIdx - 1 + lbItems.length) % lbItems.length; updateLightbox(); }
    if (e.key === 'ArrowRight') { lbIdx = (lbIdx + 1) % lbItems.length; updateLightbox(); }
  });

  /* ---------- GitHub Projects Filter ---------- */
  const filterPills = document.querySelectorAll('[data-filter]');
  const repoCards = document.querySelectorAll('[data-category]');

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const filter = pill.dataset.filter;
      filterPills.forEach((p) => p.classList.toggle('is-active', p === pill));
      repoCards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* ---------- Copy to Clipboard + Toast ---------- */
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(val);
        showToast(`${i18n[currentLang]['toast.copied']}: ${val}`);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = val;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        showToast(`${i18n[currentLang]['toast.copied']}: ${val}`);
      }
    });
  });

  /* ---------- Language Switch (ES / EN) ---------- */
  const langToggle = document.getElementById('langToggle');
  const langLabel = langToggle?.querySelector('.lang-btn__label');

  function applyLang(lang) {
    currentLang = lang;
    localStorage.setItem('portfolio_lang', lang);
    document.documentElement.lang = lang;
    if (langLabel) langLabel.textContent = lang.toUpperCase();

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      const val = i18n[lang][key];
      if (val !== undefined) el.innerHTML = val;
    });

    renderHabitat(habitatIdx);
    renderBocadoo(bocadooIdx);
  }

  langToggle?.addEventListener('click', () => {
    applyLang(currentLang === 'es' ? 'en' : 'es');
  });

  /* ---------- Init ---------- */
  applyLang(currentLang);
})();
