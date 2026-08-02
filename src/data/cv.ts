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
}

export interface CvSections {
  contact: string;
  skills: string;
  experience: string;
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
  education: CvEducation[];
}

const contact = {
  email: site.email,
  phone: site.phone,
  linkedin: site.linkedinUrl,
  linkedinLabel: "linkedin.com/in/lenin-osorio",
  github: site.githubUrl,
  githubLabel: "github.com/R0LM0",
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
        "Ingeniero de software Full-Stack especializado en el ecosistema .NET, sistemas backend escalables y aplicaciones geoespaciales. Experiencia construyendo y manteniendo software de nivel productivo, incluyendo APIs REST, aplicaciones móviles y plataformas de negocio para organizaciones del sector público y privado. Sólida formación en arquitectura limpia, optimización de rendimiento, autenticación/autorización y diseño de bases de datos. Cómodo trabajando tanto en modernización de sistemas heredados como en el desarrollo de sistemas nuevos. Desarrollador proactivo y autodidacta, con experiencia colaborando en sistemas operativos reales, entregando soluciones confiables y dando soporte a flujos de negocio críticos en entornos distribuidos.",
    },
    contact: {
      ...contact,
      location: site.location,
    },
    sections: {
      contact: "Contacto",
      skills: "Habilidades técnicas",
      experience: "Experiencia",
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
        items: ["NestJS", "PostgreSQL", "Docker", "Cloudflare", "Git", "CI/CD", "WebSockets"],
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
    education: [
      {
        title: "Ingeniería en Sistemas de Información",
        institution: "Universidad Nacional Casimiro Sotelo Montenegro",
        period: "2023 - Actualidad",
        location: "Managua, NI",
        detail: "Trabajando en la optimización de vehículos autónomos en entornos urbanos.",
      },
      {
        title: "Ingeniería en Sistemas de Información",
        institution: "UNAN-León",
        period: "Febrero 2012 - Marzo 2018",
        location: "León, NI",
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
        "Full-Stack Software Engineer specialized in the .NET ecosystem, scalable backend systems and geospatial applications. Experienced in building and maintaining production-grade software including REST APIs, mobile applications and business platforms for both public and private sector organizations. Strong background in clean architecture, performance optimization, authentication/authorization and database design. Comfortable working with legacy modernization as well as new system development. Proactive and self-taught developer with experience collaborating on real-world operational systems, delivering reliable solutions and supporting critical business workflows in distributed environments.",
    },
    contact: {
      ...contact,
      location: "Managua, Nicaragua",
    },
    sections: {
      contact: "Contact",
      skills: "Technical Skills",
      experience: "Experience",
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
        items: ["NestJS", "PostgreSQL", "Docker", "Cloudflare", "Git", "CI/CD", "WebSockets"],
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
    education: [
      {
        title: "Information Systems Engineering",
        institution: "Universidad Nacional Casimiro Sotelo Montenegro",
        period: "2023 - Present",
        location: "Managua, NI",
        detail: "Working on the optimization of autonomous vehicles in urban environments.",
      },
      {
        title: "Information Systems Engineering",
        institution: "UNAN-León",
        period: "February 2012 - March 2018",
        location: "León, NI",
      },
    ],
  },
};
