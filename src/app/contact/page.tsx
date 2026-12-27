"use client";

import { useState, type FormEvent } from "react";
import { Check, Mail, MapPin, Send } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { SITE_CONFIG } from "@/data/portfolio";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({ type: "error", text: "Please fill in your name, email, and message." });
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    setStatus({
      type: "success",
      text: "Opening your email app with this message ready to send!",
    });
  };

  return (
    <section className="animate-fade-up mx-auto w-full max-w-[1200px] px-6 py-12 sm:px-8 lg:py-16">
      <h1
        className="text-4xl font-extrabold tracking-tight sm:text-5xl"
        style={{ color: "var(--text-main)" }}
      >
        Let&apos;s Talk.
      </h1>
      <p
        className="mb-12 mt-3 max-w-2xl text-lg leading-relaxed"
        style={{ color: "var(--text-muted)" }}
      >
        Open to junior Full-Stack Web Developer roles in East Java, across Java, or remote teams.
        Drop a message or reach out directly below.
      </p>

      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
        <div>
          <h2 className="mb-3 text-2xl font-bold" style={{ color: "var(--text-main)" }}>
            Get in Touch
          </h2>
          <p className="mb-8 max-w-md text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
            Whether you&apos;re hiring, want to collaborate on a project, or just want to say hi,
            feel free to connect.
          </p>

          <div className="space-y-4">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="group flex w-full items-center gap-5 rounded-2xl border p-5 text-left transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-lg"
              style={{
                backgroundColor: "var(--card-bg)",
                borderColor: "var(--nav-border)",
              }}
            >
              <div
                className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full transition duration-300 group-hover:bg-[var(--accent)] group-hover:text-white"
                style={{
                  backgroundColor: "var(--tag-bg)",
                  color: "var(--accent)",
                }}
              >
                {copied ? <Check className="h-5 w-5" /> : <Mail className="h-5 w-5" />}
              </div>
              <div>
                <h3 className="text-base font-bold" style={{ color: "var(--text-main)" }}>
                  {copied ? "Email Copied!" : "Email"}
                </h3>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                  {SITE_CONFIG.email}
                </p>
              </div>
            </button>

            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-5 rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-lg"
              style={{
                backgroundColor: "var(--card-bg)",
                borderColor: "var(--nav-border)",
              }}
            >
              <div
                className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full transition duration-300 group-hover:bg-[var(--accent)] group-hover:text-white"
                style={{
                  backgroundColor: "var(--tag-bg)",
                  color: "var(--accent)",
                }}
              >
                <LinkedInIcon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold" style={{ color: "var(--text-main)" }}>
                  LinkedIn
                </h3>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                  linkedin.com/in/mzarifin
                </p>
              </div>
            </a>

            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-5 rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-lg"
              style={{
                backgroundColor: "var(--card-bg)",
                borderColor: "var(--nav-border)",
              }}
            >
              <div
                className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full transition duration-300 group-hover:bg-[var(--accent)] group-hover:text-white"
                style={{
                  backgroundColor: "var(--tag-bg)",
                  color: "var(--accent)",
                }}
              >
                <GitHubIcon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold" style={{ color: "var(--text-main)" }}>
                  GitHub
                </h3>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                  github.com/Sunyss5
                </p>
              </div>
            </a>

            <div
              className="flex items-center gap-5 rounded-2xl border p-5"
              style={{
                backgroundColor: "var(--card-bg)",
                borderColor: "var(--nav-border)",
              }}
            >
              <div
                className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full"
                style={{
                  backgroundColor: "var(--tag-bg)",
                  color: "var(--accent)",
                }}
              >
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold" style={{ color: "var(--text-main)" }}>
                  Location
                </h3>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                  {SITE_CONFIG.location}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          className="rounded-[20px] border p-7 shadow-lg sm:p-9"
          style={{
            backgroundColor: "var(--card-bg)",
            borderColor: "var(--nav-border)",
          }}
        >
          <h3 className="mb-6 text-2xl font-bold" style={{ color: "var(--text-main)" }}>
            Send a Message
          </h3>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold"
                style={{ color: "var(--text-main)" }}
              >
                Name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="What's your name?"
                className="w-full rounded-xl border px-4 py-3 text-base outline-none transition focus:border-[var(--accent)]"
                style={{
                  backgroundColor: "var(--bg-color)",
                  borderColor: "var(--nav-border)",
                  color: "var(--text-main)",
                }}
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold"
                style={{ color: "var(--text-main)" }}
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Where can I reach you?"
                className="w-full rounded-xl border px-4 py-3 text-base outline-none transition focus:border-[var(--accent)]"
                style={{
                  backgroundColor: "var(--bg-color)",
                  borderColor: "var(--nav-border)",
                  color: "var(--text-main)",
                }}
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-semibold"
                style={{ color: "var(--text-main)" }}
              >
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="What would you like to discuss?"
                className="w-full rounded-xl border px-4 py-3 text-base outline-none transition focus:border-[var(--accent)]"
                style={{
                  backgroundColor: "var(--bg-color)",
                  borderColor: "var(--nav-border)",
                  color: "var(--text-main)",
                }}
              />
            </div>

            <button type="submit" className="btn-primary w-full">
              Send Message
              <Send className="h-4 w-4" />
            </button>

            {status && (
              <p
                className={`text-center text-sm font-medium ${
                  status.type === "success" ? "text-emerald-600 dark:text-emerald-400" : "text-rose-500"
                }`}
              >
                {status.text}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
