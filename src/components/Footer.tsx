import Image from "next/image";
import { ArrowUp, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { isRealEmail, isRealUrl, siteContent } from "@/data/content";

export function Footer() {
  const year = new Date().getFullYear();
  const hasEmail = isRealEmail(siteContent.contact.email);
  const hasLinkedin = isRealUrl(siteContent.contact.linkedinUrl);
  const hasGithub = isRealUrl(siteContent.contact.githubUrl);

  return (
    <footer className="hairline-t bg-[var(--bg)]">
      <div className="mx-auto flex w-full max-w-[1260px] flex-col gap-8 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <span className="inline-flex items-center gap-2.5 text-sm font-medium text-[var(--text)]">
            <span className="relative flex h-8 w-8 shrink-0 items-center justify-center">
              <span className="relative h-8 w-8 overflow-hidden rounded-full border border-[var(--text)] bg-[var(--bg-elevated)]">
                <Image
                  src="/profile.jpg"
                  alt={siteContent.profile.name}
                  width={32}
                  height={32}
                  className="h-full w-full scale-[1.06] object-cover object-top"
                />
              </span>
              <span
                className="absolute bottom-0 right-0 h-2 w-2 rounded-full border border-[var(--bg)] bg-[var(--accent)]"
                aria-hidden="true"
              />
            </span>
            {siteContent.profile.name}
          </span>
          <span className="font-mono text-xs text-[var(--text-subtle)]">
            © {year} · {siteContent.profile.location}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          {/* Repeated social icons */}
          <div className="flex items-center gap-2" aria-label="Social links">
            {hasEmail ? (
              <a
                href={`mailto:${siteContent.contact.email}`}
                aria-label="Send email"
                className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border)] text-[var(--text-muted)] transition-colors hover:border-[var(--text)] hover:text-[var(--accent-ink)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
            {hasLinkedin ? (
              <a
                href={siteContent.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border)] text-[var(--text-muted)] transition-colors hover:border-[var(--text)] hover:text-[var(--accent-ink)]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            ) : null}
            {hasGithub ? (
              <a
                href={siteContent.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border)] text-[var(--text-muted)] transition-colors hover:border-[var(--text)] hover:text-[var(--accent-ink)]"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
            ) : null}
          </div>

          <a
            href="#home"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-[var(--text-muted)] transition-colors hover:text-[var(--accent-ink)]"
            aria-label="Back to top"
          >
            Top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
