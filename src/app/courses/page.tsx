import type { Metadata } from "next";
import { PageHero, CtaBand } from "@/components/blocks";
import { CoursesExplorer } from "@/components/courses-explorer";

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
        stats={[
          { value: "8", label: "Industry-aligned tracks" },
          { value: "100+", label: "Practical lab modules" },
          { value: "12–20", label: "Weeks per program" },
          { value: "100%", label: "Live online delivery" },
        ]}
      />
      <section className="container-x pb-8">
        <CoursesExplorer showSearch />
      </section>
      <div className="mt-20">
        <CtaBand
          title="Not sure which program fits you?"
          sub="Speak with a program counselor about your background, goals and the right track."
          primary={{ label: "Talk to an advisor", href: "/contact?type=learner" }}
        />
      </div>
    </>
  );
}
