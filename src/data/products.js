export const PRODUCTS_DATA = [
  {
    id: "mylearn",
    title: "MyLearn",
    subtitle: "Learning, Examinations & Certification Platform",
    type: "Company Product",
    statusBadge: "PRODUCTION SYSTEM",
    tagline: "A learning and assessment platform where different user roles interact with learning content, examinations, certifications, user management, and access control.",
    concept3D: "Digital Learning Core",
    icon: "GraduationCap",
    color: "#00D9FF",
    secondaryColor: "#2563EB",
    architectureFlow: ["React UI", "React Admin", "REST API", "Auth / SSO", "RBAC", "Business Logic", "PostgreSQL"],
    contributions: [
      {
        title: "RBAC (Role-Based Access Control)",
        description: "Implemented role-based access control to enforce precise user permissions across learners, instructors, and administrators."
      },
      {
        title: "Authentication & Authorization",
        description: "Built secure authentication and authorization flows ensuring users safely access designated platform features."
      },
      {
        title: "SSO (Single Sign-On)",
        description: "Integrated Single Sign-On flows to provide a unified authentication experience across platform modules."
      },
      {
        title: "Exam Portal & Workflows",
        description: "Contributed to examination workflows, participation tracking, timer enforcement, and result calculations."
      },
      {
        title: "Certification Engine",
        description: "Built automated certification assignment functionality based on examination results and passing criteria."
      },
      {
        title: "User Guides & Feedback System",
        description: "Worked on user-facing onboarding guides and feedback workflows to improve overall platform usability."
      }
    ],
    techTags: ["React", "React Admin", "Python", "FastAPI", "PostgreSQL", "RBAC", "SSO", "Authentication", "Authorization", "REST APIs"],
    items3D: ["📚 Learning", "📝 Exams", "🏆 Certifications", "🔐 RBAC", "👤 Users"],
    personas: ["recruiter", "developer", "client", "all"]
  },
  {
    id: "crm",
    title: "CRM Platform",
    subtitle: "Built Around Multi-Organization Architecture",
    type: "Company Product",
    statusBadge: "PRODUCTION SYSTEM",
    tagline: "A multi-organization CRM platform designed to manage organization-specific workflows, tenant isolation, and business data.",
    concept3D: "Multi-Organization System Core",
    icon: "Building2",
    color: "#2563EB",
    secondaryColor: "#7C3AED",
    coreChallenge: "How do you build a system where multiple organizations operate on the same platform while keeping their data and workflows strictly isolated?",
    narrative: "Building the CRM highlighted that business software is defined by its underlying architecture—organization boundaries, permissions, and data integrity matter just as much as the UI.",
    architectureFlow: ["Organization Portal", "React UI", "REST API", "Tenant Isolation", "Role Management", "Business Logic", "PostgreSQL"],
    contributions: [
      {
        title: "Multi-Organization Workflows",
        description: "Contributed to multi-organization data boundary logic ensuring complete tenant data isolation."
      },
      {
        title: "Role & Permission Management",
        description: "Worked on role-based access control, organization admin permissions, and authorization layers."
      },
      {
        title: "Business Logic & APIs",
        description: "Developed frontend management screens and backend API integrations across React and Python."
      }
    ],
    techTags: ["Multi-Organization Workflows", "Authentication", "Authorization", "Role Management", "React", "Python", "APIs", "SQL", "PostgreSQL"],
    items3D: ["🏢 Org A", "⚙️ Core System", "🏭 Org B", "🔒 Workflow Boundaries"],
    personas: ["recruiter", "developer", "client", "all"]
  },
  {
    id: "okr",
    title: "OKR System",
    subtitle: "Turning Goals Into a System",
    type: "Company Product",
    statusBadge: "PRODUCTION SYSTEM",
    tagline: "An organizational goal-management platform focused on company goals, team objectives, measurable key results, and progress tracking.",
    concept3D: "Goal Hierarchy Core",
    icon: "Target",
    color: "#7C3AED",
    secondaryColor: "#00D9FF",
    narrative: "Building the OKR system provided hands-on experience in modeling complex hierarchical data structures—connecting organization goals down to team key results consistently.",
    architectureFlow: ["Goal Dashboard", "React UI", "REST API", "Auth / RBAC", "Hierarchy Logic", "PostgreSQL"],
    contributions: [
      {
        title: "Goal & Objective Hierarchy",
        description: "Worked on relational data models connecting Company Goals → Objectives → Measurable Key Results."
      },
      {
        title: "User & Role Integration",
        description: "Integrated role permissions ensuring organization managers and team members view relevant goal progress."
      },
      {
        title: "Frontend & API Interactivity",
        description: "Built reactive components for creating objectives, updating key results, and tracking completion status."
      }
    ],
    techTags: ["React", "React Admin", "Python", "APIs", "SQL", "PostgreSQL", "Authentication", "Authorization", "Multi-Organization Workflows"],
    items3D: ["🎯 Company Goal", "📌 Objective", "📊 Key Result", "🏢 Organization"],
    personas: ["recruiter", "developer", "client", "all"]
  }
];
