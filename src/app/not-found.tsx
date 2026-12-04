import { Aurora, ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="relative grid min-h-[80dvh] place-items-center overflow-hidden px-4 pt-24 text-center">
      <Aurora />
      <div className="relative">
        <div className="font-display text-[7rem] font-extrabold leading-none text-gradient sm:text-[10rem]">404</div>
        <h1 className="mt-2 font-display text-2xl font-bold sm:text-3xl">This page doesn&apos;t exist</h1>
        <p className="mt-3 text-muted">The link may be outdated, or the page has moved.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/courses" variant="ghost">Browse programs</ButtonLink>
        </div>
      </div>
    </section>
  );
}
