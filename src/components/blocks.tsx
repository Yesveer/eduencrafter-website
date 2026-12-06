import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Counter, Reveal, Stagger, StaggerItem } from "./motion";
import { Aurora, ButtonLink } from "./ui";
import { Spotlight } from "./interactive";

export type Stat = { value: string; label: string };

export function StatsBand({ stats }: { stats: Stat[] }) {
  return (
    <Reveal>
      <Spotlight className="overflow-hidden rounded-3xl border border-line bg-surface">
        <div aria-hidden className="absolute inset-0 grid-bg animate-grid opacity-60" />
        <div className="relative grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`group relative border-line px-5 py-8 text-center sm:px-8 sm:py-10 ${i < 2 ? "border-b lg:border-b-0" : ""} ${
                i % 2 === 0 ? "border-r" : ""
              } ${i === 1 ? "lg:border-r" : ""}`}
            >
              <div className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                <Counter value={s.value} className="text-gradient" />
              </div>
              <div className="mt-2 text-sm font-medium text-muted">{s.label}</div>
              <span className="absolute inset-x-8 bottom-0 h-0.5 origin-left scale-x-0 bg-brand-gradient transition-transform duration-500 group-hover:scale-x-100" />
            </div>
          ))}
        </div>
      </Spotlight>
    </Reveal>
  );
}

export function Marquee({ items, label, reverse = false }: { items: string[]; label?: string; reverse?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className={label ? "pt-10 pb-3" : "pb-10"}>
      {label && <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted">{label}</p>}
      <div className="mask-fade-x overflow-hidden">
        <div className={`flex w-max animate-marquee gap-4 hover:[animation-play-state:paused] ${reverse ? "[animation-direction:reverse]" : ""}`}>
          {row.map((t, i) => (
            <span
              key={i}
              className="whitespace-nowrap rounded-full border border-line bg-surface px-5 py-2.5 font-display text-sm font-semibold text-muted transition-colors hover:border-brand/40 hover:text-fg"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export type Pillar = {
  icon: React.ElementType;
  title: string;
  tag?: string;
  text?: string;
  bullets?: string[];
  href?: string;
  cta?: string;
};

export function PillarGrid({ items, cols = 4 }: { items: Pillar[]; cols?: 2 | 3 | 4 }) {
  const grid = cols === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : cols === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2";
  return (
    <Stagger className={`mt-14 grid gap-5 ${grid}`}>
      {items.map((p, i) => (
        <StaggerItem key={p.title}>
          <div className="spin-border group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface p-6 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_-24px_rgb(var(--glow)/0.45)] sm:p-7">
            <div aria-hidden className="absolute -right-16 -top-16 size-40 rounded-full bg-brand/10 blur-2xl transition-all duration-700 group-hover:scale-150 group-hover:bg-brand-2/15" />
            <div className="relative flex items-start justify-between">
              <span
                className="grid size-12 place-items-center rounded-2xl bg-brand-gradient text-white shadow-lg animate-float"
                style={{ animationDelay: `${-i * 1.3}s` }}
              >
                <p.icon className="size-6" />
              </span>
              <span className="font-display text-4xl font-extrabold text-line transition-colors group-hover:text-brand/25">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            {p.tag && <div className="relative mt-5 text-xs font-semibold uppercase tracking-wider text-brand">{p.tag}</div>}
            <h3 className={`relative font-display text-lg font-bold leading-snug ${p.tag ? "mt-1.5" : "mt-5"}`}>{p.title}</h3>
            {p.text && <p className="relative mt-2 text-sm leading-relaxed text-muted">{p.text}</p>}
            {p.bullets && (
              <ul className="relative mt-4 space-y-2.5">
                {p.bullets.map((b) => (
                  <li key={b} className="flex gap-2.5 text-sm text-muted">
                    <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-brand/12 text-brand">
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            )}
            {p.href && (
              <Link href={p.href} className="relative mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-brand">
                {p.cta}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            )}
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function CtaBand({
  eyebrow,
  title,
  sub,
  primary,
  secondary,
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="container-x">
      <Reveal>
        <Spotlight color="255 255 255" size={520} className="overflow-hidden rounded-[2rem] bg-[#0b1024] px-6 py-16 text-center text-white sm:px-12 sm:py-20">
          <div aria-hidden className="absolute inset-0 bg-brand-gradient animate-gradient opacity-90" />
          <div aria-hidden className="absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:40px_40px] animate-grid mask-radial" />
          <div aria-hidden className="absolute -left-20 -top-20 size-72 animate-blob rounded-full bg-white/15 blur-3xl" />
          <div aria-hidden className="absolute -bottom-24 -right-10 size-72 animate-blob rounded-full bg-cyan-300/25 blur-3xl [animation-delay:-8s]" />
          <div className="relative mx-auto max-w-3xl">
            {eyebrow && (
              <span className="inline-block rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em]">
                {eyebrow}
              </span>
            )}
            <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">{title}</h2>
            {sub && <p className="mx-auto mt-4 max-w-2xl text-white/85 sm:text-lg">{sub}</p>}
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href={primary.href}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#1b1f4b] shadow-xl transition-transform hover:-translate-y-0.5"
              >
                {primary.label}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              {secondary && (
                <Link
                  href={secondary.href}
                  className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-semibold backdrop-blur transition-colors hover:bg-white/20"
                >
                  {secondary.label}
                </Link>
              )}
            </div>
          </div>
        </Spotlight>
      </Reveal>
    </section>
  );
}

/** Standard hero for inner pages: animated background + floating stat cards */
export function PageHero({
  eyebrow,
  title,
  highlight,
  sub,
  primary,
  secondary,
  note,
  stats,
  badges,
  visual,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  sub?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  note?: string;
  stats?: Stat[];
  badges?: string[];
  visual?: React.ReactNode;
}) {
  const parts = highlight ? title.split(highlight) : [title];
  return (
    <section className="relative overflow-hidden pb-16 pt-32 sm:pt-36 lg:pb-20 lg:pt-40">
      <Aurora />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand/8 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand">
            <span className="size-1.5 animate-pulse rounded-full bg-brand" />
            {eyebrow}
          </span>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            {parts[0]}
            {highlight && <span className="text-gradient">{highlight}</span>}
            {parts[1]}
          </h1>
          {sub && <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{sub}</p>}
          {(primary || secondary) && (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {primary && <ButtonLink href={primary.href}>{primary.label}</ButtonLink>}
              {secondary && (
                <ButtonLink href={secondary.href} variant="ghost">
                  {secondary.label}
                </ButtonLink>
              )}
            </div>
          )}
          {badges && (
            <div className="mt-7 flex flex-wrap gap-2">
              {badges.map((b) => (
                <span key={b} className="rounded-full border border-line bg-surface/70 px-3 py-1 text-xs font-medium text-muted backdrop-blur">
                  {b}
                </span>
              ))}
            </div>
          )}
          {note && <p className="mt-6 max-w-2xl text-xs leading-relaxed text-muted">{note}</p>}
        </Reveal>

        {visual}
        {!visual && stats && (
          <div className="relative mx-auto grid w-full max-w-md grid-cols-2 gap-4">
            <div aria-hidden className="absolute inset-0 -z-10 animate-pulse rounded-full bg-brand/15 blur-3xl" />
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={0.15 + i * 0.1} className={i % 2 ? "translate-y-8" : ""}>
                <div
                  className="glass animate-float rounded-3xl p-5 shadow-xl sm:p-6"
                  style={{ animationDelay: `${-i * 1.5}s` }}
                >
                  <div className="font-display text-3xl font-extrabold sm:text-4xl">
                    <Counter value={s.value} className="text-gradient" />
                  </div>
                  <div className="mt-1.5 text-xs font-medium leading-snug text-muted sm:text-sm">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
