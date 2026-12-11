import { Aurora } from "./ui";
import { Reveal } from "./motion";

/** `body`: one or more paragraphs. `bullets`: optional list shown after the first paragraph. `after`: paragraphs after the list. */
export type LegalSection = { title: string; body: string | string[]; bullets?: string[]; after?: string[] };

const paras = (b: string | string[]) => (Array.isArray(b) ? b : [b]);

/** NOTE: the policy text is an original draft written for EduEncrafters. Have it reviewed by the client's legal counsel before going live. */
export function LegalPage({ title, meta, intro, sections }: { title: string; meta: string; intro?: string; sections: LegalSection[] }) {
  return (
    <>
      <section className="relative overflow-hidden pb-10 pt-32 sm:pt-36">
        <Aurora />
        <div className="container-x relative max-w-4xl">
          <Reveal>
            <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
            <p className="mt-4 text-sm text-muted">{meta}</p>
            {intro && <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">{intro}</p>}
          </Reveal>
        </div>
      </section>
      <div className="container-x grid max-w-6xl gap-10 lg:grid-cols-[240px_1fr]">
        <nav className="hidden lg:block">
          <ul className="sticky top-28 space-y-1 border-l border-line">
            {sections.map((s, i) => (
              <li key={s.title}>
                <a href={`#s${i + 1}`} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-muted transition-colors hover:border-brand hover:text-fg">
                  {i + 1}. {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-6">
          {sections.map((s, i) => (
            <Reveal key={s.title}>
              <section id={`s${i + 1}`} className="rounded-3xl border border-line bg-surface p-7 sm:p-9">
                <h2 className="font-display text-xl font-bold">
                  <span className="mr-2 text-brand">{i + 1}.</span>
                  {s.title}
                </h2>
                {paras(s.body).map((p, k) => (
                  <p key={k} className="mt-3 leading-relaxed text-muted">{p}</p>
                ))}
                {s.bullets && (
                  <ul className="mt-4 space-y-2.5">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex gap-3 leading-relaxed text-muted">
                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {s.after?.map((p, k) => (
                  <p key={k} className="mt-3 leading-relaxed text-muted">{p}</p>
                ))}
              </section>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
