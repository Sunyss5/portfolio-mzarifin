import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { SITE_CONFIG } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer
      className="border-t"
      style={{
        borderColor: "var(--nav-border)",
        color: "var(--text-muted)",
      }}
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col-reverse items-center justify-between gap-4 px-6 py-5 text-sm sm:flex-row sm:px-8">
        <p>© 2026 {SITE_CONFIG.name}. All rights reserved.</p>
        <div className="flex items-center gap-5">
          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="transition duration-200 hover:-translate-y-0.5 hover:text-[var(--text-main)]"
          >
            <GitHubIcon className="h-5 w-5" />
          </a>
          <a
            href={SITE_CONFIG.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="transition duration-200 hover:-translate-y-0.5 hover:text-[var(--text-main)]"
          >
            <LinkedInIcon className="h-5 w-5" />
          </a>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            aria-label="Email"
            className="transition duration-200 hover:-translate-y-0.5 hover:text-[var(--text-main)]"
          >
            <Mail className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
