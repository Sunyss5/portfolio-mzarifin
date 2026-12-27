import { Award } from "lucide-react";
import { CERTIFICATIONS } from "@/data/portfolio";

export default function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="border-y border-slate-200/70 bg-white dark:border-slate-800/70 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
          Credentials
        </p>
        <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Certifications & Licenses
        </h2>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.title}
              className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition hover:border-sky-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-700"
            >
              <div className="flex items-center justify-between gap-2">
                <Award className="h-5 w-5 text-sky-600 dark:text-sky-400" />
                <span className="rounded bg-slate-200/70 px-2 py-0.5 text-[10px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {cert.accent}
                </span>
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-slate-900 dark:text-white">
                {cert.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400">
                {cert.issuer}
              </p>
              <div className="mt-auto pt-4 text-xs">
                <p className="font-mono text-slate-500 dark:text-slate-400">{cert.date}</p>
                <p className="mt-1 font-mono text-[11px] font-semibold text-sky-700 dark:text-sky-400">
                  {cert.credential}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
