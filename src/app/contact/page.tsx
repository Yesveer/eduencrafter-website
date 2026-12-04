import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, FileSignature, Mail, MapPin, Phone, Timer, UserCheck } from "lucide-react";
import { Aurora, Eyebrow } from "@/components/ui";
import { ContactTabs } from "@/components/contact-tabs";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { offices } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Connect with our institutional, enterprise and learner desks in Bengaluru, Delhi NCR and Hyderabad.",
};

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-32 sm:pt-36 lg:pt-40">
        <Aurora />
        <div className="container-x relative grid gap-12 lg:grid-cols-[1fr_1.15fr]">
          <Reveal>
            <Eyebrow>Bilateral Engagement Desks</Eyebrow>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
              Let&apos;s Build Institutional Competency <span className="text-gradient">Together</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted">
              Connect with our leadership. Choose your desk and we&apos;ll route your enquiry to the right team.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                { icon: UserCheck, t: "Direct Leadership Access" },
                { icon: FileSignature, t: "Bilateral MoU Blueprints" },
                { icon: Timer, t: "24-Hour Response SLA" },
              ].map((x, i) => (
                <li key={x.t} className="flex items-center gap-3 font-medium">
                  <span className="grid size-10 place-items-center rounded-xl bg-brand/10 text-brand animate-float" style={{ animationDelay: `${-i * 1.5}s` }}>
                    <x.icon className="size-5" />
                  </span>
                  {x.t}
                </li>
              ))}
            </ul>
            <div className="mt-10 rounded-2xl border border-line bg-surface/70 p-5 backdrop-blur">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted">Pan-India Institutional Hubs</div>
              <div className="mt-2 flex flex-wrap items-center gap-2 font-display font-bold">
                {offices.map((o, i) => (
                  <span key={o.city} className="flex items-center gap-2">
                    {i > 0 && <span className="size-1.5 rounded-full bg-brand" />}
                    {o.city}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Suspense fallback={<div className="h-[640px] animate-pulse rounded-[2rem] bg-surface" />}>
              <ContactTabs />
            </Suspense>
          </Reveal>
        </div>
      </section>

      <section className="container-x">
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold tracking-tight">Our offices</h2>
        </Reveal>
        <Stagger className="mt-8 grid gap-5 md:grid-cols-3">
          {offices.map((o) => (
            <StaggerItem key={o.city}>
              <div className="spin-border group relative h-full overflow-hidden rounded-3xl border border-line bg-surface p-7 transition-transform hover:-translate-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="relative grid size-12 place-items-center rounded-2xl bg-brand-gradient text-white">
                    <span className="absolute inset-0 animate-pulse-ring rounded-2xl bg-brand/40" />
                    <MapPin className="relative size-6" />
                  </span>
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-500">
                    <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" /> Active Desk
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold">{o.city}</h3>
                <p className="text-sm font-medium text-brand">{o.role}</p>
                <ul className="mt-5 space-y-3 text-sm text-muted">
                  <li className="flex gap-3"><MapPin className="mt-0.5 size-4 shrink-0" />{o.address}</li>
                  <li className="flex gap-3"><Phone className="size-4 shrink-0" /><a href={`tel:${o.phone.replace(/\s/g, "")}`} className="hover:text-fg">{o.phone}</a></li>
                  <li className="flex gap-3"><Mail className="size-4 shrink-0" /><a href={`mailto:${o.email}`} className="break-all hover:text-fg">{o.email}</a></li>
                  <li className="flex gap-3"><Clock className="size-4 shrink-0" />{o.hours}</li>
                </ul>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>
    </>
  );
}
