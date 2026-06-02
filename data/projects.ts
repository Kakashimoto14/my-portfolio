export type ProjectStatus =
  | "Live full-stack system"
  | "Functional system with ongoing feature improvements"
  | "Project preview";

export type ProjectVisualType = "screenshot" | "workflow" | "concept";

export type Project = {
  slug: string;
  name: string;
  type: string;
  status: ProjectStatus;
  businessValue: string;
  problem: string;
  solution: string;
  verifiedFeatures: string[];
  techStack: string[];
  myRole: string;
  improvementFocus?: string;
  liveUrl?: string;
  githubUrl?: string;
  visualType: ProjectVisualType;
  visualTheme: "comport" | "dcart" | "cafe-pos" | "catering";
  screenshotPath?: string;
  workflowSteps: string[];
  evidenceNotes: string;
  accent: string;
};

export const projects: Project[] = [
  {
    slug: "comport-computer-laboratory-reservation-system",
    name: "ComPort - Computer Laboratory Reservation System",
    type: "Reservation System / School Portal",
    status: "Live full-stack system",
    businessValue:
      "Helps organize computer laboratory reservations, schedules, and reservation records for school workflows.",
    problem:
      "Manual laboratory reservation processes can lead to unclear availability, scheduling conflicts, and difficult record tracking.",
    solution:
      "A role-based reservation portal that supports student reservation requests, schedule management, user access, notifications, reports, and AI-assisted support where available.",
    verifiedFeatures: [
      "Role-based access",
      "Reservation workflow",
      "Schedule and laboratory management",
      "Admin, staff, and student portal features",
      "Authentication",
      "Notifications",
      "Reports",
      "ComPort AI assistant",
    ],
    techStack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Supabase",
      "Tailwind CSS",
    ],
    myRole: "Full-stack developer",
    improvementFocus: "Security and ComPort AI improvements",
    liveUrl: "https://comlabreservation.app",
    githubUrl: "https://github.com/Kakashimoto14/comlab-reservation-system",
    visualType: "screenshot",
    visualTheme: "comport",
    screenshotPath: "/projects/comport-dashboard.png",
    workflowSteps: [
      "Student request",
      "Schedule check",
      "Staff and admin review",
      "Reservation record",
    ],
    evidenceNotes:
      "Live link and repository were referenced in the brief. The portfolio copy is limited to the verified scope provided for this refresh.",
    accent: "125, 211, 252",
  },
  {
    slug: "dcart-grocery-ecommerce-management-system",
    name: "D'Cart - Grocery E-Commerce and Management System",
    type: "E-Commerce / Grocery Management System",
    status: "Live full-stack system",
    businessValue:
      "Supports local grocery ordering, delivery coordination, inventory management, and order monitoring for a specific service area.",
    problem:
      "Local grocery stores need an organized way to manage online orders, product availability, inventory, and delivery limitations.",
    solution:
      "A full-stack e-commerce management system designed for Decolores Grocery Store with ordering, inventory, order monitoring, and strict Rodriguez, Rizal delivery validation.",
    verifiedFeatures: [
      "Product catalog",
      "Cart and checkout",
      "Rodriguez, Rizal delivery-area validation",
      "Order monitoring",
      "Inventory management",
      "Admin and product management",
      "Customer ordering workflow",
    ],
    techStack: [
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Tailwind CSS",
      "JWT Auth",
    ],
    myRole: "Full-stack developer",
    improvementFocus: "Robustness and order process improvements",
    liveUrl: "https://d-cartt.vercel.app/",
    githubUrl: "https://github.com/Kakashimoto14/D-CART",
    visualType: "screenshot",
    visualTheme: "dcart",
    screenshotPath: "/projects/dcart-dashboard.png",
    workflowSteps: [
      "Browse products",
      "Cart",
      "Address check",
      "Order monitoring",
    ],
    evidenceNotes:
      "A local project screenshot is available in this portfolio repository and is used for the homepage preview.",
    accent: "96, 165, 250",
  },
  {
    slug: "cafe-pos-web-based-point-of-sale-system",
    name: "Cafe POS - Web-Based Point-of-Sale System",
    type: "POS / Inventory / Reporting System",
    status: "Functional system with ongoing feature improvements",
    businessValue:
      "Helps cafe staff process orders, manage catalog items, handle receipts, and monitor sales or inventory-related workflows.",
    problem:
      "Cafes need a simple system to process orders, manage products, generate receipts, and track sales or inventory activity.",
    solution:
      "A web-based POS system with order processing, catalog management, inventory-linked recipes where available, receipt handling, reporting, and staff access control.",
    verifiedFeatures: [
      "POS order flow",
      "Product and catalog management",
      "Receipt handling",
      "Reporting",
      "Staff access control",
      "Inventory-linked recipes where available",
    ],
    techStack: [
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Tailwind CSS",
      "Zustand",
      "React Query",
    ],
    myRole: "Full-stack developer",
    improvementFocus: "Completing and polishing remaining features",
    liveUrl: "https://cozy-cafe-pos.vercel.app/",
    githubUrl: "https://github.com/Kakashimoto14/cafe-pos",
    visualType: "screenshot",
    visualTheme: "cafe-pos",
    screenshotPath: "/projects/cafe-pos.png",
    workflowSteps: [
      "Create order",
      "Receipt",
      "Inventory",
      "Reports",
    ],
    evidenceNotes:
      "A local project screenshot is available in this portfolio repository and is used for the homepage preview.",
    accent: "56, 189, 248",
  },
  {
    slug: "business-website-catering-service",
    name: "Business Website - Catering Service Website",
    type: "Business Website / SEO-Ready Website",
    status: "Project preview",
    businessValue:
      "Helps a local business present services, packages, photos, and contact details online.",
    problem:
      "Small businesses need a professional website to showcase services and make it easier for customers to contact them.",
    solution:
      "A responsive business website structure with service sections, contact areas, and basic SEO setup.",
    verifiedFeatures: [
      "Responsive layout",
      "Services and packages section",
      "Contact information",
      "Basic SEO structure",
    ],
    techStack: [
      "React",
      "Responsive Design",
      "Business Website",
      "SEO Setup",
      "Vercel",
    ],
    myRole: "Frontend and business website developer",
    improvementFocus:
      "Replace the workflow preview with real client visuals or a confirmed live link when they are available.",
    visualType: "concept",
    visualTheme: "catering",
    workflowSteps: [
      "Homepage",
      "Services",
      "Contact",
      "SEO setup",
    ],
    evidenceNotes:
      "This stays labeled as a project preview because no public repository or local screenshot was supplied in this workspace.",
    accent: "167, 243, 208",
  },
];
