export interface ProjectArchitectureItem {
  label: string;
  value: string;
}

export interface ProjectSections {
  overview: string;
  challenges?: string;
  solution?: string;
  features?: string[];
  architecture?: ProjectArchitectureItem[];
  developmentStatus?: string;
}

export interface Project {
  id: string;
  name: string;
  version: string;
  status: "LIVE" | "FYP" | "STABLE" | "ACTIVE" | "BETA" | "DEV" | "IN_DEV";
  company?: {
    name: string;
    logo?: string;
    url?: string;
  };
  description: string;
  fullDescription?: string;
  sections?: ProjectSections;
  techStack: string[];
  screenshots: string[];
  sourceCode?: string;
  liveUrl?: string;
  featured: boolean;
  seoTitle?: string;
  seoDescription?: string;
  schemaType?: "SoftwareApplication" | "WebApplication" | "CreativeWork";
  relatedProjectIds?: string[];
  lastModified?: string;
}

export const projects: Project[] = [
  {
    id: "aiu-procurement-system",
    name: "AIU Procurement System",
    version: "v1.0.0",
    status: "IN_DEV",
    company: {
      name: "Albukhary International University",
      logo: "/images/companies/aiu_logo.webp",
      url: "https://aiu.edu.my"
    },
    description: "Web-based procurement platform developed for Albukhary International University to digitize existing manual purchasing workflows.",
    sections: {
      overview: "A web-based procurement management platform developed for Albukhary International University to digitize its existing manual purchasing workflows.",
      solution: "Built as a custom web application using React and TypeScript on the frontend, with a PHP backend and MySQL database aligned to the university's procurement requirements.",
      architecture: [
        { label: "Frontend", value: "React, TypeScript, Tailwind CSS" },
        { label: "Backend", value: "PHP" },
        { label: "Database", value: "MySQL" }
      ],
      developmentStatus: "Client project for Albukhary International University, currently in development; not publicly deployed."
    },
    techStack: ["React", "TypeScript", "Tailwind CSS", "PHP", "MySQL"],
    screenshots: [
      "/images/projects/procurement/procurement_1.webp",
      "/images/projects/procurement/procurement_2.webp",
      "/images/projects/procurement/procurement_3.webp",
      "/images/projects/procurement/procurement_4.webp",
      "/images/projects/procurement/procurement_5.webp",
      "/images/projects/procurement/procurement_6.webp"
    ],
    featured: true,
    seoTitle: "AIU Procurement System — Digital Purchasing",
    seoDescription: "Web-based procurement platform for Albukhary International University, built to digitize the university's existing manual purchasing workflows.",
    schemaType: "WebApplication",
    relatedProjectIds: ["allocation-management-system", "quotation-management-system", "budget-management-system"],
    lastModified: "2026-10-29"
  },
  {
    id: "kkbda-library-system",
    name: "KKBDA Library System",
    version: "v1.0.0",
    status: "IN_DEV",
    company: {
      name: "KKBDA Community Library",
      logo: "/images/companies/kkbda_logo.svg"
    },
    description: "Custom library management platform for KKBDA Community Library with completed Koha data migration, awaiting RFID integration before deployment.",
    sections: {
      overview: "A custom library management platform developed for KKBDA Community Library in Jitra, Kedah, Malaysia, to replace its legacy Koha installation.",
      solution: "Built a custom library management application using React, TypeScript, PHP, and MySQL. Migration of existing Koha library data is complete. While the RFID reader hardware itself is working, web-app-to-RFID middleware integration and security-gate alarm/no-alarm testing remain pending.",
      architecture: [
        { label: "Frontend", value: "React, TypeScript, Tailwind CSS" },
        { label: "Backend", value: "PHP" },
        { label: "Database", value: "MySQL" },
        { label: "Supporting", value: "Cron Jobs" }
      ],
      developmentStatus: "Final pre-deployment stage: the custom application is mostly completed and Koha data migration is finished, but the application has not yet been deployed while RFID middleware integration and gate alarm/no-alarm testing remain pending."
    },
    techStack: ["React", "TypeScript", "Tailwind CSS", "PHP", "MySQL", "Cron Jobs"],
    screenshots: [
      "/images/projects/kkbda/kkbda_1.webp",
      "/images/projects/kkbda/kkbda_2.webp",
      "/images/projects/kkbda/kkbda_3.webp",
      "/images/projects/kkbda/kkbda_4.webp",
      "/images/projects/kkbda/kkbda_5.webp",
      "/images/projects/kkbda/kkbda_6.webp",
      "/images/projects/kkbda/kkbda_7.webp"
    ],
    featured: true,
    seoTitle: "KKBDA Library System — Custom Library Platform",
    seoDescription: "Custom library management platform for KKBDA Community Library in Jitra, Malaysia, with completed Koha data migration and pre-deployment RFID testing.",
    schemaType: "WebApplication",
    relatedProjectIds: ["allocation-management-system", "enterprise-management-system", "helpdesk-system"],
    lastModified: "2026-10-29"
  },
  {
    id: "classical-architect-landing-website",
    name: "Classical Architect",
    version: "v1.0.0",
    status: "IN_DEV",
    company: {
      name: "Classical Architect",
      logo: "/images/companies/classical_architect.webp"
    },
    description: "Architectural showcase website with an admin panel for managing content, projects, images, galleries, and careers.",
    sections: {
      overview: "A custom architectural showcase website developed for Classical Architect, a client in Myanmar, presenting the company's architectural projects, visual work, and career opportunities.",
      solution: "Developed a responsive website paired with an administrative control panel that allows authorized users to manage website content and text, architectural projects, images, galleries, and career-page information without editing source code.",
      features: [
        "Website content and text management",
        "Architectural project management",
        "Image and gallery management",
        "Career-page management",
        "Responsive website presentation"
      ],
      architecture: [
        { label: "Frontend", value: "React, TypeScript, Tailwind CSS" },
        { label: "Backend", value: "PHP" },
        { label: "Database", value: "MySQL" }
      ],
      developmentStatus: "Client project for Classical Architect (Myanmar), currently in development; not publicly deployed."
    },
    techStack: ["React", "TypeScript", "Tailwind CSS", "PHP", "MySQL"],
    screenshots: [
      "/images/projects/classical/classical_1.webp",
      "/images/projects/classical/classical_2.webp",
      "/images/projects/classical/classical_3.webp",
      "/images/projects/classical/classical_4.webp",
      "/images/projects/classical/classical_5.webp",
      "/images/projects/classical/classical_6.webp"
    ],
    featured: true,
    seoTitle: "Classical Architect — Architecture Website & CMS",
    seoDescription: "Architectural showcase website for Classical Architect in Myanmar with an admin panel for managing content, projects, images, galleries, and careers.",
    schemaType: "CreativeWork",
    relatedProjectIds: ["padetha-rusk", "personal-portfolio", "filmophia"],
    lastModified: "2026-09-01"
  },
  {
    id: "fleet-management-system",
    name: "Sistem Pengurusan Armada (Fleet Management System)",
    version: "v1.0.0",
    status: "IN_DEV",
    company: {
      name: "Nurkamal",
      logo: "/images/companies/nurkamal_logo.webp",
      url: "https://nurkamal.com.my"
    },
    description: "Fleet management platform built with Laravel 13, Sanctum, and MySQL for vehicle record management and operational status workflows.",
    sections: {
      overview: "A fleet management platform developed for Nurkamal to provide a centralized web-based environment for vehicle record management and operational status workflows.",
      solution: "Built a React-based frontend integrated with a Laravel 13 backend and Laravel Sanctum authentication, implementing vehicle record management and status-handling workflows for maintenance, accidents, and disposals.",
      features: [
        "Vehicle record management and operational status workflows",
        "Maintenance-related status handling",
        "Accident-related status handling",
        "Disposal-related status handling",
        "Backend API authentication using Laravel Sanctum"
      ],
      architecture: [
        { label: "Frontend", value: "React, TypeScript, Tailwind CSS" },
        { label: "Backend", value: "Laravel 13, PHP" },
        { label: "Authentication", value: "Laravel Sanctum" },
        { label: "Database", value: "MySQL" }
      ],
      developmentStatus: "Nurkamal client project awaiting Pull Request (PR); not publicly deployed."
    },
    techStack: ["React", "TypeScript", "Tailwind CSS", "Laravel 13", "Laravel Sanctum", "PHP", "MySQL"],
    screenshots: [
      "/images/projects/fleet/fleet1.webp",
      "/images/projects/fleet/fleet2.webp",
      "/images/projects/fleet/fleet3.webp",
      "/images/projects/fleet/fleet4.webp",
      "/images/projects/fleet/fleet5.webp",
      "/images/projects/fleet/fleet6.webp"
    ],
    featured: true,
    seoTitle: "Fleet Management System — Vehicle Management",
    seoDescription: "Fleet management platform built with React, TypeScript, Laravel 13, Sanctum, and MySQL for vehicle records, maintenance, accident, and disposal workflows.",
    schemaType: "WebApplication",
    relatedProjectIds: ["allocation-management-system", "enterprise-management-system", "web-app-vulnerability-scanner"],
    lastModified: "2026-09-01"
  },
  {
    id: "filmophia",
    name: "Filmophia",
    version: "v1.0.0",
    status: "LIVE",
    company: {
      name: "Filmophia",
      logo: "/images/companies/filmophia.webp",
      url: "https://filmophia.lovable.app/"
    },
    description: "Movie discovery web app with Supabase auth, TMDB integration, personal watchlists, and React Query caching.",
    sections: {
      overview: "Filmophia is a live movie discovery web application designed to help users explore films and maintain personal watchlists and favorites.",
      solution: "Built with React and TypeScript, integrating TMDB for movie data and Supabase for authentication and user data, with TanStack React Query for server-state fetching and caching, Framer Motion for animations, and lazy-loaded media.",
      features: [
        "Movie discovery and browsing via TMDB API",
        "Supabase user authentication",
        "Personal watchlists and favorite movie collections",
        "TanStack React Query data fetching and caching",
        "Lazy-loaded media"
      ],
      architecture: [
        { label: "Frontend", value: "React 18, TypeScript, Tailwind CSS" },
        { label: "Data fetching", value: "TanStack React Query" },
        { label: "Backend services", value: "Supabase" },
        { label: "External API", value: "TMDB" },
        { label: "Animation", value: "Framer Motion" },
        { label: "Build tooling", value: "Vite" }
      ],
      developmentStatus: "Live personal project at filmophia.lovable.app."
    },
    techStack: ["React", "TypeScript", "Tailwind CSS", "TanStack React Query", "Supabase", "TMDB API", "Framer Motion", "Vite"],
    screenshots: [
      "/images/projects/filmophia/filmophia_1.webp",
      "/images/projects/filmophia/filmophia(2).webp",
      "/images/projects/filmophia/filmophia(3).webp",
      "/images/projects/filmophia/filmophia(4).webp"
    ],
    sourceCode: "https://github.com/Irrfan47/filmophia",
    liveUrl: "https://filmophia.lovable.app/",
    featured: true,
    seoTitle: "Filmophia — Movie Discovery with React & Supabase",
    seoDescription: "Movie discovery web app built with React, TypeScript, TMDB API, and Supabase, featuring authentication, personal watchlists, favorites, and cached data.",
    schemaType: "WebApplication",
    relatedProjectIds: ["personal-portfolio", "classical-architect-landing-website", "padetha-rusk"],
    lastModified: "2026-09-01"
  },
  {
    id: "padetha-rusk",
    name: "Padetha Rusk",
    version: "v1.0.0",
    status: "STABLE",
    company: {
      name: "Personal Project",
      logo: "/images/companies/personal-project.svg"
    },
    description: "Digital brand website concept for a 55-year-old Burmese tea-time rusk brand built with React and TypeScript.",
    sections: {
      overview: "A digital brand website concept for Padetha Rusk, a 55-year-old Burmese tea-time rusk brand, presenting its heritage through a contemporary web interface.",
      solution: "Developed a responsive brand website using React, TypeScript, and Tailwind CSS.",
      features: [
        "Heritage-focused brand presentation",
        "Responsive website design"
      ],
      architecture: [
        { label: "Frontend", value: "React 18, TypeScript, Tailwind CSS" },
        { label: "Build tooling", value: "Vite" }
      ],
      developmentStatus: "Stable personal project concept; no public deployment."
    },
    techStack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    screenshots: [
      "/images/projects/padetha/pdt1.webp",
      "/images/projects/padetha/pdt2.webp",
      "/images/projects/padetha/pdt3.webp"
    ],
    sourceCode: "https://github.com/Irrfan47/padetha-rusk",
    featured: true,
    seoTitle: "Padetha Rusk — Heritage Brand Website & UI Design",
    seoDescription: "Digital brand website concept for Padetha Rusk, a 55-year-old Burmese tea-time rusk brand, built with React, TypeScript, and Tailwind CSS.",
    schemaType: "CreativeWork",
    relatedProjectIds: ["classical-architect-landing-website", "personal-portfolio", "filmophia"],
    lastModified: "2026-09-01"
  },
  {
    id: "budget-management-system",
    name: "Budget Management System",
    version: "v1.0.0",
    status: "STABLE",
    company: {
      name: "Personal Project",
      logo: "/images/companies/personal-project.svg"
    },
    description: "MERN-stack financial management recreation of a government-style budget allocation workflow.",
    sections: {
      overview: "An independent MERN-stack recreation of the Allocation Management System concept. This personal project explores how a government-style budget allocation workflow can be implemented using the JavaScript-based MERN technology stack.",
      solution: "Developed as an independent application using React and TypeScript on the frontend, with Node.js and Express powering the backend and MongoDB providing data storage.",
      architecture: [
        { label: "Frontend", value: "React, TypeScript, Tailwind CSS" },
        { label: "Backend", value: "Node.js, Express" },
        { label: "Database", value: "MongoDB" }
      ],
      developmentStatus: "Stable personal project; no public deployment."
    },
    techStack: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    screenshots: [
      "/images/projects/budget/bg1.webp",
      "/images/projects/budget/bg2.webp",
      "/images/projects/budget/bg3.webp",
      "/images/projects/budget/bg4.webp",
      "/images/projects/budget/bg5.webp",
      "/images/projects/budget/bg6.webp"
    ],
    sourceCode: "https://github.com/Irrfan47/budget_management_system",
    featured: true,
    seoTitle: "Budget Management System — MERN Financial Platform",
    seoDescription: "MERN-stack financial application recreating a government-style budget allocation workflow using React, TypeScript, Node.js, Express, and MongoDB.",
    schemaType: "CreativeWork",
    relatedProjectIds: ["allocation-management-system", "quotation-management-system", "enterprise-management-system"],
    lastModified: "2026-09-01"
  },
  {
    id: "allocation-management-system",
    name: "Allocation Management System",
    version: "v2.0.0",
    status: "LIVE",
    company: {
      name: "Nurkamal",
      logo: "/images/companies/nurkamal_logo.webp",
      url: "https://nurkamal.com.my"
    },
    description: "Live Kedah government resource allocation platform with role-based access, budget views, and document history.",
    sections: {
      overview: "A live government resource allocation platform developed by Nurkamal for Kedah, Malaysia, providing a centralized environment for managing budget allocation information and department workflows.",
      solution: "Developed using React and TypeScript with a PHP backend and MySQL database, implementing role-based routing, budget allocation tables, and document history tracking.",
      features: [
        "Role-based access and page redirection",
        "Department-related budget views and allocation tables",
        "Document history and version tracking"
      ],
      architecture: [
        { label: "Frontend", value: "React, TypeScript, Tailwind CSS" },
        { label: "Backend", value: "PHP" },
        { label: "Database", value: "MySQL" }
      ],
      developmentStatus: "Publicly accessible live Kedah government platform at peruntukan.kedah.gov.my."
    },
    techStack: ["React", "TypeScript", "Tailwind CSS", "PHP", "MySQL"],
    screenshots: [
      "/images/projects/allocation/pms_1.webp",
      "/images/projects/allocation/pms_2.webp",
      "/images/projects/allocation/pms_3.webp"
    ],
    liveUrl: "https://peruntukan.kedah.gov.my",
    featured: true,
    seoTitle: "Allocation Management System — Kedah Government",
    seoDescription: "Live government resource allocation platform for Kedah, Malaysia, built with React, TypeScript, PHP, and MySQL with role-based access and document history.",
    schemaType: "WebApplication",
    relatedProjectIds: ["fleet-management-system", "budget-management-system", "enterprise-management-system"],
    lastModified: "2026-09-01"
  },
  {
    id: "helpdesk-system",
    name: "Helpdesk System",
    version: "v1.0.0",
    status: "LIVE",
    company: {
      name: "Nurkamal",
      logo: "/images/companies/nurkamal_logo.webp",
      url: "https://nurkamal.com.my"
    },
    description: "Enterprise support ticketing platform with ticket discussions, database-backed notifications, and email alerts.",
    sections: {
      overview: "An enterprise helpdesk platform developed for Nurkamal to organize support requests, manage ticket discussions, and provide notification functionality through a centralized web application.",
      solution: "Developed using React and TypeScript with a PHP (PDO) backend and MySQL database, using database-backed notifications and PHPMailer email alerts to support ticket interactions.",
      features: [
        "Support ticket management",
        "Ticket comments and discussion history",
        "Database-backed notifications",
        "Email notifications via PHPMailer"
      ],
      architecture: [
        { label: "Frontend", value: "React, TypeScript, Tailwind CSS, Vite" },
        { label: "Backend", value: "PHP (PDO)" },
        { label: "Database", value: "MySQL" },
        { label: "Email", value: "PHPMailer" }
      ],
      developmentStatus: "Publicly accessible live Nurkamal application at helpdesk.nurkamal.com.my."
    },
    techStack: ["React", "TypeScript", "Tailwind CSS", "Vite", "PHP", "MySQL", "PHPMailer"],
    screenshots: [
      "/images/projects/helpdesk/helpdesk_1.webp",
      "/images/projects/helpdesk/helpdesk_2.webp",
      "/images/projects/helpdesk/helpdesk_3.webp"
    ],
    sourceCode: "https://github.com/Irrfan47/helpdesk",
    liveUrl: "https://helpdesk.nurkamal.com.my/",
    featured: true,
    seoTitle: "Helpdesk System — Enterprise Ticket Management",
    seoDescription: "Enterprise support ticketing platform built with React, TypeScript, PHP, and MySQL, featuring ticket comments, database notifications, and email alerts.",
    schemaType: "WebApplication",
    relatedProjectIds: ["enterprise-management-system", "equipment-management-system", "quotation-management-system"],
    lastModified: "2026-09-01"
  },
  {
    id: "equipment-management-system",
    name: "Equipment Management System",
    version: "v1.0.0",
    status: "LIVE",
    company: {
      name: "Nurkamal",
      logo: "/images/companies/nurkamal_logo.webp",
      url: "https://nurkamal.com.my"
    },
    description: "Equipment management application developed for Albukhary International University through Nurkamal.",
    sections: {
      overview: "An equipment management application developed through Nurkamal for Albukhary International University, providing a dedicated digital platform for equipment-related management.",
      solution: "Developed using PHP and MySQL, with a web interface built using JavaScript and Tailwind CSS.",
      architecture: [
        { label: "Frontend", value: "JavaScript, Tailwind CSS" },
        { label: "Backend", value: "PHP" },
        { label: "Database", value: "MySQL" },
        { label: "Icons", value: "FontAwesome" }
      ],
      developmentStatus: "Actual AIU client project via Nurkamal, believed to be used internally; no public deployment."
    },
    techStack: ["PHP", "MySQL", "Tailwind CSS", "JavaScript", "FontAwesome"],
    screenshots: [
      "/images/projects/equipment/equipment_1.webp",
      "/images/projects/equipment/equipment_2.webp",
      "/images/projects/equipment/equipment_3.webp",
      "/images/projects/equipment/equipment_4.webp",
      "/images/projects/equipment/equipment_5.webp"
    ],
    sourceCode: "https://github.com/Irrfan47/equipment_management_system",
    featured: false,
    seoTitle: "Equipment Management System — Asset Management",
    seoDescription: "Equipment management application developed for Albukhary International University through Nurkamal, using PHP, MySQL, Tailwind CSS, and JavaScript.",
    schemaType: "WebApplication",
    relatedProjectIds: ["fleet-management-system", "enterprise-management-system", "helpdesk-system"],
    lastModified: "2026-09-01"
  },
  {
    id: "quotation-management-system",
    name: "Quotation Management System",
    version: "v1.0.0",
    status: "LIVE",
    company: {
      name: "Nurkamal",
      logo: "/images/companies/nurkamal_logo.webp",
      url: "https://nurkamal.com.my"
    },
    description: "Internal quotation management application for creating, editing, and tracking client quotation statuses.",
    sections: {
      overview: "An internal quotation management application used at Nurkamal to organize quotation records, provide staff access, and monitor quotation statuses.",
      solution: "Developed using PHP and MySQL with a Bootstrap interface for quotation creation and editing, status tracking, staff views, dashboard reporting, and email notifications.",
      features: [
        "Quotation creation and editing",
        "Quotation status tracking",
        "Staff-facing views",
        "Dashboard charts",
        "Email notifications"
      ],
      architecture: [
        { label: "Frontend", value: "Bootstrap, JavaScript" },
        { label: "Backend", value: "PHP" },
        { label: "Database", value: "MySQL" },
        { label: "Icons", value: "FontAwesome" }
      ],
      developmentStatus: "Internal Nurkamal system; no public deployment."
    },
    techStack: ["PHP", "MySQL", "Bootstrap", "JavaScript", "FontAwesome"],
    screenshots: [
      "/images/projects/quotes/quotes_1.webp",
      "/images/projects/quotes/quotes_2.webp",
      "/images/projects/quotes/quotes_3.webp",
      "/images/projects/quotes/quotes_4.webp",
      "/images/projects/quotes/quotes_5.webp"
    ],
    sourceCode: "https://github.com/Irrfan47/quotation-management-system",
    featured: false,
    seoTitle: "Quotation Management System — PHP & MySQL",
    seoDescription: "Internal quotation management app at Nurkamal built with PHP, MySQL, and Bootstrap for quotation editing, status tracking, charts, and email alerts.",
    schemaType: "WebApplication",
    relatedProjectIds: ["budget-management-system", "enterprise-management-system", "helpdesk-system"],
    lastModified: "2026-09-01"
  },
  {
    id: "web-app-vulnerability-scanner",
    name: "Web App Vulnerability Scanner",
    version: "v0.9.1",
    status: "FYP",
    company: {
      name: "Personal Project",
      logo: "/images/companies/personal-project.svg"
    },
    description: "University Final Year Project security scanner detecting SQLi, XSS, and server misconfigurations.",
    sections: {
      overview: "A web application security scanner developed as a university Final Year Project to identify common web security weaknesses through automated scanning techniques.",
      solution: "Developed using Python and Flask with Flask-SocketIO for real-time scan updates, implementing scanning modules for SQL injection, cross-site scripting, and server misconfigurations alongside SQLite scan history and remediation guidance.",
      features: [
        "SQL injection scanning",
        "Cross-site scripting detection",
        "Server misconfiguration scanning",
        "Real-time scan updates via Flask-SocketIO",
        "SQLite scan history and remediation guidance"
      ],
      architecture: [
        { label: "Backend", value: "Python, Flask" },
        { label: "Real-time", value: "Flask-SocketIO" },
        { label: "Database", value: "SQLite" },
        { label: "Frontend", value: "HTML, CSS, JavaScript" }
      ],
      developmentStatus: "Completed university Final Year Project; no public deployment."
    },
    techStack: ["Python", "Flask", "Flask-SocketIO", "SQLite", "HTML", "CSS", "JavaScript"],
    screenshots: [
      "/images/projects/wavs/WAVS_1.webp",
      "/images/projects/wavs/WAVS_2.webp",
      "/images/projects/wavs/WAVS_3.webp"
    ],
    sourceCode: "https://github.com/Irrfan47/Web-Application-Vulnerability-Scanner",
    featured: false,
    seoTitle: "Web App Vulnerability Scanner — Python & Flask",
    seoDescription: "University Final Year Project web scanner built with Python, Flask, and Flask-SocketIO to detect SQL injection, XSS, and server misconfigurations.",
    schemaType: "SoftwareApplication",
    relatedProjectIds: ["fleet-management-system", "enterprise-management-system", "personal-portfolio"],
    lastModified: "2026-09-01"
  },
  {
    id: "enterprise-management-system",
    name: "Enterprise Management System",
    version: "v1.2.0",
    status: "LIVE",
    company: {
      name: "Nurkamal",
      logo: "/images/companies/nurkamal_logo.webp",
      url: "https://nurkamal.com.my"
    },
    description: "Unified six-module enterprise management platform integrating tickets, staff, cards, quotations, vehicles, and stock.",
    sections: {
      overview: "A unified six-module enterprise management platform developed for Nurkamal, bringing six operational management modules together within a single web application.",
      solution: "Developed using PHP and MySQL with a Bootstrap 5 frontend, consolidating six operational modules alongside executive dashboards and data visualization.",
      features: [
        "Ticket management",
        "Staff management",
        "Cards and qualification management",
        "Quotation management",
        "Vehicle management",
        "Stock-level management",
        "Executive dashboards and Chart.js / DataTables views"
      ],
      architecture: [
        { label: "Backend", value: "PHP 7.4+/8.x" },
        { label: "Database", value: "MySQL / MariaDB" },
        { label: "Frontend", value: "Bootstrap 5, jQuery, DataTables, Chart.js" },
        { label: "Email", value: "PHPMailer" },
        { label: "Icons", value: "FontAwesome 6" }
      ],
      developmentStatus: "Publicly accessible live Nurkamal application at ems.nurkamal.com.my."
    },
    techStack: ["PHP", "MySQL", "Bootstrap 5", "jQuery", "DataTables", "Chart.js", "PHPMailer", "FontAwesome"],
    screenshots: [
      "/images/projects/ems/ems_1.webp",
      "/images/projects/ems/ems_2.webp",
      "/images/projects/ems/ems_3.webp",
      "/images/projects/ems/ems_4.webp",
      "/images/projects/ems/ems_5.webp",
      "/images/projects/ems/ems_6.webp"
    ],
    liveUrl: "https://ems.nurkamal.com.my/",
    featured: true,
    seoTitle: "Enterprise Management System — Six-Module Platform",
    seoDescription: "Unified six-module enterprise management platform for Nurkamal consolidating tickets, staff, cards, quotations, vehicles, and stock in PHP and MySQL.",
    schemaType: "WebApplication",
    relatedProjectIds: ["fleet-management-system", "helpdesk-system", "quotation-management-system"],
    lastModified: "2026-09-01"
  },
  {
    id: "personal-portfolio",
    name: "Personal Portfolio",
    version: "v2.0.26",
    status: "LIVE",
    company: {
      name: "Personal Project",
      logo: "/images/companies/personal-project.svg",
      url: "https://portfolio.xzett.me/"
    },
    description: "Nothing OS-inspired developer portfolio with custom React SSR prerendering on Cloudflare Workers.",
    sections: {
      overview: "A personal developer portfolio built around a Nothing OS-inspired monochrome visual identity, presenting development projects, experience, and contact links through a custom interactive interface.",
      solution: "Developed using React 18 and TypeScript, with custom SSR prerendering powered by Node.js, esbuild, and React's renderToString to generate static HTML, sitemaps, and JSON-LD at build time for search engine crawlability.",
      features: [
        "Nothing OS-inspired monochrome interface with custom spring-physics cursor and terminal boot sequence",
        "Build-time React SSR prerendering (prerender.mjs)",
        "Dynamic project metadata, sitemap generation, and JSON-LD structured data",
        "Gzip and Brotli pre-compressed static assets"
      ],
      architecture: [
        { label: "Frontend", value: "React 18, TypeScript, Tailwind CSS" },
        { label: "Animation", value: "Framer Motion" },
        { label: "Build & SSR", value: "Vite, esbuild, Node.js, React renderToString" },
        { label: "Hosting", value: "Cloudflare Workers Static Assets" }
      ],
      developmentStatus: "Live personal website at portfolio.xzett.me."
    },
    techStack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vite", "Cloudflare Workers"],
    screenshots: [
      "/images/projects/portfolio/portfolio1.webp",
      "/images/projects/portfolio/portfolio2.webp",
      "/images/projects/portfolio/portfolio3.webp",
      "/images/projects/portfolio/portfolio4.webp"
    ],
    sourceCode: "https://github.com/Irrfan47/portfolio",
    liveUrl: "https://portfolio.xzett.me/",
    featured: true,
    seoTitle: "Personal Portfolio — React SSR & Nothing OS Design",
    seoDescription: "Nothing OS-inspired developer portfolio built with React, TypeScript, Tailwind CSS, Framer Motion, and custom React SSR prerendering on Cloudflare Workers.",
    schemaType: "CreativeWork",
    relatedProjectIds: ["filmophia", "padetha-rusk", "web-app-vulnerability-scanner"],
    lastModified: "2026-09-01"
  },
  {
    id: "n8n-careers-job-monitor",
    name: "n8n Careers Job Monitor",
    version: "v1.0.0",
    status: "LIVE",
    company: {
      name: "Personal Project",
      logo: "/images/companies/personal-project.svg",
      url: "https://github.com/Irrfan47/n8n-careers-job-monitor"
    },
    description: "Automated n8n workflow and Telegram bot monitoring company careers pages, filtering target dev roles, and deduplicating digests via Data Tables.",
    sections: {
      overview: "An automated n8n workflow system that monitors multiple company careers pages on a daily schedule and on demand via Telegram commands (/run, /jobs), normalizing heterogeneous HTML and JSON feeds into one canonical schema and delivering HTML-formatted job digests.",
      solution: "Built as a unified 22-node n8n workflow combining a 09:00 daily schedule, manual trigger, and authorized Telegram bot intake over Cloudflare Tunnel. Uses built-in n8n Data Tables (Job Sources, Seen Jobs, Job Digests, Workflow Errors) for zero-credential persistence, trigger-aware branching for silent scheduled empty runs vs. instant Telegram replies, and a shared Error Trigger workflow for failure telemetry.",
      features: [
        "Config-driven multi-source scraping across SSR HTML and Next.js JSON APIs (ZeroSoft, Andersen, Fingent, Digital Gravity)",
        "Keyword-based role filtering (Frontend, Backend, Fullstack, React, TypeScript, PHP, Laravel)",
        "Stateful deduplication via Seen Jobs Data Table (rowNotExists keyed by sourceKey::jobUrl)",
        "On-demand Telegram bot commands (/run, /jobs) with chat authorization and HTTPS webhook",
        "Single-execution digest aggregation (executeOnce: true) with HTML escaping and 4096-char Telegram cap",
        "Two-layer error handling: 3x HTTP retry + per-source error branch and shared Error Trigger workflow"
      ],
      architecture: [
        { label: "Orchestration", value: "n8n Workflow Engine, Schedule & Telegram Triggers" },
        { label: "Parsing & Logic", value: "JavaScript (n8n Code Node), HTML/JSON Normalization, Luxon" },
        { label: "Storage", value: "n8n Data Tables (Job Sources, Seen Jobs, Job Digests, Workflow Errors)" },
        { label: "Notifications & Tunnel", value: "Telegram Bot API, Cloudflare Tunnel (HTTPS Webhook)" }
      ],
      developmentStatus: "Live personal automation running on self-hosted n8n with Cloudflare Tunnel; sanitized workflow JSONs published on GitHub."
    },
    techStack: ["n8n", "JavaScript", "Telegram Bot API", "REST API", "Cloudflare Tunnel"],
    screenshots: [
      "/images/projects/n8n-careers-monitor/n8n_careers_1.jpg"
    ],
    sourceCode: "https://github.com/Irrfan47/n8n-careers-job-monitor",
    featured: true,
    seoTitle: "n8n Careers Job Monitor — Automated Job & Telegram Bot",
    seoDescription: "Automated n8n workflow and Telegram bot monitoring company careers pages, normalizing HTML and JSON feeds, deduplicating via Data Tables, and sending daily job digests.",
    schemaType: "SoftwareApplication",
    relatedProjectIds: ["personal-portfolio", "web-app-vulnerability-scanner", "kkbda-library-system"],
    lastModified: "2026-12-22"
  }
];
