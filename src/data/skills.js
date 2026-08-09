export const SKILLS_DATA = {
  heading: "TECHNICAL SKILL CONSTELLATION",
  subheading: "An interactive full-stack technology graph. Hover any node to illuminate architectural dependencies across frontend, backend, databases, security, and developer tooling.",
  
  categories: [
    { id: "frontend", name: "Frontend Engineering", color: "#00F5FF" },
    { id: "backend", name: "Backend Architecture", color: "#9B5CFF" },
    { id: "databases", name: "Database Persistence", color: "#00FF9C" },
    { id: "architecture", name: "Security & Auth", color: "#FFB84D" },
    { id: "tools", name: "Developer Tooling", color: "#00A3FF" }
  ],

  nodes: [
    // FRONTEND CLUSTER (#00F5FF Neon Cyan)
    {
      id: "react",
      name: "React",
      category: "Frontend",
      priority: "core",
      color: "#00F5FF",
      size: 1.35,
      geometry: "icosahedron",
      position: [-3.6, 1.8, 1.2],
      related: ["javascript", "reactadmin", "tailwind", "apis", "fastapi"],
      description: "Component architecture, React Hooks, virtual DOM, custom state management & high-performance R3F 3D integration.",
      personas: ["recruiter", "developer", "client", "all"]
    },
    {
      id: "javascript",
      name: "JavaScript",
      category: "Frontend",
      priority: "core",
      color: "#00F5FF",
      size: 1.25,
      geometry: "icosahedron",
      position: [-5.2, 0.4, 0.4],
      related: ["react", "htmlcss", "apis", "vite"],
      description: "Modern ES6+ syntax, asynchronous promises, DOM manipulation, functional paradigms, and Web APIs.",
      personas: ["developer", "client", "all"]
    },
    {
      id: "tailwind",
      name: "Tailwind CSS",
      category: "Frontend",
      priority: "supporting",
      color: "#00F5FF",
      size: 0.9,
      geometry: "octahedron",
      position: [-2.8, 3.0, 0.2],
      related: ["react", "htmlcss"],
      description: "Utility-first CSS, custom design tokens, glassmorphism, responsive grid layouts & dark mode themes.",
      personas: ["developer", "all"]
    },
    {
      id: "reactadmin",
      name: "React Admin",
      category: "Frontend",
      priority: "supporting",
      color: "#00F5FF",
      size: 0.95,
      geometry: "octahedron",
      position: [-5.4, 2.2, -1.0],
      related: ["react", "apis", "rbac"],
      description: "Data-dense administrative tables, resource management consoles, search filters, and operational dashboards.",
      personas: ["recruiter", "developer", "client", "all"]
    },
    {
      id: "htmlcss",
      name: "HTML5 & CSS3",
      category: "Frontend",
      priority: "secondary",
      color: "#00F5FF",
      size: 0.75,
      geometry: "dodecahedron",
      position: [-4.0, -1.2, 1.5],
      related: ["javascript", "tailwind", "react"],
      description: "Semantic HTML5 structure, CSS Grid/Flexbox layouts, keyframe animations, and cross-browser accessibility.",
      personas: ["developer", "all"]
    },

    // BACKEND CLUSTER (#9B5CFF Electric Purple)
    {
      id: "python",
      name: "Python",
      category: "Backend",
      priority: "core",
      color: "#9B5CFF",
      size: 1.35,
      geometry: "icosahedron",
      position: [3.6, 1.8, 1.2],
      related: ["fastapi", "django", "postgresql", "apis"],
      description: "Object-oriented backend development, data processing, REST API engines, and server-side business logic.",
      personas: ["recruiter", "developer", "client", "all"]
    },
    {
      id: "fastapi",
      name: "FastAPI",
      category: "Backend",
      priority: "core",
      color: "#9B5CFF",
      size: 1.30,
      geometry: "icosahedron",
      position: [5.2, 0.4, 0.4],
      related: ["python", "apis", "auth", "postgresql"],
      description: "Asynchronous Python web framework, OpenAPI schema generation, Pydantic type validation, and high-concurrency endpoints.",
      personas: ["developer", "client", "all"]
    },
    {
      id: "django",
      name: "Django",
      category: "Backend",
      priority: "supporting",
      color: "#9B5CFF",
      size: 0.95,
      geometry: "octahedron",
      position: [2.8, 3.0, 0.2],
      related: ["python", "apis", "postgresql", "rbac"],
      description: "Full-featured Python backend framework, ORM models, migration management, and admin interface integration.",
      personas: ["developer", "all"]
    },
    {
      id: "apis",
      name: "REST APIs",
      category: "Backend",
      priority: "supporting",
      color: "#9B5CFF",
      size: 1.0,
      geometry: "octahedron",
      position: [5.4, 2.2, -1.0],
      related: ["fastapi", "django", "react", "python", "auth"],
      description: "RESTful HTTP endpoint design, JSON payload validation, status code conventions, and API client integration.",
      personas: ["recruiter", "developer", "client", "all"]
    },

    // DATABASE CLUSTER (#00FF9C Matrix Green)
    {
      id: "postgresql",
      name: "PostgreSQL",
      category: "Databases",
      priority: "core",
      color: "#00FF9C",
      size: 1.35,
      geometry: "icosahedron",
      position: [3.8, -1.8, 0.8],
      related: ["sql", "dbms", "fastapi", "django"],
      description: "Enterprise relational database persistence, complex SQL queries, index optimization, and multi-tenant schemas.",
      personas: ["recruiter", "developer", "client", "all"]
    },
    {
      id: "sql",
      name: "SQL",
      category: "Databases",
      priority: "supporting",
      color: "#00FF9C",
      size: 0.95,
      geometry: "octahedron",
      position: [5.2, -2.6, -0.8],
      related: ["postgresql", "mysql", "dbms"],
      description: "Relational database querying, multi-table JOINs, aggregation pipelines, transaction safety, and schema design.",
      personas: ["developer", "all"]
    },
    {
      id: "mysql",
      name: "MySQL",
      category: "Databases",
      priority: "secondary",
      color: "#00FF9C",
      size: 0.75,
      geometry: "dodecahedron",
      position: [2.2, -3.2, -1.2],
      related: ["sql", "dbms"],
      description: "Relational database storage, InnoDB engine, index tuning, and database administration.",
      personas: ["developer", "all"]
    },
    {
      id: "dbms",
      name: "DBMS",
      category: "Databases",
      priority: "secondary",
      color: "#00FF9C",
      size: 0.7,
      geometry: "dodecahedron",
      position: [4.6, -0.8, -2.0],
      related: ["sql", "postgresql", "mysql"],
      description: "Database Management Systems fundamentals, ACID compliance, entity-relationship modeling, and data integrity.",
      personas: ["developer", "all"]
    },

    // SECURITY & AUTH CLUSTER (#FFB84D Amber Gold)
    {
      id: "auth",
      name: "Authentication",
      category: "Architecture & Auth",
      priority: "core",
      color: "#FFB84D",
      size: 1.25,
      geometry: "icosahedron",
      position: [-3.8, -1.8, 0.8],
      related: ["rbac", "sso", "apis", "fastapi"],
      description: "JWT session tokens, password hashing, bearer auth headers, OAuth protocols, and session lifecycle management.",
      personas: ["recruiter", "developer", "client", "all"]
    },
    {
      id: "rbac",
      name: "RBAC",
      category: "Architecture & Auth",
      priority: "supporting",
      color: "#FFB84D",
      size: 0.95,
      geometry: "octahedron",
      position: [-5.2, -2.6, -0.8],
      related: ["auth", "sso", "reactadmin"],
      description: "Role-Based Access Control matrix design, resource permission guards, and multi-tenant access boundaries.",
      personas: ["recruiter", "developer", "client", "all"]
    },
    {
      id: "sso",
      name: "Single Sign-On (SSO)",
      category: "Architecture & Auth",
      priority: "secondary",
      color: "#FFB84D",
      size: 0.75,
      geometry: "dodecahedron",
      position: [-2.2, -3.2, -1.2],
      related: ["auth", "rbac"],
      description: "Centralized identity provider integration, SSO workflows, and cross-platform authentication tokens.",
      personas: ["developer", "client", "all"]
    },

    // TOOLS & DEVOPS CLUSTER (#00A3FF Electric Blue)
    {
      id: "git",
      name: "Git & GitHub",
      category: "Tools",
      priority: "supporting",
      color: "#00A3FF",
      size: 0.9,
      geometry: "octahedron",
      position: [0, 3.2, -1.8],
      related: ["react", "python", "vite"],
      description: "Version control workflows, feature branching, pull request reviews, merge resolution, and repository management.",
      personas: ["recruiter", "developer", "client", "all"]
    },
    {
      id: "vite",
      name: "Vite",
      category: "Tools",
      priority: "secondary",
      color: "#00A3FF",
      size: 0.75,
      geometry: "dodecahedron",
      position: [1.8, 3.8, -2.5],
      related: ["react", "javascript", "git"],
      description: "Next-gen frontend build tooling, HMR dev server, Rollup bundling, and environment variable configuration.",
      personas: ["developer", "all"]
    },
    {
      id: "postman",
      name: "Postman",
      category: "Tools",
      priority: "secondary",
      color: "#00A3FF",
      size: 0.75,
      geometry: "dodecahedron",
      position: [-1.8, 3.8, -2.5],
      related: ["apis", "fastapi", "django"],
      description: "API testing collections, environment variable sets, request payload validation, and endpoint debugging.",
      personas: ["developer", "all"]
    }
  ]
};
