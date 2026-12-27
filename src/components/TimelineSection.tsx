import { Briefcase, BookOpen, GraduationCap } from "lucide-react";
import { EDUCATIONS, EXPERIENCES, PUBLICATION } from "@/data/portfolio";

export default function TimelineSection() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
        Background
      </p>
      <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
        Experience & Education
      </h2>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div>
          <div className="mb-5 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
            <Briefcase className="h-4 w-4 text-sky-600 dark:text-sky-400" />
            Experience & Training
          </div>
          <div className="space-y-5 border-l-2 border-slate-200 pl-5 dark:border-slate-800">
            {EXPERIENCES.map((exp) => (
              <div
                key={exp.title}
                className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="absolute -left-[27px] top-6 h-3 w-3 rounded-full border-2 border-white bg-sky-600 dark:border-slate-950 dark:bg-sky-400" />
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="rounded bg-sky-50 px-2 py-0.5 font-semibold text-sky-700 dark:bg-sky-950 dark:text-sky-300">
                    {exp.type}
                  </span>
                  <span className="font-mono text-slate-500 dark:text-slate-400">
                    {exp.period}
                  </span>
                </div>
                <h3 className="mt-2.5 font-display text-base font-bold text-slate-900 dark:text-white">
                  {exp.title}
                </h3>
                <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  {exp.org} · {exp.location}
                </p>
                <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {exp.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <div>
            <div className="mb-5 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              <GraduationCap className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              Education
            </div>
            <div className="space-y-5 border-l-2 border-slate-200 pl-5 dark:border-slate-800">
              {EDUCATIONS.map((edu) => (
                <div
                  key={edu.degree}
                  className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <span className="absolute -left-[27px] top-6 h-3 w-3 rounded-full border-2 border-white bg-indigo-600 dark:border-slate-950 dark:bg-indigo-400" />
                  <p className="font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    {edu.period}
                  </p>
                  <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-white">
                    {edu.degree}
                  </h3>
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    {edu.school} · {edu.location}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {edu.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 to-indigo-50 p-6 dark:border-sky-900/60 dark:from-sky-950/50 dark:to-indigo-950/40">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
              <BookOpen className="h-4 w-4" />
              Research Publication · {PUBLICATION.venue}
            </div>
            <h3 className="mt-2.5 font-display text-base font-bold leading-snug text-slate-900 dark:text-white">
              {PUBLICATION.title}
            </h3>
            <p className="mt-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
              {PUBLICATION.authors}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {PUBLICATION.summary}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
