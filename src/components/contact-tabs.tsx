"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, GraduationCap, User } from "lucide-react";
import { LeadForm } from "./lead-form";
import { baseFields, type Field } from "@/data/forms";
import { intakeOptions, site } from "@/data/site";
import { courses } from "@/data/courses";

type Tab = "college" | "corporate" | "learner";

const tabs: { key: Tab; label: string; icon: React.ElementType }[] = [
  { key: "college", label: "College & University", icon: GraduationCap },
  { key: "corporate", label: "Corporate & Enterprise", icon: Briefcase },
  { key: "learner", label: "Individual Learner", icon: User },
];

const forms: Record<Tab, { title: string; sub: string; subject: string; submit: string; fields: Field[] }> = {
  college: {
    title: "Initiate College MoU or CoE Consultation",
    sub: "Institutional Academic Desk",
    subject: "College MoU / CoE Consultation",
    submit: "Submit Institutional Inquiry",
    fields: [
      ...baseFields(),
      { name: "intake", label: "Estimated Annual Student Intake", type: "select", options: intakeOptions },
      { name: "note", label: "Specific Lab Focus / Requirement Note", type: "textarea" },
    ],
  },
  corporate: {
    title: "Request an Enterprise Training Consultation",
    sub: "Corporate & Enterprise Desk",
    subject: "Corporate Training Consultation",
    submit: "Submit Enterprise Inquiry",
    fields: [
      ...baseFields("Company / Organization Name"),
      { name: "team", label: "Estimated Team Size", type: "select", options: ["10 – 25", "26 – 50", "51 – 100", "101 – 200", "200+"] },
      { name: "goals", label: "Technical Stack, Goals & Timeline", type: "textarea" },
    ],
  },
  learner: {
    title: "Talk to a Program Counselor",
    sub: "Learner Admissions Desk",
    subject: "Program Counseling Request",
    submit: "Request a Callback",
    fields: [
      { name: "name", label: "Full Name", required: true },
      { name: "email", label: "Email Address", type: "email", required: true },
      { name: "phone", label: "Phone Number (10 digits)", type: "tel", required: true },
      { name: "program", label: "Program of Interest", type: "select", options: [...courses.map((c) => c.title), "Not sure yet"] },
      { name: "message", label: "Your background & goals", type: "textarea" },
    ],
  },
};

export function ContactTabs() {
  const params = useSearchParams();
  const initial = (params.get("type") as Tab) ?? "college";
  const [tab, setTab] = useState<Tab>(tabs.some((t) => t.key === initial) ? initial : "college");
  const f = forms[tab];

  return (
    <div>
      <div className="mb-5 grid grid-cols-3 gap-1 rounded-2xl border border-line bg-surface p-1.5">
        {tabs.map((t) => {
          const active = t.key === tab;
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`relative flex flex-col items-center gap-1 rounded-xl px-2 py-3 text-xs font-semibold transition-colors sm:flex-row sm:justify-center sm:gap-2 sm:text-sm ${
                active ? "text-white" : "text-muted hover:text-fg"
              }`}
            >
              {active && <motion.span layoutId="contact-tab" className="absolute inset-0 rounded-xl bg-brand-gradient" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
              <t.icon className="relative size-4" />
              <span className="relative text-center leading-tight">{t.label}</span>
            </button>
          );
        })}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
          <LeadForm title={f.title} sub={f.sub} to={site.email} subject={f.subject} submitLabel={f.submit} fields={f.fields} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
