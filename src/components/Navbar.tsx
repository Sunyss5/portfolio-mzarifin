"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

const emptySubscribe = () => () => {};

export default function Navbar() {
  const pathname = usePathname();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("theme");
    const isDark = saved ? saved === "dark" : false;
    document.documentElement.classList.toggle("dark", isDark);
    const rafId = window.requestAnimationFrame(() => setDark(isDark));
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    window.localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <header
      className="sticky top-0 z-50 w-full border-b backdrop-blur-md transition-colors duration-300"
      style={{
        backgroundColor: "var(--nav-bg)",
        borderColor: "var(--nav-border)",
      }}
    >
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between px-6 py-4 sm:px-8">
        <Link
          href="/"
          className="text-2xl font-extrabold tracking-tight"
          style={{ color: "var(--text-main)" }}
        >
          {SITE_CONFIG.monogram}
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="text-[0.95rem] transition-colors duration-200 hover:opacity-100"
                style={{
                  color: active ? "var(--text-main)" : "var(--text-muted)",
                  fontWeight: active ? 600 : 500,
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="flex h-10 w-10 items-center justify-center rounded-full transition duration-200 hover:scale-105 hover:bg-black/5 dark:hover:bg-white/10"
            style={{ color: "var(--text-main)" }}
          >
            {mounted && dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="flex h-10 w-10 items-center justify-center rounded-full md:hidden"
            style={{ color: "var(--text-main)" }}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          className="fixed inset-x-0 top-[73px] z-40 flex h-[calc(100vh-73px)] flex-col items-center justify-center gap-8 md:hidden"
          style={{ backgroundColor: "var(--bg-color)" }}
        >
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-3xl font-bold transition-transform hover:translate-x-1"
                style={{
                  color: active ? "var(--accent)" : "var(--text-main)",
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
