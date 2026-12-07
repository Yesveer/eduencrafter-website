export type Category =
  | "Cloud"
  | "Full Stack"
  | "DevOps"
  | "AI & ML"
  | "Cybersecurity"
  | "Data Science";

export type Module = { title: string; hours: number };

export type Course = {
  slug: string;
  code?: string;
  title: string;
  category: Category;
  featured?: boolean;
  weeks: number;
  hours?: number;
  mode: string;
  level?: string;
  fee?: number;
  credential?: string;
  instructor?: { name: string; role: string; years: string };
  modules?: Module[];
  intro: string;
  alignment?: string;
  /** Optional cover image, e.g. "/courses/cloud-computing-architect.webp". Falls back to the animated illustration. */
  image?: string;
};

export const courses: Course[] = [
  {
    slug: "cloud-computing-architect",
    image: "/courses/cloud-computing-architect.webp",
    code: "CEL-CCA-101",
    title: "Cloud Computing Architect",
    category: "Cloud",
    featured: true,
    weeks: 16,
    hours: 120,
    mode: "Live Online + Cloud Sandboxes",
    level: "Intermediate to Advanced",
    fee: 45000,
    credential: "Certified Cloud Infrastructure Architect (CEL-CCIA)",
    instructor: { name: "Siddharth Rao", role: "Principal Cloud Architect", years: "12+ years" },
    intro:
      "Design, automate and migrate resilient cloud infrastructure, from virtualization fundamentals to an enterprise-scale migration capstone.",
    modules: [
      { title: "Cloud Fundamentals & Virtualization Architecture", hours: 20 },
      { title: "High Availability & Distributed Storage", hours: 25 },
      { title: "Infrastructure as Code (IaC) & Automation", hours: 35 },
      { title: "Capstone: Enterprise E-Commerce Cloud Migration", hours: 40 },
    ],
  },
  {
    slug: "fullstack-nextjs-mern",
    image: "/courses/fullstack-nextjs-mern.webp",
    code: "CEL-FSD-202",
    title: "Full Stack Next.js & MERN",
    category: "Full Stack",
    featured: true,
    weeks: 20,
    hours: 160,
    mode: "Live Online + Daily Mentorship",
    level: "Beginner to Advanced",
    fee: 42000,
    credential: "Certified Full Stack Web Engineer (CEL-CFSE)",
    instructor: { name: "Pooja Mehta", role: "Senior Full Stack Engineering Lead", years: "9+ years" },
    intro:
      "Go from modern JavaScript and TypeScript to production Next.js and Node.js applications, finishing with a real-time collaborative platform.",
    modules: [
      { title: "Modern JavaScript (ESNext) & TypeScript Mastery", hours: 30 },
      { title: "Advanced React & Next.js App Router Architecture", hours: 45 },
      { title: "Backend API Engineering with Node.js & MongoDB", hours: 45 },
      { title: "Production Capstone: Real-Time Collaborative Platform", hours: 40 },
    ],
  },
  {
    slug: "devops-kubernetes-masterclass",
    image: "/courses/devops-kubernetes-masterclass.webp",
    code: "CEL-DOP-303",
    title: "DevOps & Kubernetes Masterclass",
    category: "DevOps",
    featured: true,
    weeks: 14,
    hours: 100,
    mode: "Live Online + Cloud Labs",
    level: "Intermediate",
    fee: 40000,
    credential: "Certified Kubernetes & DevOps Practitioner (CEL-CKDP)",
    instructor: { name: "Vikram Malhotra", role: "DevOps & Site Reliability Architect", years: "11+ years" },
    intro:
      "Containerize, orchestrate and ship software with confidence: Docker, Kubernetes, GitOps pipelines and enterprise observability.",
    alignment: "Curriculum mapped to CKA and CKAD exam domains.",
    modules: [
      { title: "Docker & Container Architecture", hours: 20 },
      { title: "Kubernetes Core & Advanced Orchestration", hours: 35 },
      { title: "CI/CD Pipelines & GitOps", hours: 25 },
      { title: "Enterprise Observability & DevSecOps", hours: 20 },
    ],
  },
  {
    slug: "ai-machine-learning-engineering",
    image: "/courses/ai-machine-learning-engineering.webp",
    code: "CEL-AIM-404",
    title: "AI & Machine Learning Engineering",
    category: "AI & ML",
    featured: true,
    weeks: 18,
    hours: 140,
    mode: "Live Online + GPU Sandbox",
    level: "Advanced",
    fee: 48000,
    credential: "Certified Machine Learning Engineer (CEL-CMLE)",
    instructor: { name: "Dr. Aris Thorne", role: "Lead AI Research Scientist", years: "10+ years" },
    intro:
      "Build and deploy machine learning systems, from classical models and deep learning to transformers, generative AI and MLOps.",
    modules: [
      { title: "Applied Data Analysis & Classical Machine Learning", hours: 30 },
      { title: "Deep Learning & Neural Networks with PyTorch", hours: 40 },
      { title: "Transformers, NLP & Generative AI", hours: 40 },
      { title: "MLOps & Scalable Model Serving", hours: 30 },
    ],
  },
  {
    slug: "cybersecurity-analyst-soc",
    image: "/courses/cybersecurity-analyst-soc.webp",
    code: "CEL-SEC-505",
    title: "Cybersecurity Analyst & SOC",
    category: "Cybersecurity",
    weeks: 16,
    hours: 110,
    mode: "Live Online + Cyber Range",
    level: "Intermediate",
    fee: 44000,
    credential: "Certified Security Operations Analyst (CEL-CSOA)",
    instructor: { name: "Rajesh Gopinath", role: "Senior Cybersecurity Consultant", years: "13+ years" },
    intro:
      "Defend real networks in a live cyber range: SIEM operations, threat hunting, incident response and application security.",
    alignment: "Curriculum mapped to CompTIA Security+ and CEH knowledge areas.",
    modules: [
      { title: "Enterprise Networking Defense & Protocols", hours: 25 },
      { title: "SIEM & Security Operations Center (SOC)", hours: 35 },
      { title: "Threat Hunting & Incident Response", hours: 25 },
      { title: "Application Security & Vulnerability Assessment", hours: 25 },
    ],
  },
  {
    slug: "data-science-big-data",
    image: "/courses/data-science-big-data.webp",
    code: "CEL-DAT-606",
    title: "Data Science & Big Data Analytics",
    category: "Data Science",
    weeks: 16,
    hours: 120,
    mode: "Live Online + Cloud Data Warehouses",
    level: "Intermediate",
    fee: 39000,
    credential: "Certified Big Data & Analytics Professional (CEL-CBDA)",
    instructor: { name: "Sneha Nair", role: "Head of Data Analytics", years: "9+ years" },
    intro:
      "Turn raw data into decisions with advanced SQL, Python analysis, Apache Spark at scale and executive-ready dashboards.",
    modules: [
      { title: "Advanced SQL & Relational Analytics", hours: 30 },
      { title: "Exploratory Data Analysis with Python", hours: 30 },
      { title: "Big Data Processing with Apache Spark", hours: 30 },
      { title: "Business Intelligence & Executive Dashboards", hours: 30 },
    ],
  },
  {
    slug: "aws-solutions-architect",
    image: "/courses/aws-solutions-architect.webp",
    code: "CEL-AWS-707",
    title: "AWS Certified Solutions Architect",
    category: "Cloud",
    weeks: 12,
    hours: 90,
    mode: "Live Online + AWS Free Tier Sandbox",
    level: "Intermediate",
    fee: 36000,
    credential: "AWS Architecture Readiness Certification (CEL-AARC)",
    instructor: { name: "Siddharth Rao", role: "Principal Cloud Architect", years: "12+ years" },
    intro:
      "Architect secure, highly available and cost-aware workloads on AWS, ending with a Well-Architected review of your own design.",
    modules: [
      { title: "AWS Core Infrastructure & Identity", hours: 20 },
      { title: "Storage, Databases & Serverless Compute", hours: 30 },
      { title: "High Availability & Decoupled Architectures", hours: 20 },
      { title: "Migration, Monitoring & Well-Architected Review", hours: 20 },
    ],
  },
  {
    slug: "enterprise-java-microservices",
    image: "/courses/enterprise-java-microservices.webp",
    title: "Enterprise Java & Microservices",
    category: "Full Stack",
    weeks: 18,
    mode: "Online",
    intro:
      "Build scalable enterprise back-ends with modern Java and a microservices architecture. Full curriculum shared on request.",
  },
];

export const categories: Category[] = [
  "Cloud",
  "Full Stack",
  "DevOps",
  "AI & ML",
  "Cybersecurity",
  "Data Science",
];

export function getCourse(slug: string) {
  return courses.find((c) => c.slug === slug);
}

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
