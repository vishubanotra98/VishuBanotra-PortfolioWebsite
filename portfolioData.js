window.portfolioData = {
  profile: {
    name: "Vishu Vishal Banotra",
    title: "Full-stack Developer",
    email: "banotravishu89@gmail.com",
    github: "https://github.com/vishubanotra98",
    linkedin: "https://linkedin.com/in/vishu-vishal-banotra-107828160",
  },
  skills: [
    {
      title: "Languages",
      icon: "code-2",
      items: ["JavaScript", "TypeScript", "SQL", "HTML5", "CSS3"],
    },
    {
      title: "Frontend",
      icon: "layout-dashboard",
      items: [
        "React",
        "Next.js",
        "Redux Toolkit",
        "React Router",
        "Tailwind CSS",
        "Material UI",
        "SASS",
      ],
    },
    {
      title: "Backend",
      icon: "server",
      items: [
        "Node.js",
        "Express.js",
        "JWT",
        "Google OAuth 2.0",
        "REST APIs",
        "WebSockets",
      ],
    },
    {
      title: "Database",
      icon: "database",
      items: [
        "PostgreSQL",
        "MongoDB",
        "Prisma ORM",
        "Mongoose",
        "Redis",
        "BullMQ",
      ],
    },
    {
      title: "Tools",
      icon: "terminal",
      items: ["Git", "GitHub", "Docker", "Postman"],
    },
  ],
  experience: [
    {
      period: "Jul 2024 – Nov 2025",
      role: "Software Developer",
      company: "Vodex.ai • Bangalore",
      bullets: [
        "Designed and developed the complete UI/UX flow for an AI-powered calling workflow builder from scratch using ReactFlow v11, supporting production workflows with 80+ nodes.",

        "Engineered the workflow editor using ReactFlow v11 and Redux Toolkit, implementing configurable node creation, dynamic node insertion and reconnection, and synchronized node/edge state management.",

        "Implemented a hybrid RSA–AES encryption layer to secure API communication by combining asymmetric key exchange with symmetric encryption.",

        "Rebuilt the legacy application UI using React.js and Material UI (MUI), translating Figma designs into reusable, responsive components and establishing consistent UI patterns across the platform.",

        "Reduced the initial page load time from 3 seconds to under 2 seconds while improving Largest Contentful Paint (LCP) through optimizations to page initialization, rendering, and asset loading.",

        "Worked closely with backend engineers to define API contracts and data flows, integrate frontend functionality with backend services, and troubleshoot cross-layer issues.",
      ],
      stack: [
        "React.Js",
        "Next.Js",
        "Node.Js",
        "TypeScript",
        "Redux Toolkit",
        "ReactFlow",
        "Material UI",
        "REST APIs",
      ],
    },
  ],
  projects: [
    {
      name: "Subtend",
      type: "Personal Project",
      year: "2026 - Ongoing",
      description:
        "A full-stack team collaboration platform built around workspaces, teams, projects and issues, designed to give teams a simple place to organize work and track everything happening around it.",
      highlights: [
        "Built a workspace, team, project, issue structure with role-based access control, custom status workflows.",
        "Built a complete authentication system with short lived JWT access tokens, rotating refresh tokens, HTTP-only cookies and custom Google OAuth 2.0.",
        "Implemented workspace invitations and OTP verification with Resend, Redis and BullMQ, moving email delivery into background workers.",
        "Built an issue attention system that identifies issues needing attention based on blockers, overdue dates, priority, staleness and assignment state.",
        "Built workspace activity tracking with before/after snapshots for issue changes, making it possible to see how an issue has changed over time.",
        "Integrated WebSockets into the Issues page to enable real-time issue updates across connected users.",
        "Implemented a complete deletion lifecycle for teams and projects with soft deletion, Trash based recovery, restoration and scheduled permanent deletion through background jobs.",
        "Integrated GitHub at the project level with repository connections and webhooks, tracking commits pushed to main and merged pull requests and linking them to issues through ticket numbers.",
        "Built the backend with PostgreSQL, Prisma and Express.js, with authorization enforced across workspace, team, project and issue boundaries.",
      ],
      stack: [
        "Tailwind CSS",
        "Next.js",
        "TypeScript",
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "Prisma ORM",
        "Redis",
        "BullMQ",
        "WebSockets",
      ],
      liveUrl: "https://subtend.vishubanotra.xyz/",
      repositories: {
        frontend: "https://github.com/vishubanotra98/subtend-web",
        backend: "https://github.com/vishubanotra98/subtend-api",
      },
    },
    {
      name: "ApplyAI",
      type: "Personal Project",
      year: "2026 - Ongoing",
      description:
        "A local-first Chrome extension that helps simplify job applications by tailoring LaTeX resumes to job descriptions and finding publicly available recruiter information.",
      highlights: [
        "Built an AI-powered resume tailoring workflow that analyzes job descriptions and adapts a master LaTeX resume to relevant job requirements.",
        "Implemented structured resume editing to rewrite, emphasize, reorder and remove content while keeping user-provided experience and skills as the source of truth.",
        "Built a recruiter discovery feature that searches public sources for recruiter profiles and only returns email addresses explicitly published online.",
        "Developed a Chrome extension with a floating widget and Side Panel for accessing resume tailoring and recruiter discovery features directly from job posting websites.",
        "Built an Express.js backend with separate APIs for job-description analysis, resume tailoring, recruiter discovery and LaTeX processing.",
        "Kept the Gemini API key isolated on the backend while using Chrome local storage for user profile details, resume facts and LaTeX templates.",
      ],
      stack: [
        "React",
        "TypeScript",
        "Node.js",
        "Express.js",
        "Google Gemini API",
        "Chrome Extensions API",
        "LaTeX",
      ],
      liveUrl: "",
      repositories: {
        repo: "https://github.com/vishubanotra98/ApplyAI",
      },
    },
    {
      name: "The Cake Shop",
      type: "Personal Project",
      year: "2023",
      description:
        "A MERN-based e-commerce application with product management, secure authentication and online payment integration.",
      highlights: [
        "Integrated Razorpay to support secure online payments.",
        "Implemented JWT authentication and role-based access control for users and administrators.",
        "Built REST APIs using Express.js and MongoDB with a responsive React frontend powered by Redux.",
      ],
      stack: [
        "React",
        "Redux",
        "Node.js",
        "Express.js",
        "MongoDB",
        "JWT",
        "Razorpay API",
      ],
      liveUrl: "https://thecakeshopp.vercel.app/",
      repositories: {
        frontend: "https://github.com/vishubanotra98/TheCakeShop",
        backend: "https://github.com/vishubanotra98/cakeShop-restApi",
      },
    },
  ],
};
