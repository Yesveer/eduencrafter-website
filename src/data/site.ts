export const site = {
  name: "EduEncrafters",
  tagline: "Technology-Enabled Education & Workforce Solutions",
  email: "partnerships@eduencrafters.com",
  phone: "011 4363 4116",
  /** for tel: links */
  phoneHref: "+911143634116",
  address:
    "318/2, Shivalaya Road, Tyagi Farm, Block A1, Dr Ambedkar Colony, Chhatarpur, New Delhi - 110074",
  hours: "Mon – Sat: 9:00 AM – 6:30 PM IST",
};

export const nav = [
  {
    label: "Courses",
    href: "/courses",
    children: [
      { label: "All Programs", href: "/courses", desc: "8 industry-aligned tracks" },
      { label: "Cloud Computing Architect", href: "/courses/cloud-computing-architect", desc: "16 weeks · Cloud" },
      { label: "Full Stack Next.js & MERN", href: "/courses/fullstack-nextjs-mern", desc: "20 weeks · Full Stack" },
      { label: "DevOps & Kubernetes", href: "/courses/devops-kubernetes-masterclass", desc: "14 weeks · DevOps" },
      { label: "AI & Machine Learning", href: "/courses/ai-machine-learning-engineering", desc: "18 weeks · AI & ML" },
    ],
  },
  {
    label: "College",
    href: "/placement-industry-connect",
    match: ["/placement-industry-connect", "/digital-campus-365", "/coe"],
    children: [
      { label: "Placement & Industry Connect", href: "/placement-industry-connect", desc: "Employability, industry & placement support" },
      { label: "Digital Campus 365", href: "/digital-campus-365", desc: "Integrated digital campus programme" },
      // { label: "Campus Training & Placement", href: "/college-partnerships", desc: "Bootcamps, mock interviews, FDP" }, // page disabled
      { label: "Centre of Excellence (CoE)", href: "/coe", desc: "Industry-oriented technology CoEs" },
    ],
  },
  { label: "Corporate", href: "/corporate-partnerships" },
  { label: "Assessment Platform", href: "/assessment-platform" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerCols = [
  {
    title: "Specialized Courses",
    links: [
      { label: "Cloud Computing Architect", href: "/courses/cloud-computing-architect" },
      { label: "Full Stack Next.js & MERN", href: "/courses/fullstack-nextjs-mern" },
      { label: "DevOps & Kubernetes Masterclass", href: "/courses/devops-kubernetes-masterclass" },
      { label: "AI & Machine Learning Engineering", href: "/courses/ai-machine-learning-engineering" },
      { label: "Cybersecurity Analyst & SOC", href: "/courses/cybersecurity-analyst-soc" },
      { label: "Data Science & Big Data Analytics", href: "/courses/data-science-big-data" },
      { label: "View All 8 Programs", href: "/courses" },
    ],
  },
  {
    title: "College Partnerships",
    links: [
      { label: "Centre of Excellence (CoE)", href: "/coe" },
      { label: "Placement & Industry Connect", href: "/placement-industry-connect" },
      { label: "Digital Campus 365", href: "/digital-campus-365" },
      // { label: "Campus Training & Placement", href: "/college-partnerships" }, // page disabled
      // { label: "Pre-Placement Bootcamps", href: "/college-partnerships#pillars" }, // page disabled
      { label: "Faculty Enablement (FDP)", href: "/coe#pillars" },
      { label: "Institutional MoU Inquiry", href: "/contact?type=college" },
    ],
  },
  {
    title: "Enterprise Solutions",
    links: [
      { label: "Corporate Talent & Training", href: "/corporate-partnerships" },
      { label: "Role-Based Lateral Upskilling", href: "/corporate-partnerships#solutions" },
      { label: "Fresh-Hire Onboarding", href: "/corporate-partnerships#solutions" },
      { label: "Workforce Skill Benchmarking", href: "/assessment-platform" },
      { label: "Custom Corporate RFP", href: "/contact?type=corporate" },
    ],
  },
];

export const offices = [
  {
    city: "Delhi NCR",
    role: "Head Office · Academic & Enterprise Partnerships",
    address:
      "318/2, Shivalaya Road, Tyagi Farm, Block A1, Dr Ambedkar Colony, Chhatarpur, New Delhi - 110074",
    phone: "011 4363 4116",
    phoneHref: "+911143634116",
    email: "partnerships@eduencrafters.com",
    hours: "Mon – Sat · 9:00 AM – 6:30 PM IST",
  },
];

/** Google Maps for the Delhi office (embed needs no API key). */
const mapQuery = encodeURIComponent("318/2 Shivalaya Road, Tyagi Farm, Dr Ambedkar Colony, Chhatarpur, New Delhi 110074");
export const officeMap = {
  embed: `https://www.google.com/maps?q=${mapQuery}&output=embed`,
  open: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
};

export const intakeOptions = ["50 – 150", "151 – 300", "301 – 600", "601 – 1,200", "1,200+"];
