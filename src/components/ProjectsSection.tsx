"use client";

import { useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  X,
} from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import { PROJECTS, type Project, type ProjectCategory } from "@/data/portfolio";

const CATEGORIES: ProjectCategory[] = ["All", "Web / Full-Stack", "AI & Mobile", "Systems & IoT"];

function VideoBelajarMockup() {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-slate-950 p-3.5 text-white">
      <div className="mb-3 flex items-center justify-between rounded-lg bg-slate-900 px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400" />
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="ml-2 font-mono text-[10px] text-slate-400">
            website-videobelajar-redux.vercel.app
          </span>
        </div>
        <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[9px] font-semibold text-amber-300">
          LIVE SPA
        </span>
      </div>

      <div className="rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 p-4">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-amber-100">
          VideoBelajar · React 19 + Redux Toolkit
        </p>
        <p className="mt-1 font-display text-sm font-bold leading-snug">
          Revolusi Pembelajaran dengan Kursus Video Interaktif
        </p>
      </div>

      <div className="mt-3 grid flex-1 grid-cols-3 gap-2">
        {[
          { tag: "Bisnis", title: "Big 4 Auditor Strategy", price: "Rp 300K" },
          { tag: "Desain", title: "UI/UX Design Systems", price: "Rp 250K" },
          { tag: "Pemasaran", title: "Growth Analytics", price: "Rp 350K" },
        ].map((card) => (
          <div
            key={card.title}
            className="flex flex-col justify-between rounded-lg border border-slate-800 bg-slate-900 p-2.5"
          >
            <div>
              <span className="inline-block rounded bg-sky-500/15 px-1.5 py-0.5 text-[9px] font-medium text-sky-300">
                {card.tag}
              </span>
              <p className="mt-1.5 text-[10px] font-semibold leading-tight text-slate-100">
                {card.title}
              </p>
            </div>
            <p className="mt-2 font-mono text-[10px] font-bold text-emerald-400">{card.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function TodoMockup() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-teal-950 via-slate-900 to-slate-950 p-4 text-white">
      <div className="flex items-center justify-between border-b border-teal-800/60 pb-2.5">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-teal-300">
            Nordic Teal · Mobile-First
          </p>
          <p className="font-display text-sm font-bold">Employee To-Do List</p>
        </div>
        <span className="rounded-full bg-teal-500/20 px-2 py-0.5 font-mono text-[10px] text-teal-200">
          localStorage
        </span>
      </div>

      <div className="my-3 flex gap-1.5">
        {["All", "To Do", "Overdue", "Done"].map((tab, i) => (
          <span
            key={tab}
            className={`rounded-md px-2 py-1 text-[10px] font-medium ${
              i === 0 ? "bg-teal-500 text-slate-950" : "bg-slate-800 text-slate-300"
            }`}
          >
            {tab}
          </span>
        ))}
      </div>

      <div className="space-y-2">
        {[
          { text: "Finalize REST API contract review", badge: "HIGH", color: "bg-rose-500/20 text-rose-300" },
          { text: "Ship mobile-first CSS Grid layout", badge: "DONE", color: "bg-emerald-500/20 text-emerald-300" },
          { text: "Submit Mission 4 repository", badge: "OVERDUE", color: "bg-amber-500/20 text-amber-300" },
        ].map((item) => (
          <div
            key={item.text}
            className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-2"
          >
            <span className="text-[11px] text-slate-200">{item.text}</span>
            <span className={`rounded px-1.5 py-0.5 text-[9px] font-semibold ${item.color}`}>
              {item.badge}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function IotMockup() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 p-5 text-white">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-2.5 py-1 text-[10px] font-semibold text-indigo-300">
          <Cpu className="h-3 w-3" /> Embedded · RF · FTTH
        </span>
        <span className="font-mono text-[10px] text-slate-400">2023 – 2025</span>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        {[
          "Room Temp & Humidity (DHT22)",
          "Genset Fuel Early Warning",
          "Air Quality Monitor (Arduino)",
          "FTTH Route & Vivaldi Antenna",
        ].map((label) => (
          <div
            key={label}
            className="rounded-xl border border-white/10 bg-white/5 p-3 text-xs font-medium text-slate-200"
          >
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectPreview({
  project,
  activeSlide,
  onSlideChange,
}: {
  project: Project;
  activeSlide: number;
  onSlideChange: (idx: number) => void;
}) {
  if (project.mockupType === "videobelajar") return <VideoBelajarMockup />;
  if (project.mockupType === "todolist") return <TodoMockup />;
  if (project.mockupType === "iot") return <IotMockup />;

  const gallery = project.gallery ?? [];
  const current = gallery[activeSlide] ?? gallery[0];
  if (!current) return null;

  return (
    <div className="relative flex h-full w-full flex-col bg-slate-900">
      <div className="relative flex-1 overflow-hidden">
        <Image
          src={current.src}
          alt={current.alt}
          fill
          className={activeSlide === 0 ? "object-contain bg-white p-2" : "object-cover object-top"}
        />
      </div>
      <div className="flex items-center justify-center gap-1.5 border-t border-slate-800 bg-slate-950/90 px-3 py-2">
        {gallery.map((item, idx) => (
          <button
            key={item.src}
            type="button"
            onClick={() => onSlideChange(idx)}
            className={`rounded-md px-2.5 py-1 text-[10px] font-semibold transition ${
              idx === activeSlide
                ? "bg-sky-500 text-slate-950"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [slideMap, setSlideMap] = useState<Record<string, number>>({});
  const [modalSlide, setModalSlide] = useState(0);

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const openCaseStudy = (project: Project) => {
    setSelectedProject(project);
    setModalSlide(slideMap[project.id] ?? 0);
  };

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
            Selected Work
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Featured Projects
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
            Real systems shipped across frontend web, REST APIs, deep learning pipelines, and
            cross-platform mobile apps.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                activeCategory === category
                  ? "bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-sky-400 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-500 dark:hover:text-sky-400"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-700"
          >
            <div className="h-60 w-full overflow-hidden border-b border-slate-200 dark:border-slate-800">
              <ProjectPreview
                project={project}
                activeSlide={slideMap[project.id] ?? 0}
                onSlideChange={(idx) =>
                  setSlideMap((prev) => ({ ...prev, [project.id]: idx }))
                }
              />
            </div>

            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1 rounded-md bg-sky-50 px-2 py-1 font-semibold text-sky-700 dark:bg-sky-950/70 dark:text-sky-300">
                  <Layers className="h-3 w-3" />
                  {project.category}
                </span>
                <span className="font-mono text-slate-500 dark:text-slate-400">
                  {project.period}
                </span>
              </div>

              <h3 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-white">
                {project.title}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                {project.subtitle}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tech.slice(0, 6).map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-5">
                <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => openCaseStudy(project)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  View Case Study
                </button>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-sky-400 hover:text-sky-600 dark:border-slate-700 dark:text-slate-200 dark:hover:border-sky-500 dark:hover:text-sky-400"
                  >
                    Live Demo <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-400 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-500"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" /> Code
                  </a>
                )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95">
              <div>
                <p className="font-mono text-xs font-semibold text-sky-600 dark:text-sky-400">
                  {selectedProject.category} · {selectedProject.period}
                </p>
                <h3
                  id="case-study-title"
                  className="mt-1 font-display text-2xl font-extrabold text-slate-900 dark:text-white"
                >
                  {selectedProject.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {selectedProject.role} — {selectedProject.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <div className="h-64 overflow-hidden rounded-xl border border-slate-200 sm:h-72 dark:border-slate-800">
                <ProjectPreview
                  project={selectedProject}
                  activeSlide={modalSlide}
                  onSlideChange={setModalSlide}
                />
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {selectedProject.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950"
                  >
                    <p className="font-mono text-sm font-bold text-slate-900 dark:text-sky-400">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Problem
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {selectedProject.problem}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Solution
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Engineering Highlights
                </h4>
                <ul className="mt-3 space-y-2">
                  {selectedProject.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2">
                {selectedProject.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                  >
                    Open Live Demo <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                {selectedProject.repoUrl && (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:border-sky-400 dark:border-slate-700 dark:text-slate-200"
                  >
                    <GitHubIcon className="h-4 w-4" /> View Source Code
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
