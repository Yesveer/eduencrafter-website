import type { Metadata } from "next";
import { Compass, Eye, Handshake, RefreshCw, Scale, Target, Wrench, X, Check } from "lucide-react";
import { PageHero, PillarGrid, CtaBand } from "@/components/blocks";
import { Section, SectionHeading, Initials } from "@/components/ui";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

export const metadata: Metadata = {
  title: "About Us",
  description: "Bridging the chasm between academic degrees and industry reality.",
};

const leaders = [
  { name: "Dr. Arvind Swaminathan", role: "Managing Director & Chief Academic Officer", years: "22+ years" },
  { name: "Manish K. Saxena", role: "Chief Executive Officer & Co-Founder", years: "18+ years" },
  { name: "Radhika Sen", role: "Head of Institutional Partnerships & CoE", years: "14+ years" },
  { name: "Karan Johar", role: "VP of Engineering & Assessment Platforms" },
];

const compare = {
  old: ["Theory-heavy classroom lectures", "Shared or simulated lab access", "One final exam, if any", "Certificates that are hard to verify"],
  ours: ["Practitioner Faculty", "Cloud Sandboxes", "Continuous Benchmark Tests", "Verifiable Digital Badges"],
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Who We Are & What We Stand For"
        title="Bridging the Chasm Between Academic Degrees & Industry Reality"
        highlight="Industry Reality"
        sub="We partner with universities, enterprises and learners to turn academic potential into job-ready capability through applied, practitioner-led education."
        primary={{ label: "Explore CoE Model", href: "/coe" }}
        secondary={{ label: "Corporate Solutions", href: "/corporate-partnerships" }}
        badges={["Est. 2019", "ISO 9001:2015 & Industry Aligned"]}
        stats={[
          { value: "50+", label: "University MoUs Signed" },
          { value: "40+", label: "Corporate Clients Served" },
          { value: "25,000+", label: "Learners & Associates Trained" },
          { value: "100%", label: "Practitioner-Led Pedagogy" },
        ]}
      />

      <Section>
        <Stagger className="grid gap-6 md:grid-cols-2">
          {[
            { icon: Target, title: "Our Mission", text: "To close the gap between what academia teaches and what industry needs, through applied, practitioner-led training, real lab infrastructure and transparent assessment." },
            { icon: Eye, title: "Our Vision", text: "To be the most trusted institutional education and workforce solutions partner in the Indo-Pacific region." },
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
        <SectionHeading eyebrow="Leadership & Faculty" title={<>The people <span className="text-gradient">behind the mission</span></>} />
        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {leaders.map((l) => (
            <StaggerItem key={l.name}>
              <div className="spin-border group h-full rounded-3xl border border-line bg-surface p-7 text-center transition-transform hover:-translate-y-1.5">
                <div className="relative mx-auto w-fit">
                  <span className="absolute inset-0 animate-pulse-ring rounded-full bg-brand/25" />
                  <Initials name={l.name} className="relative size-20 text-xl" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold">{l.name}</h3>
                <p className="mt-1 text-sm text-muted">{l.role}</p>
                {l.years && <p className="mt-3 inline-block rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">{l.years}</p>}
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section>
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
