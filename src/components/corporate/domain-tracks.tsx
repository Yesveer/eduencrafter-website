import Link from "next/link";
import { ArrowUpRight, Bot, Brain, Cloud, Code2, Cpu, Database, Infinity as InfinityIcon, ShieldCheck } from "lucide-react";
import { Stagger, StaggerItem } from "../motion";

const tracks = [
  { icon: Cloud, name: "Cloud & Platform Engineering", topics: ["Cloud architecture", "Terraform & IaC", "HA & disaster recovery", "Cost optimisation"], href: "/courses/cloud-computing-architect" },
  { icon: InfinityIcon, name: "DevOps & SRE", topics: ["Docker & Kubernetes", "CI/CD & GitOps", "Observability", "DevSecOps"], href: "/courses/devops-kubernetes-masterclass" },
  { icon: Brain, name: "AI, ML & Generative AI", topics: ["Applied machine learning", "Deep learning", "LLMs & RAG apps", "MLOps"], href: "/courses/ai-machine-learning-engineering", hot: true },
  { icon: Database, name: "Data Engineering & Analytics", topics: ["Advanced SQL", "Python analytics", "Apache Spark", "BI dashboards"], href: "/courses/data-science-big-data" },
  { icon: ShieldCheck, name: "Cybersecurity & SOC", topics: ["Network defense", "SIEM operations", "Threat hunting", "Application security"], href: "/courses/cybersecurity-analyst-soc" },
  { icon: Code2, name: "Full Stack & Modern Web", topics: ["TypeScript", "Next.js & React", "Node.js APIs", "Real-time systems"], href: "/courses/fullstack-nextjs-mern" },
  { icon: Cpu, name: "IoT & Embedded Systems", topics: ["Sensors & MQTT", "Edge computing", "Embedded C", "Device security"], hot: true },
  { icon: Bot, name: "Robotics & Automation", topics: ["ROS fundamentals", "Computer vision", "Motion control", "Industrial automation"], hot: true },
];

/** Enterprise training domains with sample topics; cards lift and topics slide on hover. */
export function DomainTracks() {
  return (
    <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {tracks.map((t, i) => {
        const inner = (
          <div className="spin-border group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface p-6 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_-24px_rgb(var(--glow)/0.5)] ">
            <div aria-hidden className={`absolute -right-12 -top-12 size-36 rounded-full blur-2xl transition-all duration-700 group-hover:scale-150 ${t.hot ? "bg-accent/15" : "bg-brand/12"}`} />
            <span
              className={`relative grid size-12 place-items-center rounded-2xl text-white shadow-lg animate-float ${t.hot ? "bg-accent-gradient" : "bg-brand-gradient"}`}
              style={{ animationDelay: `${-i * 0.8}s` }}
            >
              <t.icon className="size-6" />
            </span>
            <h3 className="relative mt-5 font-display text-lg font-bold leading-snug">{t.name}</h3>
            <ul className="relative mt-4 space-y-1.5">
              {t.topics.map((tp, k) => (
                <li key={tp} className="flex items-center gap-2 text-sm text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-fg" style={{ transitionDelay: `${k * 50}ms` }}>
                  <span className={`size-1.5 rounded-full ${t.hot ? "bg-accent" : "bg-brand"}`} />
                  {tp}
                </li>
              ))}
            </ul>
            <span className="relative mt-auto flex items-center gap-1 pt-5 text-xs font-semibold text-brand">
              {t.href ? "View program" : "Custom enterprise track"}
              {t.href && <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
            </span>
          </div>
        );
        return (
          <StaggerItem key={t.name}>
            {t.href ? <Link href={t.href} className="block h-full">{inner}</Link> : inner}
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
