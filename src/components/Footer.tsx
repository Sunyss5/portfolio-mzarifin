import { SITE_CONFIG } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-8 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8 dark:text-slate-400">
        <p>
          © 2026 <span className="font-semibold text-slate-800 dark:text-slate-200">{SITE_CONFIG.name}</span>. Built with Next.js, TypeScript & Tailwind CSS.
        </p>
        <p className="font-mono">{SITE_CONFIG.location}</p>
      </div>
    </footer>
  );
}
