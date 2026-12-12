"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { AuthButtons, MobileAuthButtons } from "./auth-buttons";
import { nav } from "@/data/site";
import { CoursesMegaMenu } from "./courses-mega-menu";

type NavChild = { label: string; href: string; desc?: string; footer?: boolean };
const isFooter = (c: NavChild) => !!c.footer;
/** Menus with many links (e.g. Courses) open as a two-column panel. */
const wide = (item: { children?: NavChild[] }) => (item.children?.length ?? 0) > 6;

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the mobile menu on navigation
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (item: { href: string; match?: string[] }) =>
    item.href === "/" ? pathname === "/" : (item.match ?? [item.href]).some((h) => pathname.startsWith(h));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-line bg-surface/90 shadow-[0_8px_30px_-12px_rgb(var(--glow)/0.25)] backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-[72px]">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" onMouseLeave={() => setHover(null)}>
          {nav.map((item) => (
            <div key={item.label} className="relative" onMouseEnter={() => setHover(item.label)}>
              <Link
                href={item.href}
                className={`relative flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive(item) ? "text-fg" : "text-muted hover:text-fg"
                }`}
              >
                {hover === item.label && (
                  <motion.span
                    layoutId="nav-hover"
                    className="absolute inset-0 -z-10 rounded-full bg-surface-2"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {item.label}
                {item.children && <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180" />}
                {isActive(item) && (
                  <span className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-brand" />
                )}
              </Link>
              <AnimatePresence>
                {"mega" in item && item.mega && hover === item.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                    className="fixed left-1/2 top-16 w-[min(72rem,calc(100vw-2rem))] -translate-x-1/2 pt-2 lg:top-[72px]"
                  >
                    <CoursesMegaMenu />
                  </motion.div>
                )}
                {item.children && !("mega" in item && item.mega) && hover === item.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.18 }}
                    className={`absolute top-full pt-3 ${wide(item) ? "left-0 w-[40rem]" : "left-1/2 w-80 -translate-x-1/2"}`}
                  >
                    <div className="relative rounded-2xl border border-line bg-surface p-2 shadow-[0_24px_60px_-20px_rgba(2,8,23,0.35)]">
                      <span aria-hidden className={`absolute -top-1.5 size-3 rotate-45 border-l border-t border-line bg-surface ${wide(item) ? "left-10" : "left-1/2 -translate-x-1/2"}`} />
                      <div className={wide(item) ? "grid grid-cols-2 gap-1" : ""}>
                        {item.children.filter((c) => !isFooter(c)).map((c) => (
                          <Link
                            key={c.href + c.label}
                            href={c.href}
                            className="group flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 transition-colors hover:bg-surface-2"
                          >
                            <span className="min-w-0">
                              <span className="block text-sm font-semibold">{c.label}</span>
                              <span className="block text-xs text-muted">{c.desc}</span>
                            </span>
                            <ArrowRight className="size-4 shrink-0 -translate-x-1 text-brand opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                          </Link>
                        ))}
                      </div>
                      {item.children.filter(isFooter).map((c) => (
                        <Link
                          key={c.href + c.label}
                          href={c.href}
                          className="group mt-1 flex items-center justify-between rounded-xl border-t border-line bg-brand/5 px-3.5 py-3 transition-colors hover:bg-brand/10"
                        >
                          <span>
                            <span className="block text-sm font-bold text-brand">{c.label}</span>
                            <span className="block text-xs text-muted">{c.desc}</span>
                          </span>
                          <ArrowRight className="size-4 text-brand transition-transform group-hover:translate-x-1" />
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
          <AuthButtons />
          <button
            onClick={() => setOpen((o) => !o)}
            className="grid size-10 place-items-center rounded-full border border-line bg-surface lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "x" : "m"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 4rem)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-y-auto border-t border-line bg-bg lg:hidden"
          >
            <div className="container-x flex flex-col gap-1 py-6">
              {nav.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                >
                  <Link
                    href={item.href}
                    className={`block rounded-xl px-3 py-3 font-display text-xl font-bold ${
                      isActive(item) ? "text-brand" : ""
                    }`}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="mb-2 ml-3 border-l border-line pl-3">
                      {item.children.map((c) => (
                        <Link key={c.href + c.label} href={c.href} className="block py-1.5 text-sm text-muted hover:text-fg">
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
              <div className="mt-6 flex items-center justify-between rounded-2xl border border-line bg-surface p-4">
                <span className="text-sm font-medium text-muted">Appearance</span>
                <ThemeToggle />
              </div>
              <MobileAuthButtons />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
