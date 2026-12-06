"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

/** Sticky in-page navigation that highlights the section currently on screen. */
export function SectionNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    items.forEach((it) => {
      const el = document.getElementById(it.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  // keep the active link visible in the horizontal scroller (mobile)
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = bar.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (el && bar.current) bar.current.scrollTo({ left: el.offsetLeft - bar.current.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <nav aria-label="On this page" className="sticky top-16 z-30 border-y border-line bg-surface/90 backdrop-blur-xl lg:top-[72px]">
      <div ref={bar} className="container-x relative flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
        {items.map((it) => {
          const on = active === it.id;
          return (
            <a
              key={it.id}
              data-id={it.id}
              href={`#${it.id}`}
              className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${on ? "text-white" : "text-muted hover:text-fg"}`}
            >
              {on && <motion.span layoutId="corp-nav" className="absolute inset-0 rounded-full bg-brand-gradient" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
              <span className="relative">{it.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
