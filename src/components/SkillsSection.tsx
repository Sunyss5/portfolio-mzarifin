import { Code2, Database, Server, Smartphone } from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio";

const ICONS = [Code2, Server, Smartphone, Database];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-y border-slate-200/70 bg-white dark:border-slate-800/70 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
          Capabilities
        </p>
        <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Technical Stack
        </h2>
        <p className="mt-2 max-w-xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
          Core languages, frameworks, databases, and deployment tooling used across my web,
          mobile, and AI projects.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <div
                key={group.title}
                className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition hover:border-sky-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-700"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {group.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
