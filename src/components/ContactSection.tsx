"use client";

import { useState } from "react";
import { Check, Copy, Mail, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { SITE_CONFIG } from "@/data/portfolio";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 p-8 text-white shadow-xl sm:p-12 dark:border-slate-800 dark:bg-gradient-to-br dark:from-slate-900 dark:to-sky-950/70">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
            Get in Touch
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Let&apos;s build something impactful together.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            I&apos;m currently open to junior Full-Stack Web Developer opportunities across Java
            (East Java preferred) or remote teams—especially engineering teams embracing modern AI
            workflows.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              <Mail className="h-4 w-4" />
              Send an Email
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-3 text-sm font-semibold text-white transition hover:border-sky-400"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  Email Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  {SITE_CONFIG.email}
                </>
              )}
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-slate-300">
            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-sky-400"
            >
              <LinkedInIcon className="h-4 w-4" />
              linkedin.com/in/mzarifin
            </a>
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-sky-400"
            >
              <GitHubIcon className="h-4 w-4" />
              github.com/Sunyss5
            </a>
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <MapPin className="h-4 w-4" />
              {SITE_CONFIG.location}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
