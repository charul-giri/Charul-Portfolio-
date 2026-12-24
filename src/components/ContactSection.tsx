"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { ContactRobot } from "@/components/ContactRobot";
import { Reveal } from "@/components/Reveal";
import { isRealEmail, isRealUrl, siteContent } from "@/data/content";

type FormStatus = "idle" | "submitting" | "success" | "error";

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const hasEmail = isRealEmail(siteContent.contact.email);
  const hasLinkedin = isRealUrl(siteContent.contact.linkedinUrl);
  const hasGithub = isRealUrl(siteContent.contact.githubUrl);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);
  const [isOverForm, setIsOverForm] = useState(false);
  const [happyTrigger, setHappyTrigger] = useState(0);
  const formRef = useRef<HTMLFormElement | null>(null);

  const formKey = process.env.NEXT_PUBLIC_FORM_KEY?.trim() || "";

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = "Please include a short message (at least 10 characters).";
    }
    return next;
  };

  const handleCopyEmail = async () => {
    if (!hasEmail) return;
    try {
      await navigator.clipboard.writeText(siteContent.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = siteContent.contact.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setFeedback("");

    if (Object.keys(validationErrors).length > 0) {
      setStatus("error");
      setFeedback("Please check the highlighted fields and try again.");
      return;
    }

    // Fallback to mailto: if NEXT_PUBLIC_FORM_KEY is not configured
    if (!formKey) {
      if (hasEmail) {
        const subject = encodeURIComponent(
          `Portfolio Inquiry from ${name.trim()}`
        );
        const body = encodeURIComponent(
          `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
        );
        window.location.href = `mailto:${siteContent.contact.email}?subject=${subject}&body=${body}`;
        setStatus("success");
        setHappyTrigger((n) => n + 1);
        setFeedback(
          "Opening your email client with your message pre-filled. (Configure NEXT_PUBLIC_FORM_KEY for direct in-page delivery.)"
        );
        return;
      }

      setStatus("error");
      setFeedback(
        "Direct messaging isn't configured yet. Add NEXT_PUBLIC_FORM_KEY and your email address in src/data/content.ts, or reach out via GitHub."
      );
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: formKey,
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          subject: `Portfolio message from ${name.trim()}`,
          from_name: "Charul Giri Portfolio",
        }),
      });

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Submission failed.");
      }

      setStatus("success");
      setHappyTrigger((n) => n + 1);
      setFeedback("Message sent. Thank you for reaching out — I'll reply soon.");
      setName("");
      setEmail("");
      setMessage("");
      setErrors({});
    } catch {
      setStatus("error");
      setFeedback(
        hasEmail
          ? `Something went wrong sending your message. Please email me directly at ${siteContent.contact.email}.`
          : "Something went wrong sending your message. Please try again shortly or connect via GitHub."
      );
    }
  };

  return (
    <section
      id="contact"
      className="hairline-t scroll-mt-20 py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto w-full max-w-[1260px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <div className="mb-6 flex items-baseline gap-3">
                <span className="font-mono text-sm font-medium tracking-[0.06em] text-[var(--accent-ink)]">
                  (05)
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-subtle)]">
                  {siteContent.contact.eyebrow}
                </span>
              </div>

              <h2 className="max-w-4xl text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.036em] text-[var(--text)]">
                Have an interesting opportunity? Let&apos;s build something{" "}
                <span className="font-editorial font-normal italic text-[var(--accent)]">
                  meaningful.
                </span>
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-[1.72] text-[var(--text-muted)] sm:text-lg">
                {siteContent.contact.description}
              </p>
            </div>

            <div className="flex justify-center pt-2 lg:justify-end lg:pb-1">
              <ContactRobot
                formRef={formRef}
                isOverForm={isOverForm}
                happyTrigger={happyTrigger}
              />
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-14 border-t border-[var(--border-strong)] pt-12 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          {/* Left: Send me a message form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-ink)]">
              {siteContent.contact.formHeading}
            </h3>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              onMouseEnter={() => setIsOverForm(true)}
              onMouseLeave={() => setIsOverForm(false)}
              onFocusCapture={() => setIsOverForm(true)}
              onBlurCapture={() => setIsOverForm(false)}
              noValidate
              className="mt-6 space-y-6"
              aria-label="Send me a message"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-subtle)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name)
                        setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? "contact-name-error" : undefined
                    }
                    className="mt-2 w-full border-b border-[var(--border-strong)] bg-transparent py-2.5 text-base text-[var(--text)] placeholder:text-[var(--text-subtle)]/70 transition-colors focus:border-[var(--accent)] focus:outline-none"
                  />
                  {errors.name ? (
                    <p
                      id="contact-name-error"
                      className="mt-1.5 font-mono text-[11px] text-[var(--accent-ink)]"
                    >
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-subtle)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email)
                        setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "contact-email-error" : undefined
                    }
                    className="mt-2 w-full border-b border-[var(--border-strong)] bg-transparent py-2.5 text-base text-[var(--text)] placeholder:text-[var(--text-subtle)]/70 transition-colors focus:border-[var(--accent)] focus:outline-none"
                  />
                  {errors.email ? (
                    <p
                      id="contact-email-error"
                      className="mt-1.5 font-mono text-[11px] text-[var(--accent-ink)]"
                    >
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-subtle)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message)
                      setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Tell me about the role, project, or idea..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "contact-message-error" : undefined
                  }
                  className="mt-2 w-full resize-y border-b border-[var(--border-strong)] bg-transparent py-2.5 text-base text-[var(--text)] placeholder:text-[var(--text-subtle)]/70 transition-colors focus:border-[var(--accent)] focus:outline-none"
                />
                {errors.message ? (
                  <p
                    id="contact-message-error"
                    className="mt-1.5 font-mono text-[11px] text-[var(--accent-ink)]"
                  >
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex h-12 items-center gap-2.5 bg-[var(--text)] px-6 text-sm font-medium text-[var(--bg)] transition-colors hover:bg-[var(--accent)] hover:text-[#faf7f2] disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>

                {!formKey ? (
                  <span className="font-mono text-[11px] text-[var(--text-subtle)]">
                    Uses mailto fallback until NEXT_PUBLIC_FORM_KEY is set.
                  </span>
                ) : null}
              </div>

              {feedback ? (
                <p
                  role="status"
                  aria-live="polite"
                  className={`border-l-2 py-2 pl-4 text-sm ${
                    status === "success"
                      ? "border-[var(--text)] text-[var(--text)]"
                      : "border-[var(--accent)] text-[var(--accent-ink)]"
                  }`}
                >
                  {feedback}
                </p>
              ) : null}
            </form>
          </Reveal>

          {/* Right: Direct contact details + Copy email */}
          <Reveal delay={0.14} className="lg:col-span-5">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-ink)]">
              Direct Channels
            </h3>

            <dl className="mt-6 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {/* Email */}
              <div className="py-5">
                <dt className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-subtle)]">
                  <Mail className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                  Email
                </dt>
                <dd className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  {hasEmail ? (
                    <>
                      <a
                        href={`mailto:${siteContent.contact.email}`}
                        className="break-all text-base font-medium text-[var(--text)] underline-offset-4 transition-colors hover:text-[var(--accent-ink)] hover:underline"
                      >
                        {siteContent.contact.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] px-3 py-1 font-mono text-[11px] text-[var(--text)] transition-colors hover:border-[var(--text)] hover:bg-[var(--bg-elevated)]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy email
                          </>
                        )}
                      </button>
                    </>
                  ) : (
                    <>
                      <span className="text-sm text-[var(--text-subtle)]">
                        [YOUR EMAIL] — set in content.ts
                      </span>
                      <button
                        type="button"
                        disabled
                        className="inline-flex cursor-not-allowed items-center gap-1.5 border border-[var(--border)] px-3 py-1 font-mono text-[11px] text-[var(--text-subtle)] opacity-60"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        Copy email
                      </button>
                    </>
                  )}
                </dd>
              </div>

              {/* LinkedIn */}
              <div className="py-5">
                <dt className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-subtle)]">
                  <LinkedInIcon className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                  LinkedIn
                </dt>
                <dd className="mt-2">
                  {hasLinkedin ? (
                    <a
                      href={siteContent.contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-base font-medium text-[var(--text)] underline-offset-4 transition-colors hover:text-[var(--accent-ink)] hover:underline"
                    >
                      Connect on LinkedIn
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-sm text-[var(--text-subtle)]">
                      [YOUR LINKEDIN URL] — set in content.ts
                    </span>
                  )}
                </dd>
              </div>

              {/* GitHub */}
              <div className="py-5">
                <dt className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-subtle)]">
                  <GitHubIcon className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                  GitHub
                </dt>
                <dd className="mt-2">
                  {hasGithub ? (
                    <a
                      href={siteContent.contact.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-base font-medium text-[var(--text)] underline-offset-4 transition-colors hover:text-[var(--accent-ink)] hover:underline"
                    >
                      github.com/charul-giri
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-sm text-[var(--text-subtle)]">
                      Not added yet
                    </span>
                  )}
                </dd>
              </div>

              {/* Location */}
              <div className="py-5">
                <dt className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-subtle)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                  Location
                </dt>
                <dd className="mt-2 text-base font-medium text-[var(--text)]">
                  {siteContent.contact.location}
                </dd>
              </div>

              {/* Resume */}
              <div className="py-5">
                <dt className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-subtle)]">
                  <Download className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                  Resume
                </dt>
                <dd className="mt-3 flex flex-wrap items-center gap-4">
                  <a
                    href={siteContent.profile.resumePath}
                    download={siteContent.profile.resumeDownloadName}
                    className="inline-flex h-10 items-center gap-2 border border-[var(--text)] bg-[var(--text)] px-4 text-sm font-medium text-[var(--bg)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#faf7f2]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download Resume
                  </a>
                  <a
                    href={siteContent.profile.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-subtle)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--accent-ink)] hover:decoration-[var(--accent)]"
                  >
                    View online
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
