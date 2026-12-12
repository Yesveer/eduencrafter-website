import type { Metadata } from "next";
import {
  Briefcase,
  Info,
  LineChart,
  MessagesSquare,
  Sparkles,
  Users,
} from "lucide-react";
import { PageHero, PillarGrid, CtaBand } from "@/components/blocks";
import { PlacementHeroVisual } from "@/components/campus/placement-visual";
import { AudiencePicker, CollaborationMap, PriorityPicker, SupportExplorer } from "@/components/campus/placement-interactive";
import { Section, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { Faq } from "@/components/faq";
import { LeadForm } from "@/components/lead-form";
import { baseFields } from "@/data/forms";
import { site } from "@/data/site";

/*
 * Copy source: "EduEncrafters – Placement & Industry Connect | Public Website Content Document"
 * (confidentiality-conscious edition). Do not add or expand service claims, and do not describe how
 * the work is delivered (methodology, assessment design, tools, dashboards, employer sourcing, pricing).
 * The document's "Internal-only guidance" page must never be published.
 * Status: pending client review and approval before publishing.
 */

export const metadata: Metadata = {
  title: "Placement & Industry Connect",
  description:
    "Strengthening graduate employability and building meaningful industry connections, in partnership with your college's Training & Placement team.",
};

const offering = [
  { icon: Sparkles, title: "Student Employability", text: "Support for students in developing the professional, technical and career-readiness capabilities valued in the workplace." },
  { icon: MessagesSquare, title: "Career Preparation", text: "Guidance and preparation that help students approach career opportunities and recruitment processes with greater confidence." },
  { icon: Users, title: "Industry Engagement", text: "Support for stronger interaction between institutions, students, employers and the wider industry ecosystem." },
  { icon: Briefcase, title: "Placement Support", text: "Coordinated assistance for agreed placement-related activities, working in alignment with the institution's Training & Placement function." },
  { icon: LineChart, title: "Progress & Institutional Insights", text: "Relevant programme updates and agreed reporting to help institutional stakeholders review participation and progress." },
];

const faqs = [
  {
    q: "Does EduEncrafters replace the college's Training & Placement Office?",
    a: "No. EduEncrafters works alongside the institution's Training & Placement function and provides support within the scope mutually agreed with the college.",
  },
  {
    q: "Does the programme guarantee placements?",
    a: "No. Recruitment and selection decisions are made by employers and depend on role requirements, student eligibility, performance and hiring needs. EduEncrafters supports agreed preparation and placement-related activities but does not guarantee job offers.",
  },
  {
    q: "Can the programme be customised for our college?",
    a: "Yes. The engagement is shaped around the institution's priorities, student cohort, academic calendar and agreed scope.",
  },
  {
    q: "Does EduEncrafters arrange internships and corporate hiring drives?",
    a: "EduEncrafters may support relevant industry and recruitment engagement activities where opportunities and employer participation are available. These are not guaranteed and are subject to employer requirements.",
  },
  {
    q: "How can our institution explore a partnership?",
    a: "The college can contact our institutional team for an initial discussion. A detailed scope and proposal can then be developed based on the institution's requirements.",
  },
];

function Note({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-6 flex gap-3 rounded-2xl border border-line bg-surface-2/60 px-4 py-3 text-sm leading-relaxed text-muted">
      <Info className="mt-0.5 size-4 shrink-0 text-brand" />
      <span>{children}</span>
    </p>
  );
}

export default function PlacementIndustryConnectPage() {
  return (
    <>
      <PageHero
        eyebrow="Placement & Industry Connect"
        title="Strengthening Graduate Employability. Building Meaningful Industry Connections."
        highlight="Meaningful Industry Connections."
        sub="EduEncrafters works with colleges to strengthen student employability and support more effective engagement with the world of work, bringing together student development, career readiness, industry interaction and placement support in an institution-aligned partnership."
        primary={{ label: "Discuss an Institutional Partnership", href: "#enquiry" }}
        secondary={{ label: "Our Support Areas", href: "#support" }}
        note="Working alongside the college's Training & Placement team, we help institutions create stronger connections between academic learning, student capabilities and evolving industry expectations."
        visual={<PlacementHeroVisual />}
      />

      <Section id="readiness" className="bg-surface-2/50">
        <SectionHeading
          eyebrow="Supporting Better Placement Readiness"
          title={<>Employability is shaped by <span className="text-gradient">more than academics</span></>}
          sub="Students also need relevant skills, professional confidence, an understanding of workplace expectations and the ability to present their capabilities to prospective employers."
        />
        <Reveal className="mx-auto mt-6 max-w-3xl text-center text-muted">
          <p>
            Colleges, meanwhile, are balancing academic priorities with the need to prepare diverse student cohorts for a changing employment
            landscape and maintain meaningful relationships with industry. EduEncrafters supports institutions in addressing these priorities
            through a coordinated placement and employability partnership.
          </p>
        </Reveal>
        <h3 className="mt-14 text-center font-display text-sm font-bold uppercase tracking-[0.18em] text-muted">Institutional priorities we support</h3>
        <PriorityPicker />
      </Section>

      <Section id="support">
        <SectionHeading
          eyebrow="An Integrated Placement Support Partnership"
          title={<>Five complementary areas of <span className="text-gradient">institutional support</span></>}
          sub="The scope is shaped around the college's priorities, student cohort, academic calendar and existing placement ecosystem."
        />
        <PillarGrid cols={3} items={offering.map((o) => ({ icon: o.icon, title: o.title, text: o.text }))} />
      </Section>

      <Section id="explore" className="bg-surface-2/50">
        <SectionHeading
          eyebrow="Explore Our Support"
          title={<>Employability, industry connect &amp; <span className="text-gradient">placement support</span></>}
          sub="Take the tour, or pick an area to see what it may include."
        />
        <SupportExplorer />
      </Section>

      <Section id="collaboration">
        <SectionHeading
          eyebrow="Institutional Collaboration"
          title={<>Designed to work with your institution, <span className="text-gradient">not around it</span></>}
          sub="Every college has a different student profile, academic structure, placement calendar and set of priorities. EduEncrafters follows an institution-aligned partnership approach, with activities and responsibilities agreed before commencement."
        />
        <CollaborationMap />
        <div className="mx-auto max-w-5xl">
          <Note>The exact scope, responsibilities, timelines, delivery format and reporting arrangements are documented in the institutional proposal or agreement.</Note>
        </div>
      </Section>

      <Section id="enquiry" className="bg-surface-2/50">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
          <Reveal>
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">A Partnership Aligned to Your Priorities</div>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              Let&apos;s discuss how EduEncrafters can support your institution&apos;s <span className="text-gradient">employability and placement priorities</span>.
            </h2>
            <p className="mt-5 leading-relaxed text-muted">
              Whether an institution is looking to strengthen student readiness, expand industry interaction or add capacity to its
              placement-related activities, EduEncrafters works with its leadership and Training &amp; Placement team to understand the
              requirement and shape an appropriate engagement.
            </p>
            <h3 className="mt-9 font-display text-lg font-bold">Who can connect with us?</h3>
            <p className="mt-1 text-sm text-muted">Tap your role and we&apos;ll add it to the form.</p>
            <AudiencePicker />
          </Reveal>
          <Reveal delay={0.1}>
            <LeadForm
              title="Connect with Our Institutional Team"
              sub="Share a few details and our institutional team will get in touch for an initial discussion."
              to={site.email}
              subject="Placement & Industry Connect Enquiry"
              submitLabel="Connect with Our Institutional Team"
              fields={[
                ...baseFields(),
                {
                  name: "interest",
                  label: "Area of Interest",
                  type: "select",
                  options: [...offering.map((o) => o.title), "Not sure yet"],
                },
                { name: "message", label: "Your institution's priorities (optional)", type: "textarea", full: true },
              ]}
            />
          </Reveal>
        </div>
      </Section>

      <Section id="faq">
        <SectionHeading eyebrow="FAQ" title={<>Frequently asked <span className="text-gradient">questions</span></>} />
        <Faq items={faqs} />
      </Section>

      <CtaBand
        eyebrow="Placement & Industry Connect"
        title="Let's discuss how EduEncrafters can support your institution's employability and placement priorities."
        primary={{ label: "Connect with Our Institutional Team", href: "#enquiry" }}
        secondary={{ label: "Contact Us", href: "/contact?type=college" }}
      />
    </>
  );
}
