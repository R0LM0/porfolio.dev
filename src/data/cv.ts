import { site } from "./portfolio";

export type CvLang = "es" | "en";

export interface CvContact {
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  linkedinLabel: string;
  github: string;
  githubLabel: string;
  portfolio: string;
  portfolioLabel: string;
}

export interface CvSections {
  contact: string;
  skills: string;
  experience: string;
  projects: string;
  education: string;
}

export interface CvSkillGroup {
  title: string;
  items: string[];
}

export interface CvExperience {
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
  stack: string[];
}

export interface CvProject {
  title: string;
  period: string;
  description: string;
  stack: string[];
  href?: string;
  repo?: string;
}

export interface CvEducation {
  title: string;
  institution: string;
  period: string;
  location: string;
  detail?: string;
}

export interface CvData {
  lang: CvLang;
  pageTitle: string;
  pageDescription: string;
  header: {
    name: string;
    role: string;
    summary: string;
  };
  contact: CvContact;
  sections: CvSections;
  skillGroups: CvSkillGroup[];
  experience: CvExperience[];
  projects: CvProject[];
  education: CvEducation[];
}

const contact = {
  email: site.email,
  phone: site.phone,
  linkedin: site.linkedinUrl,
  linkedinLabel: "linkedin.com/in/lenin-osorio",
  github: site.githubUrl,
  githubLabel: "github.com/R0LM0",
  portfolio: "https://www.r0lm0.dev/",
  portfolioLabel: "www.r0lm0.dev",
};

export const cv: Record<CvLang, CvData> = {
  es: {
    lang: "es",
    pageTitle: "Lenin Osorio | CV",
    pageDescription:
      "Currículum de Lenin Osorio, Full-Stack Engineer especializado en .NET, APIs REST, React y aplicaciones geoespaciales.",
    header: {
      name: site.name,
      role: site.role,
      summary:
        "Ingeniero de software Full-Stack con base sólida en el ecosistema .NET y trabajo real en Go, Rust y Tauri, Next.js, NestJS y Flutter. Experiencia construyendo y manteniendo software de nivel productivo, incluyendo APIs REST, aplicaciones web y móviles, herramientas de desarrollo y plataformas de negocio para organizaciones del sector público y privado. Sólida formación en arquitectura limpia, optimización de rendimiento, autenticación/autorización y diseño de bases de datos. Cómodo trabajando tanto en modernización de sistemas heredados como en el desarrollo de sistemas nuevos. Desarrollador proactivo y autodidacta, con flujo de trabajo asistido por IA y experiencia colaborando en sistemas operativos reales, entregando soluciones confiables y dando soporte a flujos de negocio críticos en entornos distribuidos.",
    },
    contact: {
      ...contact,
      location: site.location,
    },
    sections: {
      contact: "Contacto",
      skills: "Habilidades técnicas",
      experience: "Experiencia",
      projects: "Proyectos personales",
      education: "Educación",
    },
    skillGroups: [
      {
        title: "Frontend",
        items: ["React", "Vite", "TypeScript", "Next.js", "Astro", "Tailwind CSS", "HTML", "CSS"],
      },
      {
        title: "Mobile",
        items: ["Flutter", "Dart", "Android", "Offline-first"],
      },
      {
        title: "Backend empresarial",
        items: [".NET 8/9", "ASP.NET Core", "SQL Server", "IIS", "JWT", "Cookies", "REST APIs"],
      },
      {
        title: "Backend open source",
        items: ["Go", "NestJS", "PostgreSQL", "Docker", "Cloudflare", "Git", "CI/CD", "WebSockets"],
      },
      {
        title: "Desktop y sistemas",
        items: ["Tauri 2", "Rust", "Go", "Arquitectura hexagonal", "PostgreSQL", "Sidecar"],
      },
      {
        title: "Herramientas IA",
        items: ["Claude Code", "OpenCode", "Kimi Code", "Pi", "MCP", "Obsidian"],
      },
    ],
    experience: [
      {
        role: "Especialista en Proyectos de Sistemas",
        company: "ENACAL",
        period: "Julio 2024 - Actualidad",
        location: "Managua, Nicaragua",
        bullets: [
          "Diseñé e implementé múltiples APIs REST en .NET 8 y .NET 9 para sistemas operativos: servicios móviles de registro de clientes y levantamiento catastral, sistema de indicadores y analítica, plataforma de gestión de proyectos ambientales y sociales, y servicios de seguimiento físico vs. financiero de proyectos.",
          "Implementé autenticación y seguridad mediante tokens JWT y sesiones basadas en cookies.",
          "Creé un framework reutilizable de repositorio avanzado con CRUD completo, transacciones y Unit of Work, filtrado dinámico y paginación, operaciones masivas, borrado lógico con recuperación y caché distribuido.",
          "Desarrollé aplicaciones frontend con React (Vite + TailwindCSS).",
          "Integré servicios nuevos con sistemas heredados (.NET WebForms y PHP).",
          "Desplegué y mantuve servicios backend y aplicaciones web en entornos de producción con IIS.",
        ],
        stack: [".NET 8/9", "REST APIs", "JWT", "React", "Tailwind CSS", "IIS"],
      },
      {
        role: "Analista Programador de Sistemas",
        company: "FISE",
        period: "Marzo 2019 - Junio 2024",
        location: "Managua, Nicaragua",
        bullets: [
          "Diseñé una aplicación web de gestión de inventario para bodega.",
          "Desarrollé el backend del proyecto IP-APP en .NET Core y el frontend en Angular.",
          "Construí el sistema de seguimiento de proyectos SSCP en .NET 5 + React.",
          "Implementé firmas digitales en reportes RDLC.",
          "Administré capas espaciales en GeoServer respaldadas por vistas materializadas de PostgreSQL.",
          "Administré usuarios y roles de Active Directory.",
          "Brindé soporte técnico y optimización de sistemas institucionales.",
        ],
        stack: [".NET Core", "Angular", "React", "PostgreSQL", "GeoServer", "RDLC"],
      },
      {
        role: "Pasante de Verano",
        company: "FISE",
        period: "Octubre 2018 - Febrero 2019",
        location: "Managua, Nicaragua",
        bullets: [
          "Desarrollé módulos utilizando la arquitectura MVC sobre .NET Framework.",
          "Migré el sistema de reportes a RDLC, mejorando el rendimiento de los reportes.",
          "Participé en mejoras para subsistemas administrativos internos.",
        ],
        stack: [".NET Framework", "MVC", "RDLC"],
      },
    ],
    projects: [
      {
        title: "Consulting Report",
        period: "2026",
        description:
          "Sistema de reportes mensuales de consultoría: registro de actividades y generación automática del informe institucional en Word (docxtemplater) y el recibo en Excel (ExcelJS), con autenticación y numeración correlativa.",
        stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Auth.js"],
        href: "https://report.r0lm0.dev/",
        repo: "https://github.com/R0LM0/consulting-report",
      },
      {
        title: "Lavka",
        period: "2025",
        description:
          "POS e inventario para pulperías: app de escritorio con Tauri 2 y React, API local en Go (hexagonal) como sidecar y PostgreSQL.",
        stack: ["Tauri 2","Rust","Go","React","PostgreSQL"],
      },
      {
        title: "Kiro Music",
        period: "2026",
        description:
          "Reproductor de escritorio con Tauri v2: audio de YouTube, letras sincronizadas y visualizador en tiempo real (Web Audio API).",
        stack: ["Tauri 2","Rust","TypeScript","Web Audio API"],
      },
      {
        title: "KiroDraw",
        period: "2026",
        description:
          "App de dibujo animado con motor Canvas 2D propio, capas y exportación a PNG, GIF y WebM, empaquetada con Tauri.",
        stack: ["Tauri","React","TypeScript","Canvas 2D"],
      },
      {
        title: "API de encuestas de campo (Go)",
        period: "2026",
        description:
          "API REST en Go (hexagonal, pgx + sqlc, PostGIS, JWT) para una app Flutter de encuestas offline-first; migrada desde Node/Express.",
        stack: ["Go","PostgreSQL","PostGIS","sqlc","Flutter"],
      },
      {
        title: "SOMM — Model Advisor MCP",
        period: "2026",
        description:
          "Servidor MCP en Go que recomienda el mejor modelo de IA por rol de agente según las suscripciones reales del usuario, cruzando benchmarks y precios de OpenRouter con OpenCode Go/Zen; incluye wizard de configuración y gráfico calidad/precio en consola.",
        stack: ["Go", "MCP", "OpenRouter", "OpenCode"],
        repo: "https://github.com/R0LM0/somm",
      },
      {
        title: "Biblioteca Académica",
        period: "2026",
        description:
          "Sistema de gestión de biblioteca académica con usuarios, catálogo, ejemplares y préstamos, control de acceso por roles y reglas de negocio (ISBN únicos, límite de 3 préstamos activos, transacciones atómicas), con tests en Vitest.",
        stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "JWT"],
        href: "https://biblioteca.r0lm0.dev/",
        repo: "https://github.com/R0LM0/sistema-gestion-biblioteca-academica",
      },
      {
        title: "NovaStrike",
        period: "2025",
        description:
          "Shooter espacial web (proyecto universitario) construido con Phaser + React: campaña con niveles y jefes, multiplayer cooperativo en tiempo real con Socket.IO y ranking global con logros.",
        stack: ["Phaser", "React", "TypeScript", "Socket.IO", "Vite"],
        href: "https://nova.r0lm0.dev/",
        repo: "https://github.com/R0LM0/novastrike-web",
      },
    ],
    education: [
      {
        title: "Ingeniería en Sistemas de Información",
        institution: "Universidad Nacional Casimiro Sotelo Montenegro",
        period: "2023 - Actualidad",
        location: "Managua, NI",
      },
    ],
  },
  en: {
    lang: "en",
    pageTitle: "Lenin Osorio | Resume",
    pageDescription:
      "Resume of Lenin Osorio, Full-Stack Engineer specialized in .NET, REST APIs, React and geospatial applications.",
    header: {
      name: site.name,
      role: site.role,
      summary:
        "Full-Stack Software Engineer with a strong foundation in the .NET ecosystem and real-world work in Go, Rust and Tauri, Next.js, NestJS and Flutter. Experienced in building and maintaining production-grade software including REST APIs, web and mobile applications, developer tooling and business platforms for both public and private sector organizations. Strong background in clean architecture, performance optimization, authentication/authorization and database design. Comfortable working with legacy modernization as well as new system development. Proactive and self-taught developer with an AI-assisted workflow, experienced in collaborating on real-world operational systems, delivering reliable solutions and supporting critical business workflows in distributed environments.",
    },
    contact: {
      ...contact,
      location: "Managua, Nicaragua",
    },
    sections: {
      contact: "Contact",
      skills: "Technical Skills",
      experience: "Experience",
      projects: "Personal Projects",
      education: "Education",
    },
    skillGroups: [
      {
        title: "Frontend",
        items: ["React", "Vite", "TypeScript", "Next.js", "Astro", "Tailwind CSS", "HTML", "CSS"],
      },
      {
        title: "Mobile",
        items: ["Flutter", "Dart", "Android", "Offline-first"],
      },
      {
        title: "Enterprise Backend",
        items: [".NET 8/9", "ASP.NET Core", "SQL Server", "IIS", "JWT", "Cookies", "REST APIs"],
      },
      {
        title: "Open-Source Backend",
        items: ["Go", "NestJS", "PostgreSQL", "Docker", "Cloudflare", "Git", "CI/CD", "WebSockets"],
      },
      {
        title: "Desktop & Systems",
        items: ["Tauri 2", "Rust", "Go", "Hexagonal architecture", "PostgreSQL", "Sidecar"],
      },
      {
        title: "AI Tooling",
        items: ["Claude Code", "OpenCode", "Kimi Code", "Pi", "MCP", "Obsidian"],
      },
    ],
    experience: [
      {
        role: "Systems Project Specialist",
        company: "ENACAL",
        period: "July 2024 - Present",
        location: "Managua, Nicaragua",
        bullets: [
          "Designed and implemented multiple REST APIs in .NET 8 and .NET 9 for operational systems: mobile services for customer registration and cadastral survey, an indicators and analytics system, an environmental & social project management platform, and physical vs. financial project tracking services.",
          "Implemented authentication and security using JWT tokens and cookie-based sessions.",
          "Created a reusable advanced repository framework featuring full CRUD, transactions & Unit of Work, dynamic filtering and pagination, bulk operations, soft delete with recovery, and distributed caching.",
          "Developed frontend applications using React (Vite + TailwindCSS).",
          "Integrated new services with legacy systems (.NET WebForms & PHP).",
          "Deployed and maintained backend services and web applications in IIS production environments.",
        ],
        stack: [".NET 8/9", "REST APIs", "JWT", "React", "Tailwind CSS", "IIS"],
      },
      {
        role: "System Programmer Analyst",
        company: "FISE",
        period: "March 2019 - June 2024",
        location: "Managua, Nicaragua",
        bullets: [
          "Designed an inventory management web application for a warehouse.",
          "Developed the IP-APP backend in .NET Core and the frontend in Angular.",
          "Built the SSCP project tracking system in .NET 5 + React.",
          "Implemented digital signatures in RDLC reports.",
          "Managed GeoServer spatial layers backed by PostgreSQL materialized views.",
          "Administered Active Directory users and roles.",
          "Provided technical support and system optimization.",
        ],
        stack: [".NET Core", "Angular", "React", "PostgreSQL", "GeoServer", "RDLC"],
      },
      {
        role: "Summer Intern",
        company: "FISE",
        period: "October 2018 - February 2019",
        location: "Managua, Nicaragua",
        bullets: [
          "Developed modules using the .NET Framework MVC architecture.",
          "Migrated the reporting system to RDLC, improving report performance.",
          "Participated in improvements for internal administrative subsystems.",
        ],
        stack: [".NET Framework", "MVC", "RDLC"],
      },
    ],
    projects: [
      {
        title: "Consulting Report",
        period: "2026",
        description:
          "Monthly consulting report system: activity logging and automatic generation of the institutional Word report (docxtemplater) and Excel receipt (ExcelJS), with authentication and sequential numbering.",
        stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Auth.js"],
        href: "https://report.r0lm0.dev/",
        repo: "https://github.com/R0LM0/consulting-report",
      },
      {
        title: "Lavka",
        period: "2025",
        description:
          "POS and inventory system for neighborhood stores and distributors: a desktop app with Tauri 2 and React, a local Go API with hexagonal architecture shipped as a sidecar, and PostgreSQL.",
        stack: ["Tauri 2","Rust","Go","React","PostgreSQL"],
      },
      {
        title: "Kiro Music",
        period: "2026",
        description:
          "Desktop music player built with Tauri v2: YouTube audio, synced lyrics with translation and a real-time waveform visualizer driven by the actual audio (Web Audio API), with signed updates.",
        stack: ["Tauri 2","Rust","TypeScript","Web Audio API"],
      },
      {
        title: "KiroDraw",
        period: "2026",
        description:
          "Animated drawing app with a custom Canvas 2D engine: brushes, layers, images and PNG/GIF/WebM export, packaged as a desktop app with Tauri.",
        stack: ["Tauri","React","TypeScript","Canvas 2D"],
      },
      {
        title: "Field Survey API (Go)",
        period: "2026",
        description:
          "Go REST API with hexagonal architecture (chi, pgx + sqlc, PostgreSQL/PostGIS, JWT, RBAC) for an offline-first Flutter WASH survey app, with sync, OpenAPI docs and Docker deployment; migrated from Node/Express.",
        stack: ["Go","PostgreSQL","PostGIS","sqlc","Flutter"],
      },
      {
        title: "SOMM — Model Advisor MCP",
        period: "2026",
        description:
          "MCP server written in Go that recommends the best AI model per agent role based on the user's actual subscriptions, cross-referencing OpenRouter benchmarks and pricing with OpenCode Go/Zen; includes a setup wizard and a console quality/price chart.",
        stack: ["Go", "MCP", "OpenRouter", "OpenCode"],
        repo: "https://github.com/R0LM0/somm",
      },
      {
        title: "Academic Library",
        period: "2026",
        description:
          "Academic library management system with users, catalog, copies and loans, role-based access control and business rules (unique ISBNs, 3-active-loan limit, atomic loan/return transactions), tested with Vitest.",
        stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "JWT"],
        href: "https://biblioteca.r0lm0.dev/",
        repo: "https://github.com/R0LM0/sistema-gestion-biblioteca-academica",
      },
      {
        title: "NovaStrike",
        period: "2025",
        description:
          "Web space shooter (university project) built with Phaser + React: campaign with levels and bosses, real-time co-op multiplayer via Socket.IO and a global leaderboard with achievements.",
        stack: ["Phaser", "React", "TypeScript", "Socket.IO", "Vite"],
        href: "https://nova.r0lm0.dev/",
        repo: "https://github.com/R0LM0/novastrike-web",
      },
    ],
    education: [
      {
        title: "Information Systems Engineering",
        institution: "Universidad Nacional Casimiro Sotelo Montenegro",
        period: "2023 - Present",
        location: "Managua, NI",
      },
    ],
  },
};
