import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

export default function HomePage() {
  return (
    <section className="animate-fade-up mx-auto flex min-h-[calc(100vh-140px)] w-full max-w-[1200px] flex-col-reverse items-center justify-between gap-12 px-6 py-12 sm:px-8 lg:flex-row lg:gap-16 lg:py-16">
      <div className="flex max-w-[580px] flex-1 flex-col items-center text-center lg:items-start lg:text-left">
        <span
          className="mb-4 text-sm font-semibold uppercase tracking-[2px]"
          style={{ color: "var(--accent)" }}
        >
          {SITE_CONFIG.subtitle}
        </span>

        <h1
          className="text-4xl font-bold leading-[1.08] tracking-[-1.5px] sm:text-5xl lg:text-[4.25rem]"
          style={{ color: "var(--text-main)" }}
        >
          Hi, I&apos;m {SITE_CONFIG.name}.
        </h1>

        <p
          className="mt-6 max-w-[560px] text-lg leading-[1.7] sm:text-xl"
          style={{ color: "var(--text-muted)" }}
        >
          {SITE_CONFIG.heroDesc}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
          <Link href="/resume" className="btn-primary">
            View Resume
            <ArrowRight className="btn-arrow h-5 w-5" />
          </Link>
          <Link href="/contact" className="btn-secondary">
            Let&apos;s Talk
          </Link>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center">
        <div
          className="hero-blob relative h-[270px] w-[270px] overflow-hidden border-4 shadow-2xl sm:h-[360px] sm:w-[360px] lg:h-[400px] lg:w-[400px]"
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
            className="object-cover object-top pt-4"
          />
        </div>
      </div>
    </section>
  );
}
