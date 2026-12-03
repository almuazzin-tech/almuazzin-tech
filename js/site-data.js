/* Public static content extracted from the supplied project seed data. */
export const SERVICES = [
  {
    title: 'Web Application Development', slug: 'web-application-development', icon: 'app',
    summary: 'Custom web applications built around the way your organisation actually works.',
    description: `We design and build web applications that replace spreadsheets, paperwork and disconnected tools with one dependable system.\n\n## What we build\n- Customer and staff portals\n- Dashboards and reporting tools\n- Booking, ordering and workflow systems\n- Internal tools tailored to your process\n\n## How we work\nWe start by understanding the problem, agree a clear scope, build in small steps you can review, and hand over something you can rely on.`,
    meta_title: 'Web Application Development',
    meta_description: 'Custom web application development for businesses, schools and startups by Almuazzin Tech.'
  },
  {
    title: 'Business Management Systems', slug: 'business-management-systems', icon: 'system',
    summary: 'Systems that bring records, operations and reporting into one place.',
    description: `Sales, stock, staff, students, fees, attendance — whatever you currently track by hand can be managed in a single, secure system.\n\n## Typical modules\n- Records and inventory\n- Invoicing and payment tracking\n- Staff and role-based access\n- Reports you can act on\n\n## For schools\nStudent records, results, attendance and fee tracking can be built to match how your institution already operates.`,
    meta_title: 'Business Management Systems',
    meta_description: 'Business and school management systems built to match how you already work.'
  },
  {
    title: 'E-commerce Websites & Marketplaces', slug: 'e-commerce-websites-marketplaces', icon: 'cart',
    summary: 'Online stores and marketplaces that make it easy to sell and easy to manage.',
    description: `From a single-shop storefront to a multi-vendor marketplace, we build online stores that are fast on mobile and simple to run.\n\n## What is included\n- Product and category management\n- Cart and order workflow\n- Order tracking for you and your customers\n- Mobile-first, fast-loading pages`,
    meta_title: 'E-commerce Websites & Marketplaces',
    meta_description: 'E-commerce websites and online marketplaces built by Almuazzin Tech.'
  },
  {
    title: 'Website Development', slug: 'website-development', icon: 'globe',
    summary: 'Clear, fast, professional websites for businesses and organisations.',
    description: `A good website explains what you do, builds trust and makes it easy to get in touch.\n\n## What you get\n- A responsive design that works on every screen\n- Content you can update yourself\n- Search-friendly structure\n- Fast loading, even on slow connections`,
    meta_title: 'Website Development',
    meta_description: 'Professional, fast, mobile-friendly website development by Almuazzin Tech.'
  }
];

export const PROJECT_CATEGORIES = [
  { name: 'Web Applications', slug: 'web-applications', description: 'Interactive web-based applications.', count: 0 },
  { name: 'Business Systems', slug: 'business-systems', description: 'Systems designed to simplify business operations.', count: 0 },
  { name: 'E-commerce', slug: 'e-commerce', description: 'Online stores and digital marketplaces.', count: 0 },
  { name: 'Websites', slug: 'websites', description: 'Websites for businesses and organizations.', count: 0 },
  { name: 'Experiments & Prototypes', slug: 'experiments-prototypes', description: 'Experimental projects and technical explorations.', count: 0 }
];

/* No published project rows or project images were included in the supplied ZIP/settings.
   Keep this list empty rather than presenting unverified work as published case studies.
   Add verified public portfolio items here when available. */
export const PROJECTS = [
{
    name: "Connecta",
    slug: "connecta",

    type: "web-app",
    category: {
        name: "Digital Marketplace",
        slug: "digital-marketplace"
    },
    status: "in-progress",

    summary: "A Wi-Fi voucher marketplace connecting internet service providers with customers.",

    description: "Connecta is a Wi-Fi voucher marketplace built to simplify how customers discover internet access and how providers manage their Wi-Fi businesses.",

    problem: "Wi-Fi providers need an organised way to manage locations, internet plans, voucher inventory and sales.",

    solution: "Connecta brings customers, Wi-Fi providers and platform administrators together in one platform.",

    features: [
        {
            title: "Wi-Fi Location Discovery",
            description: "Discover available Wi-Fi locations and explore their internet plans."
        },
        {
            title: "Online Voucher Purchases",
            description: "Purchase internet access vouchers through integrated checkout."
        },
        {
            title: "Payment Verification",
            description: "Verify payments securely before completing voucher delivery."
        },
        {
            title: "Voucher Inventory Management",
            description: "Manage voucher stock, imports and availability."
        },
        {
            title: "Provider Dashboard",
            description: "Manage locations, transactions and sales analytics."
        },
        {
            title: "Staff Management",
            description: "Manage staff and sub-owner access."
        },
        {
            title: "QR Code Posters",
            description: "Generate QR-code posters for Wi-Fi locations."
        },
        {
            title: "Administrative Dashboard",
            description: "Manage platform operations, transactions and refunds."
        }
    ],

    technologies: [
        "Python",
        "Flask",
        "MySQL",
        "PyMySQL",
        "HTML",
        "CSS",
        "JavaScript",
        "Paystack"
    ],

    gallery: [
        {
            src: "/assets/images/connecta-homepage.png",
            alt: "Connecta homepage showing the Wi-Fi voucher marketplace"
        }
    ],

    live_url: "",
    source_url: ""
}
];
