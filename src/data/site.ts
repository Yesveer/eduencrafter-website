export const site = {
  name: "EduEncrafters",
  tagline: "Technology-Enabled Education & Workforce Solutions",
  email: "partnerships@eduencrafters.com",
  phone: "+91 120 488 2900",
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
    href: "/college-partnerships",
    match: ["/college-partnerships", "/coe"],
    children: [
      { label: "Campus Training & Placement", href: "/college-partnerships", desc: "Bootcamps, mock interviews, FDP" },
      { label: "Center of Excellence (CoE)", href: "/coe", desc: "Industry labs inside your campus" },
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
      { label: "Center of Excellence (CoE)", href: "/coe" },
      { label: "Campus Training & Placement", href: "/college-partnerships" },
      { label: "Pre-Placement Bootcamps", href: "/college-partnerships#pillars" },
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
    city: "Bengaluru",
    role: "Technology & CoE Hub",
    address:
      "Tower B, 7th Floor, Embassy TechVillage, Outer Ring Road, Devarabeesanahalli, Bengaluru, Karnataka 560103",
    phone: "+91 80 4920 8800",
    email: "bengaluru@eduencrafters.com",
    hours: "Mon – Sat · 9:00 AM – 7:00 PM IST",
  },
  {
    city: "Delhi NCR",
    role: "Academic Partnerships",
    address:
      "318/2, Shivalaya Road, Tyagi Farm, Block A1, Dr Ambedkar Colony, Chhatarpur, New Delhi - 110074",
    phone: "+91 120 488 2900",
    email: "delhi.partnerships@eduencrafters.com",
    hours: "Mon – Fri · 9:30 AM – 6:30 PM IST",
  },
  {
    city: "Hyderabad",
    role: "Assessment & Enterprise Training",
    address: "Level 4, Cyber Gateway, Hitec City, Madhapur, Hyderabad, Telangana 500081",
    phone: "+91 40 6810 5400",
    email: "hyderabad@eduencrafters.com",
    hours: "Mon – Fri · 9:00 AM – 6:30 PM IST",
  },
];

export const intakeOptions = ["50 – 150", "151 – 300", "301 – 600", "601 – 1,200", "1,200+"];
