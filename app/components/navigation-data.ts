export const offerGroups = [
  { title: "Software Development", links: ["Web Development", "App Development", "Custom AI Solution", "E-Commerce Solutions", "Blockchain Development", "DevOps Solutions", "Application Solutions", "CRM & Management Software"] },
  { title: "Design", links: ["UI/UX Design", "Website Design", "Branding & Identity Design", "Ecommerce Design", "CMS Design"] },
  { title: "Marketing", links: ["Digital Marketing", "Search Engine Optimization (SEO)", "Social Media Marketing (SMM)", "Pay-Per-Click Advertising (PPC)"] },
  { title: "Advanced Technologies", links: ["Artificial Intelligence", "Cybersecurity", "Network Solutions & Services", "Enterprise Solutions", "Data & Analytics"] },
  { title: "Consulting", links: ["Consulting"] },
];

export const industryGroups = [
  ["Banking", "Education", "Capital Market", "Life Science", "Healthcare & Fitness", "Energy, Resources & Utilities"],
  ["Manufacturing & Automotive", "Public Service", "E-Commerce", "High Tech", "Travel & Logistics", "Consumer Packaged Goods & Distribution"],
  ["Insurance", "Communication, Media & Information Services", "Real Estate", "Gaming"],
];

export const industryRoutes: Record<string, string> = {
  Banking: "/industries/banking",
  Education: "/industries/education",
  "Capital Market": "/industries/capital-market",
  "Life Science": "/industries/life-science",
  "Healthcare & Fitness": "/industries/healthcare-fitness",
  "Energy, Resources & Utilities": "/industries/energy-resources-utilities",
  "Manufacturing & Automotive": "/industries/manufacturing-and-automotive",
  "Public Service": "/industries/public-service",
  "E-Commerce": "/industries/e-commerce",
  "High Tech": "/industries/high-tech",
  "Travel & Logistics": "/industries/travel-logistics",
  "Consumer Packaged Goods & Distribution": "/industries/cpg-distribution",
  Insurance: "/industries/insurance",
  "Communication, Media & Information Services": "/industries/communication-media-it",
  "Real Estate": "/industries/real-estate",
  Gaming: "/industries/gaming",
};

export const pageLinks = [
  { label: "About Us", href: "/company-overview" },
  { label: "Our Products", href: "/our-products" },
  { label: "Careers", href: "/careers" },
  { label: "News & Updates", href: "/news-and-updates" },
  { label: "Contact Us", href: "/contact-us" },
];
