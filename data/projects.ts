export type ProjectStatus =
  | "Live full-stack system"
  | "Functional system with ongoing feature improvements"
  | "Project preview";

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
  visualType: "workflow" | "screenshot" | "concept";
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
      "A role-based reservation portal that supports student reservation requests, schedule management, user access, notifications, reports, and AI-assisted support.",
    verifiedFeatures: [
      "Role-based access for admin, laboratory staff, and students",
      "Student reservation workflow",
      "Schedule and laboratory management",
      "Admin, staff, and student portal pages",
      "Authentication with email verification",
      "Notifications and live notification stream",
      "Reports and CSV export",
      "Authenticated ComPort reservation assistant",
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
    improvementFocus: "Security hardening and ComPort AI improvements",
    liveUrl: "https://comlabreservation.app",
    githubUrl: "https://github.com/Kakashimoto14/comlab-reservation-system",
    visualType: "workflow",
    visualTheme: "comport",
    screenshotPath: "/projects/comport-dashboard.png",
    workflowSteps: ["Student request", "Schedule check", "Staff/admin review", "Reservation record"],
    evidenceNotes:
      "Verified from README plus frontend pages, backend routes, services, validations, and Prisma schema in the repository audit.",
    accent: "56, 189, 248",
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
      "Cart creation and updates",
      "Checkout from cart contents",
      "Rodriguez, Rizal delivery-area validation",
      "Order history and order tracking",
      "Inventory and stock visibility",
      "Admin product and order management",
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
      "Socket.IO",
    ],
    myRole: "Full-stack developer",
    improvementFocus: "Robustness and order process improvements",
    liveUrl: "https://d-cartt.vercel.app/",
    githubUrl: "https://github.com/Kakashimoto14/D-CART",
    visualType: "workflow",
    visualTheme: "dcart",
    screenshotPath: "/projects/dcart-dashboard.png",
    workflowSteps: ["Browse products", "Cart", "Rodriguez address check", "Order monitoring"],
    evidenceNotes:
      "Verified from README plus frontend pages, API clients, backend routes, services, and Prisma schema in the repository audit.",
    accent: "34, 197, 94",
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
      "A web-based POS system with order processing, catalog management, inventory-linked recipes, receipt handling, reporting, and staff access control.",
    verifiedFeatures: [
      "POS order flow",
      "Product and category management",
      "Receipt handling and receipt page",
      "Sales reporting",
      "Staff access control",
      "Inventory, recipes, stock movement, and add-ons",
    ],
    techStack: [
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Tailwind CSS",
      "Zustand",
      "React Query",
      "Edge Functions",
    ],
    myRole: "Full-stack developer",
    improvementFocus: "Completing and polishing remaining features",
    liveUrl: "https://cozy-cafe-pos.vercel.app/",
    githubUrl: "https://github.com/Kakashimoto14/cafe-pos",
    visualType: "workflow",
    visualTheme: "cafe-pos",
    screenshotPath: "/projects/cafe-pos.png",
    workflowSteps: ["Create order", "Generate receipt", "Update inventory", "View reports"],
    evidenceNotes:
      "Verified from README plus active frontend pages, Supabase data-access code, migrations, and Edge Function references in the repository audit.",
    accent: "14, 165, 233",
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
      "A responsive business website structure with service sections, gallery/contact areas, and basic SEO setup.",
    verifiedFeatures: [
      "Responsive layout",
      "Services/packages section",
      "Contact information",
      "Basic SEO structure",
    ],
    techStack: ["React", "Responsive Design", "Business Website", "SEO Setup", "Vercel"],
    myRole: "Frontend/business website developer",
    improvementFocus: "Replace preview content with real client screenshots and confirmed live link when available",
    visualType: "concept",
    visualTheme: "catering",
    screenshotPath: "/projects/catering-website.png",
    workflowSteps: ["Homepage", "Services", "Gallery/contact", "Basic SEO"],
    evidenceNotes:
      "No public repository was provided for audit. Keep as project preview until live link, screenshots, or source files are available.",
    accent: "125, 211, 252",
  },
];
