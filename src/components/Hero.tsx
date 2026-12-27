import Image from "next/image";
import { ArrowDownRight, Download, Mail, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { HERO_STATS, SITE_CONFIG } from "@/data/portfolio";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/70 bg-grid-pattern dark:border-slate-800/70">
      <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-sky-400/15 blur-3xl dark:bg-sky-500/10" />
      <div className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-indigo-400/15 blur-3xl dark:bg-indigo-500/10" />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 md:pb-24 md:pt-16 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/60 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {SITE_CONFIG.availability}
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem] dark:text-white">
              Hi, I&apos;m {SITE_CONFIG.name}.
              <span className="mt-1 block bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent dark:from-sky-400 dark:to-indigo-400">
                {SITE_CONFIG.role}.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              Final-semester Applied Bachelor (D4) student and D3 Cum Laude graduate from PENS
              transitioning from network systems into modern full-stack engineering. I ship
              responsive web apps, structured REST APIs, and AI-powered systems with{" "}
              <strong className="font-semibold text-slate-900 dark:text-white">
                React, Next.js, Node.js, Laravel, Flutter,
              </strong>{" "}
              and{" "}
              <strong className="font-semibold text-slate-900 dark:text-white">
                Python (LSTM)
              </strong>
              .
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                Explore Projects
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={SITE_CONFIG.cvPath}
                download="CV_ATS_M_Zainul_Arifin.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-sky-400 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-500 dark:hover:text-sky-400"
              >
                <Download className="h-4 w-4" />
                Download ATS CV
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-5 text-sm text-slate-600 dark:text-slate-400">
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium transition hover:text-slate-900 dark:hover:text-white"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium transition hover:text-sky-600 dark:hover:text-sky-400"
              >
                <LinkedInIcon className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-1.5 font-medium transition hover:text-sky-600 dark:hover:text-sky-400"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-slate-400" />
                Sidoarjo, Indonesia
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="mx-auto max-w-sm rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-xl shadow-slate-200/50 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90 dark:shadow-none">
              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-sky-100 via-slate-100 to-indigo-100 dark:from-slate-800 dark:via-slate-900 dark:to-sky-950">
                <Image
                  src="/images/avatar.png"
                  alt="M. Zainul Arifin portrait"
                  fill
                  priority
                  className="object-cover object-top pt-3"
                />
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2.5">
                {HERO_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-slate-200/80 bg-slate-50 p-2.5 text-center dark:border-slate-800 dark:bg-slate-950/70"
                  >
                    <div className="font-mono text-xs font-bold text-slate-900 sm:text-sm dark:text-sky-400">
                      {stat.value}
                      <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                        {stat.suffix}
                      </span>
                    </div>
                    <p className="mt-1 text-[10px] leading-tight text-slate-600 dark:text-slate-400">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
