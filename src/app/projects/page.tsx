"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { OTHER_PROJECTS, PROJECTS, type Project, type ProjectCategory } from "@/data/portfolio";

const CATEGORIES: ProjectCategory[] = ["All", "Web", "AI & Mobile", "IoT & Hardware"];

function ProjectCard({ project }: { project: Project }) {
  const [imgIndex, setImgIndex] = useState(0);
  const [openNotes, setOpenNotes] = useState(false);
  const current = project.images[imgIndex] ?? project.images[0];

  return (
    <article
      className="group flex flex-col overflow-hidden rounded-[20px] border shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[var(--accent)] hover:shadow-xl"
      style={{
        backgroundColor: "var(--card-bg)",
        borderColor: "var(--nav-border)",
      }}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-neutral-900">
        <Image
          src={current.src}
          alt={current.alt}
          fill
          loading="eager"
          className={`transition-transform duration-500 group-hover:scale-105 ${
            current.fit === "contain"
              ? current.src.includes("pengmas-dashboard")
                ? "bg-[#0b1120] object-contain p-2"
                : "bg-white object-contain p-1.5"
              : "object-cover object-top"
          }`}
        />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/55 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:pointer-events-auto group-hover:opacity-100">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex translate-y-3 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 transition duration-300 hover:bg-[var(--accent)] hover:text-white group-hover:translate-y-0"
            >
              <ExternalLink className="h-4 w-4" />
              Live Demo
            </a>
          ) : project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex translate-y-3 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 transition duration-300 hover:bg-[var(--accent)] hover:text-white group-hover:translate-y-0"
            >
              <GitHubIcon className="h-4 w-4" />
              View GitHub
            </a>
          ) : (
            <button
              type="button"
              onClick={() => setOpenNotes(true)}
              className="inline-flex translate-y-3 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 transition duration-300 hover:bg-[var(--accent)] hover:text-white group-hover:translate-y-0"
            >
              View Details
            </button>
          )}
        </div>
      </div>

      {project.images.length > 1 && (
        <div
          className="flex items-center gap-2 border-b px-5 py-2.5"
          style={{ borderColor: "var(--nav-border)" }}
        >
          {project.images.map((img, idx) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setImgIndex(idx)}
              className="rounded-full px-2.5 py-0.5 text-xs font-medium transition"
              style={{
                backgroundColor: idx === imgIndex ? "var(--accent)" : "var(--tag-bg)",
                color: idx === imgIndex ? "#ffffff" : "var(--text-muted)",
              }}
            >
              {img.label}
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold" style={{ color: "var(--accent)" }}>
            {project.category}
          </span>
          <span style={{ color: "var(--text-muted)" }}>{project.period}</span>
        </div>

        <h2 className="text-xl font-bold leading-snug" style={{ color: "var(--text-main)" }}>
          {project.title}
        </h2>
        <p className="mt-0.5 text-xs font-medium" style={{ color: "var(--text-muted)" }}>
          {project.role}
        </p>

        <p className="mt-3 flex-1 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
          {project.summary}
        </p>

        <p className="mt-3 text-xs font-semibold" style={{ color: "var(--text-main)" }}>
          {project.metrics}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border px-2.5 py-0.5 text-xs font-medium"
              style={{
                backgroundColor: "var(--tag-bg)",
                borderColor: "var(--nav-border)",
                color: "var(--text-main)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <div
          className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4 text-xs"
          style={{ borderColor: "var(--nav-border)" }}
        >
          <div className="flex items-center gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold hover:underline"
                style={{ color: "var(--accent)" }}
              >
                Live <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold hover:underline"
                style={{ color: "var(--text-main)" }}
              >
                <GitHubIcon className="h-3.5 w-3.5" /> GitHub
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={() => setOpenNotes((prev) => !prev)}
            className="inline-flex items-center gap-1 font-medium hover:underline"
            style={{ color: "var(--text-muted)" }}
          >
            {openNotes ? "Hide Notes" : "Details"}
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${openNotes ? "rotate-180" : ""}`}
            />
          </button>
        </div>

        {openNotes && (
          <ul
            className="mt-3 space-y-1.5 border-t pt-3 text-xs leading-relaxed"
            style={{
              borderColor: "var(--nav-border)",
              color: "var(--text-muted)",
            }}
          >
            {project.details.map((d) => (
              <li key={d} className="flex items-start gap-2">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: "var(--accent)" }}
                />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  const [category, setCategory] = useState<ProjectCategory>("All");

  const filtered =
    category === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  return (
    <section className="animate-fade-up mx-auto w-full max-w-[1200px] px-6 py-12 sm:px-8 lg:py-16">
      <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end lg:mb-12">
        <div>
          <h1
            className="text-4xl font-extrabold tracking-tight sm:text-5xl"
            style={{ color: "var(--text-main)" }}
          >
            Selected Works.
          </h1>
          <p className="mt-3 max-w-xl text-base" style={{ color: "var(--text-muted)" }}>
            Real projects built across React, Redux Toolkit, Laravel 12, Flutter, and deep learning.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((item) => {
            const active = category === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className="rounded-full border px-4 py-1.5 text-sm font-semibold transition"
                style={{
                  backgroundColor: active ? "var(--btn-bg)" : "transparent",
                  color: active ? "var(--btn-text)" : "var(--text-muted)",
                  borderColor: active ? "var(--btn-bg)" : "var(--btn-sec-border)",
                }}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <div className="mt-16">
        <h2
          className="mb-5 text-2xl font-bold"
          style={{ color: "var(--text-main)" }}
        >
          Earlier Hardware &amp; Network Projects
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {OTHER_PROJECTS.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-1.5 rounded-xl border p-5 sm:flex-row sm:gap-5"
              style={{
                backgroundColor: "var(--card-bg)",
                borderColor: "var(--nav-border)",
              }}
            >
              <span
                className="shrink-0 whitespace-nowrap text-xs font-bold sm:w-[100px]"
                style={{ color: "var(--accent)" }}
              >
                {item.year}
              </span>
              <div>
                <h3 className="text-base font-semibold" style={{ color: "var(--text-main)" }}>
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
