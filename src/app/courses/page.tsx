import type { Metadata } from "next";
import { PageHero, CtaBand } from "@/components/blocks";
import { CourseCatalog } from "@/components/course-catalog";
import { CourseDeck } from "@/components/course-deck";
import { ProgramFinder } from "@/components/program-finder";
import { Section, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/motion";

export const metadata: Metadata = {
  title: "Explore Programs",
  description: "Browse practical, instructor-led programs designed to build industry-ready skills.",
};

export default function CoursesPage() {
  return (
    <>
      <PageHero
        eyebrow="Professional Programs"
        title="Explore Professional Programs"
        highlight="Professional Programs"
        sub="Browse practical, instructor-led programs designed to build industry-ready skills, with live labs, capstone projects and verifiable credentials."
        primary={{ label: "Browse all programs", href: "#all-programs" }}
        secondary={{ label: "Find my program", href: "#finder" }}
        badges={["Live online", "Cloud sandboxes", "Capstone projects", "Verifiable credentials"]}
        visual={<CourseDeck />}
      />

      <Section id="all-programs">
        <SectionHeading
          align="left"
          eyebrow="All programs"
          title={<>Filter, sort and <span className="text-gradient">find your track</span></>}
          sub="Narrow the catalogue by category, level, duration and fee, or search for a skill or tool."
        />
        <CourseCatalog />
      </Section>

      <Section id="finder" className="bg-surface-2/50">
        <SectionHeading eyebrow="Not sure where to start?" title={<>Let us <span className="text-gradient">match you</span> to a program</>} />
        <Reveal className="mx-auto mt-12 max-w-4xl">
          <ProgramFinder />
        </Reveal>
      </Section>

      <CtaBand
        title="Still have questions?"
        sub="Speak with a program counselor about your background, goals and the right track."
        primary={{ label: "Talk to an advisor", href: "/contact?type=learner" }}
      />
    </>
  );
}
