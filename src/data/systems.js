export const SYSTEMS_BUILD_DATA = {
  heading: "WHAT I ACTUALLY BUILD",
  subheading: "An end-to-end system layer architecture connecting user interactions, API logic, permissions, and database persistence.",
  
  layers: [
    {
      id: "user",
      num: 1,
      name: "USER",
      title: "USER INTERFACE LAYER",
      role: "Client Interface",
      tech: "React UI & Role Views",
      color: "#00E5FF",
      description: "End-user interaction layer handling role-based views, interactive dashboards, forms, and client states.",
      details: "End-user interaction layer handling role-based views, interactive dashboards, forms, and client states.",
      personas: ["recruiter", "developer", "client", "all"]
    },
    {
      id: "reactui",
      num: 2,
      name: "React UI",
      title: "REACT PRESENTATION",
      role: "Frontend Presentation",
      tech: "React, Hooks, State Management",
      color: "#00E5FF",
      description: "Component architecture built with React, HTML, CSS, JavaScript, responsive layouts, and state management.",
      details: "Component architecture built with React, HTML, CSS, JavaScript, responsive layouts, and state management.",
      personas: ["recruiter", "developer", "client", "all"]
    },
    {
      id: "reactadmin",
      num: 3,
      name: "React Admin",
      title: "REACT ADMIN CONSOLE",
      role: "Admin Console & Views",
      tech: "React Admin, Resource Tables",
      color: "#4D7CFE",
      description: "Data-dense administrative tables, resource managers, filter bars, and operational dashboards.",
      details: "Data-dense administrative tables, resource managers, filter bars, and operational dashboards.",
      personas: ["developer", "client", "all"]
    },
    {
      id: "restapi",
      num: 4,
      name: "REST API",
      title: "BACKEND REST APIs",
      role: "Backend Communication",
      tech: "Python, FastAPI, Django, JSON",
      color: "#00FF9C",
      description: "RESTful HTTP endpoints engineered with Python (FastAPI / Django) defining request/response JSON schemas.",
      details: "RESTful HTTP endpoints engineered with Python (FastAPI / Django) defining request/response JSON schemas.",
      personas: ["recruiter", "developer", "client", "all"]
    },
    {
      id: "rbac",
      num: 5,
      name: "Authentication & RBAC",
      title: "AUTH, RBAC & SECURITY",
      role: "Security & Access",
      tech: "JWT, RBAC, SSO, Permissions",
      color: "#4D7CFE",
      description: "Role-Based Access Control (RBAC), Single Sign-On (SSO), JWT session tokens, and route permissions.",
      details: "Role-Based Access Control (RBAC), Single Sign-On (SSO), JWT session tokens, and route permissions.",
      personas: ["recruiter", "developer", "client", "all"]
    },
    {
      id: "logic",
      num: 6,
      name: "Business Logic",
      title: "CORE BUSINESS LOGIC",
      role: "Core Application Rules",
      tech: "Python Logic & Workflows",
      color: "#7C3AED",
      description: "Multi-organization data isolation rules, exam grading engines, certificate issuance triggers, and goal calculations.",
      details: "Multi-organization data isolation rules, exam grading engines, certificate issuance triggers, and goal calculations.",
      personas: ["developer", "client", "all"]
    },
    {
      id: "postgres",
      num: 7,
      name: "PostgreSQL / MySQL",
      title: "DATABASE PERSISTENCE",
      role: "Database Storage",
      tech: "PostgreSQL, MySQL, SQL Schemas",
      color: "#00FF9C",
      description: "Relational database tables, primary/foreign keys, indexed SQL queries, and multi-tenant data structures.",
      details: "Relational database tables, primary/foreign keys, indexed SQL queries, and multi-tenant data structures.",
      personas: ["recruiter", "developer", "client", "all"]
    },
    {
      id: "data",
      num: 8,
      name: "DATA",
      title: "PERSISTENT SYSTEM DATA",
      role: "Persistent State",
      tech: "Encrypted Records & Audit Logs",
      color: "#FFB84D",
      description: "Encrypted records, user profiles, exam submissions, certifications, deals, and organizational OKR progress.",
      details: "Encrypted records, user profiles, exam submissions, certifications, deals, and organizational OKR progress.",
      personas: ["developer", "client", "all"]
    }
  ],

  proofOfWork: [
    {
      id: "pow-rbac",
      title: "ROLE-BASED ACCESS CONTROL (RBAC)",
      knowledge: "Role-based authorization & permission matrices",
      experience: "Implemented RBAC in MyLearn, CRM & OKR platforms",
      system: "User → Role → Permission → Resource",
      outcome: "Controlled access across application features & multi-org environments",
      personas: ["recruiter", "developer", "client", "all"]
    },
    {
      id: "pow-multiorg",
      title: "MULTI-ORGANIZATION ARCHITECTURE",
      knowledge: "Tenant isolation & organization-specific workflows",
      experience: "Built multi-tenant boundaries for CRM & OKR platforms",
      system: "Organization A ↔ Core System ↔ Organization B",
      outcome: "Strict data separation & tenant-isolated user permissions",
      personas: ["recruiter", "developer", "client", "all"]
    },
    {
      id: "pow-exams",
      title: "EXAM & CERTIFICATION WORKFLOWS",
      knowledge: "Automated exam participation & qualification rules",
      experience: "Contributed to examination and certification engine in MyLearn",
      system: "Exam Participation → Result Evaluation → Automated Certification",
      outcome: "Secure exam tracking and automated result-based certificate issuance",
      personas: ["recruiter", "client", "all"]
    },
    {
      id: "pow-okr",
      title: "GOAL HIERARCHY & MEASURABLE OUTCOMES",
      knowledge: "Organizational goal trees & objective progress tracking",
      experience: "Engineered objective & Key Result tracking models in OKR",
      system: "Company Goal → Department Objective → Individual Key Result",
      outcome: "Clear alignment between corporate strategy and measurable team progress",
      personas: ["recruiter", "developer", "client", "all"]
    }
  ]
};
