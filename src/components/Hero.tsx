"use client";

import { useEffect, useState } from "react";
import FadeIn from "./FadeIn";
import Image from "next/image";

export default function Hero() {
  const [showContact, setShowContact] = useState(false);
  const [showResume, setShowResume] = useState(false);

  useEffect(() => {
    if (!showResume) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowResume(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [showResume]);

  return (
    <section className="min-h-screen flex items-stretch">
      {/* Left: Dark accent panel with photo */}
      <div className="hidden lg:flex lg:w-5/12 bg-accent/5 items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent" />
        <FadeIn>
          <div className="relative z-10">
            <div data-profile-picture className="relative w-64 h-64 rounded-2xl overflow-hidden shadow-2xl shadow-accent/10 ring-1 ring-accent/10">
              <Image
                src="/images/image.jpg"
                alt="Stephane Katende"
                fill
                className="object-cover"
                priority
                sizes="256px"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-accent/10 blur-xl" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-accent/5 blur-2xl" />
          </div>
        </FadeIn>
      </div>

      {/* Right: Content */}
      <div className="flex-1 flex items-center px-8 sm:px-12 lg:px-20 pt-1.5 pb-[1.5px]">
        <div className="max-w-xl">
          {/* Mobile photo (visible only on small screens) */}
          <FadeIn>
            <div className="lg:hidden mb-10">
              <div data-profile-picture className="relative w-40 h-40 rounded-2xl overflow-hidden shadow-lg ring-1 ring-border mx-auto">
                <Image
                  src="/images/image.jpg"
                  alt="Stephane Katende"
                  fill
                  className="object-cover"
                  priority
                  sizes="160px"
                />
              </div>
            </div>
          </FadeIn>

          <div className="pt-16">
            <FadeIn delay={60}>
              <p className="text-xs font-semibold tracking-[0.15em] uppercase text-accent mb-4">
                BAS & Full-Stack Software Engineer
              </p>
            </FadeIn>

            <FadeIn delay={100}>
              <h1 className="text-4xl sm:text-5xl font-bold leading-[1.1] tracking-tight">
                Hi, I'm <span className="text-accent">Stephane Katende</span>.
              </h1>
            </FadeIn>

            <FadeIn delay={150}>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold leading-[1.15] text-muted">
                I build software, and write logic that works.
              </h2>
            </FadeIn>

            <FadeIn delay={200}>
              <p className="mt-6 text-base text-muted leading-relaxed max-w-lg">
                From HVAC control systems powering 3M+ sq ft of commercial
                buildings to fintech platforms — I ship clean, maintainable
                products across the full stack.
              </p>
            </FadeIn>

            <FadeIn delay={250}>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-foreground px-6 py-3 text-sm font-semibold text-background hover:bg-foreground/90 transition-all w-full sm:w-auto"
                >
                  View my work
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>

                <button
                  type="button"
                  onClick={() => setShowResume(true)}
                  className="inline-flex items-center justify-center rounded-xl border-2 border-border px-6 py-3 text-sm font-semibold text-foreground hover:border-accent hover:text-accent transition-all w-full sm:w-auto"
                >
                  Resume
                </button>

                <div className="relative w-full sm:w-auto">
                  <button
                    onClick={() => setShowContact(!showContact)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-border px-6 py-3 text-sm font-semibold text-foreground hover:border-accent hover:text-accent transition-all w-full sm:w-auto"
                  >
                    Get in touch
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`transition-transform duration-200 ${showContact ? "rotate-180" : ""}`}
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>

                  {showContact && (
                    <div className="absolute left-0 right-0 sm:right-auto sm:w-56 mt-3 rounded-xl border border-border bg-background shadow-xl p-2 z-50">
                      <a
                        href="mailto:stephane.katende@gmail.com"
                        className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-card transition-colors"
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="text-muted shrink-0"
                        >
                          <rect width="20" height="16" x="2" y="4" rx="2" />
                          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        </svg>
                        Email
                      </a>
                      <a
                        href="https://wa.me/18027526332"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-card transition-colors"
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="text-muted shrink-0"
                        >
                          <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                          <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1Z" />
                          <path d="M14 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1Z" />
                          <path d="M9.5 13.5c.5 1 1.5 2 2.5 2s2-.5 2.5-2" />
                        </svg>
                        WhatsApp
                      </a>
                      <a
                        href="#contact"
                        className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-card transition-colors"
                        onClick={() => setShowContact(false)}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="text-muted shrink-0"
                        >
                          <path d="M8 9h8" />
                          <path d="M8 13h6" />
                          <path d="M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-5l-5 3v-3H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z" />
                        </svg>
                        Connect with me
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </FadeIn>

            {/* Social proof */}
            <FadeIn delay={300}>
              <div className="mt-8 flex items-center justify-center gap-6 text-xs text-muted">
                <a
                  href="https://linkedin.com/in/skatende"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/StephaneK123"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  GitHub
                </a>
                <span className="text-muted-dark">Vermont, USA</span>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>

      {showResume && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close resume preview"
            className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
            onClick={() => setShowResume(false)}
          />
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-preview-title"
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-background p-4 shadow-2xl sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2
                id="resume-preview-title"
                className="text-lg font-semibold text-foreground"
              >
                Resume
              </h2>
              <button
                type="button"
                aria-label="Close resume preview"
                onClick={() => setShowResume(false)}
                className="rounded-full p-2 text-muted transition-colors hover:bg-card hover:text-foreground"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m18 6-12 12" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>
            <div className="relative mx-auto aspect-[8.5/11] max-h-[70vh] w-full overflow-hidden rounded-xl border border-border bg-card">
              <Image
                src="/images/resume-placeholder.svg"
                alt="Temporary resume preview placeholder"
                fill
                sizes="(max-width: 672px) 100vw, 600px"
                className="object-contain"
              />
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
