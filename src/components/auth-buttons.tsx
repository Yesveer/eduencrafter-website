"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { LayoutDashboard, LogIn, UserPlus } from "lucide-react";
import { portalConfig } from "@/lib/portal";

type Session = { state: "loading" | "out" } | { state: "in"; name?: string };

/**
 * Asks gateway-api whether the visitor has a portal session (httpOnly cookie, sent with credentials).
 * Any failure (backend down, CORS, 401) is treated as "logged out".
 */
export function useSession(): Session {
  const [s, setS] = useState<Session>({ state: "loading" });
  useEffect(() => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 4000);
    fetch(`${portalConfig.apiBase}/auth/me`, { credentials: "include", signal: ctrl.signal, headers: { Accept: "application/json" } })
      .then(async (r) => {
        if (!r.ok) throw new Error();
        const data = (await r.json().catch(() => ({}))) as { user?: { name?: string } };
        setS({ state: "in", name: data.user?.name });
      })
      .catch(() => setS({ state: "out" }))
      .finally(() => clearTimeout(timer));
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, []);
  return s;
}

const firstName = (n?: string) => n?.trim().split(/\s+/)[0];

/** Desktop header buttons: Log in + Register, or Dashboard when signed in. */
export function AuthButtons() {
  const s = useSession();
  if (s.state === "in")
    return (
      <motion.a
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        href={portalConfig.dashboardUrl}
        className="relative hidden items-center gap-2 overflow-hidden rounded-full bg-fg px-4 py-2 text-sm font-semibold text-bg transition-transform hover:scale-[1.03] md:inline-flex"
      >
        <LayoutDashboard className="relative z-10 size-4" />
        <span className="relative z-10">{firstName(s.name) ? `${firstName(s.name)}'s Dashboard` : "Dashboard"}</span>
        <span className="absolute inset-y-0 left-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-white/35 to-transparent" />
      </motion.a>
    );
  return (
    <div className={`hidden items-center gap-1.5 transition-opacity md:flex ${s.state === "loading" ? "opacity-60" : ""}`}>
      <a href={portalConfig.loginUrl} className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold text-muted transition-colors hover:bg-surface-2 hover:text-fg">
        <LogIn className="size-4" /> Log in
      </a>
      <a
        href={portalConfig.registerUrl}
        className="relative inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-fg px-4 py-2 text-sm font-semibold text-bg transition-transform hover:scale-[1.03]"
      >
        <UserPlus className="relative z-10 size-4" />
        <span className="relative z-10">Register</span>
        <span className="absolute inset-y-0 left-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-white/35 to-transparent" />
      </a>
    </div>
  );
}

/** Mobile menu version. */
export function MobileAuthButtons() {
  const s = useSession();
  if (s.state === "in")
    return (
      <a href={portalConfig.dashboardUrl} className="mt-3 flex items-center justify-center gap-2 rounded-2xl bg-accent-gradient animate-gradient px-5 py-4 font-semibold text-white">
        <LayoutDashboard className="size-5" /> Go to Dashboard
      </a>
    );
  return (
    <div className="mt-3 grid grid-cols-2 gap-3">
      <a href={portalConfig.loginUrl} className="flex items-center justify-center gap-2 rounded-2xl border border-line bg-surface px-5 py-4 font-semibold">
        <LogIn className="size-5" /> Log in
      </a>
      <a href={portalConfig.registerUrl} className="flex items-center justify-center gap-2 rounded-2xl bg-accent-gradient animate-gradient px-5 py-4 font-semibold text-white">
        <UserPlus className="size-5" /> Register
      </a>
    </div>
  );
}
