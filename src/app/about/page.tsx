import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  ABOUT_JOURNEY,
  CERTIFICATIONS,
  COMMUNITY_ITEMS,
  EDUCATIONS,
  EXPERIENCES,
  SITE_CONFIG,
  SKILL_GROUPS,
} from "@/data/portfolio";

export default function AboutPage() {
  return (
    <section className="animate-fade-up mx-auto w-full max-w-[1200px] px-6 py-12 sm:px-8 lg:py-16">
      <h1
        className="mb-10 text-4xl font-extrabold tracking-tight sm:text-5xl lg:mb-12"
        style={{ color: "var(--text-main)" }}
      >
        About Me.
      </h1>

      <div className="flex flex-col items-start gap-10 lg:flex-row lg:gap-16">
        <div className="mx-auto w-full max-w-[340px] lg:sticky lg:top-28 lg:mx-0 lg:w-[34%]">
          <div
            className="relative aspect-[3/4] w-full overflow-hidden rounded-[20px] border-4 shadow-xl"
            style={{
              backgroundColor: "var(--portrait-bg)",
              borderColor: "var(--btn-sec-border)",
            }}
          >
            <Image
              src={SITE_CONFIG.portraitCasual}
              alt={SITE_CONFIG.name}
              fill
              priority
              loading="eager"
              className="object-cover object-top pt-6"
            />
          </div>
          <div className="mt-5 flex justify-center lg:justify-start">
            <Link href="/resume" className="btn-primary text-sm">
              View Resume
              <ArrowRight className="btn-arrow h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="flex-1 space-y-11">
          <div>
            <h2
              className="mb-4 text-2xl font-bold sm:text-3xl"
              style={{ color: "var(--text-main)" }}
            >
              My Journey
            </h2>
            <div className="space-y-4 text-[1.06rem] leading-[1.75]" style={{ color: "var(--text-muted)" }}>
              {ABOUT_JOURNEY.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <div>
            <h2
              className="mb-4 text-2xl font-bold sm:text-3xl"
              style={{ color: "var(--text-main)" }}
            >
              Experience &amp; Bootcamp
            </h2>
            <div className="space-y-4">
              {EXPERIENCES.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col gap-2 rounded-xl border p-5 transition duration-200 hover:-translate-y-0.5 sm:flex-row sm:gap-6"
                  style={{
                    backgroundColor: "var(--card-bg)",
                    borderColor: "var(--nav-border)",
                  }}
                >
                  <span
                    className="shrink-0 whitespace-nowrap text-sm font-bold sm:w-[150px]"
                    style={{ color: "var(--accent)" }}
                  >
                    {item.year}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold" style={{ color: "var(--text-main)" }}>
                      {item.title}
                    </h3>
                    <p className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>
                      {item.org}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2
              className="mb-4 text-2xl font-bold sm:text-3xl"
              style={{ color: "var(--text-main)" }}
            >
              Education &amp; Publication
            </h2>
            <div className="space-y-4">
              {EDUCATIONS.map((edu) => (
                <div
                  key={edu.title}
                  className="flex flex-col gap-2 rounded-xl border p-5 transition duration-200 hover:-translate-y-0.5 sm:flex-row sm:gap-6"
                  style={{
                    backgroundColor: "var(--card-bg)",
                    borderColor: "var(--nav-border)",
                  }}
                >
                  <span
                    className="shrink-0 whitespace-nowrap text-sm font-bold sm:w-[150px]"
                    style={{ color: "var(--accent)" }}
                  >
                    {edu.year}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold" style={{ color: "var(--text-main)" }}>
                      {edu.title}
                    </h3>
                    <p className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>
                      {edu.org}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                      {edu.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2
              className="mb-4 text-2xl font-bold sm:text-3xl"
              style={{ color: "var(--text-main)" }}
            >
              Technical Skills
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.label}
                  className="rounded-xl border p-5"
                  style={{
                    backgroundColor: "var(--card-bg)",
                    borderColor: "var(--nav-border)",
                  }}
                >
                  <h3 className="mb-3 text-sm font-bold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
                    {group.label}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border px-3 py-1 text-xs font-medium"
                        style={{
                          backgroundColor: "var(--tag-bg)",
                          borderColor: "var(--nav-border)",
                          color: "var(--text-main)",
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2
              className="mb-4 text-2xl font-bold sm:text-3xl"
              style={{ color: "var(--text-main)" }}
            >
              Certifications
            </h2>
            <div className="space-y-3">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="flex flex-col gap-1 rounded-xl border px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  style={{
                    backgroundColor: "var(--card-bg)",
                    borderColor: "var(--nav-border)",
                  }}
                >
                  <div>
                    <h3 className="text-base font-semibold" style={{ color: "var(--text-main)" }}>
                      {cert.title}
                    </h3>
                    <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                      {cert.org}
                    </p>
                  </div>
                  <span
                    className="shrink-0 text-xs font-bold"
                    style={{ color: "var(--accent)" }}
                  >
                    {cert.year}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2
              className="mb-3 text-2xl font-bold sm:text-3xl"
              style={{ color: "var(--text-main)" }}
            >
              Community &amp; Leadership
            </h2>
            <ul className="space-y-2.5 text-[1rem] leading-relaxed" style={{ color: "var(--text-muted)" }}>
              {COMMUNITY_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: "var(--accent)" }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
