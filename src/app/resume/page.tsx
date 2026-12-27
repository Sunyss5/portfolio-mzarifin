import { Download } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

export default function ResumePage() {
  return (
    <section className="animate-fade-up mx-auto w-full max-w-[820px] px-6 py-12 text-center sm:px-8 lg:py-16">
      <h1
        className="mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl"
        style={{ color: "var(--text-main)" }}
      >
        My Resume.
      </h1>

      <p
        className="mx-auto mb-8 max-w-[560px] text-lg leading-relaxed"
        style={{ color: "var(--text-muted)" }}
      >
        Take a look at my qualifications, projects, and experience. You can also download a PDF
        copy directly.
      </p>

      <div className="mb-10">
        <a
          href={SITE_CONFIG.cvPath}
          download="CV_ATS_M_Zainul_Arifin.pdf"
          className="btn-primary"
        >
          Download PDF
          <Download className="h-5 w-5" />
        </a>
      </div>

      <div
        className="mx-auto mb-5 aspect-[8.5/11] w-full overflow-hidden rounded-[20px] border shadow-xl"
        style={{
          backgroundColor: "var(--card-bg)",
          borderColor: "var(--nav-border)",
        }}
      >
        <iframe
          src={SITE_CONFIG.cvPath}
          title={`${SITE_CONFIG.name} Resume`}
          className="h-full w-full border-0"
        />
      </div>

      <p className="text-sm" style={{ color: "var(--text-muted)" }}>
        Last updated: {SITE_CONFIG.cvUpdated}
      </p>
    </section>
  );
}
