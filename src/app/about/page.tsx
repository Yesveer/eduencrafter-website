import type { Metadata } from "next";
import { BookOpen, Compass, Eye, Hammer, Handshake, RefreshCw, Scale, Target, TrendingUp, Users, Wrench, X, Check } from "lucide-react";
import { PageHero, PillarGrid, CtaBand } from "@/components/blocks";
import { Section, SectionHeading } from "@/components/ui";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

export const metadata: Metadata = {
  title: "About Us",
  description: "Encrafting a better future through education: an integrated ecosystem connecting education, technology, learning, assessment and employment.",
};

const compare = {
  old: ["Theory-heavy classroom lectures", "Shared or simulated lab access", "One final exam, if any", "Certificates that are hard to verify"],
  ours: ["Practitioner Faculty", "Cloud Sandboxes", "Continuous Benchmark Tests", "Verifiable Digital Badges"],
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About EduEncrafters"
        title="Encrafting a Better Future Through Education"
        highlight="Better Future"
        sub="Education is evolving. The expectations of employers, advancements in technology and changing workforce requirements are transforming how individuals learn and prepare for professional careers."
        primary={{ label: "Explore CoE Model", href: "/coe" }}
        secondary={{ label: "Corporate Solutions", href: "/corporate-partnerships" }}
        badges={["Est. 2019", "ISO 9001:2015 & Industry Aligned"]}
      />

      <Section>
        <SectionHeading eyebrow="Who We Are" title={<>More than <span className="text-gradient">academic qualifications</span></>} />
        <Reveal className="mx-auto mt-10 max-w-3xl space-y-5 text-center text-lg leading-relaxed text-muted">
          <p>
            At EduEncrafters, we believe that education must extend beyond academic qualifications. It must equip individuals with
            relevant technical knowledge, practical competencies, professional skills and exposure to real-world industry requirements.
          </p>
          <p>
            We aim to create an <span className="font-semibold text-fg">integrated ecosystem connecting education, technology, learning, assessment and employment.</span>
          </p>
          <p>
            Through institutional partnerships, corporate engagement and technology-enabled learning initiatives, we work towards
            helping educational institutions strengthen their academic and employability outcomes.
          </p>
        </Reveal>
      </Section>

      <Section className="bg-surface-2/50">
        <Stagger className="grid gap-6 md:grid-cols-2">
          {[
            { icon: Eye, title: "Our Vision", text: "To become a trusted education and talent-development organisation, enabling institutions and individuals to thrive in a technology-driven and industry-connected world." },
            { icon: Target, title: "Our Mission", text: "To bridge the gap between education and employment by integrating technology, skill development, assessment, industry partnerships and career opportunities into a connected ecosystem." },
          ].map((b) => (
            <StaggerItem key={b.title}>
              <div className="spin-border relative h-full overflow-hidden rounded-3xl border border-line bg-surface p-8 sm:p-10">
                <div aria-hidden className="absolute -right-10 -top-10 size-40 animate-blob rounded-full bg-brand/10 blur-2xl" />
                <span className="relative grid size-14 place-items-center rounded-2xl bg-brand-gradient text-white animate-float"><b.icon className="size-7" /></span>
                <h2 className="relative mt-6 font-display text-2xl font-extrabold">{b.title}</h2>
                <p className="relative mt-3 text-lg leading-relaxed text-muted">{b.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Our Approach"
          title={<>Learn. Build. Grow. <span className="text-gradient">Together.</span></>}
          sub="Four steps that connect learning with real careers."
        />
        <PillarGrid
          items={[
            { icon: BookOpen, tag: "Learn", title: "Develop relevant knowledge", text: "Develop relevant knowledge and professional capabilities." },
            { icon: Hammer, tag: "Build", title: "Apply it in practice", text: "Strengthen competencies through practical learning and application." },
            { icon: TrendingUp, tag: "Grow", title: "Connect to careers", text: "Connect learning with industry exposure and career development." },
            { icon: Users, tag: "Together", title: "Partner across sectors", text: "Build meaningful partnerships across academia, technology and industry." },
          ]}
        />
      </Section>

      <Section className="bg-surface-2/50">
        <SectionHeading eyebrow="Our Principles" title={<>What we <span className="text-gradient">stand for</span></>} />
        <PillarGrid
          items={[
            { icon: Wrench, title: "Applied Competency Over Theory", text: "Every program is measured by what learners can build and demonstrate." },
            { icon: Scale, title: "Radical Transparency & Ethics", text: "We never fabricate recruitment records or misrepresent partnerships." },
            { icon: Handshake, title: "Institutional Partnership First", text: "We work alongside institutions and enterprises as long-term partners." },
            { icon: RefreshCw, title: "Continuous Technology Relevance", text: "Curricula are refreshed as the technology and hiring landscape changes." },
          ]}
        />
      </Section>

      <Section>
        <SectionHeading eyebrow="Pedagogy" title={<>A different way to <span className="text-gradient">learn and prove skills</span></>} />
        <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl border border-line bg-surface p-8">
              <h3 className="font-display text-lg font-bold text-muted">Traditional Training Centers</h3>
              <ul className="mt-6 space-y-4">
                {compare.old.map((t) => (
                  <li key={t} className="flex items-center gap-3 text-muted">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-red-500/10 text-red-500"><X className="size-4" /></span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="relative h-full overflow-hidden rounded-3xl bg-brand-gradient animate-gradient p-8 text-white shadow-[0_30px_60px_-30px_rgb(var(--glow)/0.8)]">
              <div aria-hidden className="absolute inset-y-0 left-0 w-1/3 animate-shine bg-white/15" />
              <h3 className="relative font-display text-lg font-bold">EduEncrafters Framework</h3>
              <ul className="relative mt-6 space-y-4">
                {compare.ours.map((t) => (
                  <li key={t} className="flex items-center gap-3 font-medium">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white/20"><Check className="size-4" /></span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="bg-surface-2/50">
        <Reveal>
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 rounded-3xl border border-line bg-surface p-8 text-center sm:p-12">
            <Compass className="size-10 animate-spin-slow text-brand" />
            <blockquote className="font-display text-2xl font-bold leading-snug sm:text-3xl">
              “We never fabricate recruitment records or misrepresent partnerships.”
            </blockquote>
            <p className="text-sm text-muted">Our commitment to every student, institution and enterprise we work with.</p>
          </div>
        </Reveal>
      </Section>

      <CtaBand
        title="Transform Your Campus or Workforce Engineering Competency"
        primary={{ label: "Set Up a Center of Excellence", href: "/coe" }}
        secondary={{ label: "Enterprise Solutions", href: "/corporate-partnerships" }}
      />
    </>
  );
}
