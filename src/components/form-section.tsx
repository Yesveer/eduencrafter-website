import { Reveal, Stagger, StaggerItem } from "./motion";

export type NextStep = { icon: React.ElementType; title: string; text: string };

/** Lead form beside an animated "What happens next" timeline. Used on every page with an enquiry form. */
export function FormWithSteps({
  form,
  steps,
  title = "What happens next",
  sub = "A clear path from your first message to getting started.",
}: {
  form: React.ReactNode;
  steps: NextStep[];
  title?: string;
  sub?: string;
}) {
  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
      <Reveal>{form}</Reveal>
      <div>
        <Reveal>
          <h3 className="font-display text-2xl font-extrabold">{title}</h3>
          <p className="mt-2 text-sm text-muted">{sub}</p>
        </Reveal>
        <Stagger className="relative mt-8 space-y-6">
          <div aria-hidden className="absolute bottom-4 left-6 top-4 w-0.5 overflow-hidden bg-line">
            <span className="absolute inset-x-0 h-16 animate-[scan_3s_linear_infinite] bg-gradient-to-b from-transparent via-accent to-transparent" />
          </div>
          {steps.map((s, k) => (
            <StaggerItem key={s.title}>
              <div className="group relative flex gap-4">
                <span className="relative z-10 grid size-12 shrink-0 place-items-center rounded-2xl bg-surface text-brand shadow ring-1 ring-line transition-all duration-300 group-hover:scale-110 group-hover:bg-brand group-hover:text-white">
                  <s.icon className="size-5" />
                  <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-accent text-[10px] font-bold text-white">{k + 1}</span>
                </span>
                <div className="pt-1">
                  <div className="font-display font-bold">{s.title}</div>
                  <p className="mt-1 text-sm text-muted">{s.text}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </div>
  );
}
