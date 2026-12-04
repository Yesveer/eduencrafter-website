import Link from "next/link";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { Logo } from "./logo";
import { footerCols, site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-line bg-surface">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl" />
      <div className="container-x relative grid gap-12 py-16 lg:grid-cols-[1.3fr_repeat(3,1fr)]">
        <div className="space-y-5">
          <Logo tagline />
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Building industry-ready talent through applied technology, Centers of Excellence and outcome-driven
            assessment for universities, enterprises and learners.
          </p>
          <ul className="space-y-3 text-sm text-muted">
            <li className="flex gap-3"><MapPin className="mt-0.5 size-4 shrink-0 text-brand" />{site.address}</li>
            <li className="flex gap-3"><Mail className="size-4 shrink-0 text-brand" /><a className="hover:text-fg" href={`mailto:${site.email}`}>{site.email}</a></li>
            <li className="flex gap-3"><Phone className="size-4 shrink-0 text-brand" /><a className="hover:text-fg" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></li>
            <li className="flex gap-3"><Clock className="size-4 shrink-0 text-brand" />{site.hours}</li>
          </ul>
        </div>
        {footerCols.map((col) => (
          <div key={col.title}>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider">{col.title}</h3>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg">
                    <span className="h-px w-0 bg-brand transition-all duration-300 group-hover:w-3" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="container-x space-y-3 py-6 text-xs text-muted">
          <p>
            All logos and product names are trademarks of their respective owners. Partnership and certification
            references are subject to authorized partnership status and approved branding.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>© {2026} EduEncrafters. All rights reserved.</p>
            <div className="flex gap-5">
              <Link href="/privacy" className="hover:text-fg">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-fg">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
